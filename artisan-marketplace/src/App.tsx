import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './Contexts/AuthContext';
import { CartProvider } from './Contexts/CartContext';
import { Navigation } from './Components/Navigation';
import { HomePage } from './Components/HomePage';
import { AuthPages } from './Components/AuthPages';
import { ProductListingPage, ProductDetailPage } from './Components/ProductPages';
import { CartPage, CheckoutPage } from './Components/CartAndCheckout';
import { SellerDashboard } from './Components/SellerDashboard';
import { OrderHistory, ProfilePage } from './Components/BuyerPages';
import { AdminDashboard } from './Components/AdminDashboard';
import { ArtisansPage, AboutPage, ContactPage, NotFoundPage } from './Components/GeneralPages';
import { Toaster } from './Components/ui/sonner';

type Page = 'home' | 'products' | 'product-detail' | 'cart' | 'checkout' | 'login' | 'register' | 'profile' | 'orders' | 'seller-dashboard' | 'admin-dashboard' | 'artisans' | 'about' | 'contact' | '404';

function AppContent() {
  const { user } = useAuth();
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedProductId, setSelectedProductId] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState('');

  const handleNavigate = (page: string, productId?: string) => {
    setCurrentPage(page as Page);
    if (productId) {
      setSelectedProductId(productId);
    }
    // Scroll to top when navigating
    window.scrollTo(0, 0);
  };

  // Redirect to home if user logs out while on protected pages
  useEffect(() => {
    const protectedPages: Page[] = ['profile', 'orders', 'seller-dashboard', 'admin-dashboard', 'checkout'];
    
    if (!user && protectedPages.includes(currentPage)) {
      setCurrentPage('home');
    }
  }, [user, currentPage]);

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} />;
      
      case 'login':
        return <AuthPages mode="login" onNavigate={handleNavigate} />;
      
      case 'register':
        return <AuthPages mode="register" onNavigate={handleNavigate} />;
      
      case 'products':
        return (
          <ProductListingPage 
            searchQuery={searchQuery} 
            onNavigate={handleNavigate} 
          />
        );
      
      case 'product-detail':
        return (
          <ProductDetailPage 
            productId={selectedProductId} 
            onNavigate={handleNavigate} 
          />
        );
      
      case 'cart':
        return <CartPage onNavigate={handleNavigate} />;
      
      case 'checkout':
        return <CheckoutPage onNavigate={handleNavigate} />;
      
      case 'profile':
        return <ProfilePage onNavigate={handleNavigate} />;
      
      case 'orders':
        return <OrderHistory onNavigate={handleNavigate} />;
      
      case 'seller-dashboard':
        return <SellerDashboard onNavigate={handleNavigate} />;
      
      case 'admin-dashboard':
        return <AdminDashboard onNavigate={handleNavigate} />;
      
      case 'artisans':
        return <ArtisansPage onNavigate={handleNavigate} />;
      
      case 'about':
        return <AboutPage onNavigate={handleNavigate} />;
      
      case 'contact':
        return <ContactPage onNavigate={handleNavigate} />;
      
      case '404':
        return <NotFoundPage onNavigate={handleNavigate} />;
      
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation
        currentPage={currentPage}
        onNavigate={handleNavigate}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />
      <main>
        {renderCurrentPage()}
      </main>
      <Toaster />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </AuthProvider>
  );
}