import { motion, AnimatePresence } from "framer-motion";
import {
    Brain,
    ShieldCheck,
    Cpu,
    Mail,
    Lock,
    User,
    Eye,
    EyeOff,
    Check,
    Activity,
    Zap,
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

/* ─── Floating Particles ─── */
const particles = [
    { icon: Brain, x: "8%", y: "15%", delay: 0, size: 22 },
    { icon: ShieldCheck, x: "85%", y: "25%", delay: 1.2, size: 18 },
    { icon: Cpu, x: "12%", y: "75%", delay: 0.5, size: 16 },
    { icon: Activity, x: "78%", y: "70%", delay: 2, size: 20 },
    { icon: Zap, x: "50%", y: "10%", delay: 1.8, size: 14 },
    { icon: Brain, x: "92%", y: "55%", delay: 0.8, size: 15 },
    { icon: ShieldCheck, x: "25%", y: "90%", delay: 2.5, size: 17 },
];

/* ─── AI Welcome Screen ─── */
const WelcomeScreen = ({ name }: { name: string }) => (
    <motion.div
        className="fixed inset-0 z-[100] flex flex-col items-center justify-center"
        style={{
            background:
                "linear-gradient(135deg, hsl(200 40% 8%) 0%, hsl(197 71% 18%) 50%, hsl(200 30% 12%) 100%)",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
    >
        {/* Pulsing brain */}
        <motion.div
            className="relative mb-8"
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
            <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center">
                <Brain className="text-primary" size={48} />
            </div>
            <motion.div
                className="absolute inset-0 rounded-full border-2 border-primary/30"
                animate={{ scale: [1, 1.6], opacity: [0.6, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
            />
            <motion.div
                className="absolute inset-0 rounded-full border-2 border-primary/20"
                animate={{ scale: [1, 2], opacity: [0.4, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut", delay: 0.4 }}
            />
        </motion.div>

        <motion.h2
            className="text-3xl md:text-4xl font-display font-bold text-white mb-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
        >
            Welcome back, {name} 👋
        </motion.h2>
        <motion.p
            className="text-white/50 font-body text-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
        >
            Analyzing your medication schedule...
        </motion.p>

        {/* ECG-style line */}
        <motion.svg
            viewBox="0 0 400 60"
            className="w-80 mt-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
        >
            <motion.polyline
                points="0,30 60,30 80,10 100,50 120,20 140,40 160,30 400,30"
                fill="none"
                stroke="hsl(197 71% 50%)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.5, ease: "easeInOut", delay: 1 }}
            />
        </motion.svg>
    </motion.div>
);

/* ─── Main Login Page ─── */
const Login = () => {
    const navigate = useNavigate();
    const [mode, setMode] = useState<"login" | "signup">("login");
    const [showPw, setShowPw] = useState(false);
    const [showPw2, setShowPw2] = useState(false);
    const [remember, setRemember] = useState(false);
    const [showWelcome, setShowWelcome] = useState(false);

    // Form state
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPw, setConfirmPw] = useState("");

    // Simple error/success
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        if (!email || !password) {
            setError("Please fill in all fields.");
            return;
        }
        if (mode === "signup" && password !== confirmPw) {
            setError("Passwords do not match.");
            return;
        }

        setSuccess(true);
        if (mode === "signup") {
            // New user → onboarding flow
            setTimeout(() => {
                navigate("/onboarding");
            }, 800);
        } else {
            // Returning user → AI welcome → home
            setTimeout(() => {
                setShowWelcome(true);
                setTimeout(() => {
                    navigate("/");
                }, 3000);
            }, 600);
        }
    };

    const features = [
        "AI Refill Predictions",
        "Drug Interaction Alerts",
        "24/7 AI Pharmacist Support",
    ];

    return (
        <>
            <AnimatePresence>{showWelcome && <WelcomeScreen name={name || "User"} />}</AnimatePresence>

            <div
                className="min-h-screen flex relative overflow-hidden"
                style={{
                    background:
                        "linear-gradient(135deg, hsl(200 40% 8%) 0%, hsl(197 71% 15%) 40%, hsl(200 30% 10%) 100%)",
                }}
            >
                {/* Floating particles */}
                {particles.map((p, i) => {
                    const Icon = p.icon;
                    return (
                        <motion.div
                            key={i}
                            className="absolute text-white/[0.06] pointer-events-none"
                            style={{ left: p.x, top: p.y }}
                            animate={{ y: [-12, 12, -12], rotate: [0, 180, 360] }}
                            transition={{
                                duration: 5 + i,
                                repeat: Infinity,
                                delay: p.delay,
                                ease: "easeInOut",
                            }}
                        >
                            <Icon size={p.size} />
                        </motion.div>
                    );
                })}

                {/* ── LEFT SIDE: Branding ── */}
                <div className="hidden lg:flex lg:w-1/2 flex-col justify-center px-16 xl:px-24 relative">
                    {/* Logo */}
                    <motion.a
                        href="/"
                        className="flex items-center gap-2.5 mb-12"
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="w-10 h-10 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center">
                            <ShieldCheck className="text-primary" size={22} />
                        </div>
                        <span className="font-display font-bold text-2xl text-white">RXGuardians</span>
                    </motion.a>

                    <motion.h1
                        className="text-4xl xl:text-5xl font-display font-bold text-white leading-tight mb-6"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        Welcome to{" "}
                        <span
                            className="bg-clip-text text-transparent"
                            style={{
                                backgroundImage: "linear-gradient(135deg, hsl(197 71% 60%), hsl(29 87% 67%))",
                            }}
                        >
                            RXGuardians
                        </span>
                    </motion.h1>

                    <motion.p
                        className="text-white/50 font-body text-lg leading-relaxed mb-10 max-w-md"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.35 }}
                    >
                        Your AI-powered pharmacy assistant for smarter medication management,
                        refill predictions, and 24/7 intelligent support.
                    </motion.p>

                    {/* Feature bullets */}
                    <div className="flex flex-col gap-4">
                        {features.map((f, i) => (
                            <motion.div
                                key={i}
                                className="flex items-center gap-3"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.5 + i * 0.15, duration: 0.5 }}
                            >
                                <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                                    <Check className="text-primary" size={14} />
                                </div>
                                <span className="font-body text-white/70 text-sm">{f}</span>
                            </motion.div>
                        ))}
                    </div>

                    {/* Abstract SVG decoration */}
                    <motion.svg
                        viewBox="0 0 300 200"
                        className="absolute bottom-12 left-16 w-64 opacity-[0.06]"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.06 }}
                        transition={{ delay: 1 }}
                    >
                        <circle cx="150" cy="100" r="80" fill="none" stroke="hsl(197 71% 50%)" strokeWidth="1" />
                        <circle cx="150" cy="100" r="50" fill="none" stroke="hsl(197 71% 50%)" strokeWidth="0.8" />
                        <circle cx="150" cy="100" r="25" fill="none" stroke="hsl(197 71% 50%)" strokeWidth="0.5" />
                        <line x1="150" y1="20" x2="150" y2="180" stroke="hsl(197 71% 50%)" strokeWidth="0.3" />
                        <line x1="70" y1="100" x2="230" y2="100" stroke="hsl(197 71% 50%)" strokeWidth="0.3" />
                    </motion.svg>
                </div>

                {/* ── RIGHT SIDE: Auth Card ── */}
                <div className="w-full lg:w-1/2 flex items-center justify-center px-4 py-12">
                    <motion.div
                        className="w-full max-w-md"
                        initial={{ opacity: 0, y: 40, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
                    >
                        {/* Glass card */}
                        <div className="relative rounded-3xl overflow-hidden">
                            {/* Glow border */}
                            <div className="absolute -inset-[1px] rounded-3xl bg-gradient-to-b from-primary/30 via-transparent to-primary/10" />

                            <div
                                className="relative rounded-3xl p-8 sm:p-10"
                                style={{
                                    background: "rgba(255,255,255,0.04)",
                                    backdropFilter: "blur(40px) saturate(150%)",
                                    WebkitBackdropFilter: "blur(40px) saturate(150%)",
                                    boxShadow:
                                        "0 25px 50px -12px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.08)",
                                }}
                            >
                                {/* Mobile logo */}
                                <div className="flex items-center gap-2 mb-6 lg:hidden">
                                    <ShieldCheck className="text-primary" size={22} />
                                    <span className="font-display font-bold text-xl text-white">RXGuardians</span>
                                </div>

                                {/* Tab toggle */}
                                <div className="flex rounded-xl bg-white/5 p-1 mb-8">
                                    {(["login", "signup"] as const).map((tab) => (
                                        <button
                                            key={tab}
                                            onClick={() => {
                                                setMode(tab);
                                                setError("");
                                                setSuccess(false);
                                            }}
                                            className={`flex-1 py-2.5 rounded-lg text-sm font-body font-semibold transition-all duration-300 ${mode === tab
                                                ? "bg-primary text-white shadow-glow/30"
                                                : "text-white/40 hover:text-white/60"
                                                }`}
                                        >
                                            {tab === "login" ? "Login" : "Sign Up"}
                                        </button>
                                    ))}
                                </div>

                                {/* Title */}
                                <AnimatePresence mode="wait">
                                    <motion.h2
                                        key={mode}
                                        className="text-2xl font-display font-bold text-white mb-1"
                                        initial={{ opacity: 0, x: mode === "login" ? -15 : 15 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: mode === "login" ? 15 : -15 }}
                                        transition={{ duration: 0.25 }}
                                    >
                                        {mode === "login" ? "Login In to Your Account" : "Create Your Account"}
                                    </motion.h2>
                                </AnimatePresence>
                                <p className="text-white/30 font-body text-sm mb-8">
                                    {mode === "login"
                                        ? "Welcome back! Enter your credentials."
                                        : "Start your AI-powered pharmacy journey."}
                                </p>

                                {/* Form */}
                                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                                    <AnimatePresence mode="wait">
                                        <motion.div
                                            key={mode}
                                            className="flex flex-col gap-4"
                                            initial={{ opacity: 0, x: mode === "login" ? -20 : 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: mode === "login" ? 20 : -20 }}
                                            transition={{ duration: 0.3 }}
                                        >
                                            {/* Name (signup only) */}
                                            {mode === "signup" && (
                                                <div className="relative group">
                                                    <User
                                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-white/25 group-focus-within:text-primary transition-colors"
                                                        size={18}
                                                    />
                                                    <input
                                                        type="text"
                                                        placeholder="Full Name"
                                                        value={name}
                                                        onChange={(e) => setName(e.target.value)}
                                                        className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white font-body text-sm placeholder:text-white/25 outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 focus:bg-white/[0.07] transition-all"
                                                    />
                                                </div>
                                            )}

                                            {/* Email */}
                                            <div className="relative group">
                                                <Mail
                                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-white/25 group-focus-within:text-primary transition-colors"
                                                    size={18}
                                                />
                                                <input
                                                    type="email"
                                                    placeholder="Email Address"
                                                    value={email}
                                                    onChange={(e) => setEmail(e.target.value)}
                                                    className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white font-body text-sm placeholder:text-white/25 outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 focus:bg-white/[0.07] transition-all"
                                                />
                                            </div>

                                            {/* Password */}
                                            <div className="relative group">
                                                <Lock
                                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-white/25 group-focus-within:text-primary transition-colors"
                                                    size={18}
                                                />
                                                <input
                                                    type={showPw ? "text" : "password"}
                                                    placeholder="Password"
                                                    value={password}
                                                    onChange={(e) => setPassword(e.target.value)}
                                                    className="w-full pl-12 pr-12 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white font-body text-sm placeholder:text-white/25 outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 focus:bg-white/[0.07] transition-all"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => setShowPw(!showPw)}
                                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-white/25 hover:text-white/50 transition-colors"
                                                >
                                                    {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
                                                </button>
                                            </div>

                                            {/* Confirm Password (signup) */}
                                            {mode === "signup" && (
                                                <div className="relative group">
                                                    <Lock
                                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-white/25 group-focus-within:text-primary transition-colors"
                                                        size={18}
                                                    />
                                                    <input
                                                        type={showPw2 ? "text" : "password"}
                                                        placeholder="Confirm Password"
                                                        value={confirmPw}
                                                        onChange={(e) => setConfirmPw(e.target.value)}
                                                        className="w-full pl-12 pr-12 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white font-body text-sm placeholder:text-white/25 outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 focus:bg-white/[0.07] transition-all"
                                                    />
                                                    <button
                                                        type="button"
                                                        onClick={() => setShowPw2(!showPw2)}
                                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-white/25 hover:text-white/50 transition-colors"
                                                    >
                                                        {showPw2 ? <EyeOff size={18} /> : <Eye size={18} />}
                                                    </button>
                                                </div>
                                            )}

                                        </motion.div>
                                    </AnimatePresence>

                                    {/* Remember + Forgot (login) */}
                                    {mode === "login" && (
                                        <div className="flex items-center justify-between">
                                            <label className="flex items-center gap-2 cursor-pointer group">
                                                <div
                                                    className={`w-4 h-4 rounded border flex items-center justify-center transition-all ${remember
                                                        ? "bg-primary border-primary"
                                                        : "border-white/20 group-hover:border-white/30"
                                                        }`}
                                                    onClick={() => setRemember(!remember)}
                                                >
                                                    {remember && <Check size={10} className="text-white" />}
                                                </div>
                                                <span
                                                    className="text-xs font-body text-white/35"
                                                    onClick={() => setRemember(!remember)}
                                                >
                                                    Remember me
                                                </span>
                                            </label>
                                            <a
                                                href="#"
                                                className="text-xs font-body text-white/35 hover:text-primary transition-colors relative group/link"
                                            >
                                                Forgot password?
                                                <span className="absolute bottom-0 left-0 right-0 h-px bg-primary scale-x-0 group-hover/link:scale-x-100 transition-transform origin-left" />
                                            </a>
                                        </div>
                                    )}

                                    {/* Error */}
                                    <AnimatePresence>
                                        {error && (
                                            <motion.p
                                                className="text-red-400 text-xs font-body bg-red-400/10 rounded-lg px-4 py-2.5 border border-red-400/20"
                                                initial={{ opacity: 0, y: -5, x: 0 }}
                                                animate={{ opacity: 1, y: 0, x: [0, -4, 4, -4, 0] }}
                                                exit={{ opacity: 0, y: -5 }}
                                                transition={{ x: { duration: 0.4 } }}
                                            >
                                                {error}
                                            </motion.p>
                                        )}
                                    </AnimatePresence>

                                    {/* Submit button */}
                                    <motion.button
                                        type="submit"
                                        className="relative w-full py-3.5 rounded-xl font-body font-semibold text-sm text-white overflow-hidden transition-all"
                                        style={{
                                            background: success
                                                ? "hsl(150 60% 40%)"
                                                : "linear-gradient(135deg, hsl(197 71% 43%), hsl(197 71% 55%))",
                                        }}
                                        whileHover={{ scale: 1.01, boxShadow: "0 0 30px hsl(197 71% 43% / 0.4)" }}
                                        whileTap={{ scale: 0.98 }}
                                        disabled={success}
                                    >
                                        <AnimatePresence mode="wait">
                                            {success ? (
                                                <motion.span
                                                    key="success"
                                                    className="flex items-center justify-center gap-2"
                                                    initial={{ scale: 0 }}
                                                    animate={{ scale: 1 }}
                                                    transition={{ type: "spring", stiffness: 300 }}
                                                >
                                                    <Check size={18} /> Success!
                                                </motion.span>
                                            ) : (
                                                <motion.span key="text" initial={{ opacity: 1 }} exit={{ opacity: 0 }}>
                                                    {mode === "login" ? "Login" : "Create Account"}
                                                </motion.span>
                                            )}
                                        </AnimatePresence>
                                    </motion.button>
                                </form>

                                {/* HIPAA badge */}
                                <div className="flex items-center justify-center gap-2 mt-6 pt-6 border-t border-white/5">
                                    <ShieldCheck size={14} className="text-primary/60" />
                                    <span className="text-[11px] font-body text-white/25">
                                        HIPAA-Compliant Secure {mode === "login" ? "Login" : "Registration"}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </>
    );
};

export default Login;
