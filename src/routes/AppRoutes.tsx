import { AnimatePresence } from 'framer-motion';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AboutPage } from '../pages/About/AboutPage';
import { BookingPage } from '../pages/Booking/BookingPage';
import { CollectionsPage } from '../pages/Collections/CollectionsPage';
import { ContactPage } from '../pages/Contact/ContactPage';
import { FlowerDetailPage } from '../pages/FlowerDetail/FlowerDetailPage';
import { HomePage } from '../pages/Home/HomePage';
import { WishlistPage } from '../pages/Wishlist/WishlistPage';

export function AppRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage />} />
        <Route path="/collections" element={<CollectionsPage />} />
        <Route path="/flowers/:slug" element={<FlowerDetailPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/booking" element={<BookingPage />} />
        <Route path="/wishlist" element={<WishlistPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </AnimatePresence>
  );
}
