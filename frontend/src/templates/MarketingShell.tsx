import { memo, type ReactNode } from "react";

export interface MarketingShellProps {
  header: ReactNode;
  footer: ReactNode;
  children: ReactNode;
}

export const MarketingShell = memo(function MarketingShell({
  header,
  footer,
  children,
}: MarketingShellProps) {
  return (
    <div className="bg-bg text-ink flex min-h-screen flex-col">
      <a
        href="#main"
        className="bg-accent text-ink sr-only z-30 px-4 py-2 font-bold focus:not-sr-only focus:absolute focus:top-2 focus:left-2"
      >
        Skip to content
      </a>
      {header}
      <main id="main" className="flex-1">
        {children}
      </main>
      {footer}
    </div>
  );
});
