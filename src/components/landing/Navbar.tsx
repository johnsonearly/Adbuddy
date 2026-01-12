import { Button } from "@/components/ui/button";
import { Send, Menu, X } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-4 py-4">
      <div className="container-narrow">
        <div className="flex items-center justify-between bg-background/80 backdrop-blur-xl rounded-2xl px-4 sm:px-6 py-3 shadow-lg border border-border/50">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center">
              <Send className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">AdBuddy</span>
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6">
            <a href="#how-it-works" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              How It Works
            </a>
            <a href="#benefits" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Benefits
            </a>
            <a href="#referrals" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Referrals
            </a>
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Button variant="ghost" size="sm">
              For Businesses
            </Button>
            <Button variant="telegram" size="sm">
              <Send className="w-4 h-4" />
              <Link to = "https://t.me/adbuddy_bot">
              Get Started</Link>
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 text-foreground"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="md:hidden mt-2 bg-background/95 backdrop-blur-xl rounded-2xl px-4 py-4 shadow-lg border border-border/50 animate-fade-in">
            <div className="flex flex-col gap-4">
              <a href="#how-it-works" className="text-sm text-muted-foreground hover:text-foreground transition-colors py-2">
                How It Works
              </a>
              <a href="#benefits" className="text-sm text-muted-foreground hover:text-foreground transition-colors py-2">
                Benefits
              </a>
              <a href="#referrals" className="text-sm text-muted-foreground hover:text-foreground transition-colors py-2">
                Referrals
              </a>
              <div className="border-t border-border pt-4 flex flex-col gap-2">
                <Button variant="ghost" size="sm" className="justify-center">
                  For Businesses
                </Button>
                <Button variant="telegram" size="sm" className="justify-center">
                  <Send className="w-4 h-4" />
                  <Link to = "https://t.me/adbuddy_bot">
                  Get Started</Link>
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
