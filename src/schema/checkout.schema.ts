import { z } from "zod";

// Letters of any language plus the punctuation real names use (O'Brien, Smith-Jones, St. John).
const NAME = /^[\p{L}\p{M}][\p{L}\p{M}\s.'’-]*$/u;

const name = (label: string) =>
  z
    .string()
    .trim()
    .min(1, `${label} is required`)
    .regex(NAME, `${label} can contain only letters, spaces, ' . and -`);

/** Luhn checksum: catches mistyped card numbers. */
const passesLuhn = (digits: string) => {
  let sum = 0;
  [...digits].reverse().forEach((char, i) => {
    let n = Number(char);
    if (i % 2 === 1) {
      n *= 2;
      if (n > 9) n -= 9;
    }
    sum += n;
  });
  return sum % 10 === 0;
};

const isNotExpired = (value: string) => {
  const [month, year] = value.split("/").map(Number);
  // Day 1 of the following month: a card is valid through the end of its month.
  return new Date(2000 + year, month, 1) > new Date();
};

export const checkoutSchema = z.object({
  firstname: name("First name"),
  lastname: name("Last name"),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[\d\s()-]+$/, "Enter a valid phone number")
    .refine((v) => {
      const digits = v.replace(/\D/g, "").length;
      return digits >= 7 && digits <= 15;
    }, "Phone number must have 7 to 15 digits"),
  email: z
    .string()
    .trim()
    .regex(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, "Enter a valid email address"),
  cardname: name("Name on card"),
  cardno: z
    .string()
    .transform((v) => v.replace(/[\s-]/g, ""))
    .pipe(
      z
        .string()
        .regex(/^\d{13,19}$/, "Card number must have 13 to 19 digits")
        .refine(passesLuhn, "This card number is not valid"),
    ),
  cardexp: z
    .string()
    .trim()
    .regex(/^(0[1-9]|1[0-2])\/\d{2}$/, "Use the format MM/YY")
    .refine(isNotExpired, "This card has expired"),
  cardcvc: z.string().trim().regex(/^\d{3,4}$/, "CVC must be 3 or 4 digits"),
  address: z.string().trim().min(5, "Enter your street address"),
  aparname: z.string().trim(),
  city: name("City"),
  state: name("State"),
  postcode: z
    .string()
    .trim()
    .regex(
      /^[A-Za-z0-9][A-Za-z0-9\s-]{1,8}[A-Za-z0-9]$/,
      "Enter a valid postal code",
    ),
});
export type CheckoutFormData = z.infer<typeof checkoutSchema>;
