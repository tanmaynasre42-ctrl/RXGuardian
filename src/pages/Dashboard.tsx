import { motion } from "framer-motion";
import {
    Pill,
    AlertTriangle,
    ClipboardList,
    Users,
    TrendingUp,
    TrendingDown,
    Package,
    Brain,
    RefreshCw,
    ArrowUpRight,
    BarChart3,
    Activity,
    ShoppingCart,
    Clock,
    ShieldCheck,
    Stethoscope,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import AdminLayout from "@/components/AdminLayout";

/* ── Enhanced Tile Component ── */
const StatTile = ({ icon: Icon, label, value, change, color, delay, subtitle }: {
    icon: any; label: string; value: string; change: string; color: string; delay: number; subtitle?: string;
}) => (
    <motion.div
        className="bg-white/[0.03] border border-white/8 rounded-2xl p-5 hover:border-white/15 transition-all group cursor-pointer"
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} 
        transition={{ delay }}
        whileHover={{ y: -2, scale: 1.02 }}
    >
        <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center`}>
                    <Icon size={20} />
                </div>
                <div>
                    <p className="text-2xl font-display font-bold text-white">{value}</p>
                    {subtitle && <p className="text-xs font-body text-white/60">{subtitle}</p>}
                </div>
            </div>
            {change && (
                <span className={`text-xs font-body ${
                    change.startsWith('+') ? 'text-green-400' : 
                    change.startsWith('-') ? 'text-red-400' : 'text-white/40'
                }`}>
                    {change.startsWith('+') && <TrendingUp size={12} />}
                    {change.startsWith('-') && <TrendingDown size={12} />}
                    {change}
                </span>
            )}
        </div>
    </motion.div>
);

/* ── Mini Bar Chart ── */
const MiniChart = ({ data, color }: { data: number[]; color: string }) => {
    const max = Math.max(...data);
    return (
        <div className="flex items-end gap-1.5 h-16">
            {data.map((v, i) => (
                <motion.div
                    key={i}
                    className={`flex-1 rounded-t-sm ${color}`}
                    initial={{ height: 0 }}
                    animate={{ height: `${(v / max) * 100}%` }}
                    transition={{ delay: 0.3 + i * 0.05, duration: 0.5, ease: "easeOut" }}
                />
            ))}
        </div>
    );
};

/* ── Dashboard Component ── */
const Dashboard = () => {
    const navigate = useNavigate();
    const { profile } = useAuth();

    // Format currency for Indian Rupees
    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        }).format(amount);
    };

    // Mock data fallback
    const mockStats = {
        totalOrders: 42,
        pendingOrders: 8,
        completedOrders: 34,
        totalRevenue: 94527.50,
        totalCustomers: 2,
        lowStockMedications: 1,
        outOfStockMedications: 1,
        todayOrders: 3,
        weekOrders: 12,
        monthOrders: 42
    };

    const currentStats = mockStats;

    const greeting = () => {
        const h = new Date().getHours();
        if (h < 12) return "Good morning";
        if (h < 18) return "Good afternoon";
        return "Good evening";
    };

    const recentOrders = []; // Will be populated from API
    const topMeds = []; // Will be populated from API
    const lowStockMeds = [
        {
            id: "1",
            productName: "Panthenol Spray, 46,3 mg/g Schaum zur Anwendung auf der Haut",
            currentStock: 8,
            reorderLevel: 10,
            status: "Low"
        }
    ]; // Mock data for demonstration

    // Orders by day (last 7 days)
    const ordersByDay = [8, 12, 6, 15, 9, 11, 7];
    const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

    return (
        <AdminLayout>
            <div className="max-w-[1400px] mx-auto px-6 py-6" style={{ background: "hsl(200 40% 5%)" }}>
                {/* Header */}
                <motion.div className="flex items-center justify-between mb-6" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                    <div>
                        <h1 className="text-3xl font-display font-bold text-gradient-hero bg-clip-text text-transparent">
                            Pharmacy Dashboard
                        </h1>
                        <p className="font-body text-white/60 text-sm mt-2">
                            Welcome back, {profile?.name || "Pharmacist"}! Here's your pharmacy management overview
                        </p>
                    </div>
                    <div className="bg-gradient-accent rounded-xl px-4 py-2">
                        <p className="text-xs font-body text-white/60">Total Revenue</p>
                        <p className="text-2xl font-display font-bold text-white">{formatCurrency(currentStats.totalRevenue)}</p>
                    </div>
                </motion.div>

                {/* ── Stat Tiles ── */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                    <StatTile icon={Pill} label="Total Medications" value="25" change="+2 new" color="bg-primary/15 text-primary" delay={0.05} />
                    <StatTile icon={AlertTriangle} label="Out of Stock" value={String(currentStats.outOfStockMedications)} change={`${currentStats.lowStockMedications} low`} color="bg-red-500/15 text-red-400" delay={0.1} />
                    <StatTile icon={ClipboardList} label="Pending Orders" value={String(currentStats.pendingOrders)} change="+3 today" color="bg-yellow-500/15 text-yellow-400" delay={0.15} />
                    <StatTile icon={Users} label="Active Customers" value={String(currentStats.totalCustomers)} change="+5 this week" color="bg-green-500/15 text-green-400" delay={0.2} />
                </div>

                {/* ── Main Grid ── */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">

                    {/* ── LEFT: Orders by Day Chart + Quick Actions ── */}
                    <div className="lg:col-span-8 flex flex-col gap-5">
                        {/* Orders Chart */}
                        <motion.div className="bg-white/[0.03] border border-white/8 rounded-2xl p-5"
                            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
                            <div className="flex items-center justify-between mb-4">
                                <div>
                                    <h2 className="font-display font-bold text-white text-base">Orders This Week</h2>
                                    <p className="font-body text-white/30 text-xs mt-0.5">Daily order volume</p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="text-xl font-display font-bold text-white">{currentStats.totalOrders}</span>
                                    <span className="text-xs font-body text-green-400 bg-green-500/10 px-2 py-0.5 rounded-lg">+12%</span>
                                </div>
                            </div>
                            <MiniChart data={ordersByDay} color="bg-primary/70" />
                            <div className="flex justify-between mt-2">
                                {days.map((d) => (
                                    <span key={d} className="text-[10px] font-body text-white/20">{d}</span>
                                ))}
                            </div>
                        </motion.div>

                        {/* Recent Orders Table */}
                        <motion.div className="bg-white/[0.03] border border-white/8 rounded-2xl p-5"
                            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center gap-2">
                                    <ClipboardList className="text-primary" size={18} />
                                    <h2 className="font-display font-bold text-white text-base">Recent Orders</h2>
                                </div>
                                <button onClick={() => navigate("/dashboard/orders")}
                                    className="flex items-center gap-1 text-xs font-body text-primary hover:text-primary/80 transition-colors">
                                    View all <ArrowUpRight size={12} />
                                </button>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead>
                                        <tr className="border-b border-white/5">
                                            {["Order ID", "Customer", "Medication", "Qty", "Status", "Total"].map((h) => (
                                                <th key={h} className="pb-3 text-xs font-body font-medium text-white/30 pr-4">{h}</th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {recentOrders.map((order, i) => (
                                            <motion.tr key={order.orderId}
                                                className="border-b border-white/[0.03] hover:bg-white/[0.02] cursor-pointer transition-colors"
                                                initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.35 + i * 0.05 }}
                                                onClick={() => navigate(`/dashboard/orders`)}
                                            >
                                                <td className="py-3 pr-4 text-xs font-body text-primary font-medium">{order.orderId}</td>
                                                <td className="py-3 pr-4 text-xs font-body text-white/70">{order.customerName}</td>
                                                <td className="py-3 pr-4 text-xs font-body text-white/50 max-w-[200px] truncate">{order.medicationName}</td>
                                                <td className="py-3 pr-4 text-xs font-body text-white/50">{order.quantity}</td>
                                                <td className="py-3 pr-4">
                                                    <span className={`text-[10px] font-body font-medium px-2 py-1 rounded-lg ${order.status === "Completed" ? "bg-green-500/15 text-green-400" :
                                                            order.status === "Pending" ? "bg-yellow-500/15 text-yellow-400" :
                                                                order.status === "Approved" ? "bg-blue-500/15 text-blue-400" :
                                                                    order.status === "Ready" ? "bg-primary/15 text-primary" :
                                                                        "bg-red-500/15 text-red-400"
                                                        }`}>{order.status}</span>
                                                </td>
                                                <td className="py-3 text-xs font-body text-white/60">{formatCurrency(order.totalPrice || 0)}</td>
                                            </motion.tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </motion.div>
                    </div>

                    {/* ── RIGHT COLUMN ── */}
                    <div className="lg:col-span-4 flex flex-col gap-5">
                        {/* Revenue Card */}
                        <motion.div className="bg-gradient-to-br from-primary/10 to-transparent border border-primary/15 rounded-2xl p-5"
                            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                            <div className="flex items-center gap-2 mb-2">
                                <BarChart3 className="text-primary" size={18} />
                                <span className="font-body text-white/40 text-xs">Total Revenue</span>
                            </div>
                            <p className="text-3xl font-display font-bold text-white">{formatCurrency(currentStats.totalRevenue)}</p>
                            <div className="flex items-center gap-1.5 mt-1">
                                <TrendingUp size={12} className="text-green-400" />
                                <span className="text-xs font-body text-green-400">+8.3% from last month</span>
                            </div>
                        </motion.div>

                        {/* Sync Status */}
                        <motion.div className="bg-white/[0.03] border border-white/8 rounded-2xl p-5"
                            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
                            <div className="flex items-center justify-between mb-3">
                                <div className="flex items-center gap-2">
                                    <RefreshCw className="text-green-400" size={16} />
                                    <h3 className="font-display font-bold text-white text-sm">Sync Status</h3>
                                </div>
                                <span className="text-[10px] font-body text-green-400 bg-green-500/10 px-2 py-1 rounded-lg">Connected</span>
                            </div>
                            <div className="flex flex-col gap-2">
                                <div className="flex justify-between text-xs font-body">
                                    <span className="text-white/30">Last Synced</span>
                                    <span className="text-white/60">30 seconds ago</span>
                                </div>
                                <div className="flex justify-between text-xs font-body">
                                    <span className="text-white/30">Products Synced</span>
                                    <span className="text-white/60">25</span>
                                </div>
                                <div className="flex justify-between text-xs font-body">
                                    <span className="text-white/30">Errors (24h)</span>
                                    <span className="text-yellow-400">1</span>
                                </div>
                            </div>
                            <button onClick={() => navigate("/dashboard/sync")}
                                className="mt-3 w-full text-xs font-body text-primary hover:text-primary/80 transition-colors text-center py-2 rounded-lg border border-white/5 hover:border-primary/20">
                                View Sync Details →
                            </button>
                        </motion.div>

                        {/* Low Stock Alerts */}
                        <motion.div className="bg-white/[0.03] border border-white/8 rounded-2xl p-5"
                            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                            <div className="flex items-center justify-between mb-3">
                                <div className="flex items-center gap-2">
                                    <AlertTriangle className="text-yellow-400" size={16} />
                                    <h3 className="font-display font-bold text-white text-sm">🔴 Stock Alerts</h3>
                                </div>
                                <span className="text-[10px] font-body text-white/30">{currentStats.lowStockMedications + currentStats.outOfStockMedications} items</span>
                            </div>
                            <div className="flex flex-col gap-2">
                                {lowStockMeds.length > 0 ? (
                                    lowStockMeds.map((med, i) => (
                                        <motion.div key={med.id}
                                            className="flex items-center gap-3 p-2.5 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all cursor-pointer"
                                            initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.35 + i * 0.05 }}
                                            onClick={() => navigate("/inventory")}
                                        >
                                            <div className={`w-2 h-2 rounded-full flex-shrink-0 ${med.status === "Out of Stock" ? "bg-red-500" : "bg-yellow-500"}`} />
                                            <div className="flex-1 min-w-0">
                                                <p className="text-xs font-body text-white/70 truncate">{med.productName}</p>
                                                <p className="text-[10px] font-body text-white/30">Stock: {med.currentStock} / Reorder: {med.reorderLevel}</p>
                                            </div>
                                            <span className={`text-[9px] font-body font-medium px-1.5 py-0.5 rounded ${med.status === "Out of Stock" ? "bg-red-500/15 text-red-400" : "bg-yellow-500/15 text-yellow-400"
                                                }`}>{med.status}</span>
                                        </motion.div>
                                    ))
                                ) : (
                                    <div className="text-center py-4">
                                        <p className="text-white/40 text-sm">No low stock items</p>
                                        <p className="text-white/20 text-xs mt-1">All medications are well stocked</p>
                                    </div>
                                )}
                            </div>
                            <button onClick={() => navigate("/inventory")}
                                className="mt-3 w-full text-xs font-body text-primary hover:text-primary/80 transition-colors text-center py-2 rounded-lg border border-white/5 hover:border-primary/20">
                                View Inventory →
                            </button>
                        </motion.div>

                        {/* AI Insights */}
                        <motion.div className="bg-gradient-to-br from-purple-500/10 to-transparent border border-purple-500/15 rounded-2xl p-5"
                            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
                            <div className="flex items-center gap-2 mb-3">
                                <Brain className="text-purple-400" size={18} />
                                <h3 className="font-display font-bold text-white text-sm">🧠 AI Insights</h3>
                            </div>
                            <div className="flex flex-col gap-2.5">
                                <div className="flex items-start gap-2 p-2 rounded-lg bg-white/[0.02]">
                                    <Activity size={12} className="text-primary mt-0.5 flex-shrink-0" />
                                    <p className="text-[11px] font-body text-white/50 leading-relaxed">
                                        <span className="text-primary font-medium">Panthenol Spray</span> will be out of stock in 3 days. Reorder now.
                                    </p>
                                </div>
                                <div className="flex items-start gap-2 p-2 rounded-lg bg-white/[0.02]">
                                    <ShoppingCart size={12} className="text-green-400 mt-0.5 flex-shrink-0" />
                                    <p className="text-[11px] font-body text-white/50 leading-relaxed">
                                        <span className="text-green-400 font-medium">5 refill alerts</span> triggered this week. 80% conversion rate.
                                    </p>
                                </div>
                                <div className="flex items-start gap-2 p-2 rounded-lg bg-white/[0.02]">
                                    <Clock size={12} className="text-yellow-400 mt-0.5 flex-shrink-0" />
                                    <p className="text-[11px] font-body text-white/50 leading-relaxed">
                                        Peak ordering time: <span className="text-yellow-400 font-medium">2-4 PM</span>. Consider staff scheduling.
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
};

export default Dashboard;
