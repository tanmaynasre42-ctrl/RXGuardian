import { motion, AnimatePresence } from "framer-motion";
import { 
    Search, 
    Filter, 
    ArrowUpDown, 
    ArrowUp, 
    ArrowDown, 
    Eye, 
    Edit3, 
    Package, 
    ChevronLeft, 
    ChevronRight, 
    CheckCircle, 
    AlertTriangle, 
    XCircle, 
    RefreshCw,
    Check,
    X,
} from "lucide-react";
import { useState, useMemo } from "react";
import AdminLayout from "@/components/AdminLayout";
import type { Order } from "@/data/types";

const statusColors: Record<string, string> = {
    Pending: "bg-yellow-500/15 text-yellow-400",
    Approved: "bg-blue-500/15 text-blue-400",
    Ready: "bg-primary/15 text-primary",
    Completed: "bg-green-500/15 text-green-400",
    Rejected: "bg-red-500/15 text-red-400",
    Backordered: "bg-orange-500/15 text-orange-400",
};

const Orders = () => {
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [sortKey, setSortKey] = useState<string>("createdAt");
    const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
    const [page, setPage] = useState(0);
    const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
    const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
    const perPage = 15;

    // Mock data only
    const mockOrders: Order[] = [];
    const orders = mockOrders;
    const totalPages = Math.ceil(orders.length / perPage);
    const isLoading = false;
    const error = null;
    const refetch = () => {};

    const filtered = useMemo(() => {
        let data = [...orders];
        if (search) data = data.filter((o) =>
            o.orderId.toLowerCase().includes(search.toLowerCase()) ||
            o.customerName.toLowerCase().includes(search.toLowerCase()) ||
            o.medicationName.toLowerCase().includes(search.toLowerCase())
        );
        if (statusFilter !== "all") data = data.filter((o) => o.status === statusFilter);
        data.sort((a: any, b: any) => {
            const av = a[sortKey], bv = b[sortKey];
            if (typeof av === "number" && typeof bv === "number") return sortDir === "asc" ? av - bv : bv - av;
            return sortDir === "asc" ? String(av).localeCompare(String(bv)) : String(bv).localeCompare(String(av));
        });
        return data;
    }, [orders, search, statusFilter, sortKey, sortDir]);

    const paged = filtered.slice(page * perPage, (page + 1) * perPage);

    const toggleSort = (key: string) => {
        if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
        else { setSortKey(key); setSortDir("asc"); }
        setPage(0);
    };

    const toggleSelect = (id: string) => {
        setSelectedIds((prev) => {
            const next = new Set(prev);
            next.has(id) ? next.delete(id) : next.add(id);
            return next;
        });
    };

    const toggleAll = () => {
        if (selectedIds.size === paged.length) setSelectedIds(new Set());
        else setSelectedIds(new Set(paged.map((o) => o.orderId)));
    };

    const SortIcon = ({ col }: { col: string }) =>
        sortKey === col ? (sortDir === "asc" ? <ArrowUp size={12} /> : <ArrowDown size={12} />) : <ArrowUpDown size={12} className="text-white/15" />;

    const statusSteps = ["Pending", "Approved", "Ready", "Completed"];

    return (
        <AdminLayout>
            <div className="max-w-[1400px] mx-auto px-6 py-6" style={{ background: "hsl(200 40% 5%)" }}>
                {/* Header */}
                <motion.div className="flex items-center justify-between mb-6" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                    <div>
                        <h1 className="text-2xl font-display font-bold text-white">Orders Management</h1>
                        <p className="font-body text-white/40 text-sm mt-1">
    {isLoading ? "Loading..." : `${orders.length} total orders`}
</p>
                    </div>
                    {selectedIds.size > 0 && (
                        <div className="flex gap-2">
                            <button className="px-4 py-2 rounded-xl text-xs font-body font-medium bg-green-500/15 text-green-400 hover:bg-green-500/25 transition-all">
                                <Check size={14} className="inline mr-1" />Approve ({selectedIds.size})
                            </button>
                            <button className="px-4 py-2 rounded-xl text-xs font-body font-medium bg-red-500/15 text-red-400 hover:bg-red-500/25 transition-all">
                                <X size={14} className="inline mr-1" />Reject ({selectedIds.size})
                            </button>
                        </div>
                    )}
                </motion.div>

                {/* Filters */}
                <motion.div className="flex flex-wrap gap-3 mb-5" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
                    <div className="relative flex-1 min-w-[240px]">
                        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/25" size={16} />
                        <input value={search} onChange={(e) => { setSearch(e.target.value); setPage(0); }}
                            placeholder="Search orders, customers, medications..."
                            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white font-body text-sm placeholder:text-white/25 outline-none focus:border-primary/40 transition-all" />
                    </div>
                    <div className="flex gap-2 flex-wrap">
                        {["all", "Pending", "Approved", "Ready", "Completed", "Rejected"].map((s) => (
                            <button key={s} onClick={() => { setStatusFilter(s); setPage(0); }}
                                className={`px-3 py-2.5 rounded-xl text-xs font-body font-medium border transition-all ${statusFilter === s ? "bg-primary/15 border-primary/30 text-primary" : "bg-white/5 border-white/10 text-white/40 hover:text-white/60"
                                    }`}>
                                {s === "all" ? "All" : s}
                            </button>
                        ))}
                    </div>
                </motion.div>

                {/* Table */}
                <motion.div className="bg-white/[0.02] border border-white/8 rounded-2xl overflow-hidden"
                    initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="border-b border-white/5 bg-white/[0.02]">
                                    <th className="px-4 py-3 w-10">
                                        <input type="checkbox" checked={selectedIds.size === paged.length && paged.length > 0}
                                            onChange={toggleAll} className="rounded accent-primary" />
                                    </th>
                                    {[
                                        { key: "orderId", label: "Order ID" },
                                        { key: "customerName", label: "Customer" },
                                        { key: "medicationName", label: "Medication" },
                                        { key: "quantity", label: "Qty" },
                                        { key: "totalPrice", label: "Total" },
                                        { key: "status", label: "Status" },
                                        { key: "createdAt", label: "Date" },
                                    ].map((col) => (
                                        <th key={col.key} onClick={() => toggleSort(col.key)}
                                            className="px-4 py-3 text-xs font-body font-medium text-white/40 cursor-pointer hover:text-white/60 transition-colors select-none">
                                            <div className="flex items-center gap-1.5">{col.label}<SortIcon col={col.key} /></div>
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {paged.map((order, i) => (
                                    <motion.tr key={order.orderId}
                                        className="border-b border-white/[0.03] hover:bg-white/[0.03] cursor-pointer transition-colors"
                                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.02 }}
                                    >
                                        <td className="px-4 py-3">
                                            <input type="checkbox" checked={selectedIds.has(order.orderId)}
                                                onChange={() => toggleSelect(order.orderId)} className="rounded accent-primary" />
                                        </td>
                                        <td className="px-4 py-3 text-xs font-body text-primary font-medium cursor-pointer"
                                            onClick={() => setSelectedOrder(order)}>{order.orderId}</td>
                                        <td className="px-4 py-3">
                                            <p className="text-xs font-body text-white/70">{order.customerName}</p>
                                            <p className="text-[10px] font-body text-white/25">{order.customerId}</p>
                                        </td>
                                        <td className="px-4 py-3 text-xs font-body text-white/50 max-w-[200px] truncate">{order.medicationName}</td>
                                        <td className="px-4 py-3 text-xs font-body text-white/50">{order.quantity}</td>
                                        <td className="px-4 py-3 text-xs font-body text-white/50">€{(order.totalPrice || 0).toFixed(2)}</td>
                                        <td className="px-4 py-3">
                                            <span className={`text-[10px] font-body font-medium px-2 py-1 rounded-lg ${statusColors[order.status] || "bg-white/10 text-white/40"}`}>
                                                {order.status}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3 text-[10px] font-body text-white/30">
                                            {new Date(order.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                                        </td>
                                    </motion.tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    <div className="flex items-center justify-between px-4 py-3 border-t border-white/5">
                        <p className="text-xs font-body text-white/30">
                            Showing {page * perPage + 1}–{Math.min((page + 1) * perPage, filtered.length)} of {filtered.length}
                        </p>
                        <div className="flex items-center gap-1">
                            <button onClick={() => setPage(Math.max(0, page - 1))} disabled={page === 0}
                                className="p-2 rounded-lg text-white/30 hover:text-white/60 disabled:opacity-30 transition-all"><ChevronLeft size={16} /></button>
                            {Array.from({ length: totalPages }, (_, i) => (
                                <button key={i} onClick={() => setPage(i)}
                                    className={`w-8 h-8 rounded-lg text-xs font-body transition-all ${page === i ? "bg-primary/20 text-primary" : "text-white/30 hover:bg-white/5"}`}>
                                    {i + 1}
                                </button>
                            ))}
                            <button onClick={() => setPage(Math.min(totalPages - 1, page + 1))} disabled={page >= totalPages - 1}
                                className="p-2 rounded-lg text-white/30 hover:text-white/60 disabled:opacity-30 transition-all"><ChevronRight size={16} /></button>
                        </div>
                    </div>
                </motion.div>

                {/* ── Order Detail Modal ── */}
                <AnimatePresence>
                    {selectedOrder && (
                        <motion.div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm px-4"
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedOrder(null)}>
                            <motion.div className="w-full max-w-lg bg-[hsl(200_35%_10%)] border border-white/10 rounded-2xl p-6 shadow-2xl"
                                initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }}
                                onClick={(e) => e.stopPropagation()}>
                                <div className="flex items-center justify-between mb-4">
                                    <h2 className="text-lg font-display font-bold text-white">{selectedOrder.orderId}</h2>
                                    <span className={`text-xs font-body font-medium px-3 py-1 rounded-lg ${statusColors[selectedOrder.status]}`}>
                                        {selectedOrder.status}
                                    </span>
                                </div>

                                {/* Status Timeline */}
                                <div className="flex items-center gap-1 mb-5">
                                    {statusSteps.map((step, i) => {
                                        const idx = statusSteps.indexOf(selectedOrder.status);
                                        const active = i <= idx;
                                        return (
                                            <div key={step} className="flex items-center gap-1 flex-1">
                                                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0 ${active ? "bg-primary text-white" : "bg-white/5 text-white/20"}`}>
                                                    {i < idx ? <Check size={10} /> : i + 1}
                                                </div>
                                                {i < statusSteps.length - 1 && <div className={`flex-1 h-0.5 rounded ${active && i < idx ? "bg-primary" : "bg-white/5"}`} />}
                                            </div>
                                        );
                                    })}
                                </div>

                                <div className="grid grid-cols-2 gap-3 mb-4">
                                    {[
                                        { label: "Customer", value: selectedOrder.customerName },
                                        { label: "Patient ID", value: selectedOrder.customerId },
                                        { label: "Medication", value: selectedOrder.medicationName },
                                        { label: "Quantity", value: String(selectedOrder.quantity) },
                                        { label: "Total Price", value: `€${(selectedOrder.totalPrice || 0).toFixed(2)}` },
                                        { label: "Dosage", value: selectedOrder.dosageFrequency },
                                        { label: "Pickup Date", value: selectedOrder.estimatedPickup },
                                        { label: "Prescription", value: selectedOrder.prescriptionRequired ? "Required" : "OTC" },
                                    ].map((item) => (
                                        <div key={item.label} className="bg-white/[0.03] rounded-xl p-3">
                                            <p className="text-[10px] font-body text-white/30">{item.label}</p>
                                            <p className="text-xs font-body text-white/70 font-medium mt-0.5 truncate">{item.value}</p>
                                        </div>
                                    ))}
                                </div>

                                {selectedOrder.status === "Pending" && (
                                    <div className="flex gap-2 mb-4">
                                        <button className="flex-1 py-2.5 rounded-xl bg-green-500/15 text-green-400 text-sm font-body font-medium hover:bg-green-500/25 transition-all flex items-center justify-center gap-1">
                                            <Check size={14} /> Approve
                                        </button>
                                        <button className="flex-1 py-2.5 rounded-xl bg-red-500/15 text-red-400 text-sm font-body font-medium hover:bg-red-500/25 transition-all flex items-center justify-center gap-1">
                                            <X size={14} /> Reject
                                        </button>
                                    </div>
                                )}

                                <button onClick={() => setSelectedOrder(null)}
                                    className="w-full py-2.5 rounded-xl bg-white/5 text-white/40 text-sm font-body hover:bg-white/10 transition-all">Close</button>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </AdminLayout>
    );
};

export default Orders;
