import { Link } from "@tanstack/react-router";
import { ArrowLeft, Check } from "lucide-react";
import type { ReactNode } from "react";
import { waLink } from "@/lib/contact-info";
import { plans, type Feature, type Service } from "@/lib/services";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";

export const btnPrimary = "inline-flex items-center justify-center rounded-full bg-primary px-8 py-3 text-sm font-bold text-primary-foreground transition hover:bg-primary/90 hover:-translate-y-0.5";
export const btnOutline = "inline-flex items-center justify-center rounded-full border-2 border-primary px-8 py-2.5 text-sm font-bold text-primary transition hover:bg-primary hover:text-primary-foreground";

export function SectionTitle({ title, sub }: { title: string; sub?: string }) {
  return (
    <Reveal className="mx-auto mb-12 max-w-3xl text-center">
      <h2 className="text-3xl font-bold text-primary sm:text-4xl">{title}</h2>
      {sub && <p className="mt-4 leading-7 text-muted-foreground">{sub}</p>}
    </Reveal>
  );
}

export function FeatureCard({ f, delay = 0 }: { f: Feature; delay?: number }) {
  return (
    <Reveal delay={delay}>
      <div className="h-full rounded-xl bg-card p-7 text-center shadow-card transition hover:-translate-y-1 hover:shadow-float">
        <Icon name={f.icon} className="mx-auto mb-5 size-9 text-brand" />
        <h3 className="mb-2 text-lg font-bold text-primary">{f.title}</h3>
        <p className="text-sm leading-6 text-muted-foreground">{f.text}</p>
      </div>
    </Reveal>
  );
}

export function ServiceCard({ s, delay = 0, short }: { s: Service; delay?: number; short?: string }) {
  return (
    <Reveal delay={delay}>
      <Link to="/services/$slug" params={{ slug: s.slug }} className="group block h-full overflow-hidden rounded-xl bg-card shadow-card transition hover:-translate-y-1 hover:shadow-float">
        <div className="aspect-[292/208] overflow-hidden">
          <img src={s.image} alt={s.name} loading="lazy" width={584} height={416} className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
        </div>
        <div className="p-6">
          <h3 className="text-lg font-bold text-primary group-hover:text-brand">{s.name}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{short ?? s.short}</p>
        </div>
      </Link>
    </Reveal>
  );
}

export function HowItWorks({ title, steps }: { title: string; steps: Feature[] }) {
  return (
    <section className="bg-sky-soft py-20">
      <div className="mx-auto max-w-[1280px] px-5">
        <SectionTitle title={title} />
        <p className="-mt-8 mb-12 text-center text-primary/80">احجز عبر الموقع أو اتصل / راسلنا على واتساب</p>
        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((f, i) => <FeatureCard key={f.title} f={f} delay={i * 100} />)}
        </div>
      </div>
    </section>
  );
}

export function PricingCards() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {plans.map((p, i) => (
        <Reveal key={p.name} delay={i * 100}>
          <div className="flex h-full flex-col rounded-2xl border bg-card p-8 transition hover:shadow-float">
            <h3 className="text-2xl font-bold text-primary">{p.name}</h3>
            <p className="mt-4 text-4xl font-extrabold text-brand" dir="ltr" style={{ textAlign: "right" }}>{p.price}</p>
            <p className="mt-1 text-sm text-muted-foreground">{p.unit}</p>
            <ul className="mt-8 flex-1 space-y-3">
              {p.items.map((it) => (
                <li key={it} className="flex gap-2 text-sm text-muted-foreground"><Check className="mt-0.5 size-4 shrink-0 text-brand" />{it}</li>
              ))}
            </ul>
            <a href={waLink(`مرحباً، أرغب بطلب: ${p.name}`)} target="_blank" rel="noreferrer" className={`${btnPrimary} mt-8 w-full`}>اطلب الآن</a>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export function CtaBand({ title, sub, children }: { title: string; sub: string; children: ReactNode }) {
  return (
    <section className="bg-sky-soft py-20 text-center">
      <Reveal className="mx-auto max-w-3xl px-5">
        <h2 className="text-3xl font-bold text-primary sm:text-4xl">{title}</h2>
        <p className="mt-3 text-lg text-primary/70">{sub}</p>
        <div className="mt-8">{children}</div>
      </Reveal>
    </section>
  );
}

export function ArrowLink({ children }: { children: ReactNode }) {
  return <span className="inline-flex items-center gap-1">{children}<ArrowLeft className="size-4" /></span>;
}
