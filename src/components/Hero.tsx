import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle } from "lucide-react";
import { useRouter } from "next/router";

const Hero = () => {
  const router = useRouter();

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-16">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/images/hero-medical.jpg')" }}>
        <div className="absolute inset-0 bg-gradient-hero"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl animate-fade-in">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Your Health, Our Priority
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8">
            Advanced diagnostic services with cutting-edge technology and expert care
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Button variant="hero" size="lg" onClick={() => router.push("/health-packages")}>
              View Health Packages
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="bg-white/10 backdrop-blur-sm text-white border-white hover:bg-white hover:text-primary"
              onClick={() => router.push("/services")}
            >
              Our Services
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              "24/7 Service Available",
              "Expert Technicians",
              "Quick Results",
            ].map((feature) => (
              <div key={feature} className="flex items-center gap-2 text-white">
                <CheckCircle className="h-5 w-5 text-secondary" />
                <span className="font-medium">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
