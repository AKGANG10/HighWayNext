import { business } from "@/data/business";
import { MENU_IS_DEMO } from "@/data/menu";
import { formatPrice } from "@/lib/format";

export type OrderType = "Dine-in" | "Drive-through";

export type CustomerDetails = {
  name: string;
  phone: string;
  orderType: OrderType;
  note?: string;
};

export type OrderLine = { name: string; qty: number; lineTotal: number };

/** Strip control characters / markdown-breaking symbols and clamp length. */
export function cleanText(value: string, max: number) {
  return value
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/[*_~`]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

/** Accepts Indian mobile numbers with optional +91 / 0 prefix. Returns 10 digits or null. */
export function normalizeIndianMobile(value: string): string | null {
  let d = value.replace(/\D/g, "");
  if (d.length === 12 && d.startsWith("91")) d = d.slice(2);
  if (d.length === 11 && d.startsWith("0")) d = d.slice(1);
  return /^[6-9]\d{9}$/.test(d) ? d : null;
}

export function validateCustomer(input: CustomerDetails) {
  const errors: Partial<Record<"name" | "phone", string>> = {};
  const name = cleanText(input.name, 60);
  if (name.length < 2) errors.name = "Please enter your name.";
  if (!normalizeIndianMobile(input.phone)) errors.phone = "Enter a valid 10-digit mobile number.";
  return errors;
}

export function buildOrderMessage(lines: OrderLine[], total: number, customer: CustomerDetails) {
  const phone = normalizeIndianMobile(customer.phone) ?? cleanText(customer.phone, 15);
  const note = customer.note ? cleanText(customer.note, 200) : "";

  const rows = lines.map((l) => `• ${l.qty} × ${cleanText(l.name, 60)} — ${formatPrice(l.lineTotal)}`);

  return [
    `*New order — ${business.name}*`,
    "",
    `Name: ${cleanText(customer.name, 60)}`,
    `Phone: ${phone}`,
    `Order type: ${customer.orderType}`,
    "",
    ...rows,
    "",
    `*Total: ${formatPrice(total)}*${MENU_IS_DEMO ? " (demo prices — to be confirmed)" : ""}`,
    note ? `Note: ${note}` : "",
    "",
    "Sent from the Highway Nest website",
  ]
    .filter((line, i, arr) => !(line === "" && arr[i - 1] === ""))
    .join("\n")
    .trim();
}

/**
 * wa.me deep link. When the business number is not configured yet, WhatsApp opens
 * with the message pre-filled and the customer picks the contact.
 */
export function whatsappUrl(message: string, number = business.contact.whatsapp) {
  const text = encodeURIComponent(message);
  return number ? `https://wa.me/${number}?text=${text}` : `https://wa.me/?text=${text}`;
}
