import { memo, type AnchorHTMLAttributes } from "react";
import { cn } from "@/utils/cn";
import { BUTTON_BASE, BUTTON_SIZES, BUTTON_VARIANTS } from "./buttonStyles";
import type { ButtonSize, ButtonVariant } from "@/types/ui";

export interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
}

/** An anchor that looks like a button. Use for navigation, Button for actions. */
export const ButtonLink = memo(function ButtonLink({
  variant = "secondary",
  size = "md",
  className,
  ...rest
}: ButtonLinkProps) {
  return (
    <a
      className={cn(BUTTON_BASE, BUTTON_SIZES[size], BUTTON_VARIANTS[variant], className)}
      {...rest}
    />
  );
});
