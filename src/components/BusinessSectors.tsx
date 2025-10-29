import tankerShip from "@/assets/tanker-ship.jpg";
import oilTruck from "@/assets/oil-truck.png";
import mineralTransport from "@/assets/mineral-transport.png";

const sectors = [
  {
    title: "Tanker Ships",
    description: "Our modern fleet consists of a diverse range of tanker vessels designed to transport various types of liquid cargoes, including crude oil, petroleum products, chemicals, liquefied natural gas (LNG), and agricultural liquids.",
    image: tankerShip,
  },
  {
    title: "Oil Transport Trucks",
    description: "Our land-based fuel distribution is supported by a fleet of licensed oil transport trucks, ensuring safe and timely delivery across Indonesia.",
    image: oilTruck,
  },
  {
    title: "Mineral Rocks Distribution",
    description: "We provide efficient and reliable transportation of mineral rocks such as limestone and coal to support industrial, construction, and energy sector needs.",
    image: mineralTransport,
  },
];

const BusinessSectors = () => {
  return (
    <section id="business" className="py-20 bg-background">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Business Overview
          </h2>
          <div className="w-24 h-1 bg-secondary mx-auto" />
        </div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {sectors.map((sector, index) => (
            <div
              key={index}
              className="group bg-card border border-border rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={sector.image}
                  alt={sector.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
                <h3 className="absolute bottom-4 left-6 text-2xl font-bold text-primary-foreground">
                  {sector.title}
                </h3>
              </div>
              <div className="p-6">
                <p className="text-muted-foreground leading-relaxed">
                  {sector.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BusinessSectors;
