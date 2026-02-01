import { DollarSign, CloudRain, CarFront } from "lucide-react";

const problems = [
  {
    icon: DollarSign,
    title: "Higher Travel Costs",
    description: "Solo commuting means paying full fare every day, straining your budget unnecessarily.",
    stat: "40%",
    statLabel: "of income spent on commute",
  },
  {
    icon: CarFront,
    title: "Traffic Congestion",
    description: "More cars on the road lead to longer commute times and frustrating delays.",
    stat: "2hrs",
    statLabel: "average daily time in traffic",
  },
  {
    icon: CloudRain,
    title: "Environmental Impact",
    description: "Solo rides contribute to higher carbon emissions and urban pollution.",
    stat: "4.6t",
    statLabel: "CO₂ per car annually",
  },
];

const Problem = () => {
  return (
    <section className="py-24 bg-foreground text-background">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-background/10 text-background/80 font-medium text-sm mb-4">
            The Problem
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Why we need{" "}
            <span className="text-primary">smarter commuting</span>
          </h2>
          <p className="text-background/70 text-lg">
            Millions of commuters travel alone daily from the same locations to similar destinations.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {problems.map((problem, index) => (
            <div
              key={problem.title}
              className="p-8 rounded-2xl bg-background/5 border border-background/10 backdrop-blur-sm animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/20 flex items-center justify-center mb-6">
                <problem.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-display text-2xl font-semibold mb-3 text-background">
                {problem.title}
              </h3>
              <p className="text-background/70 mb-6">{problem.description}</p>
              <div className="pt-6 border-t border-background/10">
                <p className="font-display text-4xl font-bold text-primary">{problem.stat}</p>
                <p className="text-sm text-background/60">{problem.statLabel}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Problem;
