/**
 * Shared validation helpers for all Shree Diagnostic Center forms.
 */

export function validatePhoneNumber(raw: string): { valid: boolean; error?: string } {
  const digits = (raw || "").replace(/[\s\-()+]/g, "");
  // Allow 10 digits, or 91 + 10 digits, or 0 + 10 digits
  let local = digits;
  if (local.startsWith("91") && local.length === 12) {
    local = local.slice(2);
  } else if (local.startsWith("0") && local.length === 11) {
    local = local.slice(1);
  }
  if (!/^[6-9]\d{9}$/.test(local)) {
    return {
      valid: false,
      error: "Please enter a valid 10-digit Indian mobile number (e.g. 9028284747 or +91 9028284747).",
    };
  }
  return { valid: true };
}

export function validateEmailAddress(
  raw: string,
  required = false
): { valid: boolean; error?: string } {
  const val = (raw || "").trim();
  if (!val) {
    return required
      ? { valid: false, error: "Please enter your email address." }
      : { valid: true };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val)) {
    return { valid: false, error: "Please enter a valid email address (e.g. name@example.com)." };
  }
  return { valid: true };
}

export function validatePincode(raw: string): { valid: boolean; error?: string } {
  const clean = (raw || "").trim();
  if (!/^\d{6}$/.test(clean)) {
    return { valid: false, error: "Please enter a valid 6-digit area pincode (e.g. 412205)." };
  }
  return { valid: true };
}
