import { memo, type ButtonHTMLAttributes } from "react";
import { cn } from "@/utils/cn";
import { BUTTON_BASE, BUTTON_SIZES, BUTTON_VARIANTS } from "./buttonStyles";
import type { ButtonSize, ButtonVariant } from "@/types/ui";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export const Button = memo(function Button({
  variant = "secondary",
  size = "md",
  type = "button",
  className,
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(BUTTON_BASE, BUTTON_SIZES[size], BUTTON_VARIANTS[variant], className)}
      {...rest}
    />
  );
});
