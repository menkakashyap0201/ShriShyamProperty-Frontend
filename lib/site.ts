/**
 * Single place for brand + contact details.
 *
 * Right now ONLY the EMAIL is shown on the website (the phone number has been removed).
 *
 * ──────────────────────────────────────────────────────────────
 *  TO ADD A PHONE NUMBER LATER:
 *  1. Fill in `phone` and `phoneTel` below. That's it!
 *       phone:    "+91 98XXX XXXXX",   // as it should appear on screen
 *       phoneTel: "+9198XXXXXXXX",     // no spaces (used for tel: and WhatsApp)
 *  2. The header, footer, contact page, mobile bottom bar and WhatsApp button
 *     will all come back automatically (they all check `SITE.hasPhone`).
 *  3. To bring the phone field back in the contact form, see the
 *     "FUTURE PHONE FIELD" comment in components/ContactForm.tsx.
 * ──────────────────────────────────────────────────────────────
 */
/**
 * WHATSAPP (footer icon + buttons)
 * Enter your WhatsApp number (with country code, no + or spaces) or a full WhatsApp link:
 *     const whatsapp = "919876543210";                       // number  -> https://wa.me/919876543210
 *     const whatsapp = "https://chat.whatsapp.com/XXXXXXXX";  // a group / channel invite link also works
 * If left empty, the icon is shown, but WhatsApp opens and asks the visitor to choose a contact.
 * (This is separate from the "phone" setting; it does not show a phone number on the site.)
 */
const whatsapp = "918950503812";
const phone = "+91 8950503812";
const phoneTel = "+918950503812";

export const SITE = {
  name: "Shri Shyam Property",
  short: "Shri Shyam",
  domain: "shrishyamproperty.com",
  url: "https://shrishyamproperty.com",
  email: "shrishyampropertyhr@gmail.com",
  phone,
  phoneTel,
  whatsapp,
  /** true only when a WhatsApp number / link is filled in above */
  hasWhatsapp: whatsapp.trim().length > 0,
  /** true only when a phone number is filled in above */
  hasPhone: phone.trim().length > 0 && phoneTel.trim().length > 0,
  address: "New Eldeco, G T Road, Panipat, Haryana", // office address
  project: "Refinery Enclave", // project / site name
  hours: "Mon – Sat, 9:00 AM – 6:00 PM IST",
};

/** Ready-made mailto link with a pre-filled subject (works on every phone). */
export const mailtoLink = (subject = "Site visit enquiry — Refinery Enclave", body = "") =>
  `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}${
    body ? `&body=${encodeURIComponent(body)}` : ""
  }`;

/** WhatsApp link with a ready message. Works with a number ("91987...") or a full https link. */
export const whatsappLink = (
  text = "Hello Shri Shyam Property, I want to know about Refinery Enclave plots."
) => {
  const w = SITE.whatsapp.trim();

  if (/^https?:\/\//i.test(w)) return w;

  const digits = w.replace(/\D/g, "");

  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
};