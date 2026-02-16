import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import chatgptLogo from "@/assets/chatgpt-logo.svg";

export const ClosingSection = () => {
  return (
    <footer className="bg-secondary/50 border-t border-border/50">
      {/* CTA Banner */}
      <div className="py-16 px-6">
        <motion.div 
          className="max-w-4xl mx-auto text-center space-y-6"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h2 className="text-2xl md:text-3xl font-bold">
            Ready to get more from <span className="gradient-text">ChatGPT</span>?
          </h2>
          <p className="text-muted-foreground whitespace-nowrap">
            Unlock deeper personalisation, priority access, and advanced capabilities.
          </p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            <Button variant="pro" size="lg" className="text-base px-8 py-6 glow-sm">
              Upgrade to Pro
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom bar */}
      <motion.div 
        className="border-t border-border/50 py-6 px-6"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: 0.2 }}
      >
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <img src={chatgptLogo} alt="ChatGPT" className="w-6 h-6" />
            <span className="font-semibold">ChatGPT</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2025 OpenAI. All rights reserved.
          </p>
        </div>
      </motion.div>
    </footer>
  );
};
