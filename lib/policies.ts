/**
 * Store policy values used on the Delivery, Warranty & Returns and Contact pages.
 * The cooling-off and warranty periods come from South African law (ECTA s44, CPA s56) and are
 * minimums you cannot contract below. The delivery times are PLACEHOLDERS: set them to what
 * you can actually achieve before launch. Have the final wording reviewed by a South African lawyer.
 */
export const policy = {
  lastUpdated: "15 December 2026",
  handlingTime: "1–2 business days", // placeholder
  deliveryTime: "2–5 business days after dispatch", // placeholder
  deliveryArea: "South Africa", // placeholder: change if you ship further
  coolingOffDays: 7, // ECTA s44
  refundWithinDays: 30, // ECTA s44
  warrantyMonths: 6, // CPA s56
};

/** Contact details come from environment variables so nothing fake is shown. */
export const contact = {
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "",
  whatsapp: process.env.NEXT_PUBLIC_CONTACT_WHATSAPP ?? "", // digits only, with country code, e.g. 27821234567
  hours: process.env.NEXT_PUBLIC_CONTACT_HOURS ?? "",
};
