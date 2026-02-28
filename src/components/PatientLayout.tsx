import { motion } from "framer-motion";
import { ShieldCheck, Menu, X, Pill, Calendar, Brain } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

/* ── Patient Layout Component ── */
const PatientLayout = ({ children }: { children: React.ReactNode }) => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const navigate = useNavigate();

    const patientNavItems = [
        { label: "Dashboard", icon: ShieldCheck, path: "/patient-dashboard" },
        { label: "My Medications", icon: Pill, path: "/medications" },
        { label: "Appointments", icon: Calendar, path: "/appointments" },
        { label: "Health Insights", icon: Brain, path: "/health-insights" },
    ];

    return (
        <div className="min-h-screen flex">
            {/* Mobile Menu Button */}
            <div className="lg:hidden fixed top-4 left-4 z-50">
                <button
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    className="p-2 rounded-lg bg-white/10 border border-white/20 text-white"
                >
                    {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Patient Sidebar */}
            <div className="hidden lg:flex w-64 flex-col bg-white/[0.02] border-r border-white/10">
                <div className="p-6">
                    <div className="flex items-center gap-3 mb-8">
                        <ShieldCheck className="text-primary" size={24} />
                        <span className="font-display font-bold text-xl text-white">RXGuardians</span>
                    </div>
                    <span className="text-xs font-body text-white/40">Patient Portal</span>
                </div>

                <nav className="flex-1 space-y-2">
                    {patientNavItems.map((item) => (
                        <button
                            key={item.path}
                            onClick={() => navigate(item.path)}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                                window.location.pathname === item.path
                                    ? "bg-primary/20 text-primary border border-primary/30"
                                    : "text-white/60 hover:text-white hover:bg-white/10"
                            }`}
                        >
                            <item.icon size={20} />
                            <span className="text-sm font-body">{item.label}</span>
                        </button>
                    ))}
                </nav>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col overflow-hidden">
                <main className="flex-1 overflow-y-auto">
                    <div className="p-6">
                        {children}
                    </div>
                </main>
            </div>

            {/* Mobile Menu Overlay */}
            {mobileMenuOpen && (
                <div className="lg:hidden fixed inset-0 z-40 bg-black/50" onClick={() => setMobileMenuOpen(false)}>
                    <div className="flex items-center justify-between p-4">
                        <span className="font-display font-bold text-white">Menu</span>
                        <button onClick={() => setMobileMenuOpen(false)}>
                            <X size={24} className="text-white" />
                        </button>
                    </div>
                    <nav className="p-4">
                        {patientNavItems.map((item) => (
                            <button
                                key={item.path}
                                onClick={() => navigate(item.path)}
                                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-white/80 hover:bg-white/10 mb-2"
                            >
                                <item.icon size={20} />
                                <span className="text-sm font-body">{item.label}</span>
                            </button>
                        ))}
                    </nav>
                </div>
            )}
        </div>
    );
};

export default PatientLayout;
