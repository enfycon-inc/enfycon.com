import { isValidPhoneNumber } from "react-phone-number-input";

/**
 * Validates a mobile/phone number according to target country rules.
 * For India ('IN' / '+91'):
 * - Strictly 10 digits in national significant number.
 * - Must start with 6, 7, 8, or 9 (Indian DoT mobile allocation).
 * - Rejects dummy repeating digits (e.g. 9999999999) and common trivial sequences.
 * For International:
 * - Uses libphonenumber metadata via isValidPhoneNumber.
 * - Enforces minimum 7 and maximum 15 digits.
 * 
 * @param {string} value - The input phone number string
 * @param {string} country - The ISO country code (default 'IN')
 * @returns {string} Error message or empty string if valid
 */
export function validatePhoneNumber(value, country = "IN") {
  if (!value || typeof value !== "string" || !value.trim()) {
    return "Mobile / Phone Number is required.";
  }
  const clean = value.trim();

  // If country is India ('IN') or starts with +91
  if (country === "IN" || clean.startsWith("+91")) {
    const digitsOnly = clean.replace(/\D/g, "");
    let nationalDigits = digitsOnly;
    if (clean.startsWith("+91") || (digitsOnly.length === 12 && digitsOnly.startsWith("91"))) {
      nationalDigits = digitsOnly.slice(2);
    } else if (digitsOnly.length === 11 && digitsOnly.startsWith("0")) {
      nationalDigits = digitsOnly.slice(1);
    }

    if (nationalDigits.length === 0) {
      return "Please enter your 10-digit mobile number.";
    }
    if (nationalDigits.length < 10) {
      return `Mobile number is incomplete (${nationalDigits.length}/10 digits). Please enter 10 digits.`;
    }
    if (nationalDigits.length > 10) {
      return `Mobile number cannot exceed 10 digits (you entered ${nationalDigits.length} digits).`;
    }
    if (!/^[6-9]\d{9}$/.test(nationalDigits)) {
      return "Indian mobile numbers must start with 6, 7, 8, or 9.";
    }
    // Reject repeated digits (e.g. 9999999999, 8888888888, 7777777777, 6666666666, 0000000000)
    if (/^(\d)\1{9}$/.test(nationalDigits)) {
      return "Please enter a valid personal mobile number (repeating digits detected).";
    }
    // Reject dummy sequences
    if (nationalDigits === "1234567890" || nationalDigits === "9876543210" || nationalDigits === "0123456789") {
      return "Please enter a genuine personal mobile number.";
    }
    return "";
  }

  // Non-India international number validation
  const digitsOnly = clean.replace(/\D/g, "");
  if (digitsOnly.length < 7) {
    return "Phone number is too short. Please provide a valid number with country code.";
  }
  if (digitsOnly.length > 15) {
    return "Phone number cannot exceed 15 digits.";
  }
  if (/^(\d)\1{6,}$/.test(digitsOnly)) {
    return "Please enter a valid phone number (repeating digits detected).";
  }

  try {
    if (!isValidPhoneNumber(clean)) {
      return "Please enter a valid phone number with country code.";
    }
  } catch (err) {
    return "Please enter a valid phone number with country code.";
  }
  return "";
}

/**
 * Formats a phone number cleanly into standard E.164-compatible string
 */
export function formatPhoneNumberE164(value, country = "IN") {
  if (!value || typeof value !== "string") return "";
  const clean = value.trim();
  const digits = clean.replace(/\D/g, "");

  if (country === "IN" || clean.startsWith("+91")) {
    const national = (digits.length === 12 && digits.startsWith("91"))
      ? digits.slice(2)
      : (digits.length === 11 && digits.startsWith("0"))
        ? digits.slice(1)
        : digits;
    return `+91 ${national}`;
  }

  if (clean.startsWith("+")) return clean;
  return `+${digits}`;
}

