import { Button } from "@/components/ui/button";
import chatgptLogo from "@/assets/chatgpt-logo.svg";

export const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <img src={chatgptLogo} alt="ChatGPT" className="w-8 h-8" />
          <span className="text-xl font-bold">ChatGPT</span>
          <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-pro/10 text-pro border border-pro/20">
            Pro
          </span>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-4">
          <Button variant="ghost" className="hidden sm:inline-flex">
            Features
          </Button>
          <Button variant="ghost" className="hidden sm:inline-flex">
            Pricing
          </Button>
          <Button variant="pro" className="glow-sm bg-pro hover:bg-pro/90 text-pro-foreground">
            Upgrade to Pro
          </Button>
        </div>
      </div>
    </nav>
  );
};
