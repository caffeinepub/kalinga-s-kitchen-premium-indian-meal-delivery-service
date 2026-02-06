import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Activity, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

export function BMICalculator() {
  const [height, setHeight] = useState(170);
  const [weight, setWeight] = useState(70);
  const { ref: headerRef, isVisible: headerVisible } = useRevealOnScroll();
  const { ref: cardRef, isVisible: cardVisible } = useRevealOnScroll();
  
  const calculateBMI = () => {
    const heightInMeters = height / 100;
    return (weight / (heightInMeters * heightInMeters)).toFixed(1);
  };

  const bmi = parseFloat(calculateBMI());

  const getBMICategory = () => {
    if (bmi < 18.5) return { category: 'Underweight', color: 'text-blue-400', icon: TrendingDown };
    if (bmi < 25) return { category: 'Normal', color: 'text-secondary', icon: Minus };
    if (bmi < 30) return { category: 'Overweight', color: 'text-accent', icon: TrendingUp };
    return { category: 'Obese', color: 'text-destructive', icon: TrendingUp };
  };

  const getRecommendations = () => {
    const category = getBMICategory().category;
    
    switch (category) {
      case 'Underweight':
        return {
          title: 'Nourish & Strengthen',
          foods: ['Increase protein-rich meals', 'Add healthy fats like ghee', 'Include calorie-dense foods', 'Try our Care Plan with both lunch & dinner'],
          habits: ['Eat frequent small meals', 'Include strength training', 'Stay hydrated', 'Get adequate sleep']
        };
      case 'Normal':
        return {
          title: 'Maintain & Thrive',
          foods: ['Continue balanced meals', 'Enjoy our diverse weekly menu', 'Keep portion sizes consistent', 'Maintain variety in your diet'],
          habits: ['Regular physical activity', 'Consistent meal times', 'Stay active throughout the day', 'Monitor your weight monthly']
        };
      case 'Overweight':
        return {
          title: 'Balance & Reduce',
          foods: ['Focus on calorie-counted meals', 'Increase vegetable portions', 'Choose our Corporate Plan', 'Limit sweets to weekends'],
          habits: ['Increase daily activity', 'Practice portion control', 'Walk after meals', 'Stay hydrated with water']
        };
      case 'Obese':
        return {
          title: 'Transform & Heal',
          foods: ['Opt for low-oil preparations', 'Increase fiber intake', 'Choose our calorie-counted options', 'Consult a nutritionist'],
          habits: ['Start with light exercise', 'Track your meals', 'Set realistic goals', 'Seek professional guidance']
        };
      default:
        return { title: '', foods: [], habits: [] };
    }
  };

  const { category, color, icon: Icon } = getBMICategory();
  const recommendations = getRecommendations();

  return (
    <section id="bmi" className="py-16 md:py-24 bg-background scroll-mt-16">
      <div className="container mx-auto px-4">
        <div ref={headerRef} className={`text-center mb-12 md:mb-16 reveal-section ${headerVisible ? 'is-visible' : ''}`}>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-foreground">
            Know Your <span className="text-primary">Health</span>
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            Calculate your BMI and get personalized meal recommendations
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div ref={cardRef} className={`reveal-section ${cardVisible ? 'is-visible' : ''}`}>
            <Card className="overflow-hidden shadow-xl border border-border bg-card micro-lift micro-glow">
              <CardHeader className="text-center pb-6 bg-gradient-to-br from-primary/5 to-secondary/5">
                <CardTitle className="text-2xl md:text-3xl flex items-center justify-center gap-2">
                  <Activity className="w-6 h-6 md:w-7 md:h-7 text-primary" />
                  BMI Calculator
                </CardTitle>
                <CardDescription className="text-base mt-2">
                  Body Mass Index - Your health indicator
                </CardDescription>
              </CardHeader>

              <CardContent className="p-6 md:p-8 space-y-8">
                {/* Input Controls */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Height Slider */}
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <Label htmlFor="height" className="text-base font-semibold">Height</Label>
                      <span className="text-xl font-bold text-primary">{height} cm</span>
                    </div>
                    <Slider
                      id="height"
                      min={120}
                      max={220}
                      step={1}
                      value={[height]}
                      onValueChange={(value) => setHeight(value[0])}
                      className="cursor-pointer"
                    />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>120 cm</span>
                      <span>220 cm</span>
                    </div>
                  </div>

                  {/* Weight Slider */}
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <Label htmlFor="weight" className="text-base font-semibold">Weight</Label>
                      <span className="text-xl font-bold text-primary">{weight} kg</span>
                    </div>
                    <Slider
                      id="weight"
                      min={30}
                      max={150}
                      step={1}
                      value={[weight]}
                      onValueChange={(value) => setWeight(value[0])}
                      className="cursor-pointer"
                    />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>30 kg</span>
                      <span>150 kg</span>
                    </div>
                  </div>
                </div>

                {/* BMI Result */}
                <div className="text-center py-6 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-xl border border-primary/20 micro-glow">
                  <p className="text-base text-muted-foreground mb-2">Your BMI</p>
                  <div className="flex items-center justify-center gap-3 mb-3">
                    <span className="text-5xl md:text-6xl font-bold text-primary">{bmi}</span>
                    <Icon className={`w-10 h-10 ${color}`} />
                  </div>
                  <div className={`inline-flex items-center gap-2 px-5 py-2 rounded-full bg-background border ${color.replace('text-', 'border-')}`}>
                    <span className={`text-lg md:text-xl font-bold ${color}`}>{category}</span>
                  </div>
                </div>

                {/* BMI Range Indicator */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-medium">
                    <span className="text-blue-400">Underweight</span>
                    <span className="text-secondary">Normal</span>
                    <span className="text-accent">Overweight</span>
                    <span className="text-destructive">Obese</span>
                  </div>
                  <div className="h-2 rounded-full overflow-hidden flex">
                    <div className="bg-blue-400 flex-1" />
                    <div className="bg-secondary flex-1" />
                    <div className="bg-accent flex-1" />
                    <div className="bg-destructive flex-1" />
                  </div>
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>&lt;18.5</span>
                    <span>18.5-24.9</span>
                    <span>25-29.9</span>
                    <span>≥30</span>
                  </div>
                </div>

                {/* Recommendations */}
                <div className="space-y-5 pt-5 border-t border-border">
                  <h3 className="text-xl md:text-2xl font-bold text-center mb-5">
                    {recommendations.title}
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {/* Food Recommendations */}
                    <div className="p-5 bg-primary/5 rounded-lg border border-primary/20 micro-lift">
                      <h4 className="text-lg font-bold mb-3 flex items-center gap-2">
                        <span className="text-xl">🍽️</span>
                        Food Choices
                      </h4>
                      <ul className="space-y-2">
                        {recommendations.foods.map((food, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="text-primary mt-0.5">✓</span>
                            <span className="text-sm">{food}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Habit Recommendations */}
                    <div className="p-5 bg-secondary/5 rounded-lg border border-secondary/20 micro-lift">
                      <h4 className="text-lg font-bold mb-3 flex items-center gap-2">
                        <span className="text-xl">💪</span>
                        Daily Habits
                      </h4>
                      <ul className="space-y-2">
                        {recommendations.habits.map((habit, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="text-secondary mt-0.5">✓</span>
                            <span className="text-sm">{habit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
