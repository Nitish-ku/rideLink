import { Check } from "lucide-react";
import { Button } from "./ui/button";

const plans = [
  {
    name: "Free",
    price: "₹0",
    period: "forever",
    description: "Perfect for occasional travelers",
    features: [
      "View matching co-travelers",
      "Basic route matching",
      "Community ratings access",
      "Standard support",
    ],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Premium",
    price: "₹199",
    period: "per month",
    description: "For daily commuters",
    features: [
      "Unlimited chat access",
      "Priority matching",
      "Girls-only mode",
      "Advanced filters",
      "No ads",
      "Priority support",
    ],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    name: "One-Time",
    price: "₹29",
    period: "per unlock",
    description: "Pay as you go",
    features: [
      "Unlock single chat",
      "One-time payment",
      "No subscription",
      "Great for occasional use",
    ],
    cta: "Buy Credits",
    popular: false,
  },
];

const Pricing = () => {
  return (
    <section id="pricing" className="py-24 bg-muted/30">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm mb-4">
            Pricing
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Simple, transparent{" "}
            <span className="text-gradient">pricing</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Choose the plan that works best for your commuting needs.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={plan.name}
              className={`relative p-8 rounded-2xl border transition-all duration-300 animate-fade-up ${
                plan.popular
                  ? "bg-primary text-primary-foreground border-primary shadow-glow scale-105"
                  : "bg-card border-border hover:border-primary/30 hover:shadow-lg"
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-secondary text-secondary-foreground text-sm font-medium rounded-full">
                  Most Popular
                </span>
              )}

              <h3 className="font-display text-xl font-semibold mb-2">{plan.name}</h3>
              <div className="mb-4">
                <span className="font-display text-4xl font-bold">{plan.price}</span>
                <span className={plan.popular ? "text-primary-foreground/70" : "text-muted-foreground"}>
                  {" "}/ {plan.period}
                </span>
              </div>
              <p className={`mb-6 ${plan.popular ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
                {plan.description}
              </p>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <Check className={`w-5 h-5 ${plan.popular ? "text-primary-foreground" : "text-primary"}`} />
                    <span className={plan.popular ? "text-primary-foreground/90" : "text-foreground"}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <Button
                className={`w-full ${
                  plan.popular
                    ? "bg-background text-foreground hover:bg-background/90"
                    : ""
                }`}
                variant={plan.popular ? "secondary" : "default"}
              >
                {plan.cta}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
