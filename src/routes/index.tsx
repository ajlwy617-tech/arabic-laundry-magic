import { createFileRoute, Link } from "@tanstack/react-router";
import { BookingForm } from "@/components/site/BookingForm";
import { HeroSlider } from "@/components/site/HeroSlider";
import { Reveal } from "@/components/site/Reveal";
import { ArrowLink, btnOutline, btnPrimary, CtaBand, FeatureCard, HowItWorks, PricingCards, SectionTitle, ServiceCard } from "@/components/site/Sections";
import { waLink } from "@/lib/contact-info";
import { getService, homeServices, type Feature } from "@/lib/services";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "المصبغة الحديثة | أفضل خدمات الغسيل والتنظيف الجاف في الرياض" },
      { name: "description", content: "غسيل فاخر وتنظيف جاف مع استلام وتوصيل مجاني في الرياض وجدة والدمام والخبر ومكة منذ 1973." },
      { property: "og:title", content: "المصبغة الحديثة | خدمات الغسيل في الرياض" },
      { property: "og:description", content: "غسيل فاخر وتنظيف جاف مع استلام وتوصيل مجاني." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const why: Feature[] = [
  { icon: "award", title: "خدمة موثوقة", text: "نخدمكم بفخر منذ 1973" },
  { icon: "star", title: "جودة فاخرة", text: "منتجات عناية مثالية بالأقمشة" },
  { icon: "heart", title: "الراحة", text: "حلول ميسّرة لكل احتياجاتك" },
  { icon: "droplets", title: "النظافة", text: "معايير رائدة للنظافة والسلامة" },
  { icon: "sparkles", title: "التقنية", text: "حلول مؤتمتة بالكامل وكفاءة عالية" },
  { icon: "truck", title: "استلام وتوصيل", text: "استلام وتوصيل مجاني للطلبات فوق 100 ريال" },
];

const laundryCards: [string, string][] = [
  ["dry-cleaning", "منعشة ومعتنى بها وجاهزة للارتداء"],
  ["special-services", "عناية إضافية لمقتنياتك الثمينة"],
  ["premium-laundry", "غسيل VIP بتشطيب مثالي"],
  ["steam-pressing", "تشطيب أنيق لكل زي"],
];
const laundryNames: Record<string, string> = { "premium-laundry": "غسيل فاخر", "steam-pressing": "كي بالبخار" };

function Index() {
  return (
    <>
      <section className="relative flex min-h-[640px] items-center justify-center overflow-hidden pb-32 pt-16 sm:min-h-[840px]">
        <HeroSlider />
        <div className="relative z-10 mx-auto max-w-3xl animate-fade-up px-5 text-center text-primary-foreground">
          <p className="mb-4 text-sm">المصبغة الحديثة</p>
          <h1 className="text-4xl font-bold leading-tight sm:text-6xl sm:leading-[1.3]">أكثر من 50 عاماً في تقديم أفضل خدمات الغسيل في الرياض</h1>
          <p className="mt-6 text-lg text-primary-foreground/90">غسيل فاخر وتنظيف جاف مع استلام وتوصيل مجاني في الرياض وخارجها.</p>
        </div>
      </section>
      <div className="px-5">
        <BookingForm title="استلام وتوصيل مجاني في الوقت المناسب لك" />
      </div>

      <section className="mt-16 bg-sky-tint py-20">
        <div className="mx-auto grid max-w-[1280px] gap-10 px-5 lg:grid-cols-[2fr_3fr] lg:items-start">
          <Reveal>
            <h2 className="text-3xl font-bold leading-snug text-primary sm:text-4xl">لماذا تختارنا لغسيل الملابس في الرياض والمدن الأخرى؟</h2>
            <p className="mt-4 leading-7 text-muted-foreground">نسعى لرضا عملائنا الكامل، وندعوك لاكتشاف جودة أعلى وراحة وموثوقية أكبر.</p>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {why.map((f, i) => <FeatureCard key={f.title} f={f} delay={i * 80} />)}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-[1280px] px-5">
          <SectionTitle title="خدمات الغسيل" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {laundryCards.map(([slug, short], i) => {
              const s = getService(slug);
              return s ? <ServiceCard key={slug} s={{ ...s, name: laundryNames[slug] ?? s.name }} short={short} delay={i * 80} /> : null;
            })}
          </div>
        </div>
      </section>

      <HowItWorks
        title="كيف تعمل خدمة الغسيل لدينا في الرياض؟"
        steps={[
          { icon: "clipboard", title: "قدّم طلبك", text: "نستلم ونغسل ونوصل" },
          { icon: "truck", title: "استلام وتوصيل مجاني", text: "راحة تامة حتى باب منزلك" },
          { icon: "clock", title: "خدمة سريعة خلال 24 ساعة", text: "حل سريع للجداول المزدحمة" },
        ]}
      />

      <section className="py-20">
        <div className="mx-auto max-w-[1280px] px-5">
          <SectionTitle title="أسعار بسيطة" sub="عبّئ أكياس الغسيل بالخدمات التي تحتاجها" />
          <PricingCards />
          <Reveal className="mt-14 text-center">
            <p className="text-lg text-primary">قيمة أكبر مع أسعار خاصة لكل قطعة في منزلك</p>
            <div className="mt-5 flex flex-wrap justify-center gap-4">
              <Link to="/pricing" className={btnOutline}>عرض الأسعار كاملة</Link>
              <a href={waLink("مرحباً، أريد الاطلاع على قائمة الأسعار الكاملة.")} target="_blank" rel="noreferrer" className={btnPrimary}>عرض قائمة الأسعار</a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-sky-tint py-20">
        <div className="mx-auto max-w-[1280px] px-5">
          <SectionTitle title="خدمات العناية المنزلية" sub="تنظيف الكنب والسجاد والمراتب والستائر والمفروشات لمنازل أنظف في أنحاء السعودية." />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {homeServices.filter((s) => s.slug !== "linen-care").map((s, i) => <ServiceCard key={s.slug} s={s} delay={i * 80} />)}
          </div>
          <div className="mt-10 text-center">
            <Link to="/services/$slug" params={{ slug: "linen-care" }} className="text-sm font-bold text-primary hover:text-brand">
              <ArrowLink>شاهد أيضاً العناية بالمفروشات</ArrowLink>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 text-center">
        <Reveal className="mx-auto max-w-4xl px-5">
          <h2 className="text-3xl font-bold leading-snug text-primary sm:text-4xl">اعتمد على أفضل غسيل ملابس في الرياض وجدة والدمام والمدن الأخرى</h2>
          <p className="mt-5 leading-7 text-muted-foreground">نركز على جودة عالية وخدمة عملاء مميزة، وتتميز مغسلتنا في الرياض والخبر وجدة والدمام بالالتزام بالتميز.</p>
          <Link to="/branches" className={`${btnOutline} mt-8`}>عرض الفروع</Link>
        </Reveal>
      </section>

      <CtaBand title="لديك أسئلة؟" sub="تواصل معنا">
        <Link to="/contact-us" className={btnPrimary}>تواصل معنا</Link>
      </CtaBand>
    </>
  );
}
