import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroQuote, type QuotePreset } from './components/HeroQuote';
import { ServicesShowcase } from './components/ServicesShowcase';
import { WorkshopInfo } from './components/WorkshopInfo';
import { FaqSection } from './components/FaqSection';
import { OrderTrackerModal } from './components/OrderTrackerModal';
import { Footer } from './components/Footer';
import type { DeviceType } from './data/catalog';

export function App() {
  const [activeServiceTab, setActiveServiceTab] = useState<DeviceType>('phone');
  const [quotePreset, setQuotePreset] = useState<QuotePreset | null>(null);
  const [trackerOpen, setTrackerOpen] = useState(false);
  const [trackerInitialCode, setTrackerInitialCode] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const track = params.get('track');
    if (track) {
      setTrackerInitialCode(track.trim().toUpperCase());
      setTrackerOpen(true);
    }
  }, []);

  const handleSelectServiceTab = (tab: DeviceType) => {
    setActiveServiceTab(tab);
    document.getElementById('servicios')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleQuoteService = (device: DeviceType, issueLabel: string) => {
    setQuotePreset({ device, issueLabel, nonce: Date.now() });
    document.getElementById('cotizador')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F7F8FA] text-[#0F172A]">
      <Navbar onOpenTracker={() => setTrackerOpen(true)} />
      <main>
        <HeroQuote preset={quotePreset} onOpenTracker={() => setTrackerOpen(true)} />
        <ServicesShowcase
          activeTab={activeServiceTab}
          onTabChange={setActiveServiceTab}
          onQuoteService={handleQuoteService}
        />
        <WorkshopInfo />
        <FaqSection />
      </main>
      <Footer
        onSelectServiceTab={handleSelectServiceTab}
        onOpenTracker={() => setTrackerOpen(true)}
      />
      <OrderTrackerModal
        isOpen={trackerOpen}
        initialCode={trackerInitialCode}
        onClose={() => setTrackerOpen(false)}
      />
    </div>
  );
}

export default App;
