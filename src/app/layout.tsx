import type { PropsWithChildren } from 'react';

import type { Metadata } from 'next';
import { JetBrains_Mono, Lexend, Spectral } from 'next/font/google';

// Ganti Inter ke Lexend

import '@/ui/styles/globals.css';
import { Toaster } from 'sonner';

// 1. Font untuk Modern/ATS (Lexend) - Lebih readable dan modern
const lexend = Lexend({
  subsets: ['latin'],
  variable: '--font-lexend',
  display: 'swap',
});

// 2. Font untuk Professional IT (Monospace)
const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
});

// 3. Font untuk Creative/Minimal (Serif)
const spectral = Spectral({
  subsets: ['latin'],
  weight: ['400', '500', '700', '800'],
  variable: '--font-spectral',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'CV Builder Professional',
  description: 'Built by Peter Sahanaya',
};

export default function RootLayout({ children }: PropsWithChildren) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={` ${lexend.variable} ${jetbrainsMono.variable} ${spectral.variable} antialiased`}
      >
        {children}
        <Toaster position="top-center" />
      </body>
    </html>
  );
}
