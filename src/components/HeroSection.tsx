import { motion } from "framer-motion";
import { Brain, Pill, ShieldCheck, Activity, Cpu, Zap } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const particles = [
  { icon: Brain, x: "10%", y: "20%", delay: 0, size: 20 },
  { icon: Pill, x: "80%", y: "30%", delay: 1, size: 16 },
  { icon: Cpu, x: "25%", y: "70%", delay: 2, size: 24 },
  { icon: ShieldCheck, x: "70%", y: "60%", delay: 0.5, size: 14 },
  { icon: Activity, x: "90%", y: "80%", delay: 1.5, size: 18 },
  { icon: Pill, x: "50%", y: "15%", delay: 2.5, size: 12 },
  { icon: Zap, x: "15%", y: "50%", delay: 3, size: 22 },
];

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img src={heroBg} alt="AI pharmacy background" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-hero opacity-90" />
      </div>

      {/* Floating particles */}
      {particles.map((p, i) => {
        const Icon = p.icon;
        return (
          <motion.div
            key={i}
            className="absolute text-primary-foreground/30"
            style={{ left: p.x, top: p.y }}
            animate={{ y: [-10, 10, -10], rotate: [0, 180, 360] }}
            transition={{ duration: 4 + i, repeat: Infinity, delay: p.delay, ease: "easeInOut" }}
          >
            <Icon size={p.size} />
          </motion.div>
        );
      })}

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.span
            className="inline-block px-4 py-2 rounded-full text-sm font-body font-medium mb-6 bg-primary-foreground/10 text-primary-foreground border border-primary-foreground/20 backdrop-blur-sm"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
          >
            🤖 AI-Powered Pharmacy Assistant
          </motion.span>
        </motion.div>

        <motion.h1
          className="text-5xl md:text-7xl lg:text-8xl font-display font-bold leading-tight mb-6"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="text-gradient-hero">Smarter Pharmacy</span>
          <br />
          <span className="text-primary-foreground">With AI at Your Side</span>
        </motion.h1>

        <motion.p
          className="text-lg md:text-xl font-body text-primary-foreground/70 max-w-2xl mx-auto mb-10"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Intelligent medication management, refill predictions, and AI-assisted ordering
          for patients and pharmacists.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <motion.button
            className="relative px-8 py-4 rounded-full font-body font-semibold text-accent-foreground bg-accent hover:brightness-110 transition-all overflow-hidden group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            <span className="relative z-10">Get Started</span>
            <motion.span
              className="absolute inset-0 bg-primary-foreground/20 rounded-full"
              initial={{ scale: 0, opacity: 0.5 }}
              whileHover={{ scale: 2.5, opacity: 0 }}
              transition={{ duration: 0.6 }}
            />
          </motion.button>

          <motion.button
            className="px-8 py-4 rounded-full font-body font-semibold border-2 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            See How It Works
          </motion.button>
        </motion.div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default HeroSection;
