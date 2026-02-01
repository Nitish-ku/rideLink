import { MapPin, MessageSquare, Shield, Clock, Users, Star } from "lucide-react";

const features = [
  {
    icon: MapPin,
    title: "Smart Route Matching",
    description: "AI-powered matching connects you with travelers heading in the same direction at similar times.",
  },
  {
    icon: Shield,
    title: "Verified Profiles",
    description: "Every user is verified with ratings and reviews to ensure a safe and trusted community.",
  },
  {
    icon: Users,
    title: "Preference Filters",
    description: "Options like girls-only mode, time-slot matching, and vehicle preferences for personalized matches.",
  },
  {
    icon: MessageSquare,
    title: "In-App Chat",
    description: "Connect with your co-travelers before the ride through our secure messaging system.",
  },
  {
    icon: Clock,
    title: "Real-time Updates",
    description: "Get notified instantly when a matching traveler is found or when plans change.",
  },
  {
    icon: Star,
    title: "Rating System",
    description: "Rate your experience after each ride to help build a trusted community of commuters.",
  },
];

const Features = () => {
  return (
    <section id="features" className="py-24 bg-muted/30">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm mb-4">
            Features
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Everything you need for{" "}
            <span className="text-gradient">smarter travel</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            RideLink provides all the tools to connect with co-travelers safely and efficiently.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300 animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-display text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
