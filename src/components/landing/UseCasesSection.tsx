import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Mic, Image, Video, GraduationCap, Plane, Compass, Sparkles, 
  ShoppingCart, ChevronLeft, ChevronRight, Blocks, Infinity 
} from "lucide-react";

import usecaseTravel from "@/assets/usecase-travel.png";
import usecaseCareer from "@/assets/usecase-career.png";
import usecasePersonalization from "@/assets/usecase-personalization.png";
import usecaseVoice from "@/assets/usecase-voice.png";
import usecaseImage from "@/assets/usecase-image.png";
import usecaseVideo from "@/assets/usecase-video.png";
import usecaseLearning from "@/assets/usecase-learning.png";
import usecaseIntegrations from "@/assets/usecase-integrations.png";
import usecaseShopping from "@/assets/usecase-shopping.png";
import usecaseUnlimited from "@/assets/usecase-unlimited.png";

const useCasesRow = [
  {
    icon: Plane,
    title: "Travel Planning",
    description: "Plan trips, find destinations, and build itineraries.",
    image: usecaseTravel,
  },
  {
    icon: Compass,
    title: "Life & Career Advice",
    description: "Navigate decisions with thoughtful, personalized guidance.",
    image: usecaseCareer,
  },
  {
    icon: Sparkles,
    title: "Personalization",
    description: "Discover your archetype and tailor responses to your style.",
    image: usecasePersonalization,
  },
  {
    icon: ShoppingCart,
    title: "Shopping Assistant",
    description: "Compare products, find deals, and make smarter purchases.",
    image: usecaseShopping,
  },
  {
    icon: GraduationCap,
    title: "Learning & Research",
    description: "Personalized learning that adapts to how you think.",
    image: usecaseLearning,
  },
];

const featuresRow = [
  {
    icon: Mic,
    title: "Voice Assistant",
    description: "Talk naturally, get answers instantly.",
    image: usecaseVoice,
  },
  {
    icon: Image,
    title: "Image Generation",
    description: "Generate stunning visuals from text prompts.",
    image: usecaseImage,
  },
  {
    icon: Video,
    title: "Video Creation",
    description: "Scripts, storyboards, and clips—made easy.",
    image: usecaseVideo,
  },
  {
    icon: Blocks,
    title: "App Integrations",
    description: "Connect seamlessly across your favorite tools.",
    image: usecaseIntegrations,
  },
  {
    icon: Infinity,
    title: "Unlimited Prompting",
    description: "No limits on your creativity and productivity.",
    image: usecaseUnlimited,
  },
];

interface CarouselRowProps {
  items: typeof useCasesRow;
  title: string;
  subtitle: string;
  delay?: number;
}

const CarouselRow = ({ items, title, subtitle, delay = 0 }: CarouselRowProps) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    checkScroll();
    const ref = scrollRef.current;
    if (ref) {
      ref.addEventListener('scroll', checkScroll);
      return () => ref.removeEventListener('scroll', checkScroll);
    }
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 300;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <motion.div 
      className="space-y-6"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
    >
      {/* Row Header */}
      <div className="text-center space-y-2">
        <h3 className="text-xl md:text-2xl font-semibold">{title}</h3>
        {subtitle && <p className="text-sm text-muted-foreground">{subtitle}</p>}
      </div>

      {/* Carousel */}
      <div className="relative">
        {/* Navigation Buttons */}
        <Button
          variant="outline"
          size="icon"
          className={`absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 rounded-full w-10 h-10 bg-background/80 backdrop-blur-sm transition-opacity ${
            canScrollLeft ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
          onClick={() => scroll('left')}
        >
          <ChevronLeft className="w-5 h-5" />
        </Button>
        
        <Button
          variant="outline"
          size="icon"
          className={`absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 rounded-full w-10 h-10 bg-background/80 backdrop-blur-sm transition-opacity ${
            canScrollRight ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
          onClick={() => scroll('right')}
        >
          <ChevronRight className="w-5 h-5" />
        </Button>

        {/* Cards Container */}
        <div
          ref={scrollRef}
          className="flex gap-5 overflow-x-auto scrollbar-hide pb-4 snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {items.map((item, index) => (
            <UseCaseCard key={index} {...item} index={index} />
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export const UseCasesSection = () => {
  return (
    <section className="py-20 px-6 bg-secondary/30">
      <div className="max-w-6xl mx-auto space-y-16">
        {/* Main Header */}
        <motion.div 
          className="text-center space-y-3"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
            See <span className="text-pro text-4xl md:text-5xl lg:text-6xl font-extrabold">Pro</span> in Action
          </h2>
        </motion.div>

        {/* Use Cases Row */}
        <CarouselRow 
          items={useCasesRow} 
          title="Simplify Your Life" 
          subtitle=""
          delay={0.1}
        />

        {/* Features Row */}
        <CarouselRow 
          items={featuresRow} 
          title="Become More Productive" 
          subtitle=""
          delay={0.1}
        />
      </div>
    </section>
  );
};

interface UseCaseCardProps {
  icon: React.ElementType;
  title: string;
  description: string;
  image: string;
  index: number;
}

const UseCaseCard = ({ icon: Icon, title, description, image, index }: UseCaseCardProps) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.4, delay: index * 0.1, ease: "easeOut" }}
  >
    <Card className="flex-shrink-0 w-72 snap-center bg-card/80 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all duration-300 hover:glow-sm group overflow-hidden">
      <CardContent className="p-0">
        {/* Image Preview */}
        <div className="relative aspect-square overflow-hidden rounded-t-lg">
          <img
            src={image}
            alt={`${title} - ChatGPT interface`}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
        {/* Text Content */}
        <div className="p-4 space-y-1">
          <div className="flex items-center gap-2">
            <Icon className="w-4 h-4 text-foreground" />
            <h3 className="text-base font-semibold">{title}</h3>
          </div>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
      </CardContent>
    </Card>
  </motion.div>
);
