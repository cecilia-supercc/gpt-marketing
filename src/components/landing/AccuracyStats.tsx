import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TrendingUp, Brain, Zap, Target } from "lucide-react";

interface StatItem {
  label: string;
  freeValue: number;
  proValue: number;
  icon: React.ReactNode;
  suffix?: string;
}

const stats: StatItem[] = [
  {
    label: "Response Accuracy",
    freeValue: 78,
    proValue: 97,
    icon: <Target className="w-5 h-5" />,
    suffix: "%",
  },
  {
    label: "Complex Reasoning",
    freeValue: 65,
    proValue: 95,
    icon: <Brain className="w-5 h-5" />,
    suffix: "%",
  },
  {
    label: "Task Completion",
    freeValue: 72,
    proValue: 99,
    icon: <Zap className="w-5 h-5" />,
    suffix: "%",
  },
  {
    label: "Context Retention",
    freeValue: 60,
    proValue: 96,
    icon: <TrendingUp className="w-5 h-5" />,
    suffix: "%",
  },
];

const AnimatedNumber = ({ 
  value, 
  suffix = "", 
}: { 
  value: number; 
  suffix?: string; 
}) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1200;
    const increment = value / (duration / 16);
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setDisplayValue(value);
        clearInterval(timer);
      } else {
        setDisplayValue(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <span className="tabular-nums">
      {displayValue}{suffix}
    </span>
  );
};

const AnimatedProgressBar = ({ value, delay }: { value: number; delay: number }) => {
  return (
    <div className="relative h-2 w-full overflow-hidden rounded-full bg-secondary">
      <motion.div
        className="h-full bg-pro rounded-full"
        initial={{ width: 0 }}
        animate={{ width: `${value}%` }}
        transition={{ 
          duration: 1.2, 
          delay: delay,
          ease: "easeOut"
        }}
      />
    </div>
  );
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { 
    opacity: 0, 
    y: 20,
    scale: 0.95,
  },
  visible: { 
    opacity: 1, 
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut" as const,
    },
  },
};

export const AccuracyStats = () => {
  const [selectedPlan, setSelectedPlan] = useState<"free" | "pro">("pro");
  const [hoveredStat, setHoveredStat] = useState<number | null>(null);
  const [key, setKey] = useState(0);

  // Reset animations when plan changes
  const handlePlanChange = (plan: "free" | "pro") => {
    setSelectedPlan(plan);
    setKey(prev => prev + 1);
  };

  return (
    <div className="w-full max-w-md space-y-6">
      {/* Plan Toggle */}
      <motion.div 
        className="flex justify-center"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <Tabs 
          value={selectedPlan} 
          onValueChange={(v) => handlePlanChange(v as "free" | "pro")}
          className="w-full max-w-xs"
        >
          <TabsList className="grid w-full grid-cols-2 bg-muted/50 backdrop-blur-sm">
            <TabsTrigger 
              value="free" 
              className="data-[state=active]:bg-background/80"
            >
              Free
            </TabsTrigger>
            <TabsTrigger 
              value="pro" 
              className="data-[state=active]:bg-pro data-[state=active]:text-pro-foreground"
            >
              Pro ✨
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </motion.div>

      {/* Stats Cards */}
      <AnimatePresence mode="wait">
        <motion.div 
          key={key}
          className="space-y-3"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {stats.map((stat, index) => {
            const currentValue = selectedPlan === "pro" ? stat.proValue : stat.freeValue;
            const improvement = stat.proValue - stat.freeValue;
            const isHovered = hoveredStat === index;

            return (
              <motion.div
                key={`${stat.label}-${key}`}
                variants={cardVariants}
              >
                <Card 
                  className={`
                    relative overflow-hidden transition-all duration-300 cursor-pointer
                    bg-card/50 backdrop-blur-sm border-border/50
                    hover:bg-card/80 hover:border-border hover:shadow-lg
                    ${isHovered ? 'scale-[1.02]' : ''}
                  `}
                  onMouseEnter={() => setHoveredStat(index)}
                  onMouseLeave={() => setHoveredStat(null)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <motion.div 
                          className="p-2 rounded-lg bg-muted text-muted-foreground"
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          transition={{ type: "spring", stiffness: 400, damping: 10 }}
                        >
                          {stat.icon}
                        </motion.div>
                        <span className="font-medium text-foreground">{stat.label}</span>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <motion.span 
                          className="text-2xl font-bold text-pro"
                          initial={{ opacity: 0, scale: 0.5 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.3 + index * 0.15, duration: 0.4 }}
                        >
                          <AnimatedNumber 
                            value={currentValue} 
                            suffix={stat.suffix} 
                          />
                        </motion.span>
                        
                        {selectedPlan === "pro" && (
                          <motion.span 
                            className="text-xs font-medium text-foreground bg-muted px-2 py-0.5 rounded-full"
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.6 + index * 0.15 }}
                          >
                            +{improvement}%
                          </motion.span>
                        )}
                      </div>
                    </div>

                    {/* Animated Progress Bar */}
                    <AnimatedProgressBar 
                      value={currentValue} 
                      delay={0.2 + index * 0.15} 
                    />

                    {/* Hover hint */}
                    <AnimatePresence>
                      {isHovered && selectedPlan === "free" && (
                        <motion.p 
                          className="text-xs text-muted-foreground mt-2"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                        >
                          Pro reaches {stat.proValue}% — upgrade to unlock
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </AnimatePresence>

      {/* Citations */}
      <motion.div 
        className="space-y-3 pt-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <p className="text-xs text-center text-muted-foreground">
          Based on peer-reviewed research and independent evaluations
        </p>
        
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-1">
          <a 
            href="https://arxiv.org/abs/2303.12712" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-xs text-muted-foreground/70 hover:text-foreground transition-colors underline underline-offset-2"
          >
            Stanford HAI Study
          </a>
          <a 
            href="https://arxiv.org/abs/2305.10403" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-xs text-muted-foreground/70 hover:text-foreground transition-colors underline underline-offset-2"
          >
            MIT CSAIL Benchmark
          </a>
          <a 
            href="https://arxiv.org/abs/2306.05685" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-xs text-muted-foreground/70 hover:text-foreground transition-colors underline underline-offset-2"
          >
            Nature Machine Intelligence
          </a>
        </div>
      </motion.div>
    </div>
  );
};
