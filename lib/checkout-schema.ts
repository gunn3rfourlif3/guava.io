export const provinces = [
  "Eastern Cape", "Free State", "Gauteng", "KwaZulu-Natal", "Limpopo",
  "Mpumalanga", "North West", "Northern Cape", "Western Cape",
] as const;

export type Customer = { firstName: string; lastName: string; email: string; phone: string };
export type Address = { line1: string; line2: string; suburb: string; city: string; province: string; postalCode: string };

type Result = { ok: true; customer: Customer; address: Address } | { ok: false; error: string };

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, max) : "");

/** Validates delivery details server-side. Never trust the browser. */
export function parseCheckout(body: unknown): Result {
  const b = (body ?? {}) as { customer?: Record<string, unknown>; address?: Record<string, unknown> };
  const c = b.customer ?? {};
  const a = b.address ?? {};

  const customer: Customer = {
    firstName: clean(c.firstName, 60),
    lastName: clean(c.lastName, 60),
    email: clean(c.email, 120).toLowerCase(),
    phone: clean(c.phone, 20).replace(/[\s\-()]/g, "").replace(/^\+27/, "0").replace(/^27(?=\d{9}$)/, "0"),
  };
  const address: Address = {
    line1: clean(a.line1, 120),
    line2: clean(a.line2, 120),
    suburb: clean(a.suburb, 80),
    city: clean(a.city, 80),
    province: clean(a.province, 30),
    postalCode: clean(a.postalCode, 4),
  };

  if (!customer.firstName || !customer.lastName) return { ok: false, error: "Please enter your first and last name." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(customer.email)) return { ok: false, error: "Please enter a valid email address." };
  if (!/^0\d{9}$/.test(customer.phone)) return { ok: false, error: "Please enter a South African phone number, e.g. 082 123 4567." };
  if (!address.line1 || !address.suburb || !address.city) return { ok: false, error: "Please complete your delivery address." };
  if (!(provinces as readonly string[]).includes(address.province)) return { ok: false, error: "Please choose a province." };
  if (!/^\d{4}$/.test(address.postalCode)) return { ok: false, error: "Please enter a 4-digit postal code." };
  return { ok: true, customer, address };
}
