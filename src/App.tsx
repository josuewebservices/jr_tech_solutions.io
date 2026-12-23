import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { QuickQuoteWizard } from './components/QuickQuoteWizard';
import { OrderTracker } from './components/OrderTracker';
import { ServicesSection } from './components/ServicesSection';
import { WhyUsAndProcess } from './components/WhyUsAndProcess';
import { TestimonialsAndFaq } from './components/TestimonialsAndFaq';
import { FooterAndFloatingCTA } from './components/FooterAndFloatingCTA';
import type { DeviceType } from './data/catalog';

export function App() {
  const [presetDevice, setPresetDevice] = useState<DeviceType | null>(null);
  const [presetNonce, setPresetNonce] = useState(0);

  const handleSelectCategory = (type: DeviceType) => {
    setPresetDevice(type);
    setPresetNonce((n) => n + 1);
    document.getElementById('cotizador')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#09090B] text-zinc-100">
      <Navbar />
      <main>
        <Hero onSelectCategory={handleSelectCategory} />
        <QuickQuoteWizard presetDevice={presetDevice} presetNonce={presetNonce} />
        <OrderTracker />
        <ServicesSection />
        <WhyUsAndProcess />
        <TestimonialsAndFaq />
      </main>
      <FooterAndFloatingCTA />
    </div>
  );
}

export default App;
