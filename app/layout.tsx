import type { ReactNode } from 'react';
import './globals.css';
import { Inter, Cormorant_Garamond } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-cormorant',
});

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en" className="dark" style={{ backgroundColor: '#000' }}>
      <body
        className={`${inter.variable} ${cormorant.variable} min-h-screen bg-black font-sans text-white antialiased`}
        style={{ backgroundColor: '#000', margin: 0 }}
      >
        {children}
      </body>
    </html>
  );
}
