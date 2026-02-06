import { Shield, Thermometer, Leaf } from 'lucide-react';
import { SiFacebook, SiInstagram, SiX } from 'react-icons/si';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

export function TrustFooter() {
  const { ref: badgesRef, isVisible: badgesVisible } = useRevealOnScroll();
  const { ref: contentRef, isVisible: contentVisible } = useRevealOnScroll();

  return (
    <footer className="bg-card border-t border-border">
      {/* Trust Badges */}
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div ref={badgesRef} className={`grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 mb-10 reveal-section ${badgesVisible ? 'is-visible' : ''}`}>
          <TrustBadge
            icon={<Shield className="w-8 h-8 md:w-10 md:h-10" />}
            title="FSSAI Certified"
            description="Licensed and regularly inspected for food safety standards"
            image="/assets/generated/fssai-badge-transparent.dim_100x100.png"
          />
          <TrustBadge
            icon={<Thermometer className="w-8 h-8 md:w-10 md:h-10" />}
            title="Temperature Controlled"
            description="Hot meals delivered in insulated containers maintaining optimal temperature"
            image="/assets/generated/temp-control-icon-transparent.dim_64x64.png"
          />
          <TrustBadge
            icon={<Leaf className="w-8 h-8 md:w-10 md:h-10" />}
            title="Sustainable Packaging"
            description="100% plastic-free, eco-friendly packaging for a greener tomorrow"
            image="/assets/generated/eco-packaging-icon-transparent.dim_64x64.png"
          />
        </div>

        {/* Divider */}
        <div className="border-t border-border my-8" />

        {/* Logo */}
        <div className="flex justify-center mb-8">
          <img 
            src="/assets/IMG-20260111-WA0001.jpg" 
            alt="Kalinga's Kitchen Logo"
            className="h-14 md:h-16 w-auto object-contain brightness-110 micro-scale"
          />
        </div>

        {/* Footer Content */}
        <div ref={contentRef} className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 reveal-section ${contentVisible ? 'is-visible' : ''}`}>
          {/* About */}
          <div>
            <h3 className="font-bold text-base md:text-lg mb-3">Kalinga's Kitchen</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Premium subscription-based Indian meal delivery service bringing hotel-quality food to your doorstep.
            </p>
            <div className="flex gap-3">
              <SocialIcon href="https://facebook.com" icon={<SiFacebook className="w-4 h-4" />} label="Facebook" />
              <SocialIcon href="https://instagram.com" icon={<SiInstagram className="w-4 h-4" />} label="Instagram" />
              <SocialIcon href="https://twitter.com" icon={<SiX className="w-4 h-4" />} label="X (Twitter)" />
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-base md:text-lg mb-3">Contact Us</h3>
            <div className="space-y-1.5 text-sm text-muted-foreground">
              <p>Near Kalinga Opulence</p>
              <p>Patia, Bhubaneswar</p>
              <p className="pt-2">
                <strong className="text-foreground">Support:</strong>{' '}
                <a href="tel:9124654415" className="hover:text-primary transition-colors micro-lift inline-block">
                  9124654415
                </a>
              </p>
              <p>
                <strong className="text-foreground">Hours:</strong> Mon-Sat, 8 AM - 8 PM
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-base md:text-lg mb-3">Quick Links</h3>
            <ul className="space-y-1.5 text-sm text-muted-foreground">
              <li>
                <a href="#menu" className="hover:text-primary transition-colors micro-lift inline-block">
                  Weekly Menu
                </a>
              </li>
              <li>
                <a href="#plans" className="hover:text-primary transition-colors micro-lift inline-block">
                  Subscription Plans
                </a>
              </li>
              <li>
                <a 
                  href="https://wa.me/9124654415?text=Hi%20Kalinga%20Kitchen,%20I%20have%20a%20question." 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors micro-lift inline-block"
                >
                  FAQs
                </a>
              </li>
              <li>
                <a 
                  href="https://wa.me/9124654415?text=Hi%20Kalinga%20Kitchen,%20I%20want%20to%20know%20about%20delivery." 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors micro-lift inline-block"
                >
                  Delivery Info
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>
            © 2026. Built with <span className="text-primary">♥</span> using{' '}
            <a 
              href="https://caffeine.ai" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors font-medium micro-lift inline-block"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

interface TrustBadgeProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  image: string;
}

function TrustBadge({ icon, title, description, image }: TrustBadgeProps) {
  return (
    <div className="flex flex-col items-center text-center space-y-3 p-5 rounded-lg bg-background border border-border hover:border-primary/50 transition-all duration-300 micro-lift micro-glow">
      <div className="relative">
        <div className="text-primary">{icon}</div>
        <img 
          src={image} 
          alt={title}
          className="absolute -top-1 -right-1 w-6 h-6 object-contain"
        />
      </div>
      <div>
        <h4 className="font-bold text-sm md:text-base mb-1.5">{title}</h4>
        <p className="text-xs md:text-sm text-muted-foreground">{description}</p>
      </div>
    </div>
  );
}

function SocialIcon({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="w-9 h-9 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-300 micro-scale"
    >
      {icon}
    </a>
  );
}
