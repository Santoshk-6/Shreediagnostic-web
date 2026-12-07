import { google, calendar_v3 } from "googleapis";
import { BookingRecord } from "@/lib/types/booking";
import { parseSlotToIso, normalizeSlotLabel } from "@/lib/bookingSlots";

export { parseSlotToIso };

const CALENDAR_TIMEZONE = "Asia/Kolkata";

/**
 * Validates that dateTime strings are valid ISO 8601 timestamps and end > start.
 */
function validateEventTimestamps(startIso: string, endIso: string): { valid: boolean; error?: string } {
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\+05:30$/.test(startIso) ||
      !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\+05:30$/.test(endIso)) {
    return { valid: false, error: `Invalid ISO 8601 +05:30 timestamp format: ${startIso} - ${endIso}` };
  }
  const startMs = Date.parse(startIso);
  const endMs = Date.parse(endIso);
  if (isNaN(startMs) || isNaN(endMs) || endMs <= startMs) {
    return { valid: false, error: `Invalid start/end time range: ${startIso} to ${endIso}` };
  }
  return { valid: true };
}

/**
 * Returns the effective Google Calendar ID.
 * Defaults to GOOGLE_CALENDAR_ID, falling back to GOOGLE_CALENDAR_ACCOUNT.
 */
export function getCalendarId(): string {
  const envId = (process.env.GOOGLE_CALENDAR_ID || "").trim();
  if (envId && envId !== "YOUR_ACTUAL_CALENDAR_ID") {
    return envId;
  }
  const account = (process.env.GOOGLE_CALENDAR_ACCOUNT || "").trim();
  if (account) {
    return account;
  }
  return "rajgadhospitalkk@gmail.com";
}

/**
 * Normalizes private key string to properly handle escaped newlines (\n),
 * double quotes, and CRLF / LF line endings.
 */
export function normalizePrivateKey(rawKey?: string): string {
  if (!rawKey) return "";
  let key = rawKey.trim();
  if (
    (key.startsWith('"') && key.endsWith('"')) ||
    (key.startsWith("'") && key.endsWith("'"))
  ) {
    key = key.slice(1, -1);
  }
  key = key.replace(/\\n/g, "\n");
  key = key.replace(/\r\n/g, "\n");
  return key.trim();
}

/**
 * Creates authenticated Google Calendar client using Service Account or OAuth credentials.
 */
export function getCalendarClient(): calendar_v3.Calendar | null {
  const serviceAccountEmail = (process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL || "").trim();
  const privateKey = normalizePrivateKey(process.env.GOOGLE_PRIVATE_KEY);

  const clientId = (process.env.GOOGLE_CLIENT_ID || "").trim();
  const clientSecret = (process.env.GOOGLE_CLIENT_SECRET || "").trim();
  const refreshToken = (process.env.GOOGLE_REFRESH_TOKEN || "").trim();

  if (serviceAccountEmail && privateKey) {
    const auth = new google.auth.JWT({
      email: serviceAccountEmail,
      key: privateKey,
      scopes: ["https://www.googleapis.com/auth/calendar"],
    });
    return google.calendar({ version: "v3", auth });
  }

  if (clientId && clientSecret && refreshToken) {
    const oauth2Client = new google.auth.OAuth2(clientId, clientSecret);
    oauth2Client.setCredentials({ refresh_token: refreshToken });
    return google.calendar({ version: "v3", auth: oauth2Client });
  }

  return null;
}

/**
 * Builds Google Calendar Event payload according to clinical appointment specs.
 */
export function buildCalendarEventPayload(booking: BookingRecord): calendar_v3.Schema$Event {
  const normalizedSlot = normalizeSlotLabel(booking.preferredTime);
  const { startIso, endIso } = parseSlotToIso(booking.preferredDate, normalizedSlot);

  const modeLabel =
    booking.collectionType === "home" ? "Home Collection" : "Central Lab Walk-in";

  // Event title format: Mode – Patient Name – [Booking ID]
  const summary = `${modeLabel} – ${booking.patientName} – [${booking.id}]`;

  const description = [
    `🏥 SHREE DIAGNOSTIC CENTER – APPOINTMENT DETAILS`,
    `--------------------------------------------------`,
    `📋 Booking Reference ID: ${booking.id}`,
    `👤 Patient Full Name: ${booking.patientName}`,
    `📞 Mobile Contact: ${booking.phone}`,
    `✉️ Email Address: ${booking.email || "Not provided"}`,
    `🔬 Investigation / Package: ${booking.itemName}`,
    `💰 Estimated Amount: ₹${booking.itemPrice}`,
    `📍 Collection Mode: ${modeLabel}`,
    booking.collectionType === "home"
      ? `🏠 Doorstep Address: ${booking.address || "N/A"}`
      : `🏥 Branch / Location: ${booking.address || "Main Branch – Khed Shivapur"}`,
    `📮 Locality Pincode: ${booking.pincode || "N/A"}`,
    `🗓️ Scheduled Date: ${booking.preferredDate}`,
    `⏰ Time Slot: ${normalizedSlot}`,
    `💳 Payment Mode: ${
      booking.paymentMethod === "upi"
        ? "Advance UPI"
        : "Pay on Collection (Cash/Card)"
    }`,
    `📝 Special Instructions: ${booking.specialInstructions || "None"}`,
    `⚡ Status: ${booking.status.toUpperCase()}`,
    `--------------------------------------------------`,
    `Direct Clinic Contact: +91 9028284747 | WhatsApp: +91 7391914555 | rajgadhospitalkk@gmail.com`,
  ]
    .filter(Boolean)
    .join("\n");

  const location =
    booking.collectionType === "home"
      ? `${booking.address || ""}, Pincode: ${booking.pincode}`.trim()
      : booking.address ||
        "Shree Diagnostic Center – Main Branch, At Post Khed Shivapur, Tal. Haveli, Sulochana Nivas, Ground Floor, Shop No. 1 – 412205";

  return {
    summary,
    description,
    location,
    start: {
      dateTime: startIso,
      timeZone: CALENDAR_TIMEZONE,
    },
    end: {
      dateTime: endIso,
      timeZone: CALENDAR_TIMEZONE,
    },
    extendedProperties: {
      private: {
        bookingId: booking.id,
        collectionType: booking.collectionType,
        preferredDate: booking.preferredDate,
        preferredTime: normalizedSlot,
        status: booking.status,
      },
    },
    reminders: {
      useDefault: false,
      overrides: [
        { method: "email", minutes: 24 * 60 },
        { method: "popup", minutes: 60 },
        { method: "popup", minutes: 15 },
      ],
    },
  };
}

export interface CalendarEventResult {
  success: boolean;
  eventId?: string;
  htmlLink?: string;
  error?: string;
  calendarIdUsed?: string;
  alreadyExisted?: boolean;
}

/**
 * Looks up an existing Google Calendar event by bookingId extended property
 * to prevent duplicate events across retries and serverless instances.
 */
export async function findExistingCalendarEventByBookingId(
  bookingId: string
): Promise<{ eventId: string; htmlLink?: string } | null> {
  const calendarId = getCalendarId();
  const calendar = getCalendarClient();
  if (!calendar || !calendarId) return null;

  try {
    const res = await calendar.events.list({
      calendarId,
      privateExtendedProperty: [`bookingId=${bookingId}`],
      singleEvents: true,
      maxResults: 5,
    });

    const active = (res.data.items || []).find((ev) => ev.status !== "cancelled" && ev.id);
    if (active && active.id) {
      return { eventId: active.id, htmlLink: active.htmlLink || undefined };
    }
  } catch (err) {
    console.warn("[Google Calendar] Lookup by bookingId warning:", err);
  }
  return null;
}

/**
 * Counts existing active events in Google Calendar for a specific date, 30-min slot, and collection mode.
 * Acts as a persistent, serverless-safe slot occupancy check.
 */
export async function countCalendarBookingsInSlot(
  dateStr: string,
  timeSlot: string,
  collectionType: "home" | "lab",
  excludeBookingId?: string
): Promise<{ success: boolean; bookingIds: string[]; count: number; error?: string }> {
  const calendarId = getCalendarId();
  const calendar = getCalendarClient();
  if (!calendar || !calendarId) {
    return {
      success: false,
      bookingIds: [],
      count: 0,
      error: "Google Calendar client not initialized.",
    };
  }

  try {
    const { startIso, endIso } = parseSlotToIso(dateStr, timeSlot);
    const res = await calendar.events.list({
      calendarId,
      timeMin: startIso,
      timeMax: endIso,
      singleEvents: true,
      maxResults: 100,
    });

    const items = res.data.items || [];
    const matchingBookingIds: string[] = [];

    for (const ev of items) {
      if (ev.status === "cancelled") continue;

      const priv = ev.extendedProperties?.private || {};
      const evBookingId = priv.bookingId || ev.id || "";
      if (excludeBookingId && evBookingId === excludeBookingId) continue;

      const evMode = priv.collectionType;
      const summary = ev.summary || "";
      const isModeMatch = evMode
        ? evMode === collectionType
        : collectionType === "home"
        ? summary.startsWith("Home Collection")
        : summary.startsWith("Central Lab Walk-in");

      if (!isModeMatch) continue;

      if (ev.start?.dateTime) {
        const evStartMs = new Date(ev.start.dateTime).getTime();
        const slotStartMs = new Date(startIso).getTime();
        if (Math.abs(evStartMs - slotStartMs) < 60 * 1000) {
          matchingBookingIds.push(evBookingId);
        }
      }
    }

    return {
      success: true,
      bookingIds: matchingBookingIds,
      count: matchingBookingIds.length,
    };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    console.warn("[Google Calendar] Slot count query warning:", msg);
    return { success: false, bookingIds: [], count: 0, error: msg };
  }
}

/**
 * Creates an event in Google Calendar with duplicate-prevention and retry handling.
 */
export async function createCalendarEvent(
  booking: BookingRecord
): Promise<CalendarEventResult> {
  const calendarId = getCalendarId();

  if (!calendarId || calendarId === "YOUR_ACTUAL_CALENDAR_ID") {
    const err =
      "GOOGLE_CALENDAR_ID is not configured. Please set the calendar ID from Google Calendar Settings.";
    console.error("[Google Calendar]", err);
    return { success: false, error: err, calendarIdUsed: calendarId };
  }

  const calendar = getCalendarClient();
  if (!calendar) {
    const err =
      "Google Calendar client could not be initialized. Missing GOOGLE_SERVICE_ACCOUNT_EMAIL or GOOGLE_PRIVATE_KEY.";
    console.error("[Google Calendar]", err);
    return { success: false, error: err, calendarIdUsed: calendarId };
  }

  // Check if an event for this booking ID already exists before creating (safe retry)
  const existing = await findExistingCalendarEventByBookingId(booking.id);
  if (existing) {
    return {
      success: true,
      eventId: existing.eventId,
      htmlLink: existing.htmlLink,
      calendarIdUsed: calendarId,
      alreadyExisted: true,
    };
  }

  const eventPayload = buildCalendarEventPayload(booking);
  const startIso = eventPayload.start?.dateTime || "";
  const endIso = eventPayload.end?.dateTime || "";
  const tsCheck = validateEventTimestamps(startIso, endIso);
  if (!tsCheck.valid) {
    console.error("[Google Calendar] Timestamp validation failed:", tsCheck.error);
    return { success: false, error: tsCheck.error };
  }

  let lastError = "";
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const res = await calendar.events.insert({
        calendarId,
        requestBody: eventPayload,
      });

      if (!res.data.id) {
        throw new Error("Google Calendar API returned success without an event ID.");
      }

      return {
        success: true,
        eventId: res.data.id,
        htmlLink: res.data.htmlLink || undefined,
        calendarIdUsed: calendarId,
      };
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      lastError = msg;
      console.error(
        `[Google Calendar] Attempt ${attempt} failed inserting into calendar "${calendarId}":`,
        msg
      );

      // Re-check if the first attempt succeeded before timeout/network drop
      if (attempt === 1) {
        const maybeCreated = await findExistingCalendarEventByBookingId(booking.id);
        if (maybeCreated) {
          return {
            success: true,
            eventId: maybeCreated.eventId,
            htmlLink: maybeCreated.htmlLink,
            calendarIdUsed: calendarId,
            alreadyExisted: true,
          };
        }
      }

      // If error is 404 (calendar not found / not shared) or 403 (permission denied), no point retrying
      if (
        msg.includes("Not Found") ||
        msg.includes("notFound") ||
        msg.includes("forbidden") ||
        msg.includes("Permission denied")
      ) {
        break;
      }

      if (attempt < 2) {
        await new Promise((r) => setTimeout(r, 600));
      }
    }
  }

  return {
    success: false,
    error: lastError || "Failed to create Google Calendar event after retry.",
    calendarIdUsed: calendarId,
  };
}

/**
 * Updates an existing Google Calendar event.
 */
export async function updateCalendarEvent(
  eventId: string,
  booking: BookingRecord
): Promise<{ success: boolean; error?: string }> {
  const calendarId = getCalendarId();
  const calendar = getCalendarClient();
  if (!calendar) {
    return {
      success: false,
      error: "Google Calendar credentials not configured.",
    };
  }

  const eventPayload = buildCalendarEventPayload(booking);
  const startIso = eventPayload.start?.dateTime || "";
  const endIso = eventPayload.end?.dateTime || "";
  const tsCheck = validateEventTimestamps(startIso, endIso);
  if (!tsCheck.valid) {
    console.error("[Google Calendar] Timestamp validation failed:", tsCheck.error);
    return { success: false, error: tsCheck.error };
  }

  try {
    await calendar.events.update({
      calendarId,
      eventId,
      requestBody: eventPayload,
    });
    return { success: true };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error(`[Google Calendar] Update failed for event "${eventId}":`, msg);
    return { success: false, error: msg };
  }
}

/**
 * Deletes / cancels an event from Google Calendar.
 */
export async function deleteCalendarEvent(
  eventId: string
): Promise<{ success: boolean; error?: string }> {
  const calendarId = getCalendarId();
  const calendar = getCalendarClient();
  if (!calendar) {
    return {
      success: false,
      error: "Google Calendar credentials not configured.",
    };
  }

  try {
    await calendar.events.delete({
      calendarId,
      eventId,
    });
    return { success: true };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error(`[Google Calendar] Delete failed for event "${eventId}":`, msg);
    return { success: false, error: msg };
  }
}
