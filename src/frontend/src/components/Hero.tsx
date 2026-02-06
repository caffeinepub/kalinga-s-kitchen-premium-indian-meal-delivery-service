import { useState, ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ChefHat, Leaf, Zap, ArrowRight } from 'lucide-react';
import { OpulentIcon } from './OpulentIcon';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { useParallax } from '../hooks/useParallax';

interface HeroProps {
  onAntiTiffinClick: () => void;
}

export function Hero({ onAntiTiffinClick }: HeroProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { ref: heroRef, isVisible: heroVisible } = useRevealOnScroll();
  const { ref: imageRef, isVisible: imageVisible } = useRevealOnScroll();
  
  // Parallax effects
  const backgroundParallax = useParallax({ speed: 0.2, direction: 'down' });
  const imageParallax = useParallax({ speed: 0.15, direction: 'up' });

  return (
    <section className="relative overflow-hidden bg-background">
      {/* Subtle parallax background layer */}
      <div 
        ref={backgroundParallax.ref}
        className="absolute inset-0 pointer-events-none parallax-bg"
        style={backgroundParallax.style}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-secondary/5 to-transparent opacity-60" />
      </div>

      <div className="container mx-auto px-4 py-16 md:py-24 lg:py-32 relative z-10">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Left Content */}
          <div ref={heroRef} className={`space-y-8 text-center lg:text-left reveal-section ${heroVisible ? 'is-visible' : ''}`}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight text-foreground">
              Opulent & Hygienic <br />
              <span className="text-primary">Homely Food</span>
            </h1>

            {/* Interactive Modernization Pillars */}
            <div className="max-w-2xl mx-auto lg:mx-0">
              <Accordion type="single" collapsible className="w-full space-y-2">
                <AccordionItem value="intro" className="border border-border rounded-lg px-4 bg-card/50 micro-lift micro-glow">
                  <AccordionTrigger className="text-sm md:text-base font-semibold text-foreground hover:text-primary accordion-trigger-custom hover:no-underline">
                    Our Vision: Modernizing Bhubaneswar's Food Market
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground leading-relaxed pt-2">
                    Kalinga's Kitchen plans to modernize Bhubaneswar's food market by transforming the "archaic" and "fragmented" tiffin service sector into an organized, <strong>technology-integrated lifestyle logistics company</strong>. While current providers rely on manual ordering and inconsistent delivery, Kalinga's Kitchen intends to <strong>industrialize the "Ghara Bhalia" (home-like) meal experience</strong> through several strategic pillars.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="tech" className="border border-border rounded-lg px-4 bg-card/50 micro-lift micro-glow">
                  <AccordionTrigger className="text-sm md:text-base font-semibold text-foreground hover:text-primary accordion-trigger-custom hover:no-underline">
                    1. Technology-Driven Operations
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground leading-relaxed pt-2 space-y-2">
                    <p>Unlike traditional services that rely on phone calls and manual logs, Kalinga's Kitchen utilizes a <strong>Digital Storefront and a lean POS system</strong> to provide a "professional front door" for corporate clients.</p>
                    <ul className="list-disc list-inside space-y-1 pl-2">
                      <li><strong>ERP Integration:</strong> The business plan leverages an <strong>Odoo ERP implementation</strong> to move from reactive to proactive management. This system manages everything from <strong>Subscription Logic</strong> (automated "pause" features) to a <strong>Manufacturing Bill of Materials (BoM)</strong> that calculates ingredient requirements down to the gram to eliminate waste.</li>
                      <li><strong>Data-Driven Engagement:</strong> To combat "subscription fatigue," the company uses data to flag churn risks and automatically schedules <strong>"Cheat Day" meals</strong> or special treats like <em>Chhena Poda</em> to re-engage customers.</li>
                    </ul>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="logistics" className="border border-border rounded-lg px-4 bg-card/50 micro-lift micro-glow">
                  <AccordionTrigger className="text-sm md:text-base font-semibold text-foreground hover:text-primary accordion-trigger-custom hover:no-underline">
                    2. Sustainable and Reliable Logistics
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground leading-relaxed pt-2 space-y-2">
                    <p>The company addresses the city's "Service Reliability Vacuum" by replacing manual delivery with a modern <strong>EV-First strategy</strong>.</p>
                    <ul className="list-disc list-inside space-y-1 pl-2">
                      <li><strong>Fleet Management:</strong> By utilizing fleet tracking technology, the venture aims for a <strong>98% on-time delivery rate</strong> within a 30-minute window.</li>
                      <li><strong>Cost Insulation:</strong> Using Electric Vehicles (EVs) decouples the cost structure from <strong>petrol price volatility</strong> (which exceeds ₹101/liter in Bhubaneswar), allowing for stable subscription pricing.</li>
                      <li><strong>Hub-and-Spoke Model:</strong> Distribution is optimized through <strong>"Micro-Hubs"</strong> (parked vans) at major clusters like Infocity, where last-mile EV runners collect trays for hyper-local delivery.</li>
                    </ul>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="packaging" className="border border-border rounded-lg px-4 bg-card/50 micro-lift micro-glow">
                  <AccordionTrigger className="text-sm md:text-base font-semibold text-foreground hover:text-primary accordion-trigger-custom hover:no-underline">
                    3. "Premium-Corporate" Packaging
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground leading-relaxed pt-2 space-y-2">
                    <p>A major modernization step involves solving the #1 consumer complaint in the local market: <strong>spillage and hygiene</strong>.</p>
                    <ul className="list-disc list-inside space-y-1 pl-2">
                      <li><strong>Industrial Sealing:</strong> The kitchen invests in <strong>semi-automated tray sealing technology</strong> (CP-5/CP-8 machines) and biodegradable 5-compartment trays sealed with film.</li>
                      <li><strong>Branding:</strong> The use of <strong>brown paper bags</strong> and branded film seals elevates the service from a standard tiffin to a "Premium/Corporate" brand identity.</li>
                    </ul>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="heritage" className="border border-border rounded-lg px-4 bg-card/50 micro-lift micro-glow">
                  <AccordionTrigger className="text-sm md:text-base font-semibold text-foreground hover:text-primary accordion-trigger-custom hover:no-underline">
                    4. Culinary Heritage Meets Modern Nutrition
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground leading-relaxed pt-2 space-y-2">
                    <p>The menu architecture is designed to appeal to a "time-poor, cash-rich" urban segment by balancing <strong>Odia heritage with professional nutritional standards</strong>.</p>
                    <ul className="list-disc list-inside space-y-1 pl-2">
                      <li><strong>Heritage Branding:</strong> Instead of generic North Indian food, the menu explicitly features <strong>validated Odia heritage dishes</strong> like <em>Dalma</em>, <em>Besara</em>, and <em>Ghanta</em>.</li>
                      <li><strong>30-Day Continuity:</strong> Modernizing the service cycle to <strong>30 days</strong> (including Sundays) directly targets the pain points of students and IT migrants who struggle to find reliable food on weekends when traditional providers close.</li>
                    </ul>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="sourcing" className="border border-border rounded-lg px-4 bg-card/50 micro-lift micro-glow">
                  <AccordionTrigger className="text-sm md:text-base font-semibold text-foreground hover:text-primary accordion-trigger-custom hover:no-underline">
                    5. Efficient Sourcing Strategy
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground leading-relaxed pt-2">
                    <p>To maintain a high-quality product at a competitive price, the business bypasses retail channels to establish <strong>direct linkages with wholesale hubs</strong> like Unit 1 Market. This strategic procurement, combined with menu flexibility to swap ingredients based on seasonal market rates, ensures the business remains resilient to the <strong>50% weekly price fluctuations</strong> common in the local vegetable market.</p>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
            
            <p className="text-lg md:text-xl lg:text-2xl text-muted-foreground max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Hot and fresh straight to your doorstep
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center lg:justify-start">
              <Button 
                size="lg" 
                className="uppercase text-base md:text-lg px-8 py-6 bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 micro-lift micro-shine group"
                onClick={() => setIsModalOpen(true)}
              >
                market disruption masterplan
                <OpulentIcon 
                  src="/assets/generated/icon-arrow-right.dim_64x64.png" 
                  alt="" 
                  size={20} 
                  className="ml-2 inline-block flex-shrink-0 group-hover:translate-x-1 transition-transform duration-300"
                />
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="text-base md:text-lg px-8 py-6 border-2 border-primary/30 hover:border-primary hover:bg-primary/10 transition-all duration-300 micro-lift"
                onClick={onAntiTiffinClick}
              >
                The Anti~Tiffin Service
              </Button>
            </div>

            {/* Features Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8">
              <FeatureCard 
                icon={<ChefHat className="w-6 h-6" />}
                text="Cooked in Kalinga Opulence Hotel Kitchens"
              />
              <FeatureCard 
                icon={<Leaf className="w-6 h-6" />}
                text="Zero Palm Oil & Calorie Counted"
              />
              <FeatureCard 
                icon={<Zap className="w-6 h-6" />}
                text="Hot Delivery via Private EV Fleet"
              />
            </div>
          </div>

          {/* Right Image with parallax */}
          <div ref={imageRef} className={`relative reveal-section ${imageVisible ? 'is-visible' : ''}`}>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl micro-lift">
              <div ref={imageParallax.ref} style={imageParallax.style} className="parallax-image">
                <img 
                  src="/assets/generated/indian-thali-hero.dim_800x600.jpg" 
                  alt="Traditional Indian Thali"
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent pointer-events-none" />
            </div>
          </div>
        </div>
      </div>

      {/* Modal Dialog */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto bg-background border-border">
          <DialogHeader>
            <DialogTitle className="text-2xl md:text-3xl font-bold text-foreground">
              Market Disruption Masterplan
            </DialogTitle>
            <DialogDescription className="text-base text-muted-foreground pt-2">
              How Kalinga's Kitchen is transforming Bhubaneswar's food market
            </DialogDescription>
          </DialogHeader>
          
          <button
            onClick={() => setIsModalOpen(false)}
            className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-all hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none micro-scale"
            aria-label="Close"
          >
            <OpulentIcon 
              src="/assets/generated/icon-close.dim_64x64.png" 
              alt="Close" 
              size={24}
            />
          </button>
          
          <div className="space-y-6 text-foreground/90 leading-relaxed pt-4">
            <p className="text-base">
              Kalinga's Kitchen plans to modernize Bhubaneswar's food market by transforming the "archaic" and "fragmented" tiffin service sector into an organized, <strong>technology-integrated lifestyle logistics company</strong>. While current providers rely on manual ordering and inconsistent delivery, Kalinga's Kitchen intends to <strong>industrialize the "Ghara Bhalia" (home-like) meal experience</strong> through several strategic pillars.
            </p>

            <div className="space-y-5">
              <div>
                <h3 className="text-xl font-semibold text-primary mb-3">1. Technology-Driven Operations</h3>
                <p className="mb-2">Unlike traditional services that rely on phone calls and manual logs, Kalinga's Kitchen utilizes a <strong>Digital Storefront and a lean POS system</strong> to provide a "professional front door" for corporate clients.</p>
                <ul className="list-disc list-inside space-y-2 pl-4">
                  <li><strong>ERP Integration:</strong> The business plan leverages an <strong>Odoo ERP implementation</strong> to move from reactive to proactive management. This system manages everything from <strong>Subscription Logic</strong> (automated "pause" features) to a <strong>Manufacturing Bill of Materials (BoM)</strong> that calculates ingredient requirements down to the gram to eliminate waste.</li>
                  <li><strong>Data-Driven Engagement:</strong> To combat "subscription fatigue," the company uses data to flag churn risks and automatically schedules <strong>"Cheat Day" meals</strong> or special treats like <em>Chhena Poda</em> to re-engage customers.</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-primary mb-3">2. Sustainable and Reliable Logistics</h3>
                <p className="mb-2">The company addresses the city's "Service Reliability Vacuum" by replacing manual delivery with a modern <strong>EV-First strategy</strong>.</p>
                <ul className="list-disc list-inside space-y-2 pl-4">
                  <li><strong>Fleet Management:</strong> By utilizing fleet tracking technology, the venture aims for a <strong>98% on-time delivery rate</strong> within a 30-minute window.</li>
                  <li><strong>Cost Insulation:</strong> Using Electric Vehicles (EVs) decouples the cost structure from <strong>petrol price volatility</strong> (which exceeds ₹101/liter in Bhubaneswar), allowing for stable subscription pricing.</li>
                  <li><strong>Hub-and-Spoke Model:</strong> Distribution is optimized through <strong>"Micro-Hubs"</strong> (parked vans) at major clusters like Infocity, where last-mile EV runners collect trays for hyper-local delivery.</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-primary mb-3">3. "Premium-Corporate" Packaging</h3>
                <p className="mb-2">A major modernization step involves solving the #1 consumer complaint in the local market: <strong>spillage and hygiene</strong>.</p>
                <ul className="list-disc list-inside space-y-2 pl-4">
                  <li><strong>Industrial Sealing:</strong> The kitchen invests in <strong>semi-automated tray sealing technology</strong> (CP-5/CP-8 machines) and biodegradable 5-compartment trays sealed with film.</li>
                  <li><strong>Branding:</strong> The use of <strong>brown paper bags</strong> and branded film seals elevates the service from a standard tiffin to a "Premium/Corporate" brand identity.</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-primary mb-3">4. Culinary Heritage Meets Modern Nutrition</h3>
                <p className="mb-2">The menu architecture is designed to appeal to a "time-poor, cash-rich" urban segment by balancing <strong>Odia heritage with professional nutritional standards</strong>.</p>
                <ul className="list-disc list-inside space-y-2 pl-4">
                  <li><strong>Heritage Branding:</strong> Instead of generic North Indian food, the menu explicitly features <strong>validated Odia heritage dishes</strong> like <em>Dalma</em>, <em>Besara</em>, and <em>Ghanta</em>.</li>
                  <li><strong>30-Day Continuity:</strong> Modernizing the service cycle to <strong>30 days</strong> (including Sundays) directly targets the pain points of students and IT migrants who struggle to find reliable food on weekends when traditional providers close.</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-primary mb-3">5. Efficient Sourcing Strategy</h3>
                <p>To maintain a high-quality product at a competitive price, the business bypasses retail channels to establish <strong>direct linkages with wholesale hubs</strong> like Unit 1 Market. This strategic procurement, combined with menu flexibility to swap ingredients based on seasonal market rates, ensures the business remains resilient to the <strong>50% weekly price fluctuations</strong> common in the local vegetable market.</p>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}

function FeatureCard({ icon, text }: { icon: ReactNode; text: string }) {
  return (
    <div className="flex items-center gap-3 p-4 bg-card rounded-lg border border-border hover:border-primary/50 transition-all duration-300 group micro-lift micro-glow">
      <div className="flex-shrink-0 text-primary group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>
      <p className="text-xs md:text-sm text-foreground/80 leading-snug">{text}</p>
    </div>
  );
}
