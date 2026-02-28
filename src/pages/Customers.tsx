import { motion } from "framer-motion";
import { Search, Mail, Phone, MapPin, ShoppingBag, Calendar, RefreshCw } from "lucide-react";
import { useState, useMemo } from "react";
import AdminLayout from "@/components/AdminLayout";

const Customers = () => {
    const [search, setSearch] = useState("");
    
    // Mock customer data for now - can be enhanced with real API
    const mockCustomers = [
        {
            id: "PAT001",
            name: "Anna Müller",
            age: 45,
            gender: "F" as const,
            email: "anna.mueller@email.com",
            phone: "+49 123 4567890",
            address: "Musterstraße 1, 12345 Berlin",
            totalOrders: 5,
            totalSpent: 7627.50,
            lastOrder: "2026-02-27",
            preferences: {
                emailNotifications: true,
                smsNotifications: false,
                inAppNotifications: true
            }
        },
        {
            id: "PAT002",
            name: "Hans Weber",
            age: 62,
            gender: "M" as const,
            email: "hans.weber@email.com",
            phone: "+49 234 5678901",
            address: "Beispielweg 2, 23456 Hamburg",
            totalOrders: 3,
            totalSpent: 4375.50,
            lastOrder: "2026-02-25",
            preferences: {
                emailNotifications: true,
                smsNotifications: true,
                inAppNotifications: false
            }
        }
    ];

    const filtered = useMemo(() => {
        if (!search) return mockCustomers;
        return mockCustomers.filter((c) =>
            c.name.toLowerCase().includes(search.toLowerCase()) ||
            c.id.toLowerCase().includes(search.toLowerCase()) ||
            c.email.toLowerCase().includes(search.toLowerCase())
        );
    }, [search]);

    return (
        <AdminLayout>
            <div className="max-w-[1400px] mx-auto px-6 py-6" style={{ background: "hsl(200 40% 5%)" }}>
                <motion.div className="mb-6" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                    <h1 className="text-3xl font-display font-bold text-gradient-hero bg-clip-text text-transparent">Customers</h1>
                    <p className="font-body text-white/60 text-sm mt-2">Manage your pharmacy customer relationships</p>
                </motion.div>

                <motion.div className="relative mb-5 max-w-md" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/25" size={16} />
                    <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name, ID, or email..."
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white font-body text-sm placeholder:text-white/25 outline-none focus:border-primary/40 transition-all" />
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filtered.map((c, i) => (
                        <motion.div key={c.id}
                            className="bg-white/[0.03] border border-white/8 rounded-2xl p-5 hover:border-white/15 transition-all"
                            initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.03 }}
                            whileHover={{ y: -2 }}>
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center text-primary font-bold font-body text-sm">
                                    {c.name.charAt(0)}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="font-body text-white text-sm font-medium">{c.name}</p>
                                    <p className="font-body text-white/30 text-[10px]">{c.id} · {c.gender === "M" ? "Male" : "Female"}, {c.age}</p>
                                </div>
                            </div>

                            <div className="flex flex-col gap-2 mb-4">
                                <div className="flex items-center gap-2 text-xs font-body text-white/40">
                                    <Mail size={12} /><span className="truncate">{c.email}</span>
                                </div>
                                <div className="flex items-center gap-2 text-xs font-body text-white/40">
                                    <Phone size={12} /><span>{c.phone}</span>
                                </div>
                                <div className="flex items-center gap-2 text-xs font-body text-white/40">
                                    <MapPin size={12} /><span className="truncate">{c.address}</span>
                                </div>
                            </div>

                            <div className="flex items-center justify-between pt-3 border-t border-white/5">
                                <div className="flex items-center gap-1.5 text-xs font-body text-white/30">
                                    <ShoppingBag size={12} /><span>{c.totalOrders} orders</span>
                                </div>
                                <span className="text-xs font-body text-primary font-medium">€{c.totalSpent.toFixed(2)}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </AdminLayout>
    );
};

export default Customers;
