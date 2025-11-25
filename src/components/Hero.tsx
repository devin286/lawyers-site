import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import heroBackground from "@/assets/hero-background.jpg";

export const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${heroBackground})` }}>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/80 to-slate-900/60" />
      </div>

      {/* Content */}
      <div className="container relative z-10 px-4 py-32 mx-auto">
        <div className="max-w-4xl mx-auto text-center fade-in">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 leading-tight tracking-tight drop-shadow-lg">
            Tri-Cities Bankruptcy, Disability, & Personal Injury Lawyers
          </h1>
          <p className="text-xl md:text-2xl text-slate-200 mb-10 max-w-2xl mx-auto font-light leading-relaxed drop-shadow-md">
            Over 75 years of combined experience fighting for your rights. We provide direct answers and aggressive representation.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button size="xl" variant="hero" className="text-lg px-10 py-8 shadow-xl hover:scale-105 transition-transform duration-200" asChild>
              <Link to="/contact#contact">
                Schedule a Free Consultation
              </Link>
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto border-t border-white/10 pt-12">
            <div className="text-center">
              <div className="text-4xl font-bold text-accent mb-2">75+</div>
              <div className="text-sm text-slate-300 uppercase tracking-wider font-medium">Years Combined</div>
            </div>
            <div className="text-center border-l border-white/10">
              <div className="text-4xl font-bold text-accent mb-2">5,000+</div>
              <div className="text-sm text-slate-300 uppercase tracking-wider font-medium">Cases Handled</div>
            </div>
            <div className="text-center border-l border-white/10">
              <div className="text-4xl font-bold text-accent mb-2">98%</div>
              <div className="text-sm text-slate-300 uppercase tracking-wider font-medium">Client Satisfaction</div>
            </div>
            <div className="text-center border-l border-white/10">
              <div className="text-4xl font-bold text-accent mb-2">24/7</div>
              <div className="text-sm text-slate-300 uppercase tracking-wider font-medium">Support Available</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-white/50 rounded-full" />
        </div>
      </div>
    </section>
  );
};
