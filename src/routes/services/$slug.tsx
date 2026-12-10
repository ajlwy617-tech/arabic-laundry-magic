import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { BookingForm } from "@/components/site/BookingForm";
import { Reveal } from "@/components/site/Reveal";
import { btnPrimary, CtaBand, FeatureCard, HowItWorks, SectionTitle, ServiceCard } from "@/components/site/Sections";
import { waLink } from "@/lib/contact-info";
import { getService } from "@/lib/services";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = getService(params.slug);
    if (!service) throw notFound();
    return { service };
  },
  head: ({ loaderData }) => {
    const s = loaderData?.service;
    if (!s) return { meta: [{ title: "الخدمة غير موجودة | المصبغة الحديثة" }, { name: "robots", content: "noindex" }] };
    return {
      meta: [
        { title: `${s.name} | المصبغة الحديثة` },
        { name: "description", content: s.whyText },
        { property: "og:title", content: `${s.name} | المصبغة الحديثة` },
        { property: "og:description", content: s.heroTitle },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ServicePage,
  errorComponent: () => <div className="py-32 text-center text-primary">تعذّر تحميل الصفحة.</div>,
  notFoundComponent: () => (
    <div className="py-32 text-center">
      <h1 className="text-3xl font-bold text-primary">الخدمة غير موجودة</h1>
      <Link to="/" className="mt-6 inline-block font-bold text-brand underline">العودة للرئيسية</Link>
    </div>
  ),
});

function ServicePage() {
  const { service: s } = Route.useLoaderData();
  const related = s.related.map(getService).filter((x) => x !== undefined);
  const book = waLink(`مرحباً، أرغب بحجز: ${s.name}`);
  return (
    <>
      <section className="relative flex min-h-[560px] items-center overflow-hidden pb-32 sm:min-h-[1040px]">
        <img src={s.image} alt={s.name} fetchPriority="high" className="absolute inset-0 size-full object-cover" />
        <div className="absolute inset-0 bg-hero-overlay opacity-80" />
        <div className="relative z-10 mx-auto w-full max-w-[1280px] animate-fade-up px-5 text-primary-foreground">
          <p className="mb-4 text-sm">{s.eyebrow}</p>
          <h1 className="max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">{s.heroTitle}</h1>
        </div>
      </section>
      <div className="px-5">
        <BookingForm title={s.formTitle} service={s.name} />
      </div>

      <section className="mt-16 bg-sky-tint py-20">
        <div className="mx-auto max-w-[1280px] px-5">
          <SectionTitle title={s.whyTitle} sub={s.whyText} />
          <div className="grid gap-6 md:grid-cols-3">
            {s.features.map((f, i) => <FeatureCard key={f.title} f={f} delay={i * 100} />)}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto grid max-w-[1280px] items-center gap-12 px-5 lg:grid-cols-2">
          <Reveal>
            <img src={s.image} alt={s.name} loading="lazy" className="aspect-[4/3] w-full rounded-2xl object-cover shadow-float" />
          </Reveal>
          <Reveal delay={100}>
            <h2 className="text-3xl font-bold leading-snug text-primary">{s.bodyTitle}</h2>
            {s.paragraphs.map((p) => <p key={p} className="mt-4 leading-8 text-muted-foreground">{p}</p>)}
            {s.bullets && (
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {s.bullets.map((b) => <li key={b} className="flex items-center gap-2 font-medium text-primary"><Check className="size-5 text-brand" />{b}</li>)}
              </ul>
            )}
            <a href={book} target="_blank" rel="noreferrer" className={`${btnPrimary} mt-8`}>احجز الآن</a>
          </Reveal>
        </div>
      </section>

      <HowItWorks title={s.group === "home" ? "كيف تعمل الخدمة" : "كيف تعمل الخدمة؟"} steps={s.steps} />

      <section className="py-20">
        <div className="mx-auto max-w-[1280px] px-5">
          <SectionTitle title="خدماتنا" sub="اكتشف المزيد مما نقدمه" />
          <div className={`grid gap-6 sm:grid-cols-2 ${related.length > 3 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
            {related.map((r, i) => <ServiceCard key={r.slug} s={r} delay={i * 80} />)}
          </div>
        </div>
      </section>

      {s.extra?.map((x, i) => (
        <section key={x.title} className={i % 2 === 0 ? "bg-sky-tint py-20" : "py-20"}>
          <Reveal className="mx-auto max-w-3xl px-5 text-center">
            <h2 className="text-3xl font-bold text-primary">{x.title}</h2>
            {x.paragraphs.map((p) => <p key={p} className="mt-4 leading-8 text-muted-foreground">{p}</p>)}
            <a href={book} target="_blank" rel="noreferrer" className={`${btnPrimary} mt-8`}>احجز الآن</a>
          </Reveal>
        </section>
      ))}

      <CtaBand title="انضم إلى عائلة المصبغة الحديثة" sub="انضم إلى آلاف العملاء الراضين الذين يثقون بنا في الرياض وجدة والدمام والخبر. تواصل معنا اليوم واكتشف لماذا نحن الخيار المفضل.">
        <a href={book} target="_blank" rel="noreferrer" className={btnPrimary}>احجز الآن</a>
      </CtaBand>
    </>
  );
}
