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
    AlertTriangle,
    CheckCircle,
    XCircle,
    RefreshCw,
    TrendingUp,
    TrendingDown,
    Download,
    Upload,
    Plus,
} from "lucide-react";
import { useState, useMemo, useEffect } from "react";
import AdminLayout from "@/components/AdminLayout";
import { mockMedications } from "@/data/mockProducts";
import type { Medication } from "@/data/types";

/* ── Inventory Management Page ── */
const Inventory = () => {
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState<string>("all");
    const [sortKey, setSortKey] = useState<keyof Medication>("productName");
    const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
    const [page, setPage] = useState(0);
    const [selectedMed, setSelectedMed] = useState<Medication | null>(null);
    const [showAddModal, setShowAddModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [selectedItems, setSelectedItems] = useState<Set<string>>(new Set());
    const perPage = 15;

    // Use mock data only
    const medications = mockMedications;
    const totalPages = Math.ceil(medications.length / perPage);
    const isLoading = false;
    const error = null;
    const refetch = () => {};

    // Enhanced filtering and search
    const filtered = useMemo(() => {
        let data = [...medications];
        
        // Search functionality
        if (search) {
            data = data.filter((m) =>
                m.productName.toLowerCase().includes(search.toLowerCase()) ||
                m.pzn.includes(search) ||
                m.id.toLowerCase().includes(search.toLowerCase()) ||
                m.category?.toLowerCase().includes(search.toLowerCase())
            );
        }
        
        // Status filter
        if (statusFilter !== "all") {
            data = data.filter((m) => m.status === statusFilter);
        }
        
        // Sorting
        data.sort((a, b) => {
            let aValue = a[sortKey];
            let bValue = b[sortKey];
            
            if (typeof aValue === "number" && typeof bValue === "number") {
                return sortDir === "asc" ? aValue - bValue : bValue - aValue;
            }
            
            // Handle string comparison
            aValue = String(aValue || "").toLowerCase();
            bValue = String(bValue || "").toLowerCase();
            return sortDir === "asc" ? aValue.localeCompare(bValue) : bValue.localeCompare(aValue);
        });
        
        return data;
    }, [medications, search, statusFilter, sortKey, sortDir]);

    const paged = filtered.slice(page * perPage, (page + 1) * perPage);

    // Enhanced handlers
    const handleSelectAll = () => {
        if (selectedItems.size === paged.length) {
            setSelectedItems(new Set());
        } else {
            setSelectedItems(new Set(paged.map(med => med.id)));
        }
    };

    const handleBulkUpdate = async (updates: { currentStock: number; status: string }) => {
        // Mock bulk update - would call API in real implementation
        console.log("Bulk update:", updates, selectedItems);
        setSelectedItems(new Set());
    };

    const handleExportData = () => {
        const csvContent = [
            ["Product Name", "PZN", "Price (₹)", "Stock", "Status", "Category", "Last Updated"],
            ...medications.map(med => [
                med.productName,
                med.pzn,
                med.priceRec.toFixed(2),
                med.currentStock.toString(),
                med.status,
                med.category || "N/A",
                new Date(med.lastUpdated).toLocaleDateString()
            ])
        ].map(row => row.join(",")).join("\n");

        const blob = new Blob([csvContent], { type: "text/csv" });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `inventory_${new Date().toISOString().split('T')[0]}.csv`;
        a.click();
        window.URL.revokeObjectURL(url);
    };

    const toggleSort = (key: keyof Medication) => {
        if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
        else { setSortKey(key); setSortDir("asc"); }
        setPage(0);
    };

    const StatTile = ({ icon: Icon, label, value, color, trend }: {
        icon: any; label: string; value: string; color: string; trend?: "up" | "down" | "neutral";
    }) => (
        <motion.div
            className="bg-white/[0.03] border border-white/8 rounded-2xl p-5"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        >
            <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center`}>
                        <Icon size={20} />
                    </div>
                    <div>
                        <p className="text-2xl font-display font-bold text-white">{value}</p>
                        <p className="text-xs font-body text-white/40">{label}</p>
                    </div>
                </div>
                {trend && (
                    <div className={`flex items-center gap-1 text-xs ${
                        trend === "up" ? "text-green-400" : trend === "down" ? "text-red-400" : "text-white/40"
                    }`}>
                        {trend === "up" && <TrendingUp size={12} />}
                        {trend === "down" && <TrendingDown size={12} />}
                        <span>{trend === "up" ? "+12%" : trend === "down" ? "-8%" : "0%"}</span>
                    </div>
                )}
            </div>
        </motion.div>
    );

    const SortIcon = ({ col }: { col: keyof Medication }) =>
        sortKey === col ? (sortDir === "asc" ? <ArrowUp size={12} /> : <ArrowDown size={12} />) : <ArrowUpDown size={12} className="text-white/15" />;

    const statusBadge = (s: string) => {
        const cls = s === "In Stock" ? "bg-green-500/15 text-green-400" : s === "Low" ? "bg-yellow-500/15 text-yellow-400" : "bg-red-500/15 text-red-400";
        const Icon = s === "In Stock" ? CheckCircle : s === "Low" ? AlertTriangle : XCircle;
        return (
            <span className={`inline-flex items-center gap-1 text-[10px] font-body font-medium px-2 py-1 rounded-lg ${cls}`}>
                <Icon size={10} />{s}
            </span>
        );
    };

    return (
        <AdminLayout>
            <div className="max-w-[1400px] mx-auto px-6 py-6" style={{ background: "hsl(200 40% 5%)" }}>
                {/* Header */}
                <motion.div className="flex items-center justify-between mb-6" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                    <div>
                        <h1 className="text-2xl font-display font-bold text-white">Inventory Management</h1>
                        <p className="font-body text-white/40 text-sm mt-1">
                            {isLoading ? "Loading..." : `${medications.length} medications · Real-time synced`}
                        </p>
                    </div>
                    <div className="flex items-center gap-3">
                        {isLoading && <RefreshCw className="animate-spin text-white/40" size={16} />}
                        <span className="text-xs font-body text-white/20">{filtered.length} results</span>
                        
                        {/* Bulk Actions */}
                        {selectedItems.size > 0 && (
                            <div className="flex gap-2">
                                <button
                                    onClick={handleSelectAll}
                                    className="px-3 py-2 rounded-xl text-xs font-body font-medium bg-blue-500/15 text-blue-400 hover:bg-blue-500/25 transition-all"
                                >
                                    {selectedItems.size === filtered.length ? "Deselect All" : `Select All (${filtered.length})`}
                                </button>
                                <button
                                    onClick={() => setShowAddModal(true)}
                                    className="px-3 py-2 rounded-xl text-xs font-body font-medium bg-primary/15 text-primary hover:bg-primary/25 transition-all flex items-center gap-1"
                                >
                                    <Plus size={12} /> Add Medication
                                </button>
                                <button
                                    onClick={handleExportData}
                                    className="px-3 py-2 rounded-xl text-xs font-body font-medium bg-green-500/15 text-green-400 hover:bg-green-500/25 transition-all flex items-center gap-1"
                                >
                                    <Download size={12} /> Export CSV
                                </button>
                            </div>
                        )}
                    </div>
                </motion.div>

                {/* Error State */}
                {error && (
                    <motion.div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4 mb-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                        <p className="text-red-400 text-sm">Error loading medications: {error.message}</p>
                        <button 
                            onClick={() => refetch()} 
                            className="mt-2 text-red-400 hover:text-red-300 text-sm underline"
                        >
                            Retry
                        </button>
                    </motion.div>
                )}

                {/* Search + Filters */}
                <motion.div className="flex flex-wrap gap-3 mb-5" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
                    <div className="relative flex-1 min-w-[240px]">
                        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/25" size={16} />
                        <input
                            value={search} onChange={(e) => { setSearch(e.target.value); setPage(0); }}
                            placeholder="Search by name, PZN, or ID..."
                            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white font-body text-sm placeholder:text-white/25 outline-none focus:border-primary/40 transition-all"
                        />
                    </div>
                    <div className="flex gap-2">
                        {["all", "In Stock", "Low", "Out of Stock"].map((s) => (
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
                                    {[
                                        { key: "productName", label: "Product Name", w: "35%" },
                                        { key: "pzn", label: "PZN", w: "10%" },
                                        { key: "currentStock", label: "Stock", w: "10%" },
                                        { key: "reorderLevel", label: "Reorder Level", w: "12%" },
                                        { key: "status", label: "Status", w: "12%" },
                                        { key: "priceRec", label: "Price", w: "8%" },
                                        { key: "lastUpdated", label: "Last Updated", w: "13%" },
                                    ].map((col) => (
                                        <th key={col.key}
                                            onClick={() => toggleSort(col.key as keyof Medication)}
                                            className="px-4 py-3 text-xs font-body font-medium text-white/40 cursor-pointer hover:text-white/60 transition-colors select-none"
                                            style={{ width: col.w }}>
                                            <div className="flex items-center gap-1.5">
                                                {col.label}
                                                <SortIcon col={col.key as keyof Medication} />
                                            </div>
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                <AnimatePresence mode="popLayout">
                                    {paged.map((med, i) => (
                                        <motion.tr key={med.id}
                                            className="border-b border-white/[0.03] hover:bg-white/[0.03] cursor-pointer transition-colors group"
                                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                                            transition={{ delay: i * 0.02 }}
                                            onClick={() => setSelectedMed(med)}
                                        >
                                            <td className="px-4 py-3">
                                                <div>
                                                    <p className="text-sm font-body text-white/80 group-hover:text-white transition-colors">{med.productName}</p>
                                                    <p className="text-[10px] font-body text-white/25 mt-0.5">{med.category} · {med.packageSize}</p>
                                                </div>
                                            </td>
                                            <td className="px-4 py-3 text-xs font-body text-white/50 font-mono">{med.pzn}</td>
                                            <td className="px-4 py-3 text-sm font-body font-medium text-white/70">{med.currentStock}</td>
                                            <td className="px-4 py-3 text-xs font-body text-white/40">{med.reorderLevel}</td>
                                            <td className="px-4 py-3">{statusBadge(med.status)}</td>
                                            <td className="px-4 py-3 text-xs font-body text-white/50">₹{med.priceRec.toFixed(2)}</td>
                                            <td className="px-4 py-3 text-[10px] font-body text-white/30">
                                                {new Date(med.lastUpdated).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                                            </td>
                                        </motion.tr>
                                    ))}
                                </AnimatePresence>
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
                                className="p-2 rounded-lg text-white/30 hover:text-white/60 hover:bg-white/5 disabled:opacity-30 transition-all"><ChevronLeft size={16} /></button>
                            {Array.from({ length: totalPages }, (_, i) => (
                                <button key={i} onClick={() => setPage(i)}
                                    className={`w-8 h-8 rounded-lg text-xs font-body transition-all ${page === i ? "bg-primary/20 text-primary" : "text-white/30 hover:bg-white/5"}`}>
                                    {i + 1}
                                </button>
                            ))}
                            <button onClick={() => setPage(Math.min(totalPages - 1, page + 1))} disabled={page >= totalPages - 1}
                                className="p-2 rounded-lg text-white/30 hover:text-white/60 hover:bg-white/5 disabled:opacity-30 transition-all"><ChevronRight size={16} /></button>
                        </div>
                    </div>
                </motion.div>

                {/* ── Detail Modal ── */}
                <AnimatePresence>
                    {selectedMed && (
                        <motion.div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm px-4"
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedMed(null)}>
                            <motion.div className="w-full max-w-lg bg-[hsl(200_35%_10%)] border border-white/10 rounded-2xl p-6 shadow-2xl"
                                initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }}
                                onClick={(e) => e.stopPropagation()}>
                                <div className="flex items-start justify-between mb-4">
                                    <div>
                                        <h2 className="text-lg font-display font-bold text-white">{selectedMed.productName}</h2>
                                        <p className="text-xs font-body text-white/30 mt-1">{selectedMed.category} · PZN: {selectedMed.pzn}</p>
                                    </div>
                                    {statusBadge(selectedMed.status)}
                                </div>

                                <div className="grid grid-cols-2 gap-3 mb-4">
                                    {[
                                        { label: "Product ID", value: selectedMed.id },
                                        { label: "Price", value: `₹${selectedMed.priceRec.toFixed(2)}` },
                                        { label: "Package Size", value: selectedMed.packageSize },
                                        { label: "Current Stock", value: String(selectedMed.currentStock) },
                                        { label: "Reorder Level", value: String(selectedMed.reorderLevel) },
                                        { label: "Suggested Reorder", value: String(selectedMed.suggestedReorderLevel) },
                                    ].map((item) => (
                                        <div key={item.label} className="bg-white/[0.03] rounded-xl p-3">
                                            <p className="text-[10px] font-body text-white/30">{item.label}</p>
                                            <p className="text-sm font-body text-white/70 font-medium mt-0.5">{item.value}</p>
                                        </div>
                                    ))}
                                </div>

                                <div className="bg-white/[0.03] rounded-xl p-3 mb-4">
                                    <p className="text-[10px] font-body text-white/30 mb-1">Description</p>
                                    <p className="text-xs font-body text-white/50 leading-relaxed">{selectedMed.description}</p>
                                </div>

                                {selectedMed.suggestedReorderLevel > selectedMed.reorderLevel && (
                                    <div className="bg-primary/10 border border-primary/20 rounded-xl p-3 mb-4">
                                        <p className="text-xs font-body text-primary">
                                            <strong>AI Suggestion:</strong> Increase reorder level from {selectedMed.reorderLevel} to {selectedMed.suggestedReorderLevel} based on usage trends.
                                        </p>
                                        <div className="flex gap-2 mt-2">
                                            <button className="px-3 py-1.5 rounded-lg bg-primary/20 text-primary text-xs font-body font-medium hover:bg-primary/30 transition-all">Accept</button>
                                            <button className="px-3 py-1.5 rounded-lg bg-white/5 text-white/40 text-xs font-body hover:bg-white/10 transition-all">Dismiss</button>
                                        </div>
                                    </div>
                                )}

                                <button onClick={() => setSelectedMed(null)}
                                    className="w-full py-2.5 rounded-xl bg-white/5 text-white/40 text-sm font-body hover:bg-white/10 transition-all">Close</button>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </AdminLayout>
    );
};

export default Inventory;
