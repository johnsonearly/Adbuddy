import { Check, Users, Megaphone } from "lucide-react";

const ownerBenefits = [
  "Earn money from your audience",
  "No chasing advertisers",
  "Payments handled automatically",
  "Accept or reject ads",
  "Monetize even while you sleep"
];

const businessBenefits = [
  "Reach real Telegram audiences",
  "No scams",
  "Transparent pricing",
  "Verified channels",
  "Easy ad placement"
];

const Benefits = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container-narrow">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Why AdBuddy
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            Benefits That <span className="text-gradient">Matter</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Built specifically for Nigerian creators and businesses on Telegram.
          </p>
        </div>

        {/* Two columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* For Channel Owners */}
          <div className="relative overflow-hidden rounded-3xl p-8 lg:p-10 gradient-primary">
            {/* Decorative */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-primary-foreground/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-primary-foreground/10 rounded-full blur-2xl" />
            
            <div className="relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-primary-foreground/20 flex items-center justify-center mb-6">
                <Users className="w-8 h-8 text-primary-foreground" />
              </div>
              <h3 className="text-2xl font-bold text-primary-foreground mb-6">
                For Telegram Channel Owners
              </h3>
              <ul className="space-y-4">
                {ownerBenefits.map((benefit, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary-foreground/20 flex items-center justify-center flex-shrink-0">
                      <Check className="w-4 h-4 text-primary-foreground" />
                    </div>
                    <span className="text-primary-foreground/90 font-medium">
                      {benefit}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* For Businesses */}
          <div className="relative overflow-hidden rounded-3xl p-8 lg:p-10 bg-foreground">
            {/* Decorative */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-primary/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl" />
            
            <div className="relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center mb-6">
                <Megaphone className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-background mb-6">
                For Businesses
              </h3>
              <ul className="space-y-4">
                {businessBenefits.map((benefit, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                      <Check className="w-4 h-4 text-primary" />
                    </div>
                    <span className="text-background/90 font-medium">
                      {benefit}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Benefits;
