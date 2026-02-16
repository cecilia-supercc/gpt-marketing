import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, X, ArrowRight, Crown } from "lucide-react";

const features = [
  { name: "Personalisation depth", free: "Basic", pro: "Deep with Memory" },
  { name: "Voice input", free: false, pro: true },
  { name: "Image generation", free: "Limited", pro: "Unlimited" },
  { name: "Video creation", free: false, pro: true },
  { name: "Learning assistant", free: "Generic", pro: "Adaptive" },
  { name: "Priority access", free: false, pro: true },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -10 },
  visible: { 
    opacity: 1, 
    x: 0,
  },
};

export const ComparisonSection = () => {
  return (
    <section className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div 
          className="text-center mb-12 space-y-3"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
            Free vs <span className="text-pro text-4xl md:text-5xl lg:text-6xl font-extrabold">Pro</span>
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            More personal, not just more features
          </p>
        </motion.div>

        {/* Comparison Cards - Pro first on mobile for emphasis */}
        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {/* Free Tier */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="order-2 md:order-1"
          >
            <Card className="bg-muted/30 border-border/50 h-full">
              <CardHeader className="text-center pb-4 pt-8">
                <CardTitle className="text-xl text-muted-foreground">Free</CardTitle>
                <p className="text-sm text-muted-foreground/70">Get started</p>
              </CardHeader>
              <CardContent className="space-y-3 px-6 pb-8">
                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  {features.map((feature, index) => (
                    <motion.div key={index} variants={itemVariants}>
                      <FeatureRow 
                        name={feature.name} 
                        value={feature.free}
                        isPro={false}
                      />
                    </motion.div>
                  ))}
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Pro Tier - Prominent */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
            className="order-1 md:order-2"
          >
            <Card className="relative bg-gradient-to-br from-muted/50 via-card to-muted/30 border-pro/30 shadow-xl overflow-hidden scale-[1.02] md:scale-105 h-full">
              {/* Recommended Badge */}
              <motion.div 
                className="absolute top-0 left-0 right-0 bg-pro py-2 text-center"
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.5 }}
              >
                <div className="flex items-center justify-center gap-2 text-pro-foreground text-sm font-semibold">
                  <Crown className="w-4 h-4" />
                  RECOMMENDED
                </div>
              </motion.div>

              <CardHeader className="text-center pb-4 pt-14">
                <CardTitle className="text-2xl font-bold">
                  <span className="text-pro text-3xl font-extrabold">Pro</span>
                </CardTitle>
                <p className="text-sm text-muted-foreground">Unlock everything</p>
              </CardHeader>
              <CardContent className="space-y-3 px-6 pb-6">
                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  {features.map((feature, index) => (
                    <motion.div key={index} variants={itemVariants}>
                      <FeatureRow 
                        name={feature.name} 
                        value={feature.pro}
                        isPro={true}
                      />
                    </motion.div>
                  ))}
                </motion.div>

                <motion.div 
                  className="pt-4"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.8 }}
                >
                  <Button className="w-full text-lg py-6 shadow-lg font-semibold bg-pro hover:bg-pro/90 text-pro-foreground">
                    Upgrade to Pro
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

interface FeatureRowProps {
  name: string;
  value: boolean | string;
  isPro: boolean;
}

const FeatureRow = ({ name, value, isPro }: FeatureRowProps) => {
  const renderValue = () => {
    if (typeof value === 'boolean') {
      return value ? (
        <div className={`flex items-center justify-center w-6 h-6 rounded-full ${isPro ? 'bg-pro' : 'bg-muted-foreground/20'}`}>
          <Check className={`w-4 h-4 ${isPro ? 'text-background' : 'text-muted-foreground'}`} />
        </div>
      ) : (
        <div className="flex items-center justify-center w-6 h-6 rounded-full bg-muted-foreground/10">
          <X className="w-4 h-4 text-muted-foreground/40" />
        </div>
      );
    }
    return (
      <span className={`text-sm font-medium ${isPro ? 'text-foreground' : 'text-muted-foreground'}`}>
        {value}
      </span>
    );
  };

  return (
    <div className="flex items-center justify-between py-2.5 border-b border-border/30 last:border-0">
      <span className={`text-sm ${isPro ? 'text-foreground' : 'text-muted-foreground'}`}>{name}</span>
      {renderValue()}
    </div>
  );
};
