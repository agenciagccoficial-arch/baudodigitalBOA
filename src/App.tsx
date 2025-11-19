import Header from './components/Header';
import Hero from './components/Hero';
import PricingPlans from './components/PricingPlans';
import PromoCard from './components/PromoCard';
import VSLSection from './components/VSLSection';
import ToolsCarousel from './components/ToolsCarousel';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import PurchaseNotification from './components/PurchaseNotification';

function App() {
  return (
    <div className="min-h-screen bg-black">
      <Header />
      <Hero />
      <PricingPlans />
      <PromoCard />
      <VSLSection />
      <ToolsCarousel />
      <Testimonials />
      <Footer />
      <PurchaseNotification />
    </div>
  );
}

export default App;
