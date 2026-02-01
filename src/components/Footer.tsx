import { Mail, MapPin, Phone } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-display font-bold text-lg">R</span>
              </div>
              <span className="font-display text-xl font-bold">RideLink</span>
            </div>
            <p className="text-background/70 max-w-md mb-6">
              A smart co-travel connectivity platform that enables travelers to connect 
              before booking a ride, encouraging shared and efficient travel.
            </p>
            <div className="space-y-2 text-background/70">
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4" /> contact@ridelink.app
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4" /> +91 1234567890
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="w-4 h-4" /> Jaipur, Rajasthan, India
              </p>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-display font-semibold mb-4">Product</h4>
            <ul className="space-y-2 text-background/70">
              <li><a href="#features" className="hover:text-primary transition-colors">Features</a></li>
              <li><a href="#how-it-works" className="hover:text-primary transition-colors">How it Works</a></li>
              <li><a href="#pricing" className="hover:text-primary transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Download App</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-background/70">
              <li><a href="#about" className="hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-background/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-background/60 text-sm">
            © 2026 RideLink by Team Nexify. All rights reserved.
          </p>
          <p className="text-background/60 text-sm">
            Tech Expo 2026 | February 3 & 4
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
