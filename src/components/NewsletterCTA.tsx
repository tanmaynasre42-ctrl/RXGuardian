import { motion } from "framer-motion";
import { Send, Cpu, Brain, Zap } from "lucide-react";
import { useState } from "react";

const floatingIcons = [Cpu, Brain, Zap, Cpu, Brain, Zap];

const NewsletterCTA = () => {
  const [email, setEmail] = useState("");

  return (
    <section className="relative py-24 px-4 overflow-hidden bg-gradient-hero animate-gradient-shift">
      {/* Floating tech icons */}
      {floatingIcons.map((Icon, i) => (
        <motion.div
          key={i}
          className="absolute text-primary-foreground/10"
          style={{ left: `${10 + i * 15}%`, top: `${20 + (i % 3) * 25}%` }}
          animate={{ y: [-10, 10, -10], rotate: [0, 20, -20, 0] }}
          transition={{ duration: 5 + i, repeat: Infinity, ease: "easeInOut" }}
        >
          <Icon size={30 + i * 8} />
        </motion.div>
      ))}

      <motion.div
        className="relative z-10 max-w-2xl mx-auto text-center"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-4xl md:text-5xl font-display font-bold text-primary-foreground mb-4">
          Ready to Transform Your Pharmacy Experience?
        </h2>
        <p className="text-primary-foreground/70 font-body text-lg mb-8">
          Join thousands of patients and pharmacists using AI-powered medication management.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="flex-1 px-5 py-4 rounded-full font-body bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/40 outline-none focus:ring-2 focus:ring-accent backdrop-blur-sm"
          />
          <motion.button
            className="px-6 py-4 rounded-full font-body font-semibold bg-accent text-accent-foreground shadow-golden hover:brightness-110 transition-all flex items-center justify-center gap-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Send size={18} />
            Join Waitlist
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
};

export default NewsletterCTA;
