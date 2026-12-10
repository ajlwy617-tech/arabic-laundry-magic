import { z } from "zod";

export const bookingSchema = z.object({
  name: z.string().trim().min(2, "الرجاء إدخال الاسم").max(100),
  phone: z
    .string()
    .trim()
    .regex(/^[+0-9\s-]{8,20}$/, "رقم الجوال غير صحيح"),
  address: z.string().trim().min(3, "الرجاء إدخال العنوان").max(300),
  service: z.string().trim().max(100).optional(),
});

export const contactSchema = z.object({
  firstName: z.string().trim().min(2, "الرجاء إدخال الاسم الأول").max(60),
  lastName: z.string().trim().min(2, "الرجاء إدخال اسم العائلة").max(60),
  email: z.string().trim().email("البريد الإلكتروني غير صحيح").max(255),
  phone: z.string().trim().max(20).optional(),
  city: z.string().trim().min(2, "الرجاء اختيار المدينة").max(40),
  message: z.string().trim().max(1000).optional(),
});

export type BookingInput = z.infer<typeof bookingSchema>;
export type ContactInput = z.infer<typeof contactSchema>;

export function formText(fd: FormData, key: string): string {
  const v = fd.get(key);
  return typeof v === "string" ? v : "";
}
