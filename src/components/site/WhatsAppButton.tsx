import { MessageCircle } from "lucide-react";
import { waLink } from "@/lib/contact-info";

export function WhatsAppButton() {
  return (
    <a
      href={waLink("مرحباً، أرغب بحجز استلام ملابس.")}
      target="_blank"
      rel="noreferrer"
      aria-label="راسلنا على واتساب"
      className="fixed bottom-5 left-5 z-40 grid size-14 place-items-center rounded-full bg-brand text-brand-foreground shadow-float transition-transform hover:scale-110"
    >
      <MessageCircle className="size-7" />
    </a>
  );
}
