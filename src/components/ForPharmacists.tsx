import { motion } from "framer-motion";
import { Zap, TrendingUp, Package, Brain, Users, FileCheck } from "lucide-react";

const benefits = [
    {
        icon: Zap,
        title: "Workflow Automation",
        desc: "Automate prescription processing, inventory alerts, and refill management to save hours daily.",
    },
    {
        icon: TrendingUp,
        title: "Revenue Analytics",
        desc: "Real-time dashboards showing prescription volume, fill rates, and revenue trends at a glance.",
    },
    {
        icon: Package,
        title: "Smart Inventory",
        desc: "AI-powered demand forecasting ensures you never overstock or run out of critical medications.",
    },
    {
        icon: Brain,
        title: "AI Decision Support",
        desc: "Get instant clinical decision support for drug interactions, dosage adjustments, and alternatives.",
    },
    {
        icon: Users,
        title: "Patient Engagement",
        desc: "Automated follow-ups, adherence tracking, and patient communication built right in.",
    },
    {
        icon: FileCheck,
        title: "Compliance & Reporting",
        desc: "Stay audit-ready with automated compliance logs, HIPAA tracking, and regulatory reports.",
    },
];

const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" as const },
    }),
};

const ForPharmacists = () => (
    <section id="for-pharmacists" className="py-24 px-4 bg-background">
        <div className="max-w-6xl mx-auto">
            <motion.div
                className="text-center mb-16"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                <motion.span
                    className="inline-block px-4 py-1.5 rounded-full text-xs font-body font-semibold mb-4 bg-accent/10 text-accent border border-accent/20"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                >
                    For Pharmacists
                </motion.span>
                <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
                    Supercharge Your Pharmacy
                </h2>
                <p className="text-muted-foreground font-body text-lg max-w-2xl mx-auto">
                    AI-driven tools that reduce manual work by 60%, improve accuracy, and help you focus on what matters — patient care.
                </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {benefits.map((b, i) => {
                    const Icon = b.icon;
                    return (
                        <motion.div
                            key={i}
                            custom={i}
                            variants={cardVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            className="group relative"
                        >
                            <div className="absolute -inset-0.5 bg-gradient-to-r from-accent/40 via-primary/40 to-accent/40 rounded-2xl opacity-0 group-hover:opacity-60 blur transition-opacity duration-500" />
                            <div className="relative bg-card rounded-2xl p-6 shadow-card hover:shadow-glow transition-all duration-300 border border-border/50 h-full">
                                <motion.div
                                    className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors"
                                    whileHover={{ scale: 1.1, rotate: 5 }}
                                >
                                    <Icon className="text-accent" size={24} />
                                </motion.div>
                                <h3 className="font-display font-bold text-foreground text-lg mb-2">{b.title}</h3>
                                <p className="text-muted-foreground font-body text-sm leading-relaxed">{b.desc}</p>
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </div>
    </section>
);

export default ForPharmacists;
