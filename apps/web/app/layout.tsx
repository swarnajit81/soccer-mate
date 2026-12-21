import "./globals.css";
import type { ReactNode } from "react";

export const metadata = { title: "Soccer Mate", description: "Find the right football boots for how you play" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
