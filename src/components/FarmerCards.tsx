import { motion } from "framer-motion";

const pillars = [
  {
    title: "AI-Powered Intelligence",
    desc: "Advanced machine learning models trained on pharmaceutical data for accurate predictions and personalized insights.",
    badge: "🧠",
    color: "from-primary to-deep-tech-light",
  },
  {
    title: "Privacy & Security",
    desc: "HIPAA-compliant encryption keeps your health data safe and private. Your data never leaves our secure servers.",
    badge: "🔒",
    color: "from-deep-tech-light to-cyber",
  },
  {
    title: "Real-Time Monitoring",
    desc: "Continuous analysis of your medications for interactions, optimal scheduling, and proactive health alerts.",
    badge: "⚡",
    color: "from-cyber to-primary",
  },
];

const TechSVG = ({ index }: { index: number }) => {
  const colors = ["#0C7FB5", "#0A6DA0", "#085A8A"];
  return (
    <motion.svg
      viewBox="0 0 120 120"
      className="w-28 h-28 mx-auto"
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 2, repeat: Infinity, delay: index * 0.3, ease: "easeInOut" }}
    >
      {index === 0 && (
        /* Brain / Neural Network */
        <>
          <circle cx="60" cy="60" r="35" fill="none" stroke={colors[0]} strokeWidth="2" opacity="0.3" />
          <circle cx="60" cy="60" r="25" fill="none" stroke={colors[0]} strokeWidth="1.5" opacity="0.5" />
          {/* Nodes */}
          <circle cx="60" cy="35" r="5" fill={colors[0]} />
          <circle cx="40" cy="50" r="4" fill={colors[0]} opacity="0.8" />
          <circle cx="80" cy="50" r="4" fill={colors[0]} opacity="0.8" />
          <circle cx="45" cy="75" r="5" fill={colors[0]} />
          <circle cx="75" cy="75" r="5" fill={colors[0]} />
          <circle cx="60" cy="60" r="6" fill={colors[0]} />
          {/* Connections */}
          <line x1="60" y1="35" x2="60" y2="60" stroke={colors[0]} strokeWidth="1" opacity="0.6" />
          <line x1="40" y1="50" x2="60" y2="60" stroke={colors[0]} strokeWidth="1" opacity="0.6" />
          <line x1="80" y1="50" x2="60" y2="60" stroke={colors[0]} strokeWidth="1" opacity="0.6" />
          <line x1="45" y1="75" x2="60" y2="60" stroke={colors[0]} strokeWidth="1" opacity="0.6" />
          <line x1="75" y1="75" x2="60" y2="60" stroke={colors[0]} strokeWidth="1" opacity="0.6" />
        </>
      )}
      {index === 1 && (
        /* Shield */
        <>
          <path d="M60 20 L90 35 L90 65 Q90 90 60 105 Q30 90 30 65 L30 35 Z" fill="none" stroke={colors[1]} strokeWidth="2" opacity="0.4" />
          <path d="M60 30 L82 42 L82 62 Q82 82 60 95 Q38 82 38 62 L38 42 Z" fill={colors[1]} opacity="0.15" />
          <motion.path
            d="M48 62 L56 70 L74 52"
            fill="none"
            stroke={colors[1]}
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2 }}
          />
        </>
      )}
      {index === 2 && (
        /* Pulse / Activity Monitor */
        <>
          <circle cx="60" cy="60" r="40" fill="none" stroke={colors[2]} strokeWidth="1.5" opacity="0.2" />
          <circle cx="60" cy="60" r="30" fill="none" stroke={colors[2]} strokeWidth="1" opacity="0.3" />
          <motion.polyline
            points="20,60 40,60 48,40 55,80 62,45 68,70 75,55 80,60 100,60"
            fill="none"
            stroke={colors[2]}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
          />
          <motion.circle
            cx="60" cy="60" r="4"
            fill={colors[2]}
            animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </>
      )}
    </motion.svg>
  );
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.2 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const FarmerCards = () => (
  <section className="py-24 px-4 bg-background">
    <div className="max-w-6xl mx-auto">
      <motion.div
        className="text-center mb-16"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
          Why Choose RXGuardians?
        </h2>
        <p className="text-muted-foreground font-body text-lg max-w-2xl mx-auto">
          Three pillars that power our AI pharmacy assistant
        </p>
      </motion.div>

      <motion.div
        className="grid md:grid-cols-3 gap-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {pillars.map((f, i) => (
          <motion.div
            key={i}
            variants={cardVariants}
            className="relative group"
          >
            {/* Glow border effect */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-primary via-accent to-primary rounded-2xl opacity-0 group-hover:opacity-75 blur transition-opacity duration-500" />
            <div className="relative bg-card rounded-2xl p-8 shadow-card hover:shadow-glow transition-shadow duration-500">
              {/* Badge */}
              <motion.div
                className="absolute -top-4 right-6 w-10 h-10 rounded-full bg-accent flex items-center justify-center text-lg shadow-golden"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.5 }}
              >
                {f.badge}
              </motion.div>

              <TechSVG index={i} />

              <h3 className="text-xl font-display font-bold text-foreground mt-6 mb-3 text-center">
                {f.title}
              </h3>
              <p className="text-muted-foreground font-body text-center text-sm leading-relaxed">
                {f.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);

export default FarmerCards;
