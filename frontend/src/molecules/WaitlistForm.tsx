import { memo, type ChangeEvent, type FormEvent } from "react";
import { Button } from "@/atoms/Button";
import { Input } from "@/atoms/Input";

export interface WaitlistFormProps {
  inputId: string;
  errorId: string;
  value: string;
  invalid: boolean;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
}

export const WaitlistForm = memo(function WaitlistForm({
  inputId,
  errorId,
  value,
  invalid,
  onChange,
  onSubmit,
}: WaitlistFormProps) {
  return (
    <form onSubmit={onSubmit} noValidate className="w-full">
      <label htmlFor={inputId} className="text-bg text-sm font-bold">
        Email address
      </label>
      <div className="mt-2 flex flex-col gap-3 sm:flex-row">
        <Input
          id={inputId}
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={value}
          invalid={invalid}
          aria-describedby={invalid ? errorId : undefined}
          onChange={onChange}
        />
        <Button type="submit" variant="primary" size="lg" className="shrink-0">
          Get early access
        </Button>
      </div>
      {invalid ? (
        <p id={errorId} role="alert" className="text-warn mt-2 text-sm font-bold">
          That email doesn&rsquo;t look right. Check it and try again.
        </p>
      ) : null}
    </form>
  );
});
