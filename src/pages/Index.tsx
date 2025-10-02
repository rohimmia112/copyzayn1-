import DubaiClock from "@/components/DubaiClock";

const Index = () => {
  return (
    <main className="min-h-screen bg-background text-foreground fade-in">
      <div className="container mx-auto px-6 py-16 md:py-24 max-w-4xl">
        
        {/* Dubai Clock */}
        <DubaiClock />
        
        {/* Hero Section */}
        <section className="mb-32 md:mb-40">
          <h1 className="font-display text-6xl md:text-8xl mb-8 tracking-tight">
            Zayn
          </h1>
          <p className="text-xl md:text-2xl text-secondary font-light tracking-wide">
            Discreet Excellence in Website Creation & Social Media Management.
          </p>
        </section>

        {/* Services Section */}
        <section className="mb-32 md:mb-40">
          <h2 className="font-display text-3xl md:text-4xl mb-12 tracking-tight">
            What We Provide
          </h2>
          <div className="space-y-8 text-lg md:text-xl font-light">
            <div>
              <h3 className="text-primary mb-2 font-normal">Bespoke Website Design</h3>
              <p className="text-secondary">Built for precision and performance.</p>
            </div>
            <div>
              <h3 className="text-primary mb-2 font-normal">Social Media Management</h3>
              <p className="text-secondary">
                For ultra-high-net-worth individuals and elite brands.
              </p>
            </div>
            <div>
              <h3 className="text-primary mb-2 font-normal">Strategic Promotion</h3>
              <p className="text-secondary">Quiet, effective, and lasting impact.</p>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section>
          <h2 className="font-display text-3xl md:text-4xl mb-8 tracking-tight">
            Connect With Us
          </h2>
          <p className="text-xl md:text-2xl text-secondary font-light mb-6">
            When you're ready, we're here.
          </p>
          <a
            href="mailto:zaynrahmanonline@gmail.com"
            className="text-lg md:text-xl text-primary hover:text-secondary transition-colors duration-300 underline decoration-1 underline-offset-4"
          >
            zaynrahmanonline@gmail.com
          </a>
        </section>
      </div>
    </main>
  );
};

export default Index;
