import type { PropsWithChildren } from "react";
import "@/ui/styles/globals.css";


export default function RootLayout({
  children,
}: Readonly<PropsWithChildren>) {
  return (
    <html
      lang="en">
      <body>{children}</body>
    </html>
  );
}
