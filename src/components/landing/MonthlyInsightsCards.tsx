import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";

import septemberImage from "@/assets/monthly-september.png";
import octoberImage from "@/assets/monthly-october.png";
import novemberImage from "@/assets/monthly-november.png";
import decemberImage from "@/assets/monthly-december.png";

interface MonthlyInsight {
  month: string;
  title: string;
  description: string;
  gradientFrom: string;
  gradientTo: string;
  glowColor: string;
  image: string;
}

const monthlyInsights: MonthlyInsight[] = [
  {
    month: "September",
    title: "Social & Exploration",
    description: "You spent time connecting with friends and exploring new ideas together.",
    gradientFrom: "from-amber-100/80",
    gradientTo: "to-orange-50/60",
    glowColor: "bg-amber-200/40",
    image: septemberImage,
  },
  {
    month: "October",
    title: "Relationships",
    description: "Deep conversations about the people who matter most in your life.",
    gradientFrom: "from-rose-100/80",
    gradientTo: "to-pink-50/60",
    glowColor: "bg-rose-200/40",
    image: octoberImage,
  },
  {
    month: "November",
    title: "Focus & Priorities",
    description: "A month of clarity—zeroing in on what truly matters to you.",
    gradientFrom: "from-violet-100/80",
    gradientTo: "to-purple-50/60",
    glowColor: "bg-violet-200/40",
    image: novemberImage,
  },
  {
    month: "December",
    title: "Reflection",
    description: "Looking back, making sense of the year, and preparing for what's next.",
    gradientFrom: "from-teal-100/80",
    gradientTo: "to-cyan-50/60",
    glowColor: "bg-teal-200/40",
    image: decemberImage,
  },
];

const MonthlyInsightCard = ({ insight }: { insight: MonthlyInsight }) => {
  return (
    <div className="relative group">
      {/* Glow effect */}
      <div className={`absolute inset-0 ${insight.glowColor} rounded-2xl blur-xl scale-90 opacity-60 group-hover:opacity-80 transition-opacity`} />
      
      <Card className={`relative bg-gradient-to-br ${insight.gradientFrom} ${insight.gradientTo} backdrop-blur-xl border-border/30 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] min-w-[200px] lg:min-w-0`}>
        <CardContent className="p-4 space-y-3">
          {/* Image */}
          <div className="w-full aspect-square rounded-xl overflow-hidden">
            <img 
              src={insight.image} 
              alt={insight.title}
              className="w-full h-full object-cover"
            />
          </div>
          
          {/* Month Label */}
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
            {insight.month}
          </p>
          
          {/* Title */}
          <h3 className="text-lg font-semibold text-foreground leading-snug">
            {insight.title}
          </h3>
          
          {/* Description */}
          <p className="text-sm text-muted-foreground leading-relaxed">
            {insight.description}
          </p>
          
          {/* CTA Button */}
          <Button 
            variant="ghost" 
            size="sm" 
            className="mt-1 px-0 text-primary hover:text-primary/80 hover:bg-transparent"
          >
            Dive in for insights
            <ArrowRight className="w-4 h-4 ml-1" />
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export const MonthlyInsightsCards = () => {
  const isMobile = useIsMobile();

  if (isMobile) {
    return (
      <div className="w-full overflow-x-auto pb-4 -mx-6 px-6">
        <div className="flex gap-4" style={{ width: "max-content" }}>
          {monthlyInsights.map((insight) => (
            <div key={insight.month} className="w-[240px] flex-shrink-0">
              <MonthlyInsightCard insight={insight} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-xl">
      <div className="grid grid-cols-2 gap-4">
        {monthlyInsights.map((insight) => (
          <MonthlyInsightCard key={insight.month} insight={insight} />
        ))}
      </div>
    </div>
  );
};
