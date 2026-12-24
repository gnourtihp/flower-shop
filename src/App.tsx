import { BrowserRouter } from 'react-router-dom';
import { ScrollToTop } from './components/common/ScrollToTop';
import { MainLayout } from './components/layout/MainLayout';
import { WishlistProvider } from './context/WishlistContext';
import { AppRoutes } from './routes/AppRoutes';

export function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <WishlistProvider>
        <ScrollToTop />
        <MainLayout>
          <AppRoutes />
        </MainLayout>
      </WishlistProvider>
    </BrowserRouter>
  );
}

export default App;
