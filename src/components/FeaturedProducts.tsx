import { motion } from "framer-motion";
import { Star, ArrowRight } from "lucide-react";
import { useState } from "react";

const features = [
  { name: "Smart Medication Management", category: "Core Feature", emoji: "🧠", desc: "Track, organize, and get AI-driven insights on all your medications in one place." },
  { name: "Refill Predictions", category: "AI Prediction", emoji: "🔄", desc: "Never run out again. AI predicts when you'll need refills and orders ahead." },
  { name: "AI-Assisted Ordering", category: "Automation", emoji: "🤖", desc: "Voice or text ordering powered by intelligent suggestions and history." },
  { name: "Drug Interaction Alerts", category: "Safety", emoji: "🛡️", desc: "Real-time safety checks across your entire medication profile." },
  { name: "Health Analytics Dashboard", category: "Analytics", emoji: "📊", desc: "Visualize adherence, trends, and personalized health insights." },
  { name: "AI Pharmacist Chat", category: "Support", emoji: "💬", desc: "24/7 intelligent chat support for medication questions and guidance." },
];

const FeatureCard = ({ feature, index }: { feature: typeof features[0]; index: number }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      className="relative group"
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        transform: hovered
          ? `perspective(800px) rotateY(${index % 2 === 0 ? 3 : -3}deg) rotateX(2deg)`
          : "perspective(800px) rotateY(0deg) rotateX(0deg)",
        transition: "transform 0.3s ease",
      }}
    >
      <div className="bg-card rounded-2xl p-6 shadow-card hover:shadow-glow transition-all duration-300 border border-border">
        {/* Icon */}
        <div className="w-full aspect-square rounded-xl bg-muted flex items-center justify-center text-6xl mb-4 overflow-hidden">
          <motion.span
            animate={hovered ? { scale: 1.2, rotate: 10 } : { scale: 1, rotate: 0 }}
            transition={{ duration: 0.3 }}
          >
            {feature.emoji}
          </motion.span>
        </div>

        <span className="text-xs font-body font-medium text-primary px-2 py-1 bg-cyber-light rounded-full">
          {feature.category}
        </span>

        <h3 className="font-display font-bold text-foreground text-lg mt-3 mb-2">{feature.name}</h3>

        <p className="text-muted-foreground font-body text-sm leading-relaxed mb-4">{feature.desc}</p>

        <div className="flex items-center justify-end">
          <motion.button
            className="flex items-center gap-1 text-sm font-body font-semibold text-primary hover:text-accent transition-colors"
            whileHover={{ x: 4 }}
          >
            Learn More <ArrowRight size={16} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

const FeaturedProducts = () => (
  <section className="py-24 px-4 bg-background">
    <div className="max-w-6xl mx-auto">
      <motion.div
        className="text-center mb-16"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
          Powerful AI Features
        </h2>
        <p className="text-muted-foreground font-body text-lg">
          Intelligent tools designed for patients and pharmacists
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((f, i) => (
          <FeatureCard key={i} feature={f} index={i} />
        ))}
      </div>
    </div>
  </section>
);

export default FeaturedProducts;
