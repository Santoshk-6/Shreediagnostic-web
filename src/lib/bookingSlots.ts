export const HOME_COLLECTION_SLOTS = [
  "08:00 AM – 08:30 AM",
  "08:30 AM – 09:00 AM",
  "09:00 AM – 09:30 AM",
  "09:30 AM – 10:00 AM",
  "10:00 AM – 10:30 AM",
  "10:30 AM – 11:00 AM",
  "11:00 AM – 11:30 AM",
  "11:30 AM – 12:00 PM",
  "12:00 PM – 12:30 PM",
  "12:30 PM – 01:00 PM",
] as const;

export type HomeCollectionSlot = (typeof HOME_COLLECTION_SLOTS)[number];

/**
 * Returns current date ("YYYY-MM-DD") in Asia/Kolkata timezone.
 */
export function getTodayKolkataDateString(now: Date = new Date()): string {
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  return formatter.format(now);
}

/**
 * Parses a slot string like "08:00 AM – 08:30 AM" or "08:00 AM - 08:30 AM"
 * on date "YYYY-MM-DD" into Asia/Kolkata (+05:30) ISO timestamps.
 */
export function parseSlotToIso(
  dateStr: string,
  timeSlotStr: string
): { startIso: string; endIso: string; startHour: number; startMin: number; endHour: number; endMin: number } {
  let startHour = 8;
  let startMin = 0;
  let endHour = 8;
  let endMin = 30;

  try {
    const parts = (timeSlotStr || "").split(/[-–—]/).map((p) => p.trim());
    if (parts.length === 2) {
      const parseTime = (t: string) => {
        const cleaned = t.trim();
        const [timePart, meridiem] = cleaned.split(/\s+/);
        const [hStr, mStr] = timePart.split(":");
        let h = parseInt(hStr, 10);
        const m = parseInt(mStr, 10) || 0;
        if (meridiem && meridiem.toUpperCase() === "PM" && h < 12) h += 12;
        if (meridiem && meridiem.toUpperCase() === "AM" && h === 12) h = 0;
        return { h, m };
      };

      const s = parseTime(parts[0]);
      const e = parseTime(parts[1]);
      if (!isNaN(s.h) && !isNaN(e.h)) {
        startHour = s.h;
        startMin = s.m;
        endHour = e.h;
        endMin = e.m;
      }
    }
  } catch (err) {
    console.warn("Time slot parsing fallback for:", timeSlotStr, err);
  }

  const pad = (n: number) => String(n).padStart(2, "0");
  const startIso = `${dateStr}T${pad(startHour)}:${pad(startMin)}:00+05:30`;
  const endIso = `${dateStr}T${pad(endHour)}:${pad(endMin)}:00+05:30`;

  return { startIso, endIso, startHour, startMin, endHour, endMin };
}

/**
 * Normalizes hyphens/en-dashes for consistent slot comparison.
 */
export function normalizeSlotLabel(slot: string): string {
  return (slot || "").replace(/[-–—]/g, "–").replace(/\s+/g, " ").trim();
}

/**
 * Checks if a date and time slot are valid (not a past date, not an expired slot today,
 * and matches one of the configured 30-minute pickup slots).
 */
export function validateBookingDateAndSlot(
  dateStr: string,
  timeSlot: string,
  now: Date = new Date()
): { valid: boolean; reason?: string } {
  if (!dateStr || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    return { valid: false, reason: "Please select a valid appointment date." };
  }

  const normalized = normalizeSlotLabel(timeSlot);
  const isKnownSlot = (HOME_COLLECTION_SLOTS as readonly string[]).includes(normalized);
  if (!isKnownSlot) {
    return {
      valid: false,
      reason: "Please select one of the available 30-minute slots between 08:00 AM and 01:00 PM.",
    };
  }

  const todayStr = getTodayKolkataDateString(now);
  if (dateStr < todayStr) {
    return {
      valid: false,
      reason: "Bookings cannot be made for past dates. Please choose today or an upcoming date.",
    };
  }

  if (dateStr === todayStr) {
    const { startIso } = parseSlotToIso(dateStr, normalized);
    const slotStart = new Date(startIso);
    if (now.getTime() >= slotStart.getTime()) {
      return {
        valid: false,
        reason: `The ${normalized} slot has already passed for today. Please select an upcoming time slot.`,
      };
    }
  }

  return { valid: true };
}

/**
 * Helper for UI: returns whether a specific slot is expired on the given date.
 */
export function isSlotExpiredForDate(
  dateStr: string,
  timeSlot: string,
  now: Date = new Date()
): boolean {
  if (!dateStr) return false;
  const todayStr = getTodayKolkataDateString(now);
  if (dateStr < todayStr) return true;
  if (dateStr > todayStr) return false;
  const { startIso } = parseSlotToIso(dateStr, timeSlot);
  return now.getTime() >= new Date(startIso).getTime();
}
