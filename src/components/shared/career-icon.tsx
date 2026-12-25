import {
  Brain,
  BriefcaseBusiness,
  Building2,
  Globe,
  GraduationCap,
  Handshake,
} from "lucide-react";
import type { CareerSectionDefinition } from "@/lib/career-framework";

export function CareerSectionIcon({
  name,
  className,
}: {
  name: CareerSectionDefinition["icon"];
  className?: string;
}) {
  switch (name) {
    case "BriefcaseBusiness":
      return <BriefcaseBusiness className={className} />;
    case "Brain":
      return <Brain className={className} />;
    case "Building2":
      return <Building2 className={className} />;
    case "Handshake":
      return <Handshake className={className} />;
    case "Globe":
      return <Globe className={className} />;
    case "GraduationCap":
      return <GraduationCap className={className} />;
  }
}
