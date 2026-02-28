import { motion } from "framer-motion";
import { Heart, Bell, CalendarCheck, BarChart3, MessageCircle, ShieldCheck } from "lucide-react";

const benefits = [
    {
        icon: Bell,
        title: "Never Miss a Dose",
        desc: "Smart reminders adapted to your schedule, timezone, and medication timing requirements.",
    },
    {
        icon: CalendarCheck,
        title: "Automatic Refill Scheduling",
        desc: "AI predicts when your medications will run out and schedules refills before you even notice.",
    },
    {
        icon: ShieldCheck,
        title: "Drug Safety Alerts",
        desc: "Instant notifications about potential drug interactions, allergies, and contraindications.",
    },
    {
        icon: BarChart3,
        title: "Health Insights Dashboard",
        desc: "Track your medication adherence and see how your health metrics improve over time.",
    },
    {
        icon: MessageCircle,
        title: "24/7 AI Pharmacist",
        desc: "Ask questions about your medications anytime. Get accurate, personalized answers instantly.",
    },
    {
        icon: Heart,
        title: "Family Medication Hub",
        desc: "Manage medications for your entire family from a single, secure dashboard.",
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

const ForPatients = () => (
    <section id="for-patients" className="py-24 px-4 bg-muted">
        <div className="max-w-6xl mx-auto">
            <motion.div
                className="text-center mb-16"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                <motion.span
                    className="inline-block px-4 py-1.5 rounded-full text-xs font-body font-semibold mb-4 bg-primary/10 text-primary border border-primary/20"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                >
                    For Patients
                </motion.span>
                <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
                    Your Health, Simplified
                </h2>
                <p className="text-muted-foreground font-body text-lg max-w-2xl mx-auto">
                    RXGuardians puts the power of AI-driven medication management in your hands — safe, simple, and always available.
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
                            <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/40 via-accent/40 to-primary/40 rounded-2xl opacity-0 group-hover:opacity-60 blur transition-opacity duration-500" />
                            <div className="relative bg-card rounded-2xl p-6 shadow-card hover:shadow-glow transition-all duration-300 border border-border/50 h-full">
                                <motion.div
                                    className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors"
                                    whileHover={{ scale: 1.1, rotate: 5 }}
                                >
                                    <Icon className="text-primary" size={24} />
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

export default ForPatients;
