import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AntiTiffinSection } from './components/AntiTiffinSection';
import { BMICalculator } from './components/BMICalculator';
import { SubscriptionPlans } from './components/SubscriptionPlans';
import { TrustFooter } from './components/TrustFooter';
import { WhatsAppButton } from './components/WhatsAppButton';

function App() {
  const [showAntiTiffin, setShowAntiTiffin] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero onAntiTiffinClick={() => setShowAntiTiffin(true)} />
      {showAntiTiffin && <AntiTiffinSection onClose={() => setShowAntiTiffin(false)} />}
      <SubscriptionPlans />
      <BMICalculator />
      <TrustFooter />
      <WhatsAppButton />
    </div>
  );
}

export default App;
