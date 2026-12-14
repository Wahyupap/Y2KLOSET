import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { ShopProvider } from './context/ShopContext';
import { MobileShell } from './components/MobileShell';
import { LandingPage } from './pages/LandingPage';
import { HomePage } from './pages/HomePage';
import { ExplorePage } from './pages/ExplorePage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { MixMatchPage } from './pages/MixMatchPage';
import { CartPage } from './pages/CartPage';
import { ProfilePage } from './pages/ProfilePage';

const AppRoutes: React.FC = () => {
  const location = useLocation();
  const isLanding = location.pathname === '/';
  const isProductDetail = location.pathname.startsWith('/product/');

  return (
    <MobileShell hideTopNav={isLanding} hideBottomNav={isLanding || isProductDetail}>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/explore" element={<ExplorePage />} />
        <Route path="/product/:id" element={<ProductDetailPage />} />
        <Route path="/mix-match" element={<MixMatchPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </MobileShell>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <ShopProvider>
        <AppRoutes />
      </ShopProvider>
    </BrowserRouter>
  );
}
