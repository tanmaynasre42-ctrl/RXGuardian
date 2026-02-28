import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Users, FileText, Target, HeadphonesIcon } from "lucide-react";

const stats = [
  { icon: Users, value: 50000, suffix: "+", label: "Active Users" },
  { icon: FileText, value: 1000000, suffix: "+", label: "Prescriptions Managed" },
  { icon: Target, value: 99.9, suffix: "%", label: "Accuracy Rate", isDecimal: true },
  { icon: HeadphonesIcon, value: 24, suffix: "/7", label: "AI Pharmacist Support" },
];

const Counter = ({ target, suffix, isDecimal }: { target: number; suffix: string; isDecimal?: boolean }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(isDecimal ? Math.round(current * 10) / 10 : Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [inView, target, isDecimal]);

  return (
    <span ref={ref} className="text-3xl md:text-4xl font-display font-bold text-primary-foreground">
      {isDecimal ? count.toFixed(1) : count.toLocaleString()}{suffix}
    </span>
  );
};

const StatsBar = () => (
  <section className="py-16 bg-secondary">
    <motion.div
      className="max-w-6xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      {stats.map((s, i) => {
        const Icon = s.icon;
        return (
          <motion.div
            key={i}
            className="text-center"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
          >
            <Icon className="mx-auto mb-3 text-accent" size={32} />
            <Counter target={s.value} suffix={s.suffix} isDecimal={s.isDecimal} />
            <p className="text-primary-foreground/70 font-body text-sm mt-1">{s.label}</p>
          </motion.div>
        );
      })}
    </motion.div>
  </section>
);

export default StatsBar;
