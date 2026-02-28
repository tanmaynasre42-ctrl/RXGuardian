import { motion } from "framer-motion";
import { ShieldCheck, Instagram, Twitter, Facebook, Youtube } from "lucide-react";

const links = {
  Features: ["AI Ordering", "Refill Predictions", "Drug Interactions", "Analytics"],
  Company: ["About Us", "Our Technology", "Careers", "Blog"],
  Support: ["Contact", "FAQ", "Privacy Policy", "Terms"],
};

const socials = [Instagram, Twitter, Facebook, Youtube];

const PharmaFooter = () => (
  <footer className="bg-secondary text-secondary-foreground pt-16 pb-8 px-4">
    <div className="max-w-6xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <ShieldCheck className="text-accent" size={28} />
            <span className="font-display font-bold text-xl text-secondary-foreground">RXGuardians</span>
          </div>
          <p className="font-body text-sm text-secondary-foreground/60 leading-relaxed">
            AI-powered pharmacy assistant for smarter medication management, refill predictions, and patient safety.
          </p>
        </div>

        {/* Link columns */}
        {Object.entries(links).map(([title, items]) => (
          <div key={title}>
            <h4 className="font-display font-bold text-sm mb-4 text-secondary-foreground">{title}</h4>
            <ul className="space-y-2">
              {items.map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="font-body text-sm text-secondary-foreground/60 hover:text-accent transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-secondary-foreground/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-body text-xs text-secondary-foreground/40">
          © 2026 RXGuardians. All rights reserved. Powered by 🧠 AI.
        </p>
        <div className="flex gap-3">
          {socials.map((Icon, i) => (
            <motion.a
              key={i}
              href="#"
              className="w-9 h-9 rounded-full bg-secondary-foreground/10 flex items-center justify-center text-secondary-foreground/60 hover:bg-accent hover:text-accent-foreground transition-colors"
              whileHover={{ scale: 1.15, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
            >
              <Icon size={16} />
            </motion.a>
          ))}
        </div>
      </div>
    </div>
  </footer>
);

export default PharmaFooter;
