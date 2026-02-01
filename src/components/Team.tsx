const Team = () => {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-secondary/10 text-secondary font-medium text-sm mb-4">
            About Us
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Meet Team{" "}
            <span className="text-gradient">Nexify</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            We're students from Poornima Institute of Engineering and Technology, 
            passionate about solving urban mobility challenges.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-8 rounded-2xl bg-card border border-border">
              <h3 className="font-display text-xl font-semibold mb-2">Institute</h3>
              <p className="text-muted-foreground">
                Poornima Institute of Engineering and Technology
              </p>
            </div>
            <div className="p-8 rounded-2xl bg-card border border-border">
              <h3 className="font-display text-xl font-semibold mb-2">Department</h3>
              <p className="text-muted-foreground">
                Computer Science and Engineering
              </p>
            </div>
            <div className="p-8 rounded-2xl bg-card border border-border">
              <h3 className="font-display text-xl font-semibold mb-2">Project Type</h3>
              <p className="text-muted-foreground">
                Software Application
              </p>
            </div>
            <div className="p-8 rounded-2xl bg-card border border-border">
              <h3 className="font-display text-xl font-semibold mb-2">Stage</h3>
              <p className="text-muted-foreground">
                Ideation & Prototyping
              </p>
            </div>
          </div>

          <div className="mt-12 p-8 rounded-2xl bg-primary/5 border border-primary/20 text-center">
            <h3 className="font-display text-2xl font-bold mb-4">Tech Expo 2026</h3>
            <p className="text-lg text-muted-foreground">February 3 & 4</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;
