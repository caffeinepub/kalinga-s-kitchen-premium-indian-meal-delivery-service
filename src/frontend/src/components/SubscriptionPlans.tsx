import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check } from 'lucide-react';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { useParallax } from '../hooks/useParallax';

const plans = [
  {
    name: 'Corporate Plan',
    price: '₹3,380',
    period: 'month',
    description: 'For Busy Professionals',
    targetAudience: 'Working professionals in Patia tech parks',
    popular: true,
    features: [
      '26 Lunches per month',
      'Weekend off',
      'Standard spice level',
      'Delivered to your desk',
      'Temperature controlled',
      'Calorie counted meals'
    ],
    buttonText: 'Book via WhatsApp'
  },
  {
    name: 'Care Plan',
    price: '₹4,500',
    period: 'month',
    description: 'For Parents & Seniors',
    targetAudience: 'Senior citizens and health-conscious families',
    popular: false,
    features: [
      'Lunch + Dinner daily',
      'Soft texture options',
      'Low salt & oil',
      'Diabetic-friendly sweets',
      'Senior-friendly portions',
      'Customizable spice levels'
    ],
    buttonText: 'Inquire for Parents'
  },
  {
    name: 'Trial Week',
    price: '₹850',
    period: 'week',
    description: 'For First Timers',
    targetAudience: 'New customers wanting to experience our service',
    popular: false,
    features: [
      '6 days of lunch',
      'Experience all cuisines',
      'No commitment',
      'Full menu access',
      'Same quality standards',
      'Perfect to get started'
    ],
    buttonText: 'Start My Trial'
  }
];

export function SubscriptionPlans() {
  const { ref: headerRef, isVisible: headerVisible } = useRevealOnScroll();
  const backgroundParallax = useParallax({ speed: 0.15, direction: 'down' });
  const whatsappLink = "https://wa.me/9124654415?text=Hi%20Kalinga%20Kitchen,%20I%20am%20interested%20in%20your%20subscription%20plan.";

  const handlePlanClick = () => {
    window.open(whatsappLink, '_blank');
  };

  return (
    <section id="plans" className="py-16 md:py-24 bg-background scroll-mt-16 relative overflow-hidden">
      {/* Subtle parallax background layer */}
      <div 
        ref={backgroundParallax.ref}
        className="absolute inset-0 pointer-events-none parallax-bg"
        style={backgroundParallax.style}
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-secondary/5 via-primary/5 to-transparent opacity-50" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div ref={headerRef} className={`text-center mb-12 md:mb-16 reveal-section ${headerVisible ? 'is-visible' : ''}`}>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-foreground">
            Choose Your <span className="text-primary">Plan</span>
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            Flexible subscription options designed for your lifestyle and dietary needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <PlanCard key={plan.name} plan={plan} index={index} onPlanClick={handlePlanClick} />
          ))}
        </div>

        {/* Additional Info */}
        <AdditionalInfo />
      </div>
    </section>
  );
}

function PlanCard({ plan, index, onPlanClick }: { plan: typeof plans[0]; index: number; onPlanClick: () => void }) {
  const { ref, isVisible } = useRevealOnScroll();

  return (
    <div ref={ref} className={`reveal-section ${isVisible ? 'is-visible' : ''}`}>
      <Card 
        className={`relative overflow-hidden transition-all duration-300 h-full flex flex-col bg-card micro-lift micro-glow ${
          plan.popular ? 'border-2 border-primary lg:scale-105' : 'border border-border'
        }`}
      >
        {plan.popular && (
          <div className="absolute top-0 right-0 z-10">
            <Badge className="rounded-none rounded-bl-lg bg-primary text-primary-foreground px-4 py-1.5 text-sm">
              Most Popular
            </Badge>
          </div>
        )}
        
        <CardHeader className="text-center pb-6 pt-8 bg-gradient-to-br from-primary/5 to-secondary/5">
          <CardTitle className="text-2xl md:text-3xl mb-2">{plan.name}</CardTitle>
          <CardDescription className="text-base md:text-lg">{plan.description}</CardDescription>
          <p className="text-xs md:text-sm text-muted-foreground mt-2 italic">{plan.targetAudience}</p>
          <div className="mt-5">
            <span className="text-4xl md:text-5xl font-bold text-primary">{plan.price}</span>
            <span className="text-muted-foreground text-base md:text-lg">/{plan.period}</span>
          </div>
        </CardHeader>

        <CardContent className="space-y-3 pb-6 flex-1 px-5">
          {plan.features.map((feature, idx) => (
            <div key={idx} className="flex items-start gap-2.5">
              <div className="flex-shrink-0 w-5 h-5 rounded-full bg-secondary/20 flex items-center justify-center mt-0.5">
                <Check className="w-3 h-3 text-secondary" />
              </div>
              <span className="text-sm md:text-base text-muted-foreground">{feature}</span>
            </div>
          ))}
        </CardContent>

        <CardFooter className="pt-0 px-5 pb-5">
          <Button 
            className="w-full text-base py-5 transition-all duration-300 micro-lift micro-shine"
            variant={plan.popular ? 'default' : 'outline'}
            size="lg"
            onClick={onPlanClick}
          >
            {plan.buttonText}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}

function AdditionalInfo() {
  const { ref, isVisible } = useRevealOnScroll();

  return (
    <div ref={ref} className={`mt-12 text-center reveal-section ${isVisible ? 'is-visible' : ''}`}>
      <p className="text-sm md:text-base text-muted-foreground">
        All plans include free delivery in Patia area • Cancel anytime • No hidden charges
      </p>
    </div>
  );
}
