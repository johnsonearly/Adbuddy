import { Shield, CheckCircle, Lock } from "lucide-react";

const TrustSection = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container-narrow">
        <div className="text-center max-w-3xl mx-auto">
          {/* Trust icons */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <Shield className="w-6 h-6 text-primary" />
            </div>
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-primary" />
            </div>
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <Lock className="w-6 h-6 text-primary" />
            </div>
          </div>

          {/* Text */}
          <p className="text-xl sm:text-2xl text-foreground font-medium leading-relaxed">
            Built for <span className="text-gradient font-bold">Nigerian creators</span> and{" "}
            <span className="text-gradient font-bold">businesses</span>. Powered by secure payments and verified Telegram channels.
          </p>
          
          <div className="mt-6 text-muted-foreground text-sm">
            Every channel is verified • Every payment is protected • Every transaction is tracked
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
