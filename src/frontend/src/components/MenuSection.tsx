import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Utensils, Drumstick } from 'lucide-react';

const lunchMenu = [
  {
    day: 'Monday',
    cuisine: 'Punjabi',
    items: ['Jeera Rice', 'Butter Phulka', 'Dal Makhani', 'Paneer Butter Masala', 'Green Salad', 'Mini Gulab Jamun'],
    image: '/assets/generated/punjabi-8cp-tray.dim_400x300.jpg',
    isNonVeg: false
  },
  {
    day: 'Tuesday',
    cuisine: 'Odia',
    items: ['Arwa Rice', 'Phulka', 'Dalma', 'Potala Rasa', 'Saga Bhaja', 'Rice Kheer'],
    image: '/assets/generated/odia-8cp-tray.dim_400x300.jpg',
    isNonVeg: false
  },
  {
    day: 'Wednesday',
    cuisine: 'Andhra',
    items: ['Lemon Rice', 'Chapati', 'Tomato Pappu', 'Aloo 65', 'Fried Papad', 'Semiya Payasam'],
    image: '/assets/generated/andhra-8cp-tray.dim_400x300.jpg',
    isNonVeg: false,
    nonVegOption: 'Fish Curry (Rohu/Bhakur Mustard Base)'
  },
  {
    day: 'Thursday',
    cuisine: 'Rajasthani',
    items: ['Steamed Rice', 'Missi Roti', 'Panchmel Dal', 'Gatta Curry', 'Kachumber', 'Boondi Ladoo'],
    image: '/assets/generated/rajasthani-8cp-tray.dim_400x300.jpg',
    isNonVeg: false
  },
  {
    day: 'Friday',
    cuisine: 'Bengali',
    items: ['Ghee Rice', 'Chapati', 'Cholar Dal', 'Aloo Dum', 'Begun Bhaja', 'Rosogolla'],
    image: '/assets/generated/bengali-8cp-tray.dim_400x300.jpg',
    isNonVeg: false,
    nonVegOption: 'Chicken Kassa (Odia Style)'
  },
  {
    day: 'Saturday',
    cuisine: 'Maharashtrian',
    items: ['Plain Rice', 'Bhakri/Roti', 'Varan', 'Bharli Vangi', 'Koshimbir', 'Shrikhand'],
    image: '/assets/generated/maharashtrian-8cp-tray.dim_400x300.jpg',
    isNonVeg: false
  },
  {
    day: 'Sunday',
    cuisine: 'Hyderabadi',
    items: ['Veg Biryani', 'Mirchi Salan', 'Burani Raita', 'Paneer 65', 'Masala Papad', 'Double Ka Meetha'],
    image: '/assets/generated/hyderabadi-8cp-tray.dim_400x300.jpg',
    isNonVeg: false,
    nonVegOption: 'Egg Curry (2 Eggs) or Mutton'
  }
];

const dinnerMenu = [
  {
    day: 'Monday',
    cuisine: 'Comfort Punjabi',
    items: ['Steamed Rice', 'Soft Roti', 'Yellow Dal', 'Aloo Gobi', 'Cucumber Raita', 'Kheer'],
    image: '/assets/generated/punjabi-8cp-tray.dim_400x300.jpg',
    isNonVeg: false
  },
  {
    day: 'Tuesday',
    cuisine: 'Comfort Odia',
    items: ['Plain Rice', 'Phulka', 'Moong Dal', 'Aloo Bhaja', 'Tomato Chutney', 'Chhena Poda'],
    image: '/assets/generated/odia-8cp-tray.dim_400x300.jpg',
    isNonVeg: false
  },
  {
    day: 'Wednesday',
    cuisine: 'Comfort South',
    items: ['Curd Rice', 'Soft Chapati', 'Sambar', 'Beans Poriyal', 'Pickle', 'Payasam'],
    image: '/assets/generated/andhra-8cp-tray.dim_400x300.jpg',
    isNonVeg: false
  },
  {
    day: 'Thursday',
    cuisine: 'Comfort North',
    items: ['Jeera Rice', 'Roti', 'Rajma', 'Mixed Veg', 'Salad', 'Halwa'],
    image: '/assets/generated/rajasthani-8cp-tray.dim_400x300.jpg',
    isNonVeg: false
  },
  {
    day: 'Friday',
    cuisine: 'Comfort Bengali',
    items: ['Plain Rice', 'Chapati', 'Dal', 'Aloo Posto', 'Papad', 'Mishti Doi'],
    image: '/assets/generated/bengali-8cp-tray.dim_400x300.jpg',
    isNonVeg: false
  },
  {
    day: 'Saturday',
    cuisine: 'Comfort Western',
    items: ['Pulao', 'Roti', 'Dal Fry', 'Paneer Bhurji', 'Raita', 'Fruit Custard'],
    image: '/assets/generated/maharashtrian-8cp-tray.dim_400x300.jpg',
    isNonVeg: false
  },
  {
    day: 'Sunday',
    cuisine: 'Comfort Special',
    items: ['Ghee Rice', 'Paratha', 'Dal Tadka', 'Veg Korma', 'Salad', 'Gulab Jamun'],
    image: '/assets/generated/hyderabadi-8cp-tray.dim_400x300.jpg',
    isNonVeg: false
  }
];

export function MenuSection() {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  return (
    <section id="menu" className="relative py-16 md:py-24 bg-background scroll-mt-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 md:mb-16 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-foreground">
            Weekly <span className="text-primary">Menu</span>
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            Experience authentic flavors from across India, crafted fresh daily in our 5-star hotel kitchens
          </p>
        </div>

        <Tabs defaultValue="lunch" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-10 h-auto p-1 bg-card">
            <TabsTrigger value="lunch" className="text-sm md:text-base py-3">
              <Utensils className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">Lunch (Corporate Focus)</span>
              <span className="sm:hidden">Lunch</span>
            </TabsTrigger>
            <TabsTrigger value="dinner" className="text-sm md:text-base py-3">
              <Utensils className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">Dinner (Comfort Focus)</span>
              <span className="sm:hidden">Dinner</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="lunch" className="space-y-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 md:gap-6">
              {lunchMenu.map((menu, index) => (
                <div 
                  key={menu.day}
                  className="animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.08}s` }}
                >
                  <MenuCard
                    {...menu}
                    isHovered={hoveredCard === `lunch-${menu.day}`}
                    onHover={() => setHoveredCard(`lunch-${menu.day}`)}
                    onLeave={() => setHoveredCard(null)}
                  />
                </div>
              ))}
            </div>

            {/* Non-Veg Highlight */}
            <div className="mt-12 p-6 md:p-8 bg-card rounded-xl border border-border animate-fade-in-up">
              <h3 className="text-xl md:text-2xl font-bold mb-5 flex items-center gap-2">
                <Drumstick className="w-5 h-5 md:w-6 md:h-6 text-primary" />
                Non-Veg Options Available
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <NonVegCard day="Wednesday" cuisine="Coastal" option="Fish Curry (Rohu/Bhakur Mustard Base)" />
                <NonVegCard day="Friday" cuisine="Mughlai" option="Chicken Kassa (Odia Style)" />
                <NonVegCard day="Sunday" cuisine="Special" option="Egg Curry (2 Eggs) or Mutton" />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="dinner">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 md:gap-6">
              {dinnerMenu.map((menu, index) => (
                <div 
                  key={menu.day}
                  className="animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.08}s` }}
                >
                  <MenuCard
                    {...menu}
                    isHovered={hoveredCard === `dinner-${menu.day}`}
                    onHover={() => setHoveredCard(`dinner-${menu.day}`)}
                    onLeave={() => setHoveredCard(null)}
                  />
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}

interface MenuCardProps {
  day: string;
  cuisine: string;
  items: string[];
  image: string;
  isNonVeg: boolean;
  nonVegOption?: string;
  isHovered: boolean;
  onHover: () => void;
  onLeave: () => void;
}

function MenuCard({ day, cuisine, items, image, nonVegOption, isHovered, onHover, onLeave }: MenuCardProps) {
  return (
    <Card 
      className="overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer h-full flex flex-col group bg-card border-border"
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
    >
      <div className="relative h-48 overflow-hidden">
        <img 
          src={image} 
          alt={`${cuisine} 8-Compartment Tray`}
          loading="lazy"
          className={`w-full h-full object-cover transition-transform duration-500 ${isHovered ? 'scale-110' : 'scale-100'}`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
        <div className="absolute bottom-3 left-3 right-3">
          <h3 className="text-foreground font-bold text-lg md:text-xl">{day}</h3>
          <p className="text-foreground/90 text-sm md:text-base">{cuisine}</p>
        </div>
        {nonVegOption && (
          <Badge className="absolute top-3 right-3 bg-primary text-primary-foreground text-xs md:text-sm">
            <Drumstick className="w-3 h-3 mr-1" />
            Non-Veg
          </Badge>
        )}
      </div>
      <CardContent className="p-4 flex-1 flex flex-col">
        <ul className="space-y-1.5 text-sm flex-1">
          {items.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="text-secondary mt-0.5 flex-shrink-0">•</span>
              <span className="text-muted-foreground group-hover:text-foreground transition-colors duration-300">{item}</span>
            </li>
          ))}
        </ul>
        {nonVegOption && (
          <div className="mt-3 pt-3 border-t border-border">
            <p className="text-xs font-semibold text-primary flex items-center gap-1.5">
              <Drumstick className="w-3 h-3" />
              {nonVegOption}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function NonVegCard({ day, cuisine, option }: { day: string; cuisine: string; option: string }) {
  return (
    <div className="p-4 bg-background rounded-lg border border-border hover:border-primary/50 transition-all duration-300">
      <div className="flex items-start gap-2 mb-2">
        <Drumstick className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
        <div>
          <p className="font-bold text-sm md:text-base">{day}</p>
          <p className="text-xs text-muted-foreground">{cuisine}</p>
        </div>
      </div>
      <p className="text-xs md:text-sm text-foreground/80">{option}</p>
    </div>
  );
}
