import { createFileRoute } from "@tanstack/react-router";
import { ContactForm } from "@/components/site/ContactForm";
import { PageHero } from "@/components/site/PageHero";
import { EMAIL, PHONE_DISPLAY, waLink } from "@/lib/contact-info";

export const Route = createFileRoute("/contact-us")({
  head: () => ({
    meta: [
      { title: "تواصل معنا | المصبغة الحديثة" },
      { name: "description", content: "تواصل مع المصبغة الحديثة: ساعات العمل، البريد الإلكتروني، الجوال، ونموذج التواصل." },
      { property: "og:title", content: "تواصل معنا | المصبغة الحديثة" },
      { property: "og:description", content: "لديك أسئلة؟ تواصل معنا." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

function Contact() {
  return (
    <>
      <PageHero title="لديك أسئلة؟" sub="تواصل معنا" />
      <section className="py-20">
        <div className="mx-auto grid max-w-[984px] gap-10 px-5 md:grid-cols-2">
          <ContactForm />
          <aside className="rounded-xl bg-sky-tint p-8">
            <h2 className="text-xl font-bold text-primary">ساعات العمل</h2>
            <dl className="mt-5 space-y-4 text-sm">
              <div><dt className="font-bold text-primary">السبت – الخميس</dt><dd className="text-muted-foreground">8 ص – 11 م</dd></div>
              <div><dt className="font-bold text-primary">الجمعة</dt><dd className="text-muted-foreground">3 م – 11 م</dd></div>
            </dl>
            <h2 className="mt-10 text-xl font-bold text-primary">التواصل</h2>
            <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
              <li><a href={`mailto:${EMAIL}`} className="hover:text-brand">{EMAIL}</a></li>
              <li><a href={waLink()} target="_blank" rel="noreferrer" dir="ltr" className="hover:text-brand">{PHONE_DISPLAY}</a></li>
              <li className="pt-2">الرياض، جدة، الدمام، الخبر، مكة</li>
            </ul>
          </aside>
        </div>
      </section>
    </>
  );
}
