import {
  BarChart3,
  BookOpen,
  Briefcase,
  Cloud,
  Code2,
  Cpu,
  Database,
  Globe,
  GraduationCap,
  Layers,
  Lightbulb,
  Megaphone,
  Palette,
  ShieldCheck,
  Smartphone,
  Video,
  type LucideIcon,
} from "lucide-react";

const ICON_MAP: Record<string, LucideIcon> = {
  Code2,
  Palette,
  BarChart3,
  Megaphone,
  Briefcase,
  Cpu,
  ShieldCheck,
  Cloud,
  Globe,
  Layers,
  Smartphone,
  Video,
  Database,
  BookOpen,
  GraduationCap,
  Lightbulb,
};

export function CategoryIcon({
  name,
  className = "h-5 w-5",
}: {
  name?: string | null;
  className?: string;
}) {
  const Icon = (name && ICON_MAP[name]) || BookOpen;
  return <Icon className={className} />;
}
