import { Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";
import { img } from "@/lib/assets";

const alts = ["سيارة توصيل المصبغة الحديثة", "ملابس مكوية جاهزة للتوصيل", "عناية احترافية بالغسيل والتنظيف الجاف", "غسيل نظيف ومطوي بعناية"];

export function HeroSlider() {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);
  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setI((v) => (v + 1) % img.heroSlides.length), 5000);
    return () => clearInterval(t);
  }, [playing]);
  return (
    <div className="absolute inset-0">
      {img.heroSlides.map((src, n) => (
        <img
          key={src}
          src={src}
          alt={alts[n] ?? ""}
          {...(n === 0 ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
          className={`absolute inset-0 size-full object-cover transition-opacity duration-1000 ${n === i ? "opacity-100" : "opacity-0"}`}
        />
      ))}
      <div className="absolute inset-0 bg-hero-overlay" />
      <div className="absolute bottom-32 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2">
        {img.heroSlides.map((src, n) => (
          <button key={src} type="button" onClick={() => setI(n)} aria-label={`الشريحة ${n + 1}`} className={`h-2 rounded-full bg-primary-foreground transition-all ${n === i ? "w-8" : "w-2 opacity-50"}`} />
        ))}
        <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? "إيقاف التبديل التلقائي" : "تشغيل التبديل التلقائي"} className="mr-2 grid size-7 place-items-center rounded-full bg-primary-foreground/20 text-primary-foreground">
          {playing ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
        </button>
      </div>
    </div>
  );
}
