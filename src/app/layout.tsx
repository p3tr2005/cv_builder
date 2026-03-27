import type { PropsWithChildren } from 'react';

import type { Metadata } from 'next';
import { Inter, JetBrains_Mono, Spectral } from 'next/font/google';

import '@/ui/styles/globals.css';
import { Toaster } from 'sonner';

// 1. Font untuk Modern/ATS (Sans-serif)
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

// 2. Font untuk Professional IT (Monospace) - Sangat cocok buat dev!
const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
});

// 3. Font untuk Creative/Minimal (Serif) - Terlihat elegan dan klasik
const spectral = Spectral({
  subsets: ['latin'],
  weight: ['400', '500', '700', '800'],
  variable: '--font-spectral',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'AI CV Builder | Create Professional Resume',
  description: 'Build your professional IT resume with AI power',
};

export default function RootLayout({ children }: Readonly<PropsWithChildren>) {
  return (
    <html
      lang="en"
      className={` ${inter.variable} ${jetbrainsMono.variable} ${spectral.variable} `}
    >
      <body className="font-sans antialiased">
        {children}
        <Toaster position="top-center" richColors />
      </body>
    </html>
  );
}
