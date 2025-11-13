import { Award, Users, Clock, Shield } from "lucide-react";

const About = () => {
  const features = [
    {
      icon: Award,
      title: "Certified Excellence",
      description: "NABL & ISO certified diagnostic centre with highest quality standards"
    },
    {
      icon: Users,
      title: "Expert Team",
      description: "Highly qualified pathologists and technicians with years of experience"
    },
    {
      icon: Clock,
      title: "Quick Turnaround",
      description: "Fast and accurate results delivered within 24-48 hours"
    },
    {
      icon: Shield,
      title: "Trusted Care",
      description: "Your health data is secure with complete privacy and confidentiality"
    }
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            About MediCare Diagnostics
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Leading diagnostic centre committed to providing accurate, reliable, and timely healthcare solutions with state-of-the-art technology
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-card rounded-lg p-6 shadow-soft hover:shadow-medium transition-all duration-300 animate-fade-in border border-border"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="bg-primary/10 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                <feature.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
