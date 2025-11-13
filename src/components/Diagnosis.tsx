import { FileText, ClipboardCheck, Download, UserCheck } from "lucide-react";

const Diagnosis = () => {
  const steps = [
    {
      icon: FileText,
      title: "Book Your Test",
      description: "Choose your test or package online or visit our center"
    },
    {
      icon: ClipboardCheck,
      title: "Sample Collection",
      description: "Get samples collected at our facility or at your home"
    },
    {
      icon: UserCheck,
      title: "Expert Analysis",
      description: "Our qualified team analyzes your samples with precision"
    },
    {
      icon: Download,
      title: "Get Your Report",
      description: "Receive accurate reports online within 24-48 hours"
    }
  ];

  return (
    <section id="diagnosis" className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            How It Works
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Simple and hassle-free diagnostic process from booking to report delivery
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-8 relative">
          {steps.map((step, index) => (
            <div
              key={index}
              className="relative animate-fade-in"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-[60%] w-[80%] h-0.5 bg-border z-0"></div>
              )}
              
              {/* Step Card */}
              <div className="relative bg-card rounded-lg p-6 shadow-soft hover:shadow-medium transition-all duration-300 border border-border">
                <div className="bg-gradient-primary w-16 h-16 rounded-full flex items-center justify-center mb-4 relative z-10">
                  <step.icon className="h-8 w-8 text-white" />
                </div>
                <div className="text-sm font-bold text-primary mb-2">
                  Step {index + 1}
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {step.title}
                </h3>
                <p className="text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Diagnosis;
