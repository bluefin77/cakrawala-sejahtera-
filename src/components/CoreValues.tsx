import { Shield, Award, Heart, Lightbulb, Leaf } from "lucide-react";

const values = [
  {
    icon: Shield,
    title: "Safety First",
    description: "Empowering communities with our commitment to safety in every operation.",
  },
  {
    icon: Award,
    title: "Reliability",
    description: "We uphold our commitment to delivering services with consistency, dependability, and professionalism.",
  },
  {
    icon: Heart,
    title: "Customer Satisfaction",
    description: "We strive to understand and exceed the expectations of our clients by providing tailored solutions and exceptional service.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "We continuously seek innovative technologies and approaches to enhance efficiency, sustainability, and competitiveness.",
  },
  {
    icon: Leaf,
    title: "Environmental Responsibility",
    description: "We are dedicated to minimizing our environmental footprint through responsible practices and compliance with regulations.",
  },
];

const CoreValues = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Our Core Values
          </h2>
          <div className="w-24 h-1 bg-secondary mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <div
                key={index}
                className="group bg-card border border-border rounded-2xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <Icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  {value.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CoreValues;
