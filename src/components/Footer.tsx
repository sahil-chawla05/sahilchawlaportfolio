import { Instagram, Mail, Phone } from "lucide-react";
import SCLogo from "../assets/SC-Logo.png";

const Footer = () => {
  return (
    <footer className="border-t border-border py-8 px-6">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <img src={SCLogo} alt="SC Logo" className="h-8 w-auto" />
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Sahil Chawla. All rights reserved.
          </p>
        </div>
        <div className="flex items-center gap-4">
          {[
            { icon: Mail, href: "mailto:sahilchawlasc303@gmail.com" },
            { icon: Instagram, href: "https://instagram.com/whereis_sahil" },
            // { icon: Phone, href: "https://wa.me/919999999999" },
          ].map((s, i) => (
            <a
              key={i}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
            >
              <s.icon size={16} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
