import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-navy via-primary/20 to-background pt-16">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(to right, hsl(var(--primary)) 1px, transparent 1px),
            linear-gradient(to bottom, hsl(var(--primary)) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-20 text-center">
        <div className="animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Performance-Driven<br />
            <span className="text-primary">Paid Advertising</span><br />
            That Delivers Results
          </h1>
          
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto">
            Expert campaign management across all major platforms. Turn ad spend into measurable ROI.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link href="/#contact">
              <Button size="lg" className="text-lg px-8" data-testid="button-hero-start-campaign">
                Start Your Campaign
              </Button>
            </Link>
            <Link href="/#about">
              <Button 
                size="lg" 
                variant="outline" 
                className="text-lg px-8 bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20" 
                data-testid="button-hero-learn-more"
              >
                Learn More
              </Button>
            </Link>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-white/80 text-sm md:text-base">
            <div className="flex items-center gap-2" data-testid="text-hero-stat-1">
              <span className="font-display font-bold text-2xl text-primary">8+</span>
              <span>Years Experience</span>
            </div>
            <div className="hidden sm:block w-px h-6 bg-white/30"></div>
            <div className="flex items-center gap-2" data-testid="text-hero-stat-2">
              <span className="font-display font-bold text-2xl text-primary">500+</span>
              <span>Campaigns</span>
            </div>
            <div className="hidden sm:block w-px h-6 bg-white/30"></div>
            <div className="flex items-center gap-2" data-testid="text-hero-stat-3">
              <span className="font-display font-bold text-2xl text-primary">$50M+</span>
              <span>Ad Spend Managed</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
