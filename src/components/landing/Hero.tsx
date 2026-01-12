import { Button } from "@/components/ui/button";
import { Send, Users } from "lucide-react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden gradient-hero">
      {/* Decorative elements */}
      <div className="absolute inset-0 telegram-pattern opacity-60" />
      
      {/* Floating chat bubbles for Telegram feel */}
      <div className="absolute top-20 left-10 w-48 h-12 bg-primary-foreground/10 backdrop-blur-sm rounded-2xl rounded-bl-sm animate-float opacity-40 hidden md:block" />
      <div className="absolute top-40 right-20 w-56 h-10 bg-primary-foreground/15 backdrop-blur-sm rounded-2xl rounded-br-sm animate-float opacity-50 hidden md:block" style={{ animationDelay: '1s' }} />
      <div className="absolute bottom-40 left-20 w-40 h-10 bg-primary-foreground/10 backdrop-blur-sm rounded-2xl rounded-bl-sm animate-float opacity-30 hidden md:block" style={{ animationDelay: '0.5s' }} />
      <div className="absolute bottom-60 right-10 w-52 h-12 bg-primary-foreground/15 backdrop-blur-sm rounded-2xl rounded-br-sm animate-float opacity-40 hidden md:block" style={{ animationDelay: '1.5s' }} />

      <div className="relative z-10 container-narrow section-padding text-center">
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/15 backdrop-blur-sm text-primary-foreground text-sm font-medium mb-8 animate-fade-in">
            <Send className="w-4 h-4" />
            Built for Telegram • Made for Nigeria
          </div>

          {/* Main headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-primary-foreground leading-tight mb-6 animate-fade-in" style={{ animationDelay: '0.1s' }}>
            Monetize Your<br />
            Telegram Channel.<br />
            <span className="opacity-90">Advertise Smarter with</span>{" "}
            <span className="relative">
              AdBuddy
              <svg className="absolute -bottom-2 left-0 w-full h-3 text-primary-foreground/30" viewBox="0 0 200 8" fill="none">
                <path d="M2 6C50 2 150 2 198 6" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
              </svg>
            </span>
          </h1>

          {/* Sub-headline */}
          <p className="text-lg sm:text-xl md:text-2xl text-primary-foreground/85 max-w-3xl mx-auto mb-10 leading-relaxed animate-fade-in" style={{ animationDelay: '0.2s' }}>
            AdBuddy connects Telegram channel owners and businesses — handling ads, payments, and approvals in one powerful system built for Nigeria.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <Button variant="hero" size="xl" className="w-full sm:w-auto">
              <Send className="w-5 h-5" />
             <Link to = "https://t.me/adbuddy_bot"> Get Started on Telegram</Link>
            </Button>
            <Button variant="hero-outline" size="xl" className="w-full sm:w-auto">
              <Users className="w-5 h-5" />
              Join as a Channel Owner
            </Button>
          </div>

          {/* Social proof hint */}
          {/* <div className="mt-12 flex items-center justify-center gap-6 text-primary-foreground/70 text-sm animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span>100+ Channels</span>
            </div>
            <div className="w-px h-4 bg-primary-foreground/30" />
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span>50+ Advertisers</span>
            </div>
          </div> */}
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default Hero;
