import { createServerFn } from "@tanstack/react-start";
import { bookingSchema, contactSchema } from "./forms.schema";

export const submitBooking = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => bookingSchema.parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("booking_requests").insert({
      name: data.name,
      phone: data.phone,
      address: data.address,
      service: data.service ?? null,
    });
    if (error) {
      console.error("booking insert failed", error.message);
      return { ok: false as const };
    }
    return { ok: true as const };
  });

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => contactSchema.parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("contact_messages").insert({
      first_name: data.firstName,
      last_name: data.lastName,
      email: data.email,
      phone: data.phone ?? null,
      city: data.city,
      message: data.message ?? null,
    });
    if (error) {
      console.error("contact insert failed", error.message);
      return { ok: false as const };
    }
    return { ok: true as const };
  });
