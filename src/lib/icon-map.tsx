import {
  Compass,
  Cloud,
  Sparkles,
  Database,
  Code2,
  Users,
  Rocket,
  HeartPulse,
  ShoppingBag,
  ShieldCheck,
  Landmark,
  Factory,
  Building2,
  Clapperboard,
  GraduationCap,
  Truck,
  Gauge,
  BadgeCheck,
  Globe2,
  type LucideIcon,
} from "lucide-react";

export const iconMap: Record<string, LucideIcon> = {
  Compass,
  Cloud,
  Sparkles,
  Database,
  Code2,
  Users,
  Rocket,
  HeartPulse,
  ShoppingBag,
  ShieldCheck,
  Landmark,
  Factory,
  Building2,
  Clapperboard,
  GraduationCap,
  Truck,
  Gauge,
  BadgeCheck,
  Globe2,
};

export function getIcon(name: string): LucideIcon {
  return iconMap[name] ?? Compass;
}