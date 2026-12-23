import type { ReactNode } from 'react';
import { Footer } from '../navigation/Footer';
import { Header } from '../navigation/Header';

interface MainLayoutProps {
  children: ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8F6F1] text-[#292B26]">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
