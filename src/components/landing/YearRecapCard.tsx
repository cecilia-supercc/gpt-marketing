import { useState } from "react";
import { Sparkles } from "lucide-react";
import archetypeNavigator from "@/assets/archetype-navigator.png";

export const YearRecapCard = () => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      className="relative w-full max-w-sm perspective-1000 cursor-pointer"
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
    >
      {/* Soft glow effect behind card */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-accent/20 to-primary/30 rounded-3xl blur-2xl scale-95 transition-opacity duration-500" />
      
      <div 
        className={`relative transition-transform duration-700 transform-style-3d ${isFlipped ? 'rotate-y-180' : ''}`}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Front of Card */}
        <div 
          className="relative bg-gradient-to-br from-rose-100/90 via-violet-100/80 to-amber-100/90 backdrop-blur-xl border border-border/30 rounded-3xl overflow-hidden shadow-xl backface-hidden"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <div className="flex justify-between items-center px-5 pt-4">
            <span className="text-xs font-medium text-foreground/70">Your Archetype</span>
            <span className="text-xs font-medium text-foreground/70">2025</span>
          </div>

          <div className="p-5 pt-2 space-y-4">
            <div className="flex justify-center">
              <img 
                src={archetypeNavigator} 
                alt="The Navigator Archetype" 
                className="w-56 h-56 object-contain drop-shadow-xl"
              />
            </div>

            <div className="bg-background/95 backdrop-blur-sm rounded-xl p-4 shadow-md">
              <div className="flex items-center gap-2 mb-1">
                <Sparkles className="w-4 h-4 text-primary" />
                <h3 className="text-xl font-bold text-foreground">The Navigator</h3>
              </div>
              <p className="text-xs text-muted-foreground">22.9% of users share this</p>
            </div>

            <p className="text-xs text-center text-muted-foreground">Hover to see your award →</p>
          </div>
        </div>

        {/* Back of Card */}
        <div 
          className="absolute inset-0 bg-gradient-to-br from-primary/90 via-accent/80 to-primary/90 backdrop-blur-xl border border-primary/30 rounded-3xl overflow-hidden shadow-xl rotate-y-180 backface-hidden"
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
        >
          <div className="h-full flex flex-col items-center justify-center p-6 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-background/20 flex items-center justify-center">
              <span className="text-3xl">🏆</span>
            </div>
            
            <p className="text-sm text-primary-foreground/80">Your archetype reveals:</p>
            
            <h4 className="text-xl font-bold text-primary-foreground">
              How You Think & Create
            </h4>
            
            <p className="text-sm text-primary-foreground/80 leading-relaxed max-w-xs">
              Navigators chart new paths, connect ideas, and turn curiosity into action. Pro unlocks insights tailored to your unique style.
            </p>

            <div className="pt-2 mt-auto">
              <p className="text-xs text-primary-foreground/60">Hover back to see your archetype</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
