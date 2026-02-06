import { MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function WhatsAppButton() {
  const whatsappLink = "https://wa.me/9124654415?text=Hi%20Kalinga%20Kitchen,%20I%20am%20interested%20in%20your%20subscription%20plan.";

  const handleClick = () => {
    window.open(whatsappLink, '_blank');
  };

  return (
    <Button
      size="lg"
      className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50 rounded-full w-14 h-14 shadow-2xl hover:shadow-3xl transition-all duration-300 md:w-auto md:h-auto md:rounded-lg md:px-6 md:py-3 micro-scale micro-glow"
      onClick={handleClick}
      aria-label="Contact us on WhatsApp"
    >
      <MessageCircle className="w-6 h-6 md:mr-2" />
      <span className="hidden md:inline">WhatsApp Us</span>
    </Button>
  );
}
