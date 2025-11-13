import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { Menu, X, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  const menuItems = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Health Packages", href: "/health-packages" },
    { name: "Diagnosis", href: "/diagnosis" },
    { name: "Find Us", href: "/find-us" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-md border-b border-border shadow-soft">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 text-xl font-bold text-primary">
            <Activity className="h-8 w-8" />
            <span>MediCare Diagnostics</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {menuItems.map((item) => {
              const isActive = router.pathname === item.href;

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`text-foreground transition-colors font-medium ${
                    isActive ? "text-primary" : "hover:text-primary"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
            <Button variant="default" size="sm">
              Book Appointment
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-foreground"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 animate-slide-in">
            {menuItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="block py-2 text-foreground hover:text-primary transition-colors font-medium"
              >
                {item.name}
              </Link>
            ))}
            <Button variant="default" size="sm" className="w-full mt-4">
              Book Appointment
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
