import './globals.css';

import type { Metadata } from 'next';

import { ReactNode } from 'react';
import { systemFont } from '@/assets/fonts';
import { cn } from '@/lib/utils';
import { Header } from './_components/header';
import { LucideProvider } from 'lucide-react';
import { Footer } from './_components/footer';

export const metadata: Metadata = {
  title: 'News App',
  description: 'A simple news website',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <LucideProvider
        size={24}
        strokeWidth={2}
      >
        <body className={cn(systemFont.className, 'max-w-7xl mx-auto p-4 min-h-screen flex flex-col')}>
          <Header />

          <div className="py-2">{children}</div>

          <Footer />
        </body>
      </LucideProvider>
    </html>
  );
}
