import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

const HealthPackages = () => {
  const packages = [
    {
      name: "Basic Health",
      price: "$49",
      description: "Essential health screening for routine checkups",
      features: [
        "Complete Blood Count",
        "Blood Sugar",
        "Lipid Profile",
        "Liver Function Test",
        "Kidney Function Test"
      ]
    },
    {
      name: "Comprehensive",
      price: "$129",
      description: "Complete health assessment for better insights",
      features: [
        "All Basic Health tests",
        "Thyroid Profile",
        "Vitamin D & B12",
        "HbA1c",
        "ECG",
        "Free Doctor Consultation"
      ],
      popular: true
    },
    {
      name: "Premium Care",
      price: "$249",
      description: "Advanced screening with specialized tests",
      features: [
        "All Comprehensive tests",
        "Cancer Markers",
        "Hormonal Profile",
        "CT Scan",
        "MRI (if required)",
        "Priority Report Delivery",
        "Free Home Sample Collection"
      ]
    }
  ];

  return (
    <section id="packages" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Health Packages
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose the right health package tailored to your needs
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {packages.map((pkg, index) => (
            <Card
              key={index}
              className={`relative hover:shadow-medium transition-all duration-300 animate-fade-in ${
                pkg.popular ? "border-2 border-primary shadow-medium" : "border-border"
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-gradient-primary text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}
              
              <CardHeader>
                <CardTitle className="text-2xl">{pkg.name}</CardTitle>
                <p className="text-muted-foreground">{pkg.description}</p>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-primary">{pkg.price}</span>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-3">
                {pkg.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                    <span className="text-foreground">{feature}</span>
                  </div>
                ))}
              </CardContent>
              
              <CardFooter>
                <Button 
                  variant={pkg.popular ? "default" : "outline"} 
                  className="w-full"
                >
                  Book Now
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HealthPackages;
