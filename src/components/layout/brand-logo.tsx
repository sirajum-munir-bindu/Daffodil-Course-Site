import Image from "next/image";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  className?: string;
  inverted?: boolean;
  compact?: boolean;
}

export function BrandLogo({ className, inverted = false, compact = false }: BrandLogoProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center select-none",
        inverted && "rounded-xl bg-white px-3 py-1.5 shadow-xs",
        className
      )}
    >
      <Image
        src="/images/skill-jobs-logo.webp"
        alt="Skill Jobs"
        width={2000}
        height={583}
        priority
        className={cn(
          "w-auto object-contain",
          compact ? "h-7" : inverted ? "h-8" : "h-9"
        )}
      />
    </span>
  );
}
