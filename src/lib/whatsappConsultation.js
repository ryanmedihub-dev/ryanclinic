/**
 * Shared validation and WhatsApp handoff URL builder for the Ryan Clinic
 * consultation popup. Pure utility module (no React/DOM dependencies).
 */

export const WHATSAPP_CONSULTATION_PHONE = "+919217958539";
export const WHATSAPP_API_BASE = "https://api.whatsapp.com/send";
export const OPEN_CONSULTATION_POPUP_EVENT =
  "ryanclinic:open-consultation-popup";

export const CONSULTATION_TYPE_OPTIONS = [
  "Hair Loss Consultation",
  "FUE Hair Transplant",
  "Sapphire FUE Hair Transplant",
  "Male Hair Transplant",
  "Female Hair Transplant",
  "PRP & Adjunctive Care",
  "Other",
];

/**
 * Validate Indian mobile numbers (10 digits starting with 6-9, with optional
 * +91 / 91 / 0 prefix) as well as standard international numbers (+ followed
 * by 8 to 15 digits).
 */
export function isValidPhoneNumber(rawPhone) {
  const cleaned = String(rawPhone || "")
    .trim()
    .replace(/[\s\-().]/g, "");

  if (!cleaned) return false;

  // Indian mobile number: +91XXXXXXXXXX, 91XXXXXXXXXX, 0XXXXXXXXXX, or XXXXXXXXXX
  if (/^(?:\+?91|0)?[6-9]\d{9}$/.test(cleaned)) {
    return true;
  }

  // International format: + followed by 8 to 15 digits (not starting with 0)
  if (/^\+[1-9]\d{7,14}$/.test(cleaned)) {
    return true;
  }

  return false;
}

export function isValidEmail(rawEmail) {
  const trimmed = String(rawEmail || "").trim();
  if (!trimmed) return true; // Email is optional
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
}

export function validateConsultationForm(values) {
  const errors = {};
  const fullName = String(values.fullName || "").trim();
  const phone = String(values.phone || "").trim();
  const email = String(values.email || "").trim();
  const consultationType = String(values.consultationType || "").trim();
  const message = String(values.message || "").trim();

  if (!fullName) {
    errors.fullName = "Please enter your full name.";
  } else if (fullName.length < 2) {
    errors.fullName = "Full name should be at least 2 characters.";
  }

  if (!phone) {
    errors.phone = "Please enter your phone number.";
  } else if (!isValidPhoneNumber(phone)) {
    errors.phone =
      "Enter a valid 10-digit Indian mobile number or international number with country code.";
  }

  if (email && !isValidEmail(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!consultationType) {
    errors.consultationType = "Please select a consultation type.";
  }

  if (message.length > 600) {
    errors.message = "Message must be 600 characters or fewer.";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildConsultationWhatsAppMessage(values) {
  const fullName = String(values.fullName || "").trim();
  const phone = String(values.phone || "").trim();
  const email = String(values.email || "").trim();
  const consultationType =
    String(values.consultationType || "").trim() || "Hair Loss Consultation";
  const message = String(values.message || "").trim();

  const lines = [
    "Hi, I just submitted a consultation request on clinicryan.com.",
    `Name: ${fullName}`,
    `Phone: ${phone}`,
  ];

  if (email) {
    lines.push(`Email: ${email}`);
  }

  lines.push(`Consultation Type: ${consultationType}`);

  if (message) {
    lines.push(`Message: ${message}`);
  }

  return lines.join("\n");
}

export function buildConsultationWhatsAppUrl(values) {
  const text = buildConsultationWhatsAppMessage(values);
  const params = new URLSearchParams({
    phone: WHATSAPP_CONSULTATION_PHONE,
    text,
  });
  return `${WHATSAPP_API_BASE}?${params.toString()}`;
}

export function openConsultationPopup() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(OPEN_CONSULTATION_POPUP_EVENT));
  }
}
