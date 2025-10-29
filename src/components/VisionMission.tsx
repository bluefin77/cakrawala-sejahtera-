import { Target, Compass } from "lucide-react";

const VisionMission = () => {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container px-4 mx-auto">
        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Vision */}
          <div className="bg-card rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-border">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center">
                <Target className="h-7 w-7 text-accent" />
              </div>
              <h2 className="text-3xl font-bold text-foreground">Vision</h2>
            </div>
            <p className="text-lg text-muted-foreground leading-relaxed">
              To contribute through our experience and expertise by delivering total solution services in the fields of telecommunication, land and sea transportation, and mineral resource logistics.
            </p>
          </div>

          {/* Mission */}
          <div className="bg-card rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-border">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-full bg-secondary/10 flex items-center justify-center">
                <Compass className="h-7 w-7 text-secondary" />
              </div>
              <h2 className="text-3xl font-bold text-foreground">Mission</h2>
            </div>
            <p className="text-lg text-muted-foreground leading-relaxed">
              To provide reliable transportation of bulk materials, technical maintenance, and technology services empowering industries and communities with efficient, accessible solutions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisionMission;
