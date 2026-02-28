import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  { name: "Dr. Priya S.", review: "The drug interaction alerts have caught critical conflicts that manual checks missed. This is a game-changer for patient safety.", rating: 5, avatar: "👩‍⚕️" },
  { name: "Rahul K.", review: "I never miss a refill anymore. The AI predicts exactly when I need new medication and handles everything automatically.", rating: 5, avatar: "👨" },
  { name: "Dr. Anil M.", review: "The analytics dashboard gives me real-time patient adherence data. It's transformed how I manage chronic care patients.", rating: 5, avatar: "🧑‍⚕️" },
  { name: "Sita D.", review: "Managing my elderly parents' medications used to be stressful. RXGuardians makes it effortless and safe.", rating: 4, avatar: "👩" },
  { name: "Vikram P.", review: "As a pharmacy owner, the AI ordering system has reduced our operational overhead by 40%. Highly recommend.", rating: 5, avatar: "🧔" },
];

const Testimonials = () => (
  <section className="py-24 px-4 bg-background overflow-hidden">
    <div className="max-w-6xl mx-auto">
      <motion.div
        className="text-center mb-16"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
          Trusted by Patients & Pharmacists
        </h2>
        <p className="text-muted-foreground font-body text-lg">
          Real stories from our healthcare community
        </p>
      </motion.div>

      {/* Scrolling carousel */}
      <div className="relative">
        <motion.div
          className="flex gap-6"
          animate={{ x: [0, -1200] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        >
          {[...testimonials, ...testimonials].map((t, i) => (
            <div
              key={i}
              className="flex-shrink-0 w-80 p-6 rounded-2xl bg-card/80 backdrop-blur-md border border-border shadow-card"
            >
              <Quote className="text-accent mb-3" size={24} />
              <p className="font-body text-foreground/80 text-sm leading-relaxed mb-4">
                "{t.review}"
              </p>
              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: 5 }).map((_, j) => (
                  <motion.div
                    key={j}
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: j * 0.1 }}
                  >
                    <Star
                      size={14}
                      className={j < t.rating ? "fill-accent text-accent" : "text-border"}
                    />
                  </motion.div>
                ))}
              </div>
              <div className="flex items-center gap-3">
                <span className="text-2xl">{t.avatar}</span>
                <span className="font-body font-semibold text-sm text-foreground">{t.name}</span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  </section>
);

export default Testimonials;
