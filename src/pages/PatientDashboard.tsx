import { motion } from "framer-motion";
import {
    Heart,
    Activity,
    Calendar,
    Pill,
    TrendingUp,
    Clock,
    AlertTriangle,
    Plus,
    Brain,
    ShieldCheck,
    Stethoscope,
    FileText,
    Bell,
    Phone,
    Video,
    ChevronRight,
    HeartHandshake,
    Sparkles,
} from "lucide-react";
import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import PatientLayout from "@/components/PatientLayout";

/* ── Patient Dashboard Component ── */
const PatientDashboard = () => {
    const navigate = useNavigate();
    const { profile } = useAuth();
    
    // Enhanced patient data
    const patientStats = {
        medications: 3,
        upcomingRefills: 2,
        appointments: 1,
        healthScore: 85,
        lastCheckup: "2024-02-15",
        upcomingAppointments: 1,
        missedDoses: 0,
        adherenceRate: 92,
    };

    const upcomingMedications = [
        {
            name: "Lisinopril 10mg",
            refillsLeft: 2,
            nextRefill: "2024-03-01",
            status: "active",
            timeRemaining: "45 days",
            doctor: "Dr. Sarah Johnson"
        },
        {
            name: "Metformin 500mg", 
            refillsLeft: 1,
            nextRefill: "2024-03-05",
            status: "due-soon",
            timeRemaining: "10 days",
            doctor: "Dr. Michael Chen"
        }
    ];

    const recentAppointments = [
        {
            id: 1,
            type: "checkup",
            date: "2024-02-15",
            time: "10:00 AM",
            doctor: "Dr. Sarah Johnson",
            status: "completed"
        },
        {
            id: 2,
            type: "consultation",
            date: "2024-03-01", 
            time: "2:30 PM",
            doctor: "Dr. Michael Chen",
            status: "upcoming"
        }
    ];

    const healthInsights = [
        {
            icon: TrendingUp,
            title: "Blood Pressure Improved",
            description: "Your average blood pressure has decreased by 8% over the last month",
            value: "+8%",
            status: "positive"
        },
        {
            icon: Activity,
            title: "Medication Adherence",
            description: "You've taken 92% of your prescribed doses on time",
            value: "92%",
            status: "positive"
        },
        {
            icon: Heart,
            title: "Heart Health",
            description: "Cardiovascular metrics are within normal range",
            value: "Good",
            status: "neutral"
        }
    ];

    const StatTile = ({ icon: Icon, label, value, color, trend, subtitle }: {
        icon: any; label: string; value: string; color: string; trend?: string; subtitle?: string;
    }) => (
        <motion.div
            className="bg-white/[0.03] border border-white/8 rounded-2xl p-5"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            whileHover={{ y: -2, scale: 1.02 }}
        >
            <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center`}>
                        <Icon size={20} />
                    </div>
                    <div>
                        <p className="text-2xl font-display font-bold text-white">{value}</p>
                        <p className="text-xs font-body text-white/60">{subtitle}</p>
                    </div>
                </div>
                {trend && (
                    <span className={`text-xs font-body ${color === "bg-green-500/20" ? "text-green-400" : color === "bg-yellow-500/20" ? "text-yellow-400" : color === "bg-blue-500/20" ? "text-blue-400" : "text-white/40"}`}>
                        {trend}
                    </span>
                )}
            </div>
        </motion.div>
    );

    return (
        <PatientLayout>
            <div className="max-w-[1400px] mx-auto px-6 py-6" style={{ background: "hsl(200 40% 5%)" }}>
                {/* Header */}
                <motion.div className="flex items-center justify-between mb-6" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                    <div>
                        <h1 className="text-3xl font-display font-bold text-gradient-hero bg-clip-text text-transparent">
                            Welcome back, {profile?.name || "Patient"}!
                        </h1>
                        <p className="font-body text-white/60 text-sm mt-2">
                            Here's your personalized health dashboard with AI-powered insights
                        </p>
                    </div>
                    <div className="bg-gradient-accent rounded-xl px-4 py-2">
                        <p className="text-xs font-body text-white/60">Health Score</p>
                        <p className="text-2xl font-display font-bold text-white">{patientStats.healthScore}</p>
                    </div>
                </motion.div>

                {/* Stats Overview */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <StatTile
                        icon={Pill}
                        label="Active Medications"
                        value={patientStats.medications.toString()}
                        color="bg-primary/15 text-primary"
                        subtitle="Currently prescribed"
                        trend="Updated today"
                    />
                    <StatTile
                        icon={Clock}
                        label="Upcoming Refills"
                        value={patientStats.upcomingRefills.toString()}
                        color="bg-yellow-500/15 text-yellow-400"
                        subtitle="Need attention"
                        trend="2 due soon"
                    />
                    <StatTile
                        icon={Calendar}
                        label="Appointments"
                        value={patientStats.upcomingAppointments.toString()}
                        color="bg-purple-500/15 text-purple-400"
                        subtitle="Scheduled"
                    />
                    <StatTile
                        icon={Heart}
                        label="Adherence Rate"
                        value={`${patientStats.adherenceRate}%`}
                        color="bg-green-500/15 text-green-400"
                        subtitle="Last 30 days"
                        trend="Excellent"
                    />
                </div>

                {/* Medications & Appointments */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                    {/* Upcoming Medications */}
                    <motion.div className="bg-white/[0.02] border border-white/8 rounded-2xl p-6"
                        initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-lg font-display font-bold text-white flex items-center gap-2">
                                <Pill className="text-primary" size={20} />
                                My Medications
                            </h2>
                            <button 
                                onClick={() => navigate("/medications")}
                                className="text-sm font-body text-primary hover:text-primary/80 transition-colors flex items-center gap-1"
                            >
                                View All <ChevronRight size={14} />
                            </button>
                        </div>
                        <div className="space-y-3">
                            {upcomingMedications.map((med, i) => (
                                <motion.div 
                                    key={i}
                                    className="bg-white/[0.03] border border-white/5 rounded-xl p-4 hover:border-white/10 transition-all"
                                    initial={{ opacity: 0, x: -10 }} 
                                    animate={{ opacity: 1, x: 0 }} 
                                    transition={{ delay: 0.15 + i * 0.05 }}
                                >
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className={`w-10 h-10 rounded-lg ${
                                                med.status === 'active' ? 'bg-green-500/15' : 'bg-yellow-500/15'
                                            } flex items-center justify-center`}>
                                                <Pill className={`${
                                                    med.status === 'active' ? 'text-green-400' : 'text-yellow-400'
                                                }`} size={16} />
                                            </div>
                                            <div>
                                                <p className="text-sm font-body text-white font-medium">{med.name}</p>
                                                <p className="text-xs font-body text-white/50">
                                                    {med.doctor} • {med.refillsLeft} refills left
                                                </p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-xs font-body text-white/40">Next refill</p>
                                            <p className="text-sm font-body text-white/60">{med.nextRefill}</p>
                                            <p className="text-xs font-body text-white/30">{med.timeRemaining}</p>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Recent Appointments */}
                    <motion.div className="bg-white/[0.02] border border-white/8 rounded-2xl p-6"
                        initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-lg font-display font-bold text-white flex items-center gap-2">
                                <Calendar className="text-primary" size={20} />
                                Recent Appointments
                            </h2>
                            <button 
                                onClick={() => navigate("/appointments")}
                                className="text-sm font-body text-primary hover:text-primary/80 transition-colors flex items-center gap-1"
                            >
                                View All <ChevronRight size={14} />
                            </button>
                        </div>
                        <div className="space-y-3">
                            {recentAppointments.map((apt, i) => (
                                <motion.div 
                                    key={apt.id}
                                    className="bg-white/[0.03] border border-white/5 rounded-xl p-4 hover:border-white/10 transition-all"
                                    initial={{ opacity: 0, x: -10 }} 
                                    animate={{ opacity: 1, x: 0 }} 
                                    transition={{ delay: 0.25 + i * 0.05 }}
                                >
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className={`w-10 h-10 rounded-lg ${
                                                apt.status === 'completed' ? 'bg-green-500/15' : 'bg-blue-500/15'
                                            } flex items-center justify-center`}>
                                                <Calendar className={`${
                                                    apt.status === 'completed' ? 'text-green-400' : 'text-blue-400'
                                                }`} size={16} />
                                            </div>
                                            <div>
                                                <p className="text-sm font-body text-white font-medium">{apt.type}</p>
                                                <p className="text-xs font-body text-white/50">
                                                    {apt.date} • {apt.time} • {apt.doctor}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <span className={`inline-flex items-center gap-1 text-[10px] font-body font-medium px-2 py-1 rounded-lg ${
                                                apt.status === 'completed' 
                                                    ? 'bg-green-500/15 text-green-400' 
                                                    : 'bg-blue-500/15 text-blue-400'
                                            }`}>
                                                {apt.status === 'completed' ? 'Completed' : 'Upcoming'}
                                            </span>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Health Insights */}
                    <motion.div className="bg-gradient-to-br from-primary/10 to-transparent border border-primary/15 rounded-2xl p-6"
                        initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                        <div className="flex items-center gap-2 mb-4">
                            <Brain className="text-primary" size={18} />
                            <h2 className="text-lg font-display font-bold text-white">AI Health Insights</h2>
                        </div>
                        <div className="grid grid-cols-1 gap-4">
                            {healthInsights.map((insight, i) => (
                                <motion.div 
                                    key={i}
                                    className="bg-white/[0.03] border border-white/5 rounded-xl p-4"
                                    initial={{ opacity: 0, y: 10 }} 
                                    animate={{ opacity: 1, y: 0 }} 
                                    transition={{ delay: 0.35 + i * 0.1 }}
                                >
                                    <div className="flex items-start gap-3">
                                        <div className={`w-8 h-8 rounded-lg ${
                                            insight.status === 'positive' ? 'bg-green-500/15' : 
                                                insight.status === 'neutral' ? 'bg-blue-500/15' : 'bg-yellow-500/15'
                                        } flex items-center justify-center`}>
                                            <insight.icon className={`${
                                                insight.status === 'positive' ? 'text-green-400' : 
                                                    insight.status === 'neutral' ? 'text-blue-400' : 'text-yellow-400'
                                            }`} size={14} />
                                        </div>
                                        <div>
                                            <p className="text-sm font-body text-white/70 font-medium">{insight.title}</p>
                                            <p className="text-xs font-body text-white/40">{insight.description}</p>
                                            <div className="mt-2">
                                                <span className={`inline-flex items-center gap-1 text-[10px] font-body font-medium px-2 py-1 rounded-lg ${
                                                    insight.status === 'positive' ? 'bg-green-500/15 text-green-400' : 
                                                    insight.status === 'neutral' ? 'bg-blue-500/15 text-blue-400' : 'bg-yellow-500/15 text-yellow-400'
                                                }`}>
                                                    {insight.value}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>

                {/* Quick Actions */}
                <motion.div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4"
                    initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                    {[
                        { icon: Plus, label: "Add Medication", color: "bg-primary/15 text-primary", path: "/medications" },
                        { icon: Calendar, label: "Book Appointment", color: "bg-purple-500/15 text-purple-400", path: "/appointments" },
                        { icon: Activity, label: "Health Log", color: "bg-green-500/15 text-green-400", path: "/health-log" },
                        { icon: Video, label: "Telehealth", color: "bg-blue-500/15 text-blue-400", path: "/telehealth" },
                    ].map((action, i) => (
                        <motion.button key={action.label}
                            onClick={() => action.path && navigate(action.path)}
                            className={`p-4 rounded-xl bg-white/[0.03] border border-white/8 hover:border-white/15 transition-all group`}
                            initial={{ opacity: 0, y: 10 }} 
                            animate={{ opacity: 1, y: 0 }} 
                            transition={{ delay: 0.4 + i * 0.05 }}
                            whileHover={{ y: -2, scale: 1.02 }}
                        >
                            <action.icon className={`mx-auto mb-2 ${action.color}`} size={20} />
                            <p className="text-xs font-body text-white/60 group-hover:text-white/80 transition-colors">{action.label}</p>
                        </motion.button>
                    ))}
                </motion.div>
            </div>
        </PatientLayout>
    );
};

export default PatientDashboard;
