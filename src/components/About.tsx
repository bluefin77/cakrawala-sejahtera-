const About = () => {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container px-4 mx-auto">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              About Us
            </h2>
            <div className="w-24 h-1 bg-secondary mx-auto" />
          </div>
          
          <div className="prose prose-lg max-w-none text-muted-foreground">
            <p className="text-lg leading-relaxed mb-6">
              PT. Cakrawala Sejahtera, established in 2011, is a private company engaged in the provision of IP-based radio communication devices, information technology services, maintenance and technical engineering, as well as system integration. We also operate across the logistics and energy sectors, offering both maritime and land-based solutions.
            </p>
            <p className="text-lg leading-relaxed mb-6">
              Our modern fleet is equipped with advanced technology, operated by experienced crews, and managed by industry professionals. Beyond maritime services, we also engage in onshore oil transport and manage corn plantation operations, contributing to agricultural development and energy logistics on land.
            </p>
            <p className="text-lg leading-relaxed">
              At PT. Cakrawala Sejahtera, we strive to deliver superior services that meet and exceed our clients' expectations while upholding the highest standards of environmental responsibility.
            </p>
          </div>

          <div className="mt-12 p-8 bg-muted rounded-2xl">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Email</h3>
                <a href="mailto:admin@cakrawalasejahtera.com" className="text-accent hover:underline">
                  admin@cakrawalasejahtera.com
                </a>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Address</h3>
                <p className="text-muted-foreground">
                  Jl. Kemang Utara No.26B<br />
                  Kota Jakarta Selatan, 12730
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
