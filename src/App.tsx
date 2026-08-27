import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { CartProvider } from './context/CartContext';
import { AnnouncementBar } from './components/layout/AnnouncementBar';
import { Navbar } from './components/layout/Navbar';
import { HeroSection } from './components/hero/HeroSection';
import { TrustStrip } from './components/contact/TrustStrip';
import { CategoryGrid } from './components/categories/CategoryGrid';
import { CategoryModal } from './components/categories/CategoryModal';
import { ProductCatalog } from './components/products/ProductCatalog';
import { QuickViewModal } from './components/products/QuickViewModal';
import { CustomOrderBuilder } from './components/custom-order/CustomOrderBuilder';
import { TestimonialsSection } from './components/testimonials/TestimonialsSection';
import { InstagramFeed } from './components/testimonials/InstagramFeed';
import { ContactSection } from './components/contact/ContactSection';
import { Footer } from './components/layout/Footer';
import { CartDrawer } from './components/cart/CartDrawer';
import { WhatsAppFloatingButton } from './components/floating/WhatsAppFloatingButton';
import { ChatbotWidget } from './components/floating/ChatbotWidget';
import { MobileBottomBar } from './components/layout/MobileBottomBar';
import { Toast } from './components/ui/Toast';

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <CartProvider>
        <div className="min-h-screen bg-cream dark:bg-darkbg text-charcoal dark:text-darkbg-text font-sans flex flex-col selection:bg-blush-300 dark:selection:bg-deeprose selection:text-charcoal dark:selection:text-white relative transition-colors duration-300">
          {/* Top Announcement Bar */}
          <AnnouncementBar />

          {/* Header & Main Navigation */}
          <Navbar />

          {/* Main Content Sections */}
          <main className="flex-1">
            {/* 1. Hero Section with Live Product Media Showcase */}
            <HeroSection />

            {/* 2. Trust Strip & About Story */}
            <TrustStrip />

            {/* 3. 8 Core Category Cards Grid */}
            <CategoryGrid />

            {/* 4. Filterable Products Showcase */}
            <ProductCatalog />

            {/* 5. Custom Orders Configurator Banner */}
            <CustomOrderBuilder />

            {/* 6. Customer Testimonials & Reviews */}
            <TestimonialsSection />

            {/* 7. Instagram Inspiration Feed */}
            <InstagramFeed />

            {/* 8. Contact, Sukkur Studio & Delivery FAQs */}
            <ContactSection />
          </main>

          {/* Footer */}
          <Footer />

          {/* Modals & Drawers */}
          <CategoryModal />
          <QuickViewModal />
          <CartDrawer />

          {/* Fixed Floating Actions */}
          <WhatsAppFloatingButton />
          <ChatbotWidget />

          {/* Mobile Navigation Sticky Bar */}
          <MobileBottomBar />

          {/* Toast Alerts */}
          <Toast />
        </div>
      </CartProvider>
    </ThemeProvider>
  );
};

export default App;
