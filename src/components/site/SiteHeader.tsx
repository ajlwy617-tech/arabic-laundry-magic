import { Link } from "@tanstack/react-router";
import { ChevronDown, Menu, X } from "lucide-react";
import { useState } from "react";
import { homeServices, laundryServices, type Service } from "@/lib/services";
import { Logo } from "./Logo";

const linkCls = "text-sm font-medium text-primary transition-colors hover:text-brand";

function Dropdown({ label, items }: { label: string; items: Service[] }) {
  return (
    <div className="group relative">
      <button type="button" className={`${linkCls} flex items-center gap-1 py-6`} aria-haspopup="true">
        {label}
        <ChevronDown className="size-4 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" />
      </button>
      <div className="invisible absolute top-full right-0 z-50 w-56 translate-y-2 rounded-lg border bg-card p-2 opacity-0 shadow-float transition-all group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
        {items.map((s) => (
          <Link
            key={s.slug}
            to="/services/$slug"
            params={{ slug: s.slug }}
            className="block rounded-md px-3 py-2 text-sm text-primary transition-colors hover:bg-sky-tint hover:text-brand"
          >
            {s.name}
          </Link>
        ))}
      </div>
    </div>
  );
}

function LangToggle() {
  return (
    <div className="flex items-center rounded-full border bg-card p-0.5 text-xs font-bold" role="group" aria-label="اللغة">
      <span className="rounded-full bg-primary px-3 py-1.5 text-primary-foreground">عربي</span>
      <span className="px-3 py-1.5 text-primary" title="النسخة الإنجليزية قريباً">EN</span>
    </div>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [sub, setSub] = useState<string | null>(null);
  const close = () => setOpen(false);
  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-[1280px] items-center justify-between gap-4 px-5">
        <Logo />
        <nav className="hidden items-center gap-6 lg:flex" aria-label="القائمة الرئيسية">
          <Link to="/" className={linkCls} activeOptions={{ exact: true }} activeProps={{ className: "text-brand" }}>الرئيسية</Link>
          <Dropdown label="الغسيل" items={laundryServices} />
          <Dropdown label="العناية المنزلية" items={homeServices} />
          <Link to="/pricing" className={linkCls} activeProps={{ className: "text-brand" }}>الأسعار</Link>
          <Link to="/branches" className={linkCls} activeProps={{ className: "text-brand" }}>الفروع</Link>
          <Link to="/contact-us" className={linkCls} activeProps={{ className: "text-brand" }}>تواصل معنا</Link>
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <LangToggle />
          <Link to="/" hash="book" className="rounded-full border-2 border-primary px-5 py-2.5 text-sm font-bold text-primary transition-colors hover:bg-primary hover:text-primary-foreground">
            احجز أونلاين
          </Link>
        </div>
        <button type="button" className="rounded-md p-2 text-primary lg:hidden" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}>
          {open ? <X className="size-7" /> : <Menu className="size-7" />}
        </button>
      </div>
      {open && (
        <div className="max-h-[calc(100vh-5rem)] overflow-y-auto border-t bg-background px-5 pb-6 lg:hidden">
          <nav className="flex flex-col py-2" aria-label="قائمة الجوال">
            <Link to="/" onClick={close} className="border-b py-3 font-medium text-primary">الرئيسية</Link>
            {[{ k: "laundry", label: "الغسيل", items: laundryServices }, { k: "home", label: "العناية المنزلية", items: homeServices }].map((g) => (
              <div key={g.k} className="border-b">
                <button type="button" onClick={() => setSub(sub === g.k ? null : g.k)} aria-expanded={sub === g.k} className="flex w-full items-center justify-between py-3 font-medium text-primary">
                  {g.label}
                  <ChevronDown className={`size-4 transition-transform ${sub === g.k ? "rotate-180" : ""}`} />
                </button>
                {sub === g.k && (
                  <div className="flex flex-col pb-2 pr-4">
                    {g.items.map((s) => (
                      <Link key={s.slug} to="/services/$slug" params={{ slug: s.slug }} onClick={close} className="py-2 text-sm text-muted-foreground hover:text-brand">{s.name}</Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <Link to="/pricing" onClick={close} className="border-b py-3 font-medium text-primary">الأسعار</Link>
            <Link to="/branches" onClick={close} className="border-b py-3 font-medium text-primary">الفروع</Link>
            <Link to="/contact-us" onClick={close} className="border-b py-3 font-medium text-primary">تواصل معنا</Link>
          </nav>
          <div className="mt-4 flex items-center justify-between gap-3">
            <LangToggle />
            <Link to="/" hash="book" onClick={close} className="rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-primary-foreground">احجز أونلاين</Link>
          </div>
        </div>
      )}
    </header>
  );
}
