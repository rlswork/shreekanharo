import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium tracking-tight transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground hover:bg-primary/90 hover:-translate-y-[1px] shadow-[0_8px_24px_-12px_var(--primary)]",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline:
          "border border-white/15 bg-white/5 text-foreground backdrop-blur hover:bg-white/10 hover:border-white/25",
        secondary: "bg-white/5 text-foreground hover:bg-white/10",
        ghost: "hover:bg-white/5 hover:text-foreground",
        link: "text-primary underline-offset-4 hover:underline rounded-none",
        hero:
          "bg-primary text-primary-foreground hover:bg-primary/90 hover:-translate-y-[1px] shadow-[0_10px_40px_-10px_var(--primary)]",
        heroOutline:
          "border border-white/20 bg-white/5 text-foreground hover:bg-white/10 hover:border-white/40 backdrop-blur",
        whatsapp:
          "relative bg-[linear-gradient(135deg,#25D366_0%,#128C7E_100%)] text-white border border-[#25D366]/40 shadow-[0_0_0_1px_rgba(37,211,102,0.25),0_8px_24px_-6px_rgba(37,211,102,0.55),0_0_36px_-6px_rgba(37,211,102,0.45)] hover:-translate-y-[1px] hover:shadow-[0_0_0_1px_rgba(37,211,102,0.45),0_14px_36px_-8px_rgba(37,211,102,0.75),0_0_60px_-6px_rgba(37,211,102,0.6)] hover:brightness-[1.05] active:translate-y-0",
      },
      size: {
        default: "h-10 px-5 py-2",
        sm: "h-8 px-4 text-xs",
        lg: "h-12 px-7 text-[15px]",
        xl: "h-14 px-9 text-base",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
