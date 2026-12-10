import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Loader2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { submitBooking } from "@/lib/forms.functions";
import { bookingSchema, formText } from "@/lib/forms.schema";

export const inputCls =
  "h-12 w-full rounded-md border border-input bg-card px-4 text-sm text-foreground placeholder:text-muted-foreground/70 outline-hidden transition focus:border-brand focus:ring-3 focus:ring-brand/20";

export function BookingForm({ title, service }: { title: string; service?: string }) {
  const save = useServerFn(submitBooking);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const m = useMutation({ mutationFn: save });

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const raw = {
      name: formText(fd, "name"),
      phone: formText(fd, "phone"),
      address: formText(fd, "address"),
      ...(service ? { service } : {}),
    };
    const parsed = bookingSchema.safeParse(raw);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const i of parsed.error.issues) {
        const k = String(i.path[0] ?? "");
        if (!errs[k]) errs[k] = i.message;
      }
      setErrors(errs);
      return;
    }
    setErrors({});
    const form = e.currentTarget;
    m.mutate({ data: parsed.data }, { onSuccess: (r) => { if (r.ok) form.reset(); } });
  };

  const done = m.data?.ok === true;

  return (
    <div id="book" className="relative z-10 mx-auto -mt-24 max-w-[896px] scroll-mt-28 rounded-xl bg-card p-6 shadow-float sm:p-8">
      <h2 className="mb-6 text-center text-xl font-bold text-primary sm:text-2xl">{title}</h2>
      {done ? (
        <div className="flex flex-col items-center gap-3 py-4 text-center" role="status">
          <CheckCircle2 className="size-12 text-brand" />
          <p className="text-lg font-bold text-primary">تم استلام طلبك بنجاح!</p>
          <p className="text-sm text-muted-foreground">سيتواصل معك فريقنا قريباً لتأكيد موعد الاستلام.</p>
          <button type="button" onClick={() => m.reset()} className="mt-2 text-sm font-bold text-primary underline">طلب جديد</button>
        </div>
      ) : (
        <form onSubmit={onSubmit} noValidate>
          <div className="grid gap-3 md:grid-cols-3">
            {[
              { n: "name", p: "الاسم", t: "text", a: "name" },
              { n: "phone", p: "الجوال", t: "tel", a: "tel" },
              { n: "address", p: "العنوان", t: "text", a: "street-address" },
            ].map((f) => (
              <div key={f.n}>
                <input name={f.n} type={f.t} placeholder={f.p} aria-label={f.p} autoComplete={f.a} className={inputCls} aria-invalid={Boolean(errors[f.n])} />
                {errors[f.n] && <p className="mt-1 text-xs text-destructive">{errors[f.n]}</p>}
              </div>
            ))}
          </div>
          {m.data?.ok === false || m.isError ? (
            <p className="mt-3 text-center text-sm text-destructive">تعذّر إرسال الطلب، حاول مرة أخرى أو راسلنا على واتساب.</p>
          ) : null}
          <div className="mt-6 text-center">
            <button type="submit" disabled={m.isPending} className="inline-flex min-w-[134px] items-center justify-center gap-2 rounded-full bg-primary px-10 py-3 text-sm font-bold text-primary-foreground transition hover:bg-primary/90 disabled:opacity-70">
              {m.isPending && <Loader2 className="size-4 animate-spin" />}
              احجز الآن
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
