import type { PropsWithChildren } from 'react';

import '@/ui/styles/globals.css';
import { Toaster } from 'sonner';

export default function RootLayout({ children }: Readonly<PropsWithChildren>) {
  return (
    <html lang="en">
      <body>
        {children}
        <Toaster position="top-center" />
      </body>
    </html>
  );
}
