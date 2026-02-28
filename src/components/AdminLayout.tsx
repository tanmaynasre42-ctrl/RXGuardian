import { motion } from "framer-motion";
import {
    ShieldCheck,
    LayoutDashboard,
    Pill,
    ClipboardList,
    Users,
    RefreshCw,
    Settings,
    LogOut,
    ChevronLeft,
    ChevronRight,
    type LucideIcon,
} from "lucide-react";
import { useState, type ReactNode } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

/* ── Sidebar Link ── */
interface NavItem { label: string; icon: LucideIcon; path: string; badge?: number; }

const navItems: NavItem[] = [
    { label: "Overview", icon: LayoutDashboard, path: "/dashboard" },
    { label: "Inventory", icon: Pill, path: "/inventory" },
    { label: "Orders", icon: ClipboardList, path: "/orders" },
    { label: "Customers", icon: Users, path: "/customers" },
    { label: "Sync Status", icon: RefreshCw, path: "/sync" },
    { label: "Settings", icon: Settings, path: "/settings" },
];

/* ── Layout Component ── */
const AdminLayout = ({ children }: { children: ReactNode }) => {
    const [collapsed, setCollapsed] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();
    const { profile, logout } = useAuth();

    const isActive = (path: string) => {
        if (path === "/dashboard") return location.pathname === "/dashboard";
        return location.pathname.startsWith(path);
    };

    return (
        <div className="min-h-screen flex" style={{ background: "hsl(200 40% 5%)" }}>
            {/* ── SIDEBAR ── */}
            <motion.aside
                className="sticky top-0 h-screen flex flex-col border-r border-white/5 z-50"
                style={{ background: "hsl(200 35% 9%)" }}
                animate={{ width: collapsed ? 72 : 240 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
            >
                {/* Logo Section */}
                <div className="p-6">
                    <div className="flex items-center gap-3 mb-8">
                        <ShieldCheck className="text-primary" size={24} />
                        <span className="font-display font-bold text-xl text-white">RXGuardians</span>
                    </div>
                    <span className="text-xs font-body text-white/40">Pharmacy Management</span>
                </div>

                {/* Nav */}
                <nav className="flex-1 px-3 py-4 flex flex-col gap-1 overflow-y-auto">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const active = isActive(item.path);
                        return (
                            <motion.button
                                key={item.path}
                                onClick={() => navigate(item.path)}
                                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-body transition-all duration-200 group relative ${active
                                        ? "bg-primary/15 text-primary font-medium"
                                        : "text-white/40 hover:text-white/70 hover:bg-white/5"
                                    }`}
                                whileTap={{ scale: 0.98 }}
                            >
                                {active && (
                                    <motion.div
                                        className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-r-full bg-primary"
                                        layoutId="sidebar-indicator"
                                    />
                                )}
                                <Icon size={18} className="flex-shrink-0" />
                                {!collapsed && (
                                    <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="whitespace-nowrap">
                                        {item.label}
                                    </motion.span>
                                )}
                                {!collapsed && item.badge && (
                                    <span className="ml-auto text-[10px] font-bold bg-red-500 text-white w-5 h-5 rounded-full flex items-center justify-center">
                                        {item.badge}
                                    </span>
                                )}
                            </motion.button>
                        );
                    })}
                </nav>

                {/* Bottom */}
                <div className="px-3 pb-4 flex flex-col gap-2 border-t border-white/5 pt-4">
                    {/* User */}
                    <div className="flex items-center gap-3 px-3 py-2">
                        <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center text-primary text-xs font-bold font-body flex-shrink-0">
                            {(profile?.name || "A").charAt(0).toUpperCase()}
                        </div>
                        {!collapsed && (
                            <div className="flex-1 min-w-0">
                                <p className="text-white text-xs font-body font-medium truncate">{profile?.name || "Admin"}</p>
                                <p className="text-white/30 text-[10px] font-body truncate">{profile?.role === "pharmacist" ? "Pharmacist" : "Staff"}</p>
                            </div>
                        )}
                    </div>

                    {/* Logout */}
                    <button
                        onClick={async () => { await logout(); navigate("/auth"); }}
                        className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-body text-white/30 hover:text-red-400 hover:bg-red-500/10 transition-all"
                    >
                        <LogOut size={18} className="flex-shrink-0" />
                        {!collapsed && <span>Logout</span>}
                    </button>

                    {/* Collapse Toggle */}
                    <button
                        onClick={() => setCollapsed(!collapsed)}
                        className="flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-white/20 hover:text-white/40 hover:bg-white/5 transition-all"
                    >
                        {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
                        {!collapsed && <span className="text-xs font-body">Collapse</span>}
                    </button>
                </div>
            </motion.aside>

            {/* ── MAIN CONTENT ── */}
            <main className="flex-1 overflow-y-auto">
                {children}
            </main>
        </div>
    );
};

export default AdminLayout;
