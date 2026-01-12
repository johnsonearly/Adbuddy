import { Button } from "@/components/ui/button";
import { Send, Users } from "lucide-react";
import { Link } from "react-router-dom";
const FinalCTA = () => {
  return (
    <section className="section-padding gradient-hero relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute inset-0 telegram-pattern opacity-40" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-foreground/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-primary-foreground/10 rounded-full blur-3xl" />

      <div className="container-narrow relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          {/* Headline */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 leading-tight">
            Turn Your Telegram Channel Into a{" "}
            <span className="relative inline-block">
              Money-Making Machine
              <svg className="absolute -bottom-2 left-0 w-full h-4 text-primary-foreground/30" viewBox="0 0 300 12" fill="none">
                <path d="M2 10C80 2 220 2 298 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
              </svg>
            </span>
          </h2>

          <p className="text-lg sm:text-xl text-primary-foreground/80 mb-10 max-w-2xl mx-auto">
            Join thousands of Nigerian creators and businesses already using AdBuddy.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="hero" size="xl" className="w-full sm:w-auto" >
            
              <Send className="w-5 h-5" />
              
             <Link to = "https://t.me/adbuddy_bot"> Join on Telegram</Link>
            </Button>
            
            <Button variant="hero-outline" size="xl" className="w-full sm:w-auto">
              <Users className="w-5 h-5" />
              Become a Channel Partner
            </Button>
          </div>

          {/* Footer note */}
          <p className="mt-8 text-primary-foreground/60 text-sm">
            Free to join • No setup fees • Start earning today
          </p>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
