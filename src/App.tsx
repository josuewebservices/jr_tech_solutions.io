import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { QuickQuoteWizard } from './components/QuickQuoteWizard';
import { OrderTracker } from './components/OrderTracker';
import { ServicesSection } from './components/ServicesSection';
import { WhyUsAndProcess } from './components/WhyUsAndProcess';
import { TestimonialsAndFaq } from './components/TestimonialsAndFaq';
import { FooterAndFloatingCTA } from './components/FooterAndFloatingCTA';

export function App() {
  return (
    <div className="min-h-screen bg-[#0B1120] text-slate-100">
      <Navbar />
      <main>
        <Hero />
        <QuickQuoteWizard />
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
