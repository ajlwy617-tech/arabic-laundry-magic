import { Link } from "@tanstack/react-router";
import { img } from "@/lib/assets";

export function Logo({ className = "h-10" }: { className?: string }) {
  return (
    <Link to="/" aria-label="المصبغة الحديثة - الرئيسية" className="shrink-0">
      <img src={img.logo} alt="المصبغة الحديثة Modern Laundry" width={354} height={59} className={`${className} w-auto`} />
    </Link>
  );
}
