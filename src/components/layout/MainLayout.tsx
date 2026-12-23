import { useState, type ReactNode } from 'react';
import { BottomNav } from '../navigation/BottomNav';
import { Footer } from '../navigation/Footer';
import { Header } from '../navigation/Header';
import { SearchOverlay } from '../navigation/SearchOverlay';

interface MainLayoutProps {
  children: ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#1B1B1B]">
      <Header onOpenSearch={() => setSearchOpen(true)} />
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
      <main className="flex-1 pb-14 md:pb-0">{children}</main>
      <Footer />
      <BottomNav onOpenSearch={() => setSearchOpen(true)} />
    </div>
  );
}
