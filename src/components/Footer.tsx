import Link from "next/link";
import { Activity, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="col-span-1">
            <div className="flex items-center gap-2 text-xl font-bold text-primary mb-4">
              <Activity className="h-8 w-8" />
              <span>MediCare</span>
            </div>
            <p className="text-muted-foreground mb-4">
              Your trusted partner in health diagnostics with cutting-edge technology and expert care.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-muted-foreground hover:text-primary transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/health-packages" className="text-muted-foreground hover:text-primary transition-colors">
                  Health Packages
                </Link>
              </li>
              <li>
                <Link href="/diagnosis" className="text-muted-foreground hover:text-primary transition-colors">
                  Diagnosis
                </Link>
              </li>
              <li>
                <Link href="/find-us" className="text-muted-foreground hover:text-primary transition-colors">
                  Find Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Our Services</h3>
            <ul className="space-y-2">
              {[
                "Pathology Tests",
                "Radiology",
                "Cardiology",
                "Blood Tests",
                "Clinical Chemistry",
              ].map((service) => (
                <li key={service}>
                  <Link href="/services" className="text-muted-foreground hover:text-primary transition-colors">
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Contact Us</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>123 Healthcare Avenue</li>
              <li>Medical District, City 12345</li>
              <li className="mt-4">Phone: +1 (555) 123-4567</li>
              <li>Email: info@medicarediagnostics.com</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 text-center text-muted-foreground">
          <p>&copy; {currentYear} MediCare Diagnostics. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
