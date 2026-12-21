import { memo, type InputHTMLAttributes } from "react";
import { cn } from "@/utils/cn";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  invalid?: boolean;
}

export const Input = memo(function Input({ invalid, className, ...rest }: InputProps) {
  return (
    <input
      aria-invalid={invalid || undefined}
      className={cn(
        "border-ink bg-bg-soft text-ink placeholder:text-mute h-14 w-full border-2 px-4 text-base",
        "focus-visible:ring-accent focus-visible:ring-2 focus-visible:outline-none",
        invalid && "border-warn",
        className,
      )}
      {...rest}
    />
  );
});
