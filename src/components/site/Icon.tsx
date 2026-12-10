import {
  Award, Calendar, Clock, ClipboardList, Droplets, Heart, Home, Leaf, Moon, Palette,
  Shield, ShieldCheck, Shirt, Sparkles, Star, Truck, Wind, Cpu, type LucideIcon,
} from "lucide-react";
import type { IconName } from "@/lib/services";

const map: Record<IconName | "cpu" | "shieldCheck", LucideIcon> = {
  shield: ShieldCheck, sparkles: Sparkles, droplets: Droplets, truck: Truck, clock: Clock,
  clipboard: ClipboardList, leaf: Leaf, heart: Heart, star: Star, calendar: Calendar, wind: Wind,
  shirt: Shirt, home: Home, palette: Palette, moon: Moon, award: Award, cpu: Cpu, shieldCheck: Shield,
};

export function Icon({ name, className }: { name: IconName | "cpu" | "shieldCheck"; className?: string }) {
  const C = map[name];
  return <C aria-hidden="true" className={className} strokeWidth={1.6} />;
}
