import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import bwlLogo from "@/assets/bwl-concrete-emblem.png.asset.json";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="space-y-6">
            <Link to="/" className="inline-block">
              <span className="inline-flex h-20 w-20 items-center justify-center rounded-md bg-white p-1.5">
                <img src={bwlLogo.url} alt="BWL Precast Construction" className="h-full w-full object-contain" />
              </span>
            </Link>
            <p className="text-primary-foreground/80 leading-relaxed">
              Delivering premium precast concrete solutions with precision engineering and unmatched durability.
            </p>
            <a
              href="https://wa.me/254799994758"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-accent text-accent-foreground hover:opacity-90 transition-opacity font-medium"
            >
              <MessageCircle className="w-5 h-5" /> Chat on WhatsApp
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-xl mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { name: "Home", path: "/" },
                { name: "About Us", path: "/about" },
                { name: "Products", path: "/products" },
                { name: "Contact", path: "/contact" },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-primary-foreground/80 hover:text-accent transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-display text-xl mb-6">Our Products</h4>
            <ul className="space-y-3">
              {[
                "Precast Beams",
                "Concrete Slabs",
                "Fence Posts",
                "Culverts",
                "Custom Solutions",
              ].map((product) => (
                <li key={product}>
                  <Link
                    to="/products"
                    className="text-primary-foreground/80 hover:text-accent transition-colors"
                  >
                    {product}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display text-xl mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <span className="text-primary-foreground/80">
                  Nairobi, Kenya
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-accent flex-shrink-0" />
                <a href="tel:+254799994758" className="text-primary-foreground/80 hover:text-accent transition-colors">
                  +254 799 994 758
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-accent flex-shrink-0" />
                <a href="mailto:info@bwlprecast.co.ke" className="text-primary-foreground/80 hover:text-accent transition-colors">
                  info@bwlprecast.co.ke
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-accent flex-shrink-0" />
                <span className="text-primary-foreground/80">
                  Mon - Fri: 8:00 AM - 5:00 PM
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="container-custom py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-primary-foreground/60 text-sm">
            © {new Date().getFullYear()} BWL Precast Construction. All rights reserved.
          </p>
          <Link to="/contact" className="text-primary-foreground/60 hover:text-accent transition-colors text-sm">
            Contact Us
          </Link>
        </div>
      </div>
    </footer>
  );
}
