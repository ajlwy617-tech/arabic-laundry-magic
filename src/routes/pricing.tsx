import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { PricingCards } from "@/components/site/Sections";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "الأسعار | المصبغة الحديثة" },
      { name: "description", content: "أسعار بسيطة وواضحة لغسيل وطي الملابس والكي والعناية المنزلية لدى المصبغة الحديثة." },
      { property: "og:title", content: "الأسعار | المصبغة الحديثة" },
      { property: "og:description", content: "غسيل وطي 65 ريال، كي 50 ريال، عناية منزلية 9 ريال للكيلو." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Pricing,
});

function Pricing() {
  return (
    <>
      <PageHero title="أسعار بسيطة" sub="عبّئ أكياس الغسيل بالخدمات التي تحتاجها" />
      <section className="py-20">
        <div className="mx-auto max-w-[1280px] px-5">
          <PricingCards />
          <p className="mt-12 text-center text-muted-foreground">
            تحتاج تنظيف كنب أو سجاد أو ستائر؟{" "}
            <Link to="/services/$slug" params={{ slug: "sofa-cleaning" }} className="font-bold text-primary underline hover:text-brand">عرض خدمات العناية المنزلية</Link>
          </p>
        </div>
      </section>
    </>
  );
}
