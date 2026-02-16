import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Target, Brain, Zap, TrendingUp, Loader2, MapPin, Calendar, Plane } from "lucide-react";

import demoFoodNaples from "@/assets/demo-food-naples.jpg";
import demoArchitectureSagrada from "@/assets/demo-architecture-sagrada.jpg";
import demoBeachZakynthos from "@/assets/demo-beach-zakynthos.jpg";
import demoFestivalTomatina from "@/assets/demo-festival-tomatina.jpg";

interface StatItem {
  label: string;
  freeValue: number;
  proValue: number;
  icon: React.ReactNode;
  suffix: string;
}

const stats: StatItem[] = [
  { label: "Response Accuracy", freeValue: 82, proValue: 97, icon: <Target className="w-4 h-4" />, suffix: "%" },
  { label: "Complex Reasoning", freeValue: 78, proValue: 95, icon: <Brain className="w-4 h-4" />, suffix: "%" },
  { label: "Task Completion", freeValue: 85, proValue: 99, icon: <Zap className="w-4 h-4" />, suffix: "%" },
  { label: "Context Retention", freeValue: 76, proValue: 96, icon: <TrendingUp className="w-4 h-4" />, suffix: "%" },
];

const experiences = [
  { name: "Margherita Pizza", location: "Naples, Italy", category: "Cuisine", image: demoFoodNaples },
  { name: "Sagrada Familia", location: "Barcelona, Spain", category: "Architecture", image: demoArchitectureSagrada },
  { name: "Navagio Beach", location: "Zakynthos, Greece", category: "Beach", image: demoBeachZakynthos },
  { name: "La Tomatina", location: "Buñol, Spain", category: "Festival", image: demoFestivalTomatina },
];

const itinerary = [
  { day: "Day 1-4", location: "Naples & Amalfi", highlight: "Pizza birthplace, Pompeii ruins" },
  { day: "Day 5-7", location: "Barcelona", highlight: "Gaudí masterpieces, La Boqueria" },
  { day: "Day 8-10", location: "Buñol & Valencia", highlight: "La Tomatina festival, paella" },
  { day: "Day 11-14", location: "Greek Islands", highlight: "Navagio Beach, Santorini sunsets" },
];

const userPrompt = "Plan a 2-week romantic trip to Europe with beaches, authentic culture and architecture";

const TypewriterText = ({ text, speed = 40, onComplete }: { text: string; speed?: number; onComplete?: () => void }) => {
  const [displayedText, setDisplayedText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < text.length) {
      const timer = setTimeout(() => {
        setDisplayedText(prev => prev + text[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, speed);
      return () => clearTimeout(timer);
    } else if (onComplete) {
      onComplete();
    }
  }, [currentIndex, text, speed, onComplete]);

  return <span>{displayedText}<span className="animate-pulse">|</span></span>;
};

const AnimatedBar = ({ freeValue, proValue, suffix }: { freeValue: number; proValue: number; suffix: string }) => {
  const [animatedPro, setAnimatedPro] = useState(0);
  const improvement = proValue - freeValue;

  useEffect(() => {
    const duration = 800;
    const steps = duration / 16;
    const proIncrement = proValue / steps;
    let step = 0;
    
    const timer = setInterval(() => {
      step++;
      if (step >= steps) {
        setAnimatedPro(proValue);
        clearInterval(timer);
      } else {
        setAnimatedPro(Math.floor(proIncrement * step));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [proValue]);

  return (
    <div className="space-y-2">
      {/* Bar container - smooth gradient from grey to green */}
      <div className="relative h-3 bg-muted/30 rounded-full overflow-hidden">
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full"
          style={{
            background: `linear-gradient(to right, rgb(156 163 175 / 0.5) 0%, rgb(156 163 175 / 0.5) ${(freeValue / proValue) * 100}%, rgb(64 64 64) ${(freeValue / proValue) * 100}%, rgb(64 64 64) 100%)`
          }}
          initial={{ width: 0 }}
          animate={{ width: `${proValue}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
      </div>
      {/* Labels - Free on left in grey, Pro on right */}
      <div className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground">
          Free {freeValue}{suffix}
        </span>
        <span className="text-sm font-bold text-foreground">
          Pro {animatedPro}{suffix} <span className="text-muted-foreground font-medium">(+{improvement}{suffix})</span>
        </span>
      </div>
    </div>
  );
};

export const InteractiveDemo = () => {
  const [phase, setPhase] = useState<"idle" | "typing" | "searching" | "images" | "planning" | "complete">("idle");
  const [visibleStats, setVisibleStats] = useState<number[]>([]);
  const [visibleExperiences, setVisibleExperiences] = useState<number[]>([]);
  const [visibleItinerary, setVisibleItinerary] = useState<number[]>([]);

  // Start animation cycle
  useEffect(() => {
    const timer = setTimeout(() => setPhase("typing"), 800);
    return () => clearTimeout(timer);
  }, []);

  // Show stats immediately on mount
  useEffect(() => {
    stats.forEach((_, i) => {
      setTimeout(() => setVisibleStats(prev => 
        prev.includes(i) ? prev : [...prev, i]
      ), 100 + i * 150);
    });
  }, []);

  // Phase transitions
  useEffect(() => {
    if (phase === "searching") {
      const timer = setTimeout(() => setPhase("images"), 1200);
      return () => clearTimeout(timer);
    }
    if (phase === "images") {
      experiences.forEach((_, i) => {
        setTimeout(() => setVisibleExperiences(prev => [...prev, i]), i * 350);
      });
      const timer = setTimeout(() => setPhase("planning"), experiences.length * 350 + 600);
      return () => clearTimeout(timer);
    }
    if (phase === "planning") {
      itinerary.forEach((_, i) => {
        setTimeout(() => setVisibleItinerary(prev => [...prev, i]), i * 450);
      });
      const timer = setTimeout(() => setPhase("complete"), itinerary.length * 450 + 400);
      return () => clearTimeout(timer);
    }
  }, [phase]);

  // Restart loop - keep stats visible, only reset demo content
  useEffect(() => {
    if (phase === "complete") {
      const timer = setTimeout(() => {
        setPhase("idle");
        setVisibleExperiences([]);
        setVisibleItinerary([]);
        setTimeout(() => setPhase("typing"), 500);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [phase]);

  return (
    <div className="w-full max-w-5xl mx-auto">
      <div className="grid lg:grid-cols-5 gap-6 items-start">
        {/* Left: Stats (2 cols) */}
        <div className="lg:col-span-2 space-y-3 order-2 lg:order-1">
          <motion.p 
            className="text-xs text-muted-foreground uppercase tracking-wider mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Pro Performance
          </motion.p>
          
          {stats.map((stat, index) => (
            <AnimatePresence key={stat.label}>
              {visibleStats.includes(index) && (
                <motion.div
                  initial={{ opacity: 0, x: -20, scale: 0.95 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="p-3 rounded-xl bg-card/60 backdrop-blur-sm border border-border/50"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div className="p-1.5 rounded-md bg-pro/10 text-pro">
                      {stat.icon}
                    </div>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                  </div>
                  <AnimatedBar freeValue={stat.freeValue} proValue={stat.proValue} suffix={stat.suffix} />
                </motion.div>
              )}
            </AnimatePresence>
          ))}
        </div>

        {/* Right: ChatGPT Demo (3 cols) */}
        <div className="lg:col-span-3 order-1 lg:order-2">
          <motion.div 
            className="rounded-xl overflow-hidden shadow-2xl border border-[#2f2f2f]"
            style={{ backgroundColor: '#212121' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* ChatGPT Header */}
            <div 
              className="px-4 py-3 flex items-center justify-between border-b"
              style={{ borderColor: '#2f2f2f', backgroundColor: '#212121' }}
            >
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="#212121">
                    <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.8956zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z"/>
                  </svg>
                </div>
                <span className="text-sm font-medium text-white">ChatGPT</span>
                <span className="text-xs px-1.5 py-0.5 rounded bg-white/20 text-white font-medium">Pro</span>
              </div>
            </div>

            {/* Chat Content */}
            <div className="p-4 space-y-4 min-h-[420px]" style={{ backgroundColor: '#212121' }}>
              
              {/* User Message - Starts First */}
              <AnimatePresence>
                {phase !== "idle" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex gap-3"
                  >
                    <div className="w-7 h-7 rounded-full bg-[#5436DA] flex-shrink-0 flex items-center justify-center">
                      <span className="text-white text-xs font-medium">A</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-[#ececec] text-sm">
                        {phase === "typing" ? (
                          <TypewriterText 
                            text={userPrompt} 
                            speed={25}
                            onComplete={() => setPhase("searching")} 
                          />
                        ) : (
                          userPrompt
                        )}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Searching State */}
              <AnimatePresence>
                {phase === "searching" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex gap-3"
                  >
                    <div className="w-7 h-7 rounded-full bg-white flex-shrink-0 flex items-center justify-center">
                      <Loader2 className="w-3 h-3 text-[#212121] animate-spin" />
                    </div>
                    <div className="flex-1">
                      <p className="text-[#9b9b9b] text-sm">Finding the most romantic destinations across Europe...</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* AI Response with Images */}
              <AnimatePresence>
                {(phase === "images" || phase === "planning" || phase === "complete") && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex gap-3"
                  >
                    <div className="w-7 h-7 rounded-full bg-white flex-shrink-0 flex items-center justify-center">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="#212121">
                        <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729z"/>
                      </svg>
                    </div>
                    <div className="flex-1 space-y-3">
                      <p className="text-[#ececec] text-sm">Perfect, Ari! Here are handpicked experiences for you both ✨</p>
                      
                      {/* Experience Images Grid with Location Labels */}
                      <div className="grid grid-cols-2 gap-2">
                        {experiences.map((exp, index) => (
                          <AnimatePresence key={exp.name}>
                            {visibleExperiences.includes(index) && (
                              <motion.div
                                initial={{ opacity: 0, scale: 0.8, y: 10 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                transition={{ duration: 0.3 }}
                                className="relative group cursor-pointer"
                              >
                                <img 
                                  src={exp.image} 
                                  alt={exp.name}
                                  className="w-full aspect-[4/3] object-cover rounded-lg"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent rounded-lg" />
                                <div className="absolute bottom-1.5 left-1.5 right-1.5">
                                  <p className="text-[8px] font-medium text-white/70 uppercase tracking-wider">{exp.category}</p>
                                  <p className="text-[11px] font-semibold text-white">{exp.name}</p>
                                  <p className="text-[9px] text-white/80 flex items-center gap-0.5">
                                    <MapPin className="w-2 h-2" />
                                    {exp.location}
                                  </p>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        ))}
                      </div>

                      {/* Itinerary */}
                      <AnimatePresence>
                        {(phase === "planning" || phase === "complete") && visibleItinerary.length > 0 && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="space-y-2 pt-1"
                          >
                            <div className="flex items-center gap-2">
                              <Plane className="w-3 h-3 text-white" />
                              <span className="text-xs text-[#9b9b9b]">Your personalized 2-week romantic itinerary:</span>
                            </div>
                            <div className="space-y-1.5">
                              {itinerary.map((item, index) => (
                                <AnimatePresence key={item.day}>
                                  {visibleItinerary.includes(index) && (
                                    <motion.div
                                      initial={{ opacity: 0, x: -10 }}
                                      animate={{ opacity: 1, x: 0 }}
                                      transition={{ duration: 0.25 }}
                                      className="flex items-center gap-2 p-2 rounded-lg text-xs"
                                      style={{ backgroundColor: '#2f2f2f' }}
                                    >
                                      <Calendar className="w-3 h-3 text-white flex-shrink-0" />
                                      <span className="font-medium text-white min-w-[55px]">{item.day}</span>
                                      <MapPin className="w-3 h-3 text-[#9b9b9b] flex-shrink-0" />
                                      <span className="text-white">{item.location}</span>
                                      <span className="text-[#9b9b9b] hidden sm:inline truncate">• {item.highlight}</span>
                                    </motion.div>
                                  )}
                                </AnimatePresence>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Completion */}
                      <AnimatePresence>
                        {phase === "complete" && (
                          <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-xs text-[#9b9b9b] pt-2"
                          >
                            I've also found boutique hotels with couple's suites. Want me to book them?
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Citations */}
      <motion.div 
        className="mt-6 flex flex-wrap justify-center gap-x-4 gap-y-1"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <p className="w-full text-xs text-center text-muted-foreground mb-2">
          Based on peer-reviewed research and independent evaluations
        </p>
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
      </motion.div>
    </div>
  );
};
