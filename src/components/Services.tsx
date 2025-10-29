import { Ship, Truck, Radio, Anchor } from "lucide-react";

const services = [
  {
    icon: Ship,
    title: "Time Charter",
    description: "Flexible rental arrangements for short or long-term periods, allowing clients to have exclusive access to our vessels for specific durations.",
  },
  {
    icon: Truck,
    title: "Land Transport",
    description: "Providing reliable land transportation for bulk materials such as mineral rocks (limestone, coal), harvested corn, and oil using a dedicated fleet of tankers and logistics vehicles.",
  },
  {
    icon: Radio,
    title: "Technology Services",
    description: "Providing integrated solutions including IP-based radio communication, IT support, and technical maintenance to ensure smooth, reliable operations.",
  },
  {
    icon: Anchor,
    title: "Freight Charter",
    description: "We provide freight charter services for transporting bulk liquid cargo, offering flexible and cost-effective options for single voyages or long-term contracts.",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            What We Do
          </h2>
          <div className="w-24 h-1 bg-secondary mx-auto mb-6" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive solutions across maritime, land transport, and technology services
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group bg-card border border-border rounded-2xl p-8 hover:shadow-xl transition-all duration-300 hover:border-secondary"
              >
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 rounded-xl bg-secondary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-secondary/20 transition-colors">
                    <Icon className="h-8 w-8 text-secondary" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-secondary transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
