import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { EMAIL, PHONE_DISPLAY, waLink } from "@/lib/contact-info";
import { homeServices, laundryServices } from "@/lib/services";
import { Logo } from "./Logo";

const fl = "text-sm text-primary-foreground/80 transition-colors hover:text-brand";

export function SiteFooter() {
  const year = 2026;
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-[1280px] gap-10 px-5 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo className="h-10" />
          <p className="mt-4 max-w-xs text-sm leading-7 text-primary-foreground/80">
            نخدم المملكة العربية السعودية منذ 1973 بغسيل فاخر وتنظيف جاف واستلام وتوصيل مجاني.
          </p>
        </div>
        <div>
          <h3 className="mb-4 font-bold">الغسيل</h3>
          <ul className="space-y-2.5">
            {laundryServices.map((s) => (
              <li key={s.slug}><Link to="/services/$slug" params={{ slug: s.slug }} className={fl}>{s.name}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-4 font-bold">العناية المنزلية</h3>
          <ul className="space-y-2.5">
            {homeServices.map((s) => (
              <li key={s.slug}><Link to="/services/$slug" params={{ slug: s.slug }} className={fl}>{s.name}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-4 font-bold">تواصل معنا</h3>
          <ul className="space-y-3">
            <li><a href={waLink()} target="_blank" rel="noreferrer" className={`${fl} flex items-center gap-2`}><Phone className="size-4 shrink-0" /><span dir="ltr">{PHONE_DISPLAY}</span></a></li>
            <li><a href={`mailto:${EMAIL}`} className={`${fl} flex items-center gap-2`}><Mail className="size-4 shrink-0" />{EMAIL}</a></li>
            <li className="flex items-center gap-2 text-sm text-primary-foreground/80"><MapPin className="size-4 shrink-0" />الرياض، جدة، الدمام، الخبر، مكة</li>
            <li className="text-sm"><Link to="/contact-us" className={fl}>تواصل معنا</Link> · <Link to="/pricing" className={fl}>الأسعار</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10 py-5 text-center text-xs text-primary-foreground/70">
        © {year} المصبغة الحديثة. جميع الحقوق محفوظة.
      </div>
    </footer>
  );
}
