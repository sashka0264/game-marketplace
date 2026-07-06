import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "muted";
type Size = "sm" | "md";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-brand-cta font-medium text-white shadow-cta",
  secondary:
    "border border-line bg-white font-semibold text-ink hover:bg-surface-muted",
  muted:
    "border border-line bg-white font-medium text-ink-500 hover:bg-surface-muted hover:text-ink",
};

const sizeClasses: Record<Size, string> = {
  sm: "h-9 rounded-[10px] px-4 text-[13.5px]",
  md: "h-11 rounded-[12px] px-4 text-[14px]",
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "primary", size = "sm", className, type = "button", ...rest },
  ref
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cn(
        "transition-colors",
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      {...rest}
    />
  );
});

export default Button;