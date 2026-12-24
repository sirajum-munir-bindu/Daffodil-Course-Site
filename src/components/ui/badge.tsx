import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors",
  {
    variants: {
      variant: {
        default: "bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-700/10",
        secondary: "bg-slate-100 text-slate-700",
        success: "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/15",
        warning: "bg-amber-50 text-amber-800 ring-1 ring-inset ring-amber-600/20",
        destructive: "bg-red-50 text-red-700 ring-1 ring-inset ring-red-600/15",
        outline: "border border-slate-200 text-slate-700 bg-white",
        dark: "bg-slate-900 text-white",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
