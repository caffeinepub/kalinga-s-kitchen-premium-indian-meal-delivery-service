import { useEffect, useState, ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { Sparkles, Heart, Leaf, Users } from 'lucide-react';
import { OpulentIcon } from './OpulentIcon';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

interface AntiTiffinSectionProps {
  onClose: () => void;
}

export function AntiTiffinSection({ onClose }: AntiTiffinSectionProps) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    document.body.style.overflow = 'hidden';
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(onClose, 300);
  };

  return (
    <div 
      className={`fixed inset-0 z-50 bg-background/98 backdrop-blur-sm transition-opacity duration-300 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Cursor-responsive micro-graphics */}
      <div 
        className="fixed w-32 h-32 bg-primary/10 rounded-full blur-3xl pointer-events-none transition-all duration-300"
        style={{
          left: mousePosition.x - 64,
          top: mousePosition.y - 64,
        }}
      />
      
      {/* Close Button */}
      <Button
        variant="ghost"
        size="icon"
        className="fixed top-6 right-6 z-10 hover:bg-primary/20 transition-all duration-300 micro-scale"
        onClick={handleClose}
        aria-label="Close"
      >
        <OpulentIcon 
          src="/assets/generated/icon-close.dim_64x64.png" 
          alt="Close" 
          size={28}
        />
      </Button>

      {/* Scrollable Content */}
      <div className="h-full overflow-y-auto">
        <div className="container mx-auto px-4 py-16 md:py-20 max-w-5xl">
          {/* Header */}
          <div className="text-center mb-14 animate-fade-in-up">
            <div className="inline-flex items-center gap-3 mb-5">
              <Sparkles className="w-7 h-7 text-primary animate-pulse" />
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold">
                The Anti<span className="text-primary">~</span>Tiffin Service
              </h1>
              <Sparkles className="w-7 h-7 text-primary animate-pulse" />
            </div>
            <p className="text-lg md:text-xl text-muted-foreground italic">
              Where tradition meets innovation, and every meal tells a story
            </p>
          </div>

          {/* Story Sections */}
          <div className="space-y-16">
            {/* Section 1: The Problem */}
            <StorySection
              icon={<Heart className="w-10 h-10" />}
              title="Not Your Average Tiffin"
              delay="0.1s"
            >
              <p className="text-base md:text-lg leading-relaxed mb-5">
                We're not just another tiffin service. We're the <strong className="text-primary">anti-tiffin</strong>. 
                While others deliver the same dal-chawal in plastic boxes, we bring you a <em>culinary journey</em> 
                through India's diverse food heritage.
              </p>
              <p className="text-base md:text-lg leading-relaxed">
                Each day is a new state. Each meal is a new story. Each bite is crafted with the precision 
                of a 5-star hotel kitchen and the warmth of a home-cooked meal.
              </p>
            </StorySection>

            {/* Section 2: The Philosophy */}
            <StorySection
              icon={<Leaf className="w-10 h-10" />}
              title="Hotel Standards, Home Comfort"
              delay="0.2s"
              reverse
            >
              <div className="space-y-5">
                <p className="text-base md:text-lg leading-relaxed">
                  Imagine the <strong className="text-secondary">hygiene standards</strong> of a luxury hotel kitchen. 
                  Now imagine the <strong className="text-primary">love and care</strong> of your mother's cooking. 
                  That's exactly what we deliver.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 my-6">
                  <FeatureBox title="Zero Palm Oil" description="Only heart-healthy oils" />
                  <FeatureBox title="Calorie Counted" description="Nutrition you can trust" />
                  <FeatureBox title="Temperature Controlled" description="Hot food, always" />
                  <FeatureBox title="EV Fleet" description="Sustainable delivery" />
                </div>
                <p className="text-base md:text-lg leading-relaxed">
                  We don't compromise. Not on quality. Not on taste. Not on your health.
                </p>
              </div>
            </StorySection>

            {/* Section 3: The Experience */}
            <StorySection
              icon={<Users className="w-10 h-10" />}
              title="7 Days. 7 States. Infinite Memories."
              delay="0.3s"
            >
              <p className="text-base md:text-lg leading-relaxed mb-5">
                Monday's Punjabi feast. Tuesday's Odia comfort. Wednesday's Andhra spice. 
                Each day brings authentic regional flavors, prepared by chefs who understand 
                the soul of Indian cuisine.
              </p>
              <p className="text-base md:text-lg leading-relaxed mb-5">
                This isn't just food delivery. It's a <strong className="text-primary">cultural experience</strong>. 
                It's the taste of home for those far from it. It's the adventure of travel for those 
                who can't leave their desk.
              </p>
              <div className="bg-primary/10 border-l-4 border-primary p-5 rounded-r-lg">
                <p className="text-lg md:text-xl font-semibold italic text-foreground">
                  "We're not replacing your tiffin. We're revolutionizing it."
                </p>
              </div>
            </StorySection>

            {/* CTA Section */}
            <div className="text-center py-10 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              <h3 className="text-2xl md:text-3xl font-bold mb-5">
                Ready to Experience the Difference?
              </h3>
              <p className="text-base md:text-lg text-muted-foreground mb-6">
                Join hundreds of professionals who've already made the switch
              </p>
              <Button 
                size="lg"
                className="text-base md:text-lg px-10 py-6 transition-all duration-300 micro-lift micro-shine"
                onClick={() => window.open("https://wa.me/9124654415?text=Hi%20Kalinga%20Kitchen,%20I%20want%20to%20try%20the%20Anti-Tiffin%20Service!", '_blank')}
              >
                Start Your Journey Today
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface StorySectionProps {
  icon: ReactNode;
  title: string;
  children: ReactNode;
  delay?: string;
  reverse?: boolean;
}

function StorySection({ icon, title, children, delay = '0s', reverse = false }: StorySectionProps) {
  const { ref, isVisible } = useRevealOnScroll();

  return (
    <div 
      ref={ref}
      className={`grid grid-cols-1 lg:grid-cols-12 gap-6 items-center reveal-section ${isVisible ? 'is-visible' : ''} ${
        reverse ? 'lg:flex-row-reverse' : ''
      }`}
      style={{ animationDelay: delay }}
    >
      <div className={`lg:col-span-2 flex justify-center lg:justify-start ${reverse ? 'lg:order-2' : ''}`}>
        <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center text-primary micro-scale">
          {icon}
        </div>
      </div>
      <div className={`lg:col-span-10 ${reverse ? 'lg:order-1' : ''}`}>
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-5">
          {title}
        </h2>
        <div className="prose prose-lg max-w-none">
          {children}
        </div>
      </div>
    </div>
  );
}

function FeatureBox({ title, description }: { title: string; description: string }) {
  return (
    <div className="p-4 bg-card rounded-lg border border-border hover:border-primary/50 transition-all duration-300 micro-lift">
      <h4 className="font-bold text-base mb-1 text-foreground">{title}</h4>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  );
}
