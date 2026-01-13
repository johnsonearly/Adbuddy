import { AlertCircle, Ghost, Shield, Clock, Wrench, CheckCircle } from "lucide-react";

const painPoints = [
  {
    icon: Ghost,
    title: "Businesses DM and ghost",
    description: "Conversations start strong, then disappear without payment or commitment."
  },
  {
    icon: Shield,
    title: "No trust or escrow",
    description: "No protection for either party — risky deals on both sides."
  },
  {
    icon: AlertCircle,
    title: "No fair pricing",
    description: "Guessing game on rates. Overcharge or undersell every time."
  },
  {
    icon: Clock,
    title: "Late or failed payments",
    description: "Chasing money wastes time and strains relationships."
  },
  {
    icon: Wrench,
    title: "Too much manual work",
    description: "DMs, negotiations, screenshots, reminders — it never ends."
  }
];

const ProblemSection = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container-narrow">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-destructive/10 text-destructive text-sm font-medium mb-4">
            The Problem
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            Why Telegram Channel Owners{" "}
            <span className="text-destructive">Struggle</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Growing a channel is hard enough. Monetizing it shouldn't be a nightmare.
          </p>
        </div>

        {/* Pain points grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {painPoints.map((point, index) => (
            <div
              key={index}
              className="group p-6 rounded-2xl bg-card border border-border hover:border-destructive/30 hover:shadow-lg transition-all duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-12 h-12 rounded-xl bg-destructive/10 flex items-center justify-center mb-4 group-hover:bg-destructive/20 transition-colors">
                <point.icon className="w-6 h-6 text-destructive" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {point.title}
              </h3>
              <p className="text-muted-foreground text-sm">
                {point.description}
              </p>
            </div>
          ))}

          {/* Solution card */}
          <div className="p-6 rounded-2xl gradient-primary text-primary-foreground flex flex-col justify-center">
            <div className="w-12 h-12 rounded-xl bg-primary-foreground/20 flex items-center justify-center mb-4 ">
              <CheckCircle className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-2">
              AdBuddy fixes all of this.
            </h3>
            <p className="text-primary-foreground/80 text-sm">
              One platform. Zero hassle. Full control over your channel monetization.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
