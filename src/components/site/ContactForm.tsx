import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Loader2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { CITIES } from "@/lib/contact-info";
import { submitContact } from "@/lib/forms.functions";
import { contactSchema, formText } from "@/lib/forms.schema";
import { inputCls } from "./BookingForm";

export function ContactForm() {
  const save = useServerFn(submitContact);
  const m = useMutation({ mutationFn: save });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const get = (k: string) => formText(fd, k);
    const phone = get("phone").trim();
    const message = get("message").trim();
    const parsed = contactSchema.safeParse({
      firstName: get("firstName"), lastName: get("lastName"), email: get("email"), city: get("city"),
      ...(phone ? { phone } : {}), ...(message ? { message } : {}),
    });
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

  const err = (k: string) => (errors[k] ? <p className="mt-1 text-xs text-destructive">{errors[k]}</p> : null);

  if (m.data?.ok) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 rounded-xl border bg-card p-8 text-center shadow-card" role="status">
        <CheckCircle2 className="size-12 text-brand" />
        <p className="text-lg font-bold text-primary">شكراً لتواصلك معنا!</p>
        <p className="text-sm text-muted-foreground">استلمنا رسالتك وسنرد عليك في أقرب وقت.</p>
        <button type="button" onClick={() => m.reset()} className="mt-2 text-sm font-bold text-primary underline">إرسال رسالة أخرى</button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-xl border bg-card p-8 shadow-card">
      <div className="grid gap-4 sm:grid-cols-2">
        <div><input name="firstName" placeholder="الاسم الأول" aria-label="الاسم الأول" className={inputCls} />{err("firstName")}</div>
        <div><input name="lastName" placeholder="اسم العائلة" aria-label="اسم العائلة" className={inputCls} />{err("lastName")}</div>
        <div><input name="email" type="email" placeholder="البريد الإلكتروني" aria-label="البريد الإلكتروني" autoComplete="email" className={inputCls} />{err("email")}</div>
        <div>
          <select name="city" aria-label="اختر المدينة" defaultValue="" className={inputCls}>
            <option value="" disabled>اختر المدينة</option>
            {CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          {err("city")}
        </div>
        <div className="sm:col-span-2"><input name="phone" type="tel" placeholder="الجوال (اختياري)" aria-label="الجوال" autoComplete="tel" className={inputCls} />{err("phone")}</div>
        <div className="sm:col-span-2">
          <textarea name="message" rows={4} placeholder="رسالتك (اختياري)" aria-label="رسالتك" className={`${inputCls} h-auto py-3`} />
          {err("message")}
        </div>
      </div>
      {m.data?.ok === false || m.isError ? <p className="mt-3 text-sm text-destructive">تعذّر الإرسال، حاول مرة أخرى.</p> : null}
      <button type="submit" disabled={m.isPending} className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary py-3.5 text-sm font-bold text-primary-foreground transition hover:bg-primary/90 disabled:opacity-70">
        {m.isPending && <Loader2 className="size-4 animate-spin" />}
        تواصل معنا
      </button>
    </form>
  );
}
