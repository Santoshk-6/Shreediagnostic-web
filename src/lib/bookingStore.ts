import fs from "fs";
import path from "path";
import { BookingRecord, SlotCapacityConfig } from "@/lib/types/booking";
import { countCalendarBookingsInSlot } from "@/lib/googleCalendar";
import { normalizeSlotLabel } from "@/lib/bookingSlots";

// Default booking capacity per 30-minute time slot
export const SLOT_CAPACITY: SlotCapacityConfig = {
  maxHomePerSlot: 5, // Up to 5 simultaneous home collections per 30-min slot
  maxLabPerSlot: 15, // Up to 15 walk-ins per 30-min slot
};

const DATA_DIR = path.join(process.cwd(), "src", "data");
const REPO_BOOKINGS_FILE = path.join(DATA_DIR, "bookings-store.json");
const TMP_BOOKINGS_FILE = "/tmp/shree-bookings-store.json";

let memoryStore: BookingRecord[] | null = null;

function readStoreFile(): BookingRecord[] {
  if (memoryStore) return memoryStore;
  for (const filePath of [TMP_BOOKINGS_FILE, REPO_BOOKINGS_FILE]) {
    try {
      if (fs.existsSync(filePath)) {
        const raw = fs.readFileSync(filePath, "utf-8");
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          memoryStore = parsed;
          return parsed;
        }
      }
    } catch {
      // Ignore read errors and try next fallback
    }
  }
  memoryStore = [];
  return memoryStore;
}

function writeStoreFile(bookings: BookingRecord[]): void {
  memoryStore = bookings;
  // Try writing to repo data dir in local dev; on read-only serverless (Vercel), fall back to /tmp
  for (const filePath of [REPO_BOOKINGS_FILE, TMP_BOOKINGS_FILE]) {
    try {
      const dir = path.dirname(filePath);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      fs.writeFileSync(filePath, JSON.stringify(bookings, null, 2), "utf-8");
      return;
    } catch {
      // Read-only filesystem (e.g. Vercel /var/task); try /tmp next
    }
  }
}

export function getAllBookings(): BookingRecord[] {
  return readStoreFile();
}

export function getBookingById(id: string): BookingRecord | null {
  const all = getAllBookings();
  return all.find((b) => b.id === id) || null;
}

/**
 * Validates capacity for preferred date, 30-minute time slot, and collection mode.
 * Queries Google Calendar as the persistent cross-instance source of truth, merged with local cache.
 */
export async function validateSlotCapacity(
  date: string,
  timeSlot: string,
  collectionType: "home" | "lab",
  excludeBookingId?: string
): Promise<{
  allowed: boolean;
  currentCount: number;
  maxAllowed: number;
  source: "calendar+local" | "local";
}> {
  const normalizedSlot = normalizeSlotLabel(timeSlot);
  const maxAllowed =
    collectionType === "home"
      ? SLOT_CAPACITY.maxHomePerSlot
      : SLOT_CAPACITY.maxLabPerSlot;

  const all = getAllBookings();
  const localIds = new Set(
    all
      .filter(
        (b) =>
          b.preferredDate === date &&
          normalizeSlotLabel(b.preferredTime) === normalizedSlot &&
          b.collectionType === collectionType &&
          b.status !== "cancelled" &&
          b.id !== excludeBookingId
      )
      .map((b) => b.id)
  );

  const calCheck = await countCalendarBookingsInSlot(
    date,
    normalizedSlot,
    collectionType,
    excludeBookingId
  );

  if (calCheck.success) {
    const mergedIds = new Set([...localIds, ...calCheck.bookingIds]);
    return {
      allowed: mergedIds.size < maxAllowed,
      currentCount: mergedIds.size,
      maxAllowed,
      source: "calendar+local",
    };
  }

  return {
    allowed: localIds.size < maxAllowed,
    currentCount: localIds.size,
    maxAllowed,
    source: "local",
  };
}

/**
 * Atomic save / update of a booking record
 */
export function saveBooking(record: BookingRecord): BookingRecord {
  const all = [...getAllBookings()];
  const index = all.findIndex((b) => b.id === record.id);

  if (index >= 0) {
    all[index] = { ...record, updatedAt: new Date().toISOString() };
  } else {
    all.push(record);
  }

  writeStoreFile(all);
  return record;
}

/**
 * Updates booking status (e.g. cancelled)
 */
export function updateBookingStatus(
  id: string,
  status: "confirmed" | "cancelled" | "pending"
): BookingRecord | null {
  const all = [...getAllBookings()];
  const index = all.findIndex((b) => b.id === id);
  if (index === -1) return null;

  all[index].status = status;
  all[index].updatedAt = new Date().toISOString();
  writeStoreFile(all);
  return all[index];
}

/**
 * Attach Google Calendar event info to booking
 */
export function attachCalendarEvent(
  id: string,
  eventId: string,
  htmlLink?: string
): BookingRecord | null {
  const all = [...getAllBookings()];
  const index = all.findIndex((b) => b.id === id);
  if (index === -1) return null;

  all[index].calendarEventId = eventId;
  if (htmlLink) all[index].calendarHtmlLink = htmlLink;
  all[index].updatedAt = new Date().toISOString();
  writeStoreFile(all);
  return all[index];
}
