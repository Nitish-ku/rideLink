import { ArrowRight } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Set Your Route",
    description: "Enter your starting point and destination along with your preferred travel time.",
  },
  {
    number: "02",
    title: "Get Matched",
    description: "Our smart algorithm finds travelers heading the same direction at similar times.",
  },
  {
    number: "03",
    title: "Connect & Chat",
    description: "Review profiles, chat with matches, and agree on meeting points.",
  },
  {
    number: "04",
    title: "Share the Ride",
    description: "Meet up, share the cab fare, and enjoy a sustainable, cost-effective journey!",
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-24 bg-background">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-secondary/10 text-secondary font-medium text-sm mb-4">
            How It Works
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Start sharing rides in{" "}
            <span className="text-gradient">4 simple steps</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Getting started with RideLink is easy. Here's how you can begin your smarter commute journey.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={step.number} className="relative group">
              <div 
                className="p-6 rounded-2xl border border-border bg-card hover:bg-accent/30 transition-all duration-300 animate-fade-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <span className="font-display text-5xl font-bold text-primary/20 group-hover:text-primary/40 transition-colors">
                  {step.number}
                </span>
                <h3 className="font-display text-xl font-semibold mt-4 mb-2">
                  {step.title}
                </h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
              
              {/* Arrow connector */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                  <ArrowRight className="w-8 h-8 text-primary/30" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
