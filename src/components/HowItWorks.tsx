import { motion } from "framer-motion";
import { ClipboardList, Brain, ShieldCheck } from "lucide-react";

const steps = [
  { icon: ClipboardList, title: "Scan & Upload", desc: "Upload your prescriptions or scan medication barcodes to get started instantly" },
  { icon: Brain, title: "AI Analyzes", desc: "Our AI processes interactions, schedules, and refill timelines in seconds" },
  { icon: ShieldCheck, title: "Stay Protected", desc: "Get real-time alerts, auto-refills, and 24/7 AI pharmacist support" },
];

const HowItWorks = () => (
  <section className="py-24 px-4 bg-muted">
    <div className="max-w-5xl mx-auto">
      <motion.div
        className="text-center mb-16"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
          How It Works
        </h2>
        <p className="text-muted-foreground font-body text-lg">
          Three simple steps to smarter pharmacy
        </p>
      </motion.div>

      <div className="relative flex flex-col md:flex-row items-center justify-between gap-12 md:gap-0">
        {/* Connecting dashed line */}
        <svg className="hidden md:block absolute top-1/2 left-0 w-full h-4 -translate-y-1/2 overflow-visible" preserveAspectRatio="none">
          <motion.line
            x1="16%"
            y1="50%"
            x2="84%"
            y2="50%"
            stroke="hsl(197 71% 43%)"
            strokeWidth="2"
            strokeDasharray="8 6"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 0.4 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />
        </svg>

        {steps.map((step, i) => {
          const Icon = step.icon;
          return (
            <motion.div
              key={i}
              className="relative z-10 flex flex-col items-center text-center md:w-1/3"
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2, duration: 0.5, type: "spring", stiffness: 200 }}
            >
              <motion.div
                className="w-20 h-20 rounded-full bg-primary flex items-center justify-center mb-5 shadow-glow"
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                <Icon className="text-primary-foreground" size={32} />
              </motion.div>
              <span className="text-xs font-body font-semibold text-accent mb-2">
                Step {i + 1}
              </span>
              <h3 className="font-display font-bold text-xl text-foreground mb-2">{step.title}</h3>
              <p className="text-muted-foreground font-body text-sm max-w-xs">{step.desc}</p>
            </motion.div>
          );
        })}
      </div>
    </div>
  </section>
);

export default HowItWorks;
