import { motion } from "framer-motion";
import { CheckCircle, AlertTriangle, RefreshCw, Clock, Wifi, WifiOff, Database, Cloud, XCircle } from "lucide-react";
import { useState } from "react";
import AdminLayout from "@/components/AdminLayout";

const SyncStatus = () => {
    const [syncing, setSyncing] = useState(false);
    const refetchHealth = () => {};

    // Mock sync logs for now - can be enhanced with real API
    const mockSyncLogs = [
        {
            id: "sync-001",
            status: "Success",
            timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
            rowsProcessed: 25,
            rowsInserted: 2,
            rowsUpdated: 3,
            errors: []
        },
        {
            id: "sync-002", 
            status: "Success",
            timestamp: new Date(Date.now() - 35 * 60 * 1000).toISOString(),
            rowsProcessed: 25,
            rowsInserted: 0,
            rowsUpdated: 1,
            errors: []
        },
        {
            id: "sync-003",
            status: "Failed",
            timestamp: new Date(Date.now() - 65 * 60 * 1000).toISOString(),
            rowsProcessed: 15,
            rowsInserted: 0,
            rowsUpdated: 0,
            errors: ["Connection timeout", "Rate limit exceeded"]
        }
    ];

    const latestSync = mockSyncLogs[0];
    const errors = mockSyncLogs.filter((l) => l.status === "Failed");

    const handleManualSync = async () => {
        setSyncing(true);
        try {
            // Simulate sync process
            await new Promise(resolve => setTimeout(resolve, 2000));
            await refetchHealth();
        } finally {
            setSyncing(false);
        }
    };

    return (
        <AdminLayout>
            <div className="max-w-[1000px] mx-auto px-6 py-6" style={{ background: "hsl(200 40% 5%)" }}>
                <motion.div className="mb-6" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                    <h1 className="text-3xl font-display font-bold text-gradient-hero bg-clip-text text-transparent">Sync Status</h1>
                    <p className="font-body text-white/60 text-sm mt-2">Google Sheets real-time sync monitoring</p>
                </motion.div>

                {/* Connection Card */}
                <motion.div className="bg-white/[0.03] border border-green-500/20 rounded-2xl p-6 mb-5"
                    initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-xl bg-green-500/15 flex items-center justify-center">
                                <CheckCircle className="text-green-400" size={24} />
                            </div>
                            <div>
                                <h2 className="font-display font-bold text-white text-lg">Connected</h2>
                                <p className="font-body text-white/40 text-xs">Google Sheets · products-export.xlsx</p>
                            </div>
                        </div>
                        <motion.button onClick={handleManualSync}
                            className="px-4 py-2.5 rounded-xl text-sm font-body font-medium bg-primary/15 text-primary hover:bg-primary/25 transition-all flex items-center gap-2"
                            whileTap={{ scale: 0.97 }}>
                            <RefreshCw size={14} className={syncing ? "animate-spin" : ""} />
                            {syncing ? "Syncing..." : "Manual Sync"}
                        </motion.button>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                        <div className="bg-white/[0.03] rounded-xl p-3 text-center">
                            <p className="text-2xl font-display font-bold text-white">{latestSync.rowsProcessed}</p>
                            <p className="text-[10px] font-body text-white/30 mt-1">Rows Processed</p>
                        </div>
                        <div className="bg-white/[0.03] rounded-xl p-3 text-center">
                            <p className="text-2xl font-display font-bold text-green-400">30s</p>
                            <p className="text-[10px] font-body text-white/30 mt-1">Sync Interval</p>
                        </div>
                        <div className="bg-white/[0.03] rounded-xl p-3 text-center">
                            <p className="text-2xl font-display font-bold text-white">{errors.length}</p>
                            <p className="text-[10px] font-body text-white/30 mt-1">Errors (24h)</p>
                        </div>
                    </div>
                </motion.div>

                {/* Sync Log Table */}
                <motion.div className="bg-white/[0.03] border border-white/8 rounded-2xl overflow-hidden"
                    initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                    <div className="px-5 py-4 border-b border-white/5">
                        <h3 className="font-display font-bold text-white text-base">Sync History</h3>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="border-b border-white/5 bg-white/[0.01]">
                                    {["Status", "Timestamp", "Processed", "Inserted", "Updated", "Errors"].map((h) => (
                                        <th key={h} className="px-5 py-3 text-xs font-body font-medium text-white/30">{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {mockSyncLogs.map((log, i) => (
                                    <motion.tr key={log.id} className="border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors"
                                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 + i * 0.02 }}>
                                        <td className="px-5 py-3">
                                            {log.status === "Success" ? (
                                                <span className="inline-flex items-center gap-1 text-[10px] font-body font-medium px-2 py-1 rounded-lg bg-green-500/15 text-green-400">
                                                    <CheckCircle size={10} />Success
                                                </span>
                                            ) : (
                                                <span className="inline-flex items-center gap-1 text-[10px] font-body font-medium px-2 py-1 rounded-lg bg-red-500/15 text-red-400">
                                                    <XCircle size={10} />Failed
                                                </span>
                                            )}
                                        </td>
                                        <td className="px-5 py-3 text-xs font-body text-white/50">
                                            {new Date(log.timestamp).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
                                        </td>
                                        <td className="px-5 py-3 text-xs font-body text-white/50">{log.rowsProcessed}</td>
                                        <td className="px-5 py-3 text-xs font-body text-green-400">{log.rowsInserted || "–"}</td>
                                        <td className="px-5 py-3 text-xs font-body text-primary">{log.rowsUpdated || "–"}</td>
                                        <td className="px-5 py-3 text-xs font-body text-red-400">
                                            {log.errors.length > 0 ? log.errors.join(", ") : "–"}
                                        </td>
                                    </motion.tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </motion.div>
            </div>
        </AdminLayout>
    );
};

export default SyncStatus;
