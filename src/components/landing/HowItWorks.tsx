import { Search, FileText, CreditCard, Link, ClipboardCheck, Wallet } from "lucide-react";

const businessSteps = [
  {
    icon: Search,
    step: "01",
    title: "Choose a Telegram channel",
    description: "Browse verified channels that match your audience and budget."
  },
  {
    icon: FileText,
    step: "02",
    title: "Submit ad request",
    description: "Send your ad content and preferred posting time."
  },
  {
    icon: CreditCard,
    step: "03",
    title: "Pay & get posted",
    description: "Secure payment releases your ad to the channel."
  }
];

const ownerSteps = [
  {
    icon: Link,
    step: "01",
    title: "Connect your channel",
    description: "Link your Telegram channel in seconds with our bot."
  },
  {
    icon: ClipboardCheck,
    step: "02",
    title: "Review ad requests",
    description: "Accept or reject ads that fit your channel's vibe."
  },
  {
    icon: Wallet,
    step: "03",
    title: "Get paid automatically",
    description: "Money hits your bank once the ad goes live."
  }
];

const HowItWorks = () => {
  return (
    <section className="section-padding bg-muted/50">
      <div className="container-narrow">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Simple Process
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            How <span className="text-gradient">AdBuddy</span> Works
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Three simple steps. Whether you're advertising or monetizing.
          </p>
        </div>

        {/* Two columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* For Businesses */}
          <div className="bg-card rounded-3xl p-8 shadow-card border border-border">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground text-sm font-medium mb-8">
              For Businesses
            </div>
            <div className="space-y-8">
              {businessSteps.map((step, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center shadow-lg shadow-primary/20">
                      <step.icon className="w-6 h-6 text-primary-foreground" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="text-xs font-bold text-primary mb-1">{step.step}</div>
                    <h3 className="text-lg font-semibold text-foreground mb-1">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* For Channel Owners */}
          <div className="bg-card rounded-3xl p-8 shadow-card border border-border">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-telegram-light text-telegram-dark text-sm font-medium mb-8">
              For Channel Owners
            </div>
            <div className="space-y-8">
              {ownerSteps.map((step, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-14 h-14 rounded-2xl bg-telegram flex items-center justify-center shadow-lg shadow-telegram/20">
                      <step.icon className="w-6 h-6 text-primary-foreground" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="text-xs font-bold text-telegram mb-1">{step.step}</div>
                    <h3 className="text-lg font-semibold text-foreground mb-1">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
