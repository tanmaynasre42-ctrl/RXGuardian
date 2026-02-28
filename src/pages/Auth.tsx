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
    Hospital,
} from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

/* ── Floating Particles ── */
const particles = [
    { icon: Brain, x: "8%", y: "15%", delay: 0, size: 22 },
    { icon: ShieldCheck, x: "85%", y: "25%", delay: 1.2, size: 18 },
    { icon: Cpu, x: "12%", y: "75%", delay: 0.5, size: 16 },
    { icon: Activity, x: "78%", y: "70%", delay: 2, size: 20 },
    { icon: Zap, x: "50%", y: "10%", delay: 1.8, size: 14 },
    { icon: Brain, x: "92%", y: "55%", delay: 0.8, size: 15 },
];

/* ── Google Icon SVG ── */
const GoogleIcon = () => (
    <svg viewBox="0 0 24 24" width="18" height="18">
        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
    </svg>
);

/* ── AI Welcome Screen ── */
const WelcomeScreen = ({ name }: { name: string }) => (
    <motion.div
        className="fixed inset-0 z-[100] flex flex-col items-center justify-center"
        style={{ background: "linear-gradient(135deg, hsl(200 40% 8%) 0%, hsl(197 71% 18%) 50%, hsl(200 30% 12%) 100%)" }}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}
    >
        <motion.div className="relative mb-8" animate={{ scale: [1, 1.08, 1] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}>
            <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center"><Brain className="text-primary" size={48} /></div>
            <motion.div className="absolute inset-0 rounded-full border-2 border-primary/30" animate={{ scale: [1, 1.6], opacity: [0.6, 0] }} transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }} />
            <motion.div className="absolute inset-0 rounded-full border-2 border-primary/20" animate={{ scale: [1, 2], opacity: [0.4, 0] }} transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut", delay: 0.4 }} />
        </motion.div>
        <motion.h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-3" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            Welcome back, {name} 👋
        </motion.h2>
        <motion.p className="text-white/50 font-body text-lg" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
            Analyzing your medication schedule...
        </motion.p>
        <motion.svg viewBox="0 0 400 60" className="w-80 mt-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>
            <motion.polyline points="0,30 60,30 80,10 100,50 120,20 140,40 160,30 400,30" fill="none" stroke="hsl(197 71% 50%)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.5, ease: "easeInOut", delay: 1 }} />
        </motion.svg>
    </motion.div>
);

/* ── Auth Page ── */
const Auth = () => {
    const navigate = useNavigate();
    const { user, profile, login, signup, loginWithGoogle, loading: authLoading } = useAuth();

    const [mode, setMode] = useState<"login" | "signup">("login");
    const [showPw, setShowPw] = useState(false);
    const [role, setRole] = useState<"patient" | "pharmacist">("patient");
    const [remember, setRemember] = useState(false);
    const [showWelcome, setShowWelcome] = useState(false);

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [success, setSuccess] = useState(false);

    // Redirect if already authenticated
    useEffect(() => {
        if (!authLoading && user && profile) {
            if (!profile.onboarded) {
                navigate("/onboarding", { replace: true });
            } else {
                // Navigate to appropriate dashboard based on role
                if (profile.role === "patient") {
                    navigate("/patient-dashboard", { replace: true });
                } else {
                    navigate("/dashboard", { replace: true }); // Pharmacist dashboard
                }
            }
        }
    }, [user, profile, authLoading, navigate]);

    const firebaseErrorMsg = (code: string): string => {
        switch (code) {
            case "auth/email-already-in-use": return "An account with this email already exists.";
            case "auth/invalid-email": return "Invalid email address.";
            case "auth/weak-password": return "Password should be at least 6 characters.";
            case "auth/user-not-found": return "No account found with this email.";
            case "auth/wrong-password": return "Incorrect password.";
            case "auth/invalid-credential": return "Invalid email or password.";
            case "auth/too-many-requests": return "Too many attempts. Try again later.";
            case "auth/popup-closed-by-user": return "Google sign-in was cancelled.";
            default: return "Something went wrong. Please try again.";
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        if (!email || !password) { setError("Please fill in all fields."); return; }
        if (mode === "signup" && !name) { setError("Please enter your name."); return; }

        setSubmitting(true);
        try {
            if (mode === "signup") {
                await signup(email, password, name, role);
                setSuccess(true);
                setTimeout(() => navigate("/onboarding"), 800);
            } else {
                await login(email, password);
                setSuccess(true);
                setTimeout(() => {
                    setShowWelcome(true);
                    setTimeout(() => navigate("/dashboard"), 2500);
                }, 500);
            }
        } catch (err: any) {
            setError(firebaseErrorMsg(err?.code || ""));
        } finally {
            setSubmitting(false);
        }
    };

    const handleGoogleSignIn = async () => {
        setError("");
        setSubmitting(true);
        try {
            const { isNew } = await loginWithGoogle();
            setSuccess(true);
            if (isNew) {
                setTimeout(() => navigate("/onboarding"), 800);
            } else {
                setTimeout(() => {
                    setShowWelcome(true);
                    setTimeout(() => navigate("/dashboard"), 2500);
                }, 500);
            }
        } catch (err: any) {
            setError(firebaseErrorMsg(err?.code || ""));
        } finally {
            setSubmitting(false);
        }
    };

    const features = ["Smart Refill Predictions", "Drug Interaction Alerts", "24/7 AI Pharmacist Chat"];
    const inputClass = "w-full pl-12 pr-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white font-body text-sm placeholder:text-white/25 outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 focus:bg-white/[0.07] transition-all";

    return (
        <>
            <AnimatePresence>{showWelcome && <WelcomeScreen name={profile?.name || name || "User"} />}</AnimatePresence>

            <div className="min-h-screen flex relative overflow-hidden" style={{ background: "linear-gradient(135deg, hsl(200 40% 8%) 0%, hsl(197 71% 15%) 40%, hsl(200 30% 10%) 100%)" }}>
                {particles.map((p, i) => {
                    const Icon = p.icon;
                    return (
                        <motion.div key={i} className="absolute text-white/[0.06] pointer-events-none" style={{ left: p.x, top: p.y }}
                            animate={{ y: [-12, 12, -12], rotate: [0, 180, 360] }} transition={{ duration: 5 + i, repeat: Infinity, delay: p.delay, ease: "easeInOut" }}>
                            <Icon size={p.size} />
                        </motion.div>
                    );
                })}

                {/* LEFT: Branding */}
                <div className="hidden lg:flex lg:w-1/2 flex-col justify-center px-16 xl:px-24 relative">
                    <motion.a href="/" className="flex items-center gap-2.5 mb-12" initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
                        <div className="w-10 h-10 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center"><ShieldCheck className="text-primary" size={22} /></div>
                        <span className="font-display font-bold text-2xl text-white">RXGuardians</span>
                    </motion.a>

                    <motion.h1 className="text-4xl xl:text-5xl font-display font-bold text-white leading-tight mb-6" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
                        <span className="bg-clip-text text-transparent" style={{ backgroundImage: "linear-gradient(135deg, hsl(197 71% 60%), hsl(29 87% 67%))" }}>AI-Powered</span>{" "}
                        Pharmacy Assistant
                    </motion.h1>

                    <motion.p className="text-white/50 font-body text-lg leading-relaxed mb-10 max-w-md" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.35 }}>
                        Intelligent medication management, refill predictions, and 24/7 AI-assisted support.
                    </motion.p>

                    <div className="flex flex-col gap-4">
                        {features.map((f, i) => (
                            <motion.div key={i} className="flex items-center gap-3" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 + i * 0.15, duration: 0.5 }}>
                                <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0"><Check className="text-primary" size={14} /></div>
                                <span className="font-body text-white/70 text-sm">{f}</span>
                            </motion.div>
                        ))}
                    </div>

                    <motion.div className="flex items-center gap-2 mt-12 pt-6 border-t border-white/5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}>
                        <ShieldCheck size={14} className="text-primary/50" />
                        <span className="text-xs font-body text-white/25">HIPAA-Compliant & Secure</span>
                    </motion.div>
                </div>

                {/* RIGHT: Auth Card */}
                <div className="w-full lg:w-1/2 flex items-center justify-center px-4 py-12">
                    <motion.div className="w-full max-w-md" initial={{ opacity: 0, y: 40, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}>
                        <div className="relative rounded-3xl overflow-hidden">
                            <div className="absolute -inset-[1px] rounded-3xl bg-gradient-to-b from-primary/30 via-transparent to-primary/10" />
                            <div className="relative rounded-3xl p-8 sm:p-10" style={{ background: "rgba(255,255,255,0.04)", backdropFilter: "blur(40px) saturate(150%)", WebkitBackdropFilter: "blur(40px) saturate(150%)", boxShadow: "0 25px 50px -12px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.08)" }}>
                                {/* Mobile logo */}
                                <div className="flex items-center gap-2 mb-6 lg:hidden">
                                    <ShieldCheck className="text-primary" size={22} />
                                    <span className="font-display font-bold text-xl text-white">RXGuardians</span>
                                </div>

                                {/* Tab Toggle */}
                                <div className="flex rounded-xl bg-white/5 p-1 mb-6">
                                    {(["login", "signup"] as const).map((tab) => (
                                        <button key={tab} onClick={() => { setMode(tab); setError(""); setSuccess(false); }}
                                            className={`flex-1 py-2.5 rounded-lg text-sm font-body font-semibold transition-all duration-300 ${mode === tab ? "bg-primary text-white shadow-glow/30" : "text-white/40 hover:text-white/60"}`}>
                                            {tab === "login" ? "Sign In" : "Create Account"}
                                        </button>
                                    ))}
                                </div>

                                {/* Title */}
                                <AnimatePresence mode="wait">
                                    <motion.h2 key={mode} className="text-2xl font-display font-bold text-white mb-1"
                                        initial={{ opacity: 0, x: mode === "login" ? -15 : 15 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: mode === "login" ? 15 : -15 }} transition={{ duration: 0.25 }}>
                                        {mode === "login" ? "Sign In to Your Account" : "Create Your Account"}
                                    </motion.h2>
                                </AnimatePresence>
                                <p className="text-white/30 font-body text-sm mb-6">
                                    {mode === "login" ? "Welcome back! Enter your credentials." : "Start your AI-powered pharmacy journey."}
                                </p>

                                {/* Google Sign-In */}
                                <motion.button type="button" onClick={handleGoogleSignIn} disabled={submitting}
                                    className="w-full flex items-center justify-center gap-3 py-3 rounded-xl bg-white/[0.06] border border-white/10 text-white font-body text-sm font-medium hover:bg-white/[0.1] hover:border-white/20 transition-all mb-5 disabled:opacity-50"
                                    whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
                                    <GoogleIcon />
                                    Continue with Google
                                </motion.button>

                                {/* Divider */}
                                <div className="flex items-center gap-3 mb-5">
                                    <div className="flex-1 h-px bg-white/10" />
                                    <span className="text-xs font-body text-white/25">or</span>
                                    <div className="flex-1 h-px bg-white/10" />
                                </div>

                                {/* Form */}
                                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                                    <AnimatePresence mode="wait">
                                        <motion.div key={mode} className="flex flex-col gap-4"
                                            initial={{ opacity: 0, x: mode === "login" ? -20 : 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: mode === "login" ? 20 : -20 }} transition={{ duration: 0.3 }}>
                                            {mode === "signup" && (
                                                <div className="relative group">
                                                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-white/25 group-focus-within:text-primary transition-colors" size={18} />
                                                    <input type="text" placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} className={inputClass} />
                                                </div>
                                            )}
                                            <div className="relative group">
                                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/25 group-focus-within:text-primary transition-colors" size={18} />
                                                <input type="email" placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} />
                                            </div>
                                            <div className="relative group">
                                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/25 group-focus-within:text-primary transition-colors" size={18} />
                                                <input type={showPw ? "text" : "password"} placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className={`${inputClass} !pr-12`} />
                                                <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-4 top-1/2 -translate-y-1/2 text-white/25 hover:text-white/50 transition-colors">
                                                    {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
                                                </button>
                                            </div>

                                            {/* Role Selector (signup) */}
                                            {mode === "signup" && (
                                                <div>
                                                    <p className="text-white/30 text-xs font-body mb-2.5">I am a:</p>
                                                    <div className="grid grid-cols-2 gap-2">
                                                        {(["patient", "pharmacist"] as const).map((r) => (
                                                            <button key={r} type="button" onClick={() => setRole(r)}
                                                                className={`flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-body font-medium border transition-all duration-300 ${role === r ? "bg-primary/15 border-primary/40 text-primary" : "bg-white/[0.03] border-white/10 text-white/35 hover:text-white/50 hover:border-white/20"}`}>
                                                                {r === "patient" ? <User size={16} /> : <Hospital size={16} />}
                                                                {r === "patient" ? "Patient" : "Pharmacist"}
                                                            </button>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}
                                        </motion.div>
                                    </AnimatePresence>

                                    {/* Remember + Forgot */}
                                    {mode === "login" && (
                                        <div className="flex items-center justify-between">
                                            <label className="flex items-center gap-2 cursor-pointer group">
                                                <div className={`w-4 h-4 rounded border flex items-center justify-center transition-all ${remember ? "bg-primary border-primary" : "border-white/20 group-hover:border-white/30"}`} onClick={() => setRemember(!remember)}>
                                                    {remember && <Check size={10} className="text-white" />}
                                                </div>
                                                <span className="text-xs font-body text-white/35" onClick={() => setRemember(!remember)}>Remember me</span>
                                            </label>
                                            <a href="#" className="text-xs font-body text-white/35 hover:text-primary transition-colors">Forgot password?</a>
                                        </div>
                                    )}

                                    {/* Error */}
                                    <AnimatePresence>
                                        {error && (
                                            <motion.p className="text-red-400 text-xs font-body bg-red-400/10 rounded-lg px-4 py-2.5 border border-red-400/20"
                                                initial={{ opacity: 0, y: -5, x: 0 }} animate={{ opacity: 1, y: 0, x: [0, -4, 4, -4, 0] }} exit={{ opacity: 0, y: -5 }} transition={{ x: { duration: 0.4 } }}>
                                                {error}
                                            </motion.p>
                                        )}
                                    </AnimatePresence>

                                    {/* Submit */}
                                    <motion.button type="submit" disabled={submitting || success}
                                        className="relative w-full py-3.5 rounded-xl font-body font-semibold text-sm text-white overflow-hidden transition-all disabled:opacity-70"
                                        style={{ background: success ? "hsl(150 60% 40%)" : "linear-gradient(135deg, hsl(197 71% 43%), hsl(197 71% 55%))" }}
                                        whileHover={!submitting && !success ? { scale: 1.01, boxShadow: "0 0 30px hsl(197 71% 43% / 0.4)" } : {}}
                                        whileTap={!submitting && !success ? { scale: 0.98 } : {}}>
                                        <AnimatePresence mode="wait">
                                            {success ? (
                                                <motion.span key="ok" className="flex items-center justify-center gap-2" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 300 }}>
                                                    <Check size={18} /> Success!
                                                </motion.span>
                                            ) : submitting ? (
                                                <motion.span key="spin" className="flex items-center justify-center gap-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                                                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                                    {mode === "login" ? "Signing in..." : "Creating account..."}
                                                </motion.span>
                                            ) : (
                                                <motion.span key="txt" initial={{ opacity: 1 }} exit={{ opacity: 0 }}>
                                                    {mode === "login" ? "Sign In" : "Create Account"}
                                                </motion.span>
                                            )}
                                        </AnimatePresence>
                                    </motion.button>
                                </form>

                                {/* HIPAA */}
                                <div className="flex items-center justify-center gap-2 mt-6 pt-6 border-t border-white/5">
                                    <ShieldCheck size={14} className="text-primary/60" />
                                    <span className="text-[11px] font-body text-white/25">HIPAA-Compliant Secure {mode === "login" ? "Login" : "Registration"}</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </>
    );
};

export default Auth;
