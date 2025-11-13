import { Microscope, Heart, Droplet, Pill, Brain, Eye } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const Services = () => {
  const services = [
    {
      icon: Microscope,
      title: "Pathology Tests",
      description: "Complete blood count, biochemistry, microbiology tests with advanced equipment"
    },
    {
      icon: Heart,
      title: "Cardiology Tests",
      description: "ECG, ECHO, stress tests, and comprehensive cardiac health assessments"
    },
    {
      icon: Droplet,
      title: "Blood Tests",
      description: "Comprehensive blood analysis including glucose, cholesterol, thyroid profiles"
    },
    {
      icon: Pill,
      title: "Clinical Chemistry",
      description: "Hormone tests, liver function, kidney function, and metabolic panels"
    },
    {
      icon: Brain,
      title: "Radiology",
      description: "X-Ray, CT Scan, MRI, Ultrasound with latest imaging technology"
    },
    {
      icon: Eye,
      title: "Specialized Tests",
      description: "Allergy tests, genetic screening, cancer markers, and special diagnostics"
    }
  ];

  return (
    <section id="services" className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Our Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive diagnostic services covering all aspects of healthcare testing
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card
              key={index}
              className="hover:shadow-medium transition-all duration-300 animate-fade-in border-border"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6">
                <div className="bg-gradient-primary w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <service.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {service.title}
                </h3>
                <p className="text-muted-foreground">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
