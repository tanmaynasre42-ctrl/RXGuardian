import { motion, AnimatePresence } from "framer-motion";
import {
    ShieldCheck,
    Upload,
    ScanBarcode,
    PenLine,
    ChevronRight,
    ChevronLeft,
    Check,
    Plus,
    Trash2,
    Brain,
    FileText,
    Pill,
    Camera,
    Bell,
    Mail,
    MessageSquare,
    User,
    Hospital,
    Package,
    ToggleRight,
    Cpu,
    Activity,
    Zap,
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { doc, setDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";

/* ── Types ── */
interface Medication { name: string; dosage: string; frequency: string; }

/* ── Step Indicator ── */
const StepBar = ({ current, total }: { current: number; total: number }) => (
    <div className="flex items-center gap-2 mb-10">
        {Array.from({ length: total }).map((_, i) => (
            <div key={i} className="flex items-center gap-2">
                <motion.div
                    className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-body font-semibold transition-all ${i < current ? "bg-primary text-white" : i === current ? "bg-primary/20 border-2 border-primary text-primary" : "bg-white/5 border border-white/15 text-white/30"
                        }`}
                    animate={i === current ? { scale: [1, 1.08, 1] } : {}}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                    {i < current ? <Check size={16} /> : i + 1}
                </motion.div>
                {i < total - 1 && <div className={`w-10 sm:w-14 h-0.5 rounded-full transition-all ${i < current ? "bg-primary" : "bg-white/10"}`} />}
            </div>
        ))}
    </div>
);

/* ── STEP 1: Select Role ── */
const StepRole = ({ onSelect }: { onSelect: (r: "patient" | "pharmacist") => void }) => (
    <div className="flex flex-col gap-5">
        <h2 className="text-2xl font-display font-bold text-white">How will you use RXGuardians?</h2>
        <p className="text-white/40 font-body text-sm mb-2">Select your role to personalize your experience.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {([
                { id: "patient" as const, icon: User, title: "Patient", desc: "Manage personal medications, get refill reminders, and chat with AI pharmacist." },
                { id: "pharmacist" as const, icon: Hospital, title: "Pharmacist", desc: "Manage pharmacy inventory, monitor patient interactions, and get AI-powered insights." },
            ]).map((r, i) => {
                const Icon = r.icon;
                return (
                    <motion.button key={r.id} onClick={() => onSelect(r.id)}
                        className="group flex flex-col items-center text-center gap-4 p-6 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-primary/30 hover:bg-white/[0.06] transition-all"
                        initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1, duration: 0.4 }}
                        whileHover={{ y: -4, scale: 1.02 }}
                    >
                        <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                            <Icon className="text-primary" size={28} />
                        </div>
                        <h3 className="font-display font-bold text-white text-lg">{r.title}</h3>
                        <p className="text-white/35 font-body text-xs leading-relaxed">{r.desc}</p>
                    </motion.button>
                );
            })}
        </div>
    </div>
);

/* ── STEP 2 PATIENT: Choose Method ── */
const patientMethods = [
    { id: "upload", icon: Upload, title: "Upload Prescription", desc: "Upload a photo or PDF — AI extracts details automatically.", color: "from-primary/20 to-primary/5" },
    { id: "scan", icon: ScanBarcode, title: "Scan Barcode", desc: "Scan your medication barcode for instant identification.", color: "from-accent/20 to-accent/5" },
    { id: "manual", icon: PenLine, title: "Manual Entry", desc: "Enter medication name, dosage, and frequency manually.", color: "from-cyan-500/20 to-cyan-500/5" },
];

const StepPatientMethod = ({ onSelect }: { onSelect: (m: string) => void }) => (
    <div className="flex flex-col gap-4">
        <h2 className="text-2xl font-display font-bold text-white mb-1">Add Your Medications</h2>
        <p className="text-white/40 font-body text-sm mb-2">Choose how to add your medication data.</p>
        {patientMethods.map((m, i) => {
            const Icon = m.icon;
            return (
                <motion.button key={m.id} onClick={() => onSelect(m.id)}
                    className="group flex items-center gap-4 p-5 rounded-2xl text-left bg-white/[0.03] border border-white/10 hover:border-primary/30 hover:bg-white/[0.06] transition-all"
                    initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08, duration: 0.4 }} whileHover={{ x: 4 }}
                >
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${m.color} flex items-center justify-center flex-shrink-0`}><Icon className="text-primary" size={22} /></div>
                    <div className="flex-1 min-w-0">
                        <h3 className="font-display font-bold text-white text-sm mb-0.5">{m.title}</h3>
                        <p className="text-white/35 font-body text-xs">{m.desc}</p>
                    </div>
                    <ChevronRight className="text-white/20 group-hover:text-primary transition-colors flex-shrink-0" size={18} />
                </motion.button>
            );
        })}
    </div>
);

/* ── Patient Sub-Steps: Upload / Scan / Manual ── */
const SubUpload = () => {
    const [uploaded, setUploaded] = useState(false);
    return (
        <div className="flex flex-col gap-4">
            <h2 className="text-xl font-display font-bold text-white">Upload Prescription</h2>
            <motion.div className={`border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all ${uploaded ? "border-green-500/40 bg-green-500/5" : "border-white/15 hover:border-white/25 bg-white/[0.02]"}`}
                onClick={() => setUploaded(true)} whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}
            >
                <AnimatePresence mode="wait">
                    {uploaded ? (
                        <motion.div key="ok" className="flex flex-col items-center gap-3" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
                            <div className="w-14 h-14 rounded-full bg-green-500/20 flex items-center justify-center"><Check className="text-green-400" size={28} /></div>
                            <p className="font-body text-green-400 text-sm font-medium">Prescription uploaded!</p>
                            <p className="font-body text-white/30 text-xs">AI is analyzing...</p>
                        </motion.div>
                    ) : (
                        <motion.div key="empty" className="flex flex-col items-center gap-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                            <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center"><FileText className="text-white/30" size={28} /></div>
                            <p className="font-body text-white/50 text-sm">Drag & drop or <span className="text-primary">click to browse</span></p>
                            <p className="font-body text-white/20 text-xs">JPG, PNG, PDF (max 10MB)</p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        </div>
    );
};

const SubScan = () => {
    const [scanned, setScanned] = useState(false);
    return (
        <div className="flex flex-col gap-4">
            <h2 className="text-xl font-display font-bold text-white">Scan Barcode</h2>
            <motion.div className="rounded-2xl overflow-hidden border border-white/10 bg-black/40 aspect-video flex items-center justify-center cursor-pointer" onClick={() => setScanned(true)} whileTap={{ scale: 0.99 }}>
                <AnimatePresence mode="wait">
                    {scanned ? (
                        <motion.div key="ok" className="flex flex-col items-center gap-3" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
                            <div className="w-14 h-14 rounded-full bg-green-500/20 flex items-center justify-center"><Check className="text-green-400" size={28} /></div>
                            <p className="font-body text-green-400 text-sm font-medium">Medication identified!</p>
                            <div className="bg-white/5 rounded-xl px-4 py-2 mt-1"><p className="font-body text-white/70 text-sm">💊 Amoxicillin 500mg — 3x daily</p></div>
                        </motion.div>
                    ) : (
                        <motion.div key="cam" className="flex flex-col items-center gap-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                            <div className="relative w-32 h-32">
                                <div className="absolute inset-0 border-2 border-white/20 rounded-lg" />
                                <div className="absolute top-2 left-2 w-6 h-6 border-t-2 border-l-2 border-primary rounded-tl-md" />
                                <div className="absolute top-2 right-2 w-6 h-6 border-t-2 border-r-2 border-primary rounded-tr-md" />
                                <div className="absolute bottom-2 left-2 w-6 h-6 border-b-2 border-l-2 border-primary rounded-bl-md" />
                                <div className="absolute bottom-2 right-2 w-6 h-6 border-b-2 border-r-2 border-primary rounded-br-md" />
                                <motion.div className="absolute left-2 right-2 h-0.5 bg-primary/60" animate={{ top: ["10%", "90%", "10%"] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }} />
                                <Camera className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white/20" size={32} />
                            </div>
                            <p className="font-body text-white/40 text-sm">Tap to simulate scan</p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        </div>
    );
};

const SubManual = ({ medications, setMedications }: { medications: Medication[]; setMedications: React.Dispatch<React.SetStateAction<Medication[]>> }) => {
    const add = () => setMedications([...medications, { name: "", dosage: "", frequency: "Once daily" }]);
    const remove = (i: number) => setMedications(medications.filter((_, idx) => idx !== i));
    const update = (i: number, f: keyof Medication, v: string) => { const u = [...medications]; u[i] = { ...u[i], [f]: v }; setMedications(u); };

    return (
        <div className="flex flex-col gap-4">
            <h2 className="text-xl font-display font-bold text-white">Enter Medications</h2>
            <div className="flex flex-col gap-3 max-h-[280px] overflow-y-auto pr-1">
                {medications.map((med, i) => (
                    <motion.div key={i} className="bg-white/[0.03] border border-white/10 rounded-xl p-4 flex flex-col gap-3" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2"><Pill className="text-primary" size={14} /><span className="text-xs font-body text-white/40">Med {i + 1}</span></div>
                            {medications.length > 1 && <button onClick={() => remove(i)} className="p-1 rounded text-white/20 hover:text-red-400 transition-all"><Trash2 size={14} /></button>}
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                            <input placeholder="Name" value={med.name} onChange={(e) => update(i, "name", e.target.value)} className="px-3 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white font-body text-sm placeholder:text-white/20 outline-none focus:border-primary/40 transition-all" />
                            <input placeholder="Dosage" value={med.dosage} onChange={(e) => update(i, "dosage", e.target.value)} className="px-3 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white font-body text-sm placeholder:text-white/20 outline-none focus:border-primary/40 transition-all" />
                            <select value={med.frequency} onChange={(e) => update(i, "frequency", e.target.value)} className="px-3 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white font-body text-sm outline-none focus:border-primary/40 transition-all appearance-none">
                                <option value="Once daily">Once daily</option><option value="Twice daily">Twice daily</option><option value="3x daily">3x daily</option><option value="As needed">As needed</option>
                            </select>
                        </div>
                    </motion.div>
                ))}
            </div>
            <motion.button onClick={add} className="flex items-center justify-center gap-2 py-2.5 rounded-xl border border-dashed border-white/15 text-white/40 text-sm font-body hover:border-primary/30 hover:text-primary/70 transition-all" whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
                <Plus size={16} /> Add Another
            </motion.button>
        </div>
    );
};

/* ── STEP 2 PHARMACIST ── */
const StepPharmacistData = () => {
    const [pharmacyName, setPharmacyName] = useState("");
    const [uploaded, setUploaded] = useState(false);
    const [inventorySync, setInventorySync] = useState(false);

    return (
        <div className="flex flex-col gap-5">
            <h2 className="text-2xl font-display font-bold text-white">Pharmacy Setup</h2>
            <p className="text-white/40 font-body text-sm mb-1">Set up your pharmacy profile to enable AI features.</p>

            {/* License Upload */}
            <motion.div className="bg-white/[0.03] border border-white/10 rounded-xl p-5" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
                <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 rounded-lg bg-primary/15 flex items-center justify-center"><Upload className="text-primary" size={16} /></div>
                    <div><p className="font-body text-white text-sm font-medium">Pharmacy License</p><p className="font-body text-white/30 text-xs">Upload for verification</p></div>
                </div>
                <motion.div className={`border border-dashed rounded-xl p-6 text-center cursor-pointer transition-all ${uploaded ? "border-green-500/40 bg-green-500/5" : "border-white/15 hover:border-white/25"}`}
                    onClick={() => setUploaded(true)} whileTap={{ scale: 0.99 }}>
                    {uploaded ? (
                        <div className="flex items-center justify-center gap-2"><Check className="text-green-400" size={16} /><span className="font-body text-green-400 text-sm">License uploaded</span></div>
                    ) : (
                        <span className="font-body text-white/40 text-sm">Click to upload license</span>
                    )}
                </motion.div>
            </motion.div>

            {/* Pharmacy Name */}
            <motion.div className="bg-white/[0.03] border border-white/10 rounded-xl p-5" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 rounded-lg bg-accent/15 flex items-center justify-center"><Hospital className="text-accent" size={16} /></div>
                    <div><p className="font-body text-white text-sm font-medium">Pharmacy Name</p></div>
                </div>
                <input value={pharmacyName} onChange={(e) => setPharmacyName(e.target.value)} placeholder="Enter pharmacy name" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-body text-sm placeholder:text-white/25 outline-none focus:border-primary/50 transition-all" />
            </motion.div>

            {/* Inventory Sync */}
            <motion.div className="bg-white/[0.03] border border-white/10 rounded-xl p-5 flex items-center justify-between" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-cyan-500/15 flex items-center justify-center"><Package className="text-cyan-400" size={16} /></div>
                    <div><p className="font-body text-white text-sm font-medium">Enable Inventory Sync</p><p className="font-body text-white/30 text-xs">Sync stock levels with AI</p></div>
                </div>
                <button type="button" onClick={() => setInventorySync(!inventorySync)} className={`relative w-12 h-7 rounded-full transition-all duration-300 ${inventorySync ? "bg-primary" : "bg-white/10"}`}>
                    <motion.div className="absolute top-1 w-5 h-5 rounded-full bg-white shadow-md" animate={{ left: inventorySync ? 24 : 4 }} transition={{ type: "spring", stiffness: 400, damping: 25 }} />
                </button>
            </motion.div>
        </div>
    );
};

/* ── STEP 3: Preferences ── */
const StepPreferences = ({ refillFreq, setRefillFreq, notifMethod, setNotifMethod, drugAlerts, setDrugAlerts }: {
    refillFreq: string; setRefillFreq: (v: string) => void; notifMethod: "email" | "sms"; setNotifMethod: (v: "email" | "sms") => void; drugAlerts: boolean; setDrugAlerts: (v: boolean) => void;
}) => (
    <div className="flex flex-col gap-5">
        <h2 className="text-2xl font-display font-bold text-white mb-1">Set Your Preferences</h2>
        <p className="text-white/40 font-body text-sm mb-1">Customize how RXGuardians keeps you informed.</p>

        {/* Refill Frequency */}
        <motion.div className="bg-white/[0.03] border border-white/10 rounded-xl p-5" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
            <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-lg bg-primary/15 flex items-center justify-center"><Bell className="text-primary" size={16} /></div>
                <div><p className="font-body text-white text-sm font-medium">Refill Reminder Frequency</p></div>
            </div>
            <div className="grid grid-cols-3 gap-2">
                {["3 days before", "1 week before", "2 weeks before"].map((opt) => (
                    <button key={opt} type="button" onClick={() => setRefillFreq(opt)}
                        className={`py-2.5 rounded-lg text-xs font-body font-medium border transition-all duration-300 ${refillFreq === opt ? "bg-primary/15 border-primary/40 text-primary" : "bg-white/[0.02] border-white/10 text-white/35 hover:text-white/50"}`}
                    >{opt}</button>
                ))}
            </div>
        </motion.div>

        {/* Notification Method */}
        <motion.div className="bg-white/[0.03] border border-white/10 rounded-xl p-5" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-lg bg-accent/15 flex items-center justify-center"><MessageSquare className="text-accent" size={16} /></div>
                <div><p className="font-body text-white text-sm font-medium">Notification Method</p></div>
            </div>
            <div className="grid grid-cols-2 gap-2">
                {(["email", "sms"] as const).map((m) => (
                    <button key={m} type="button" onClick={() => setNotifMethod(m)}
                        className={`flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-body font-medium border transition-all duration-300 ${notifMethod === m ? "bg-primary/15 border-primary/40 text-primary" : "bg-white/[0.02] border-white/10 text-white/35 hover:text-white/50"}`}
                    >{m === "email" ? <Mail size={14} /> : <MessageSquare size={14} />}{m === "email" ? "Email" : "SMS"}</button>
                ))}
            </div>
        </motion.div>

        {/* Drug Interaction Toggle */}
        <motion.div className="bg-white/[0.03] border border-white/10 rounded-xl p-5 flex items-center justify-between" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
            <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-red-500/15 flex items-center justify-center"><ShieldCheck className="text-red-400" size={16} /></div>
                <div><p className="font-body text-white text-sm font-medium">Drug Interaction Alerts</p><p className="font-body text-white/30 text-xs">Get warned about dangerous interactions</p></div>
            </div>
            <button type="button" onClick={() => setDrugAlerts(!drugAlerts)} className={`relative w-12 h-7 rounded-full transition-all duration-300 ${drugAlerts ? "bg-primary" : "bg-white/10"}`}>
                <motion.div className="absolute top-1 w-5 h-5 rounded-full bg-white shadow-md" animate={{ left: drugAlerts ? 24 : 4 }} transition={{ type: "spring", stiffness: 400, damping: 25 }} />
            </button>
        </motion.div>
    </div>
);

/* ══════════════════════════════════════ MAIN ══════════════════════════════════════ */
const Onboarding = () => {
    const navigate = useNavigate();
    const { profile, updateUserProfile } = useAuth();
    const [step, setStep] = useState(0);
    const [role, setRole] = useState<"patient" | "pharmacist" | "">(profile?.role || "");
    const [patientMethod, setPatientMethod] = useState("");
    const [patientSubStep, setPatientSubStep] = useState(false);
    const [medications, setMedications] = useState<Medication[]>([{ name: "", dosage: "", frequency: "Once daily" }]);
    const [refillFreq, setRefillFreq] = useState("1 week before");
    const [notifMethod, setNotifMethod] = useState<"email" | "sms">("email");
    const [drugAlerts, setDrugAlerts] = useState(true);
    
    // Define stepKey for AnimatePresence
    const stepKey = step.toString();
    const handleRoleSelect = (r: "patient" | "pharmacist") => { 
        console.log("Role selected:", r);
        setRole(r); 
        setStep(1); 
    };
    const handlePatientMethodSelect = (m: string) => { setPatientMethod(m); setPatientSubStep(true); };

    const handleNext = () => {
        if (step === 1 && role === "patient" && !patientSubStep) return;
        setStep((s) => s + 1);
        setPatientSubStep(false);
        setPatientMethod("");
    };

    const handleBack = () => {
        if (step === 1 && patientSubStep) { setPatientSubStep(false); setPatientMethod(""); return; }
        if (step === 1) { setStep(0); setRole(""); return; }
        setStep((s) => s - 1);
        setPatientSubStep(false);
        setPatientMethod("");
    };

    const handleCompleteSetup = async () => {
        console.log("Complete Setup clicked!");
        console.log("Current role:", role);
        console.log("Current profile:", profile);
        
        try {
            // Save onboarding data to Firestore
            await updateUserProfile({
                role: role as "patient" | "pharmacist",
                onboarded: true,
            });
            if (profile?.uid) {
                await setDoc(doc(db, "users", profile.uid, "settings", "preferences"), {
                    refillFreq,
                    notifMethod,
                    drugAlerts,
                });
                if (role === "patient" && medications.some(m => m.name)) {
                    await setDoc(doc(db, "users", profile.uid, "medications", "list"), {
                        medications: medications.filter(m => m.name),
                    });
                }
            }
            // Navigate to appropriate dashboard based on role
            console.log("About to navigate. Role:", role);
            if (role === "patient") {
                console.log("Navigating to patient dashboard");
                navigate("/patient-dashboard");
            } else {
                console.log("Navigating to pharmacist dashboard");
                navigate("/dashboard"); // Pharmacist dashboard
            }
        } catch (err) {
            console.error("Error saving onboarding:", err);
            // Navigate to appropriate dashboard based on role even on error
            if (role === "patient") {
                console.log("Error: Navigating to patient dashboard");
                navigate("/patient-dashboard");
            } else {
                console.log("Error: Navigating to pharmacist dashboard");
                navigate("/dashboard");
            }
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center relative overflow-hidden px-4 py-12"
            style={{ background: "linear-gradient(135deg, hsl(200 40% 8%) 0%, hsl(197 71% 15%) 40%, hsl(200 30% 10%) 100%)" }}
        >
/* Animated Background Elements */
            {Array.from({ length: 8 }).map((_, i) => {
                const icons = [Brain, ShieldCheck, Cpu, Activity, Zap, Hospital];
                const Icon = icons[i % icons.length];
                return (
                    <motion.div key={i} className="absolute text-white/[0.04] pointer-events-none" style={{ left: `${15 + i * 30}%`, top: `${20 + i * 20}%` }}
                        animate={{ y: [-10, 10, -10], rotate: [0, 90, 0] }} transition={{ duration: 6 + i * 2, repeat: Infinity, ease: "easeInOut" }}
                    ><Icon size={40 + i * 15} />
                    </motion.div>
                );
            })}

            <motion.div className="w-full max-w-lg" initial={{ opacity: 0, y: 30, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.6, ease: "easeOut" }}>
                <div className="relative rounded-3xl overflow-hidden">
                    <div className="absolute -inset-[1px] rounded-3xl bg-gradient-to-b from-primary/25 via-transparent to-primary/10" />
                    <div className="relative rounded-3xl p-8 sm:p-10" style={{ background: "rgba(255,255,255,0.04)", backdropFilter: "blur(40px) saturate(150%)", WebkitBackdropFilter: "blur(40px) saturate(150%)", boxShadow: "0 25px 50px -12px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.08)" }}>
                        <div className="flex items-center gap-2 mb-6">
                            <ShieldCheck className="text-primary" size={20} />
                            <span className="font-display font-bold text-lg text-white">RXGuardians</span>
                            <span className="text-white/20 font-body text-xs ml-auto">Step {step + 1} of 3</span>
                        </div>

                        <StepBar current={step} total={3} />

                        <AnimatePresence mode="wait">
                            <motion.div key={stepKey} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
                                {step === 0 && <StepRole onSelect={handleRoleSelect} />}

                                {step === 1 && role === "patient" && !patientSubStep && <StepPatientMethod onSelect={handlePatientMethodSelect} />}
                                {step === 1 && role === "patient" && patientSubStep && patientMethod === "upload" && <SubUpload />}
                                {step === 1 && role === "patient" && patientSubStep && patientMethod === "scan" && <SubScan />}
                                {step === 1 && role === "patient" && patientSubStep && patientMethod === "manual" && <SubManual medications={medications} setMedications={setMedications} />}

                                {step === 1 && role === "pharmacist" && <StepPharmacistData />}

                                {step === 2 && <StepPreferences refillFreq={refillFreq} setRefillFreq={setRefillFreq} notifMethod={notifMethod} setNotifMethod={setNotifMethod} drugAlerts={drugAlerts} setDrugAlerts={setDrugAlerts} />}
                            </motion.div>
                        </AnimatePresence>

                        {/* Nav Buttons */}
                        <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/5">
                            {step > 0 ? (
                                <motion.button onClick={handleBack} className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-body text-white/40 hover:text-white/60 transition-colors" whileTap={{ scale: 0.97 }}>
                                    <ChevronLeft size={16} /> Back
                                </motion.button>
                            ) : (
                                <motion.button onClick={() => navigate("/")} className="text-sm font-body text-white/30 hover:text-white/50 transition-colors">Skip</motion.button>
                            )}

                            {((step === 1 && (patientSubStep || role === "pharmacist")) || step === 2) && (
                                <motion.button
                                    onClick={step === 2 ? () => {
                                        console.log("Complete Setup button clicked!");
                                        console.log("Current role state:", role);
                                        console.log("Role type:", typeof role);
                                        
                                        // Test direct navigation
                                        console.log("Testing direct navigation to patient dashboard...");
                                        navigate("/patient-dashboard");
                                        
                                        // Call original handler
                                        handleCompleteSetup();
                                    } : handleNext}
                                    className="flex items-center gap-1.5 px-6 py-2.5 rounded-xl text-sm font-body font-semibold text-white transition-all"
                                    style={{ background: step === 2 ? "linear-gradient(135deg, hsl(150 60% 35%), hsl(150 60% 45%))" : "linear-gradient(135deg, hsl(197 71% 43%), hsl(197 71% 55%))" }}
                                    whileHover={{ scale: 1.02, boxShadow: `0 0 20px ${step === 2 ? "hsl(150 60% 40% / 0.3)" : "hsl(197 71% 43% / 0.3)"}` }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    {step === 2 ? "Complete Setup" : "Continue"} <ChevronRight size={16} />
                                </motion.button>
                            )}
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default Onboarding;
