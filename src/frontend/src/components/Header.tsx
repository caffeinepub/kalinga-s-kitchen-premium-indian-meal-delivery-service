import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

export function Header() {
  const { ref, isVisible } = useRevealOnScroll({ threshold: 0, triggerOnce: true });

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header 
      ref={ref}
      className={`sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 reveal-section ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container mx-auto px-4 py-4 md:py-5">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex-shrink-0 micro-scale">
            <img 
              src="/assets/IMG-20260111-WA0001.jpg" 
              alt="Kalinga's Kitchen Logo"
              className="h-10 md:h-14 lg:h-16 w-auto object-contain brightness-110"
            />
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8 lg:gap-10">
            <button
              onClick={() => scrollToSection('menu')}
              className="text-sm lg:text-base font-medium text-foreground/80 hover:text-primary transition-all duration-300 micro-lift"
            >
              Menu
            </button>
            <button
              onClick={() => scrollToSection('plans')}
              className="text-sm lg:text-base font-medium text-foreground/80 hover:text-primary transition-all duration-300 micro-lift"
            >
              Plans
            </button>
            <a
              href="https://wa.me/9124654415?text=Hi%20Kalinga%20Kitchen,%20I%20am%20interested%20in%20your%20subscription%20plan."
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm lg:text-base font-medium text-primary hover:text-primary/80 transition-all duration-300 micro-lift"
            >
              Contact
            </a>
          </nav>

          {/* Mobile Menu */}
          <div className="md:hidden">
            <a
              href="https://wa.me/9124654415?text=Hi%20Kalinga%20Kitchen,%20I%20am%20interested%20in%20your%20subscription%20plan."
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-primary hover:text-primary/80 transition-all duration-300 micro-lift"
            >
              Contact
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
