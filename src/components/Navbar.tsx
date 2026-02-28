import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, ChevronDown, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const featureItems = [
    { label: "Smart Medication Management", emoji: "🧠" },
    { label: "Refill Predictions", emoji: "🔄" },
    { label: "AI-Assisted Ordering", emoji: "🤖" },
    { label: "Drug Interaction Alerts", emoji: "🛡️" },
    { label: "Health Analytics", emoji: "📊" },
    { label: "AI Pharmacist Chat", emoji: "💬" },
];

const navLinks = [
    { label: "How It Works", href: "#how-it-works" },
    { label: "For Patients", href: "#for-patients" },
    { label: "For Pharmacists", href: "#for-pharmacists" },
    { label: "Why RXGuardians", href: "#why-rxguardians" },
];

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [featuresOpen, setFeaturesOpen] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [mobileFeatures, setMobileFeatures] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        if (mobileOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => { document.body.style.overflow = ""; };
    }, [mobileOpen]);

    const scrollTo = (href: string) => {
        setMobileOpen(false);
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <>
            <div className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 px-4 pointer-events-none">
                <motion.nav
                    className={`pointer-events-auto transition-all duration-500 rounded-2xl ${scrolled
                        ? "bg-card/40 backdrop-blur-2xl backdrop-saturate-150 border border-primary/15 shadow-[0_4px_30px_rgba(0,0,0,0.1),inset_0_1px_0_rgba(255,255,255,0.1)]"
                        : "bg-card/10 backdrop-blur-xl backdrop-saturate-125 border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"
                        }`}
                    initial={{ y: -100, opacity: 0, scale: 0.9 }}
                    animate={{ y: 0, opacity: 1, scale: 1 }}
                    transition={{ duration: 0.7, ease: "easeOut", type: "spring", damping: 20, stiffness: 100 }}
                >
                    <div className="px-4 sm:px-6">
                        <div className="flex items-center gap-1 h-14">
                            {/* Left — Logo + Brand */}
                            <a href="#" className="flex items-center gap-2.5 group" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
                                <motion.div
                                    className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 transition-colors"
                                    whileHover={{ rotate: 8, scale: 1.05 }}
                                >
                                    <ShieldCheck className="text-primary" size={20} />
                                </motion.div>
                                <div className="flex flex-col">
                                    <span className="font-display font-bold text-lg leading-tight text-foreground">RXGuardians</span>
                                    <span className="text-[10px] font-body text-muted-foreground leading-tight hidden sm:block">AI-Powered Pharmacy Assistant</span>
                                </div>
                            </a>

                            {/* Center — Desktop Nav */}
                            <div className="hidden lg:flex items-center gap-1">
                                {/* Features Dropdown */}
                                <div
                                    className="relative"
                                    onMouseEnter={() => setFeaturesOpen(true)}
                                    onMouseLeave={() => setFeaturesOpen(false)}
                                >
                                    <button className="relative px-4 py-2 text-sm font-body font-medium text-foreground/70 hover:text-foreground transition-colors flex items-center gap-1 group">
                                        Features
                                        <ChevronDown
                                            size={14}
                                            className={`transition-transform duration-200 ${featuresOpen ? "rotate-180" : ""}`}
                                        />
                                        <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                                    </button>

                                    <AnimatePresence>
                                        {featuresOpen && (
                                            <motion.div
                                                className="absolute top-full left-1/2 -translate-x-1/2 pt-2"
                                                initial={{ opacity: 0, y: -8 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: -8 }}
                                                transition={{ duration: 0.2 }}
                                            >
                                                <div className="w-72 bg-card/90 backdrop-blur-xl rounded-2xl border border-border/50 shadow-xl shadow-primary/10 p-2 overflow-hidden">
                                                    {featureItems.map((item, i) => (
                                                        <motion.a
                                                            key={i}
                                                            href="#features"
                                                            onClick={(e) => { e.preventDefault(); scrollTo("#features"); }}
                                                            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-body text-foreground/70 hover:text-foreground hover:bg-primary/5 transition-all group/item"
                                                            initial={{ opacity: 0, x: -10 }}
                                                            animate={{ opacity: 1, x: 0 }}
                                                            transition={{ delay: i * 0.04 }}
                                                        >
                                                            <span className="text-lg group-hover/item:scale-110 transition-transform">{item.emoji}</span>
                                                            <span>{item.label}</span>
                                                        </motion.a>
                                                    ))}
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>

                                {/* Main links */}
                                {navLinks.map((link) => (
                                    <a
                                        key={link.label}
                                        href={link.href}
                                        onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}
                                        className="relative px-4 py-2 text-sm font-body font-medium text-foreground/70 hover:text-foreground transition-colors group"
                                    >
                                        {link.label}
                                        <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                                    </a>
                                ))}
                            </div>

                            {/* Right — CTA Buttons */}
                            <div className="flex items-center gap-3">
                                <motion.button
                                    onClick={() => navigate("/auth")}
                                    className="hidden md:flex px-5 py-2.5 rounded-full text-sm font-body font-semibold bg-primary text-primary-foreground shadow-glow/50 hover:shadow-glow transition-shadow items-center gap-1.5"
                                    whileHover={{ scale: 1.03 }}
                                    whileTap={{ scale: 0.97 }}
                                >
                                    Get Started
                                </motion.button>

                                {/* Mobile hamburger */}
                                <motion.button
                                    className="lg:hidden p-2 rounded-lg text-foreground/70 hover:text-foreground hover:bg-primary/10 transition-colors"
                                    onClick={() => setMobileOpen(!mobileOpen)}
                                    whileTap={{ scale: 0.9 }}
                                >
                                    {mobileOpen ? <X size={22} /> : <Menu size={22} />}
                                </motion.button>
                            </div>
                        </div>
                    </div>
                </motion.nav>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {mobileOpen && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            className="fixed inset-0 z-40 bg-background/60 backdrop-blur-sm lg:hidden"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setMobileOpen(false)}
                        />

                        {/* Slide-in panel */}
                        <motion.div
                            className="fixed top-0 right-0 bottom-0 z-50 w-80 max-w-[85vw] bg-card/95 backdrop-blur-xl border-l border-border/50 shadow-2xl lg:hidden overflow-y-auto"
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        >
                            <div className="p-6">
                                {/* Close btn */}
                                <div className="flex items-center justify-between mb-8">
                                    <div className="flex items-center gap-2">
                                        <ShieldCheck className="text-primary" size={20} />
                                        <span className="font-display font-bold text-foreground">RXGuardians</span>
                                    </div>
                                    <motion.button
                                        onClick={() => setMobileOpen(false)}
                                        className="p-2 rounded-lg text-foreground/60 hover:text-foreground hover:bg-primary/10 transition-colors"
                                        whileTap={{ scale: 0.9 }}
                                    >
                                        <X size={20} />
                                    </motion.button>
                                </div>

                                {/* Mobile Nav Links */}
                                <div className="flex flex-col gap-1">
                                    {/* Features accordion */}
                                    <button
                                        onClick={() => setMobileFeatures(!mobileFeatures)}
                                        className="flex items-center justify-between w-full px-4 py-3 rounded-xl text-sm font-body font-medium text-foreground/70 hover:text-foreground hover:bg-primary/5 transition-all"
                                    >
                                        Features
                                        <ChevronDown
                                            size={16}
                                            className={`transition-transform duration-200 ${mobileFeatures ? "rotate-180" : ""}`}
                                        />
                                    </button>
                                    <AnimatePresence>
                                        {mobileFeatures && (
                                            <motion.div
                                                className="pl-4 flex flex-col gap-0.5 overflow-hidden"
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.25 }}
                                            >
                                                {featureItems.map((item, i) => (
                                                    <a
                                                        key={i}
                                                        href="#features"
                                                        onClick={(e) => { e.preventDefault(); scrollTo("#features"); }}
                                                        className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-body text-foreground/60 hover:text-foreground hover:bg-primary/5 transition-all"
                                                    >
                                                        <span>{item.emoji}</span>
                                                        <span>{item.label}</span>
                                                    </a>
                                                ))}
                                            </motion.div>
                                        )}
                                    </AnimatePresence>

                                    {navLinks.map((link) => (
                                        <a
                                            key={link.label}
                                            href={link.href}
                                            onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}
                                            className="px-4 py-3 rounded-xl text-sm font-body font-medium text-foreground/70 hover:text-foreground hover:bg-primary/5 transition-all"
                                        >
                                            {link.label}
                                        </a>
                                    ))}
                                </div>

                                {/* Mobile CTA */}
                                <div className="mt-8 flex flex-col gap-3 pt-6 border-t border-border/50">
                                    <motion.button
                                        onClick={() => { setMobileOpen(false); navigate("/auth"); }}
                                        className="px-4 py-3 rounded-xl text-sm font-body font-semibold text-center bg-primary text-primary-foreground shadow-glow/50"
                                        whileTap={{ scale: 0.97 }}
                                    >
                                        Get Started
                                    </motion.button>
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
