import { Button } from "@/components/ui/button";
import { Gift, Users, Coins, Banknote, ArrowRight } from "lucide-react";

const promoFeatures = [
  {
    icon: Users,
    title: "Earn points for referrals",
    description: "Every friend you invite earns you points"
  },
  {
    icon: Coins,
    title: "1,500 points = ₦2,000 cash",
    description: "Convert your points to real money"
  },
  {
    icon: Banknote,
    title: "Paid directly to your bank",
    description: "No delays, no hidden fees"
  }
];

const ReferralPromo = () => {
  return (
    <section className="section-padding bg-muted/50">
      <div className="container-narrow">
        <div className="relative overflow-hidden rounded-3xl p-8 lg:p-12 gradient-promo">
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-foreground/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-foreground/10 rounded-full blur-2xl" />
          <div className="absolute top-10 right-10 opacity-20">
            <Gift className="w-24 h-24" />
          </div>

          <div className="relative z-10">
            <div className="max-w-3xl">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-foreground/10 text-foreground text-sm font-semibold mb-6">
                <Gift className="w-4 h-4" />
                Referral Program
              </div>

              {/* Headline */}
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
                Earn While You Grow
              </h2>
              <p className="text-lg text-foreground/80 mb-8 max-w-2xl">
                AdBuddy rewards users who invite others. Share your link, stack your points, and cash out. Ends March 1st 2026
              </p>

              {/* Features */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
                {promoFeatures.map((feature, index) => (
                  <div key={index} className="bg-foreground/10 backdrop-blur-sm rounded-2xl p-5">
                    <div className="w-10 h-10 rounded-xl bg-foreground/20 flex items-center justify-center mb-3">
                      <feature.icon className="w-5 h-5 text-foreground" />
                    </div>
                    <h3 className="font-semibold text-foreground mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-foreground/70">
                      {feature.description}
                    </p>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <Button size="lg" className="bg-foreground text-background hover:bg-foreground/90 group">
                Start Earning Points
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReferralPromo;
