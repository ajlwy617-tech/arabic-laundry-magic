import { createFileRoute, Link } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { btnPrimary, CtaBand } from "@/components/site/Sections";
import { waLink } from "@/lib/contact-info";

export const Route = createFileRoute("/branches")({
  head: () => ({
    meta: [
      { title: "فروعنا | المصبغة الحديثة" },
      { name: "description", content: "فروع المصبغة الحديثة في الرياض وجدة والدمام والخبر ومكة مع استلام وتوصيل." },
      { property: "og:title", content: "فروعنا | المصبغة الحديثة" },
      { property: "og:description", content: "اعتمد على المصبغة الحديثة في الرياض وجدة والدمام والخبر ومكة." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Branches,
});

const branches = [
  { city: "الرياض", text: "تغطية كاملة لخدمات الغسيل والتنظيف الجاف والعناية المنزلية في العاصمة." },
  { city: "جدة", text: "استلام وتوصيل لخدمات الغسيل وتنظيف المفروشات على ساحل البحر الأحمر." },
  { city: "الدمام", text: "عناية موثوقة بالملابس وخدمات منزلية للمنطقة الشرقية." },
  { city: "الخبر", text: "خدمة مريحة للمنازل والشركات في أنحاء الخبر." },
  { city: "مكة", text: "دعم غسيل موثوق للسكان وشركاء الضيافة." },
];

function Branches() {
  return (
    <>
      <PageHero title="فروعنا" sub="اعتمد على المصبغة الحديثة في الرياض وجدة والدمام والخبر ومكة." />
      <section className="py-20">
        <div className="mx-auto grid max-w-[1280px] gap-6 px-5 sm:grid-cols-2 lg:grid-cols-3">
          {branches.map((b, i) => (
            <Reveal key={b.city} delay={i * 80}>
              <div className="flex h-full flex-col rounded-xl bg-card p-8 shadow-card transition hover:-translate-y-1 hover:shadow-float">
                <MapPin className="mb-4 size-9 text-brand" strokeWidth={1.6} />
                <h2 className="text-2xl font-bold text-primary">{b.city}</h2>
                <p className="mt-3 flex-1 leading-7 text-muted-foreground">{b.text}</p>
                <a href={waLink(`مرحباً، أرغب بالحجز في ${b.city}`)} target="_blank" rel="noreferrer" className={`${btnPrimary} mt-6`}>احجز في {b.city}</a>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand title="لديك أسئلة؟" sub="تواصل معنا">
        <Link to="/contact-us" className={btnPrimary}>تواصل معنا</Link>
      </CtaBand>
    </>
  );
}
