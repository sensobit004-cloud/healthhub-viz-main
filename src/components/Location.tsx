import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const Location = () => {
  const contactInfo = [
    {
      icon: MapPin,
      title: "Address",
      details: "123 Healthcare Avenue, Medical District, City 12345"
    },
    {
      icon: Phone,
      title: "Phone",
      details: "+1 (555) 123-4567"
    },
    {
      icon: Mail,
      title: "Email",
      details: "info@medicarediagnostics.com"
    },
    {
      icon: Clock,
      title: "Hours",
      details: "Mon-Sat: 7:00 AM - 9:00 PM, Sun: 8:00 AM - 6:00 PM"
    }
  ];

  return (
    <section id="location" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Find Us
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Visit our state-of-the-art diagnostic facility
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Contact Information */}
          <div className="space-y-4 animate-fade-in">
            {contactInfo.map((info, index) => (
              <Card key={index} className="border-border hover:shadow-soft transition-all duration-300">
                <CardContent className="p-6 flex items-start gap-4">
                  <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center shrink-0">
                    <info.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-1">
                      {info.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {info.details}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Map Placeholder */}
          <div className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <div className="bg-muted rounded-lg h-full min-h-[400px] flex items-center justify-center border-2 border-dashed border-border">
              <div className="text-center p-8">
                <MapPin className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <p className="text-lg font-semibold text-foreground mb-2">
                  Interactive Map
                </p>
                <p className="text-muted-foreground">
                  Map integration can be added with Mapbox or Google Maps API
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;
