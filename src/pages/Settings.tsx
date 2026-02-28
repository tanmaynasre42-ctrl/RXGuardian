import { motion } from "framer-motion";
import { Save, RefreshCw, Database, Server, Cloud, Bell, Shield, Palette, Globe, User, Mail, Phone } from "lucide-react";
import { useState, useEffect } from "react";
import AdminLayout from "@/components/AdminLayout";
import { useAuth } from "@/contexts/AuthContext";

const Settings = () => {
    const { profile } = useAuth();
    const [saving, setSaving] = useState(false);
    const [activeTab, setActiveTab] = useState("general");

    // Settings state
    const [settings, setSettings] = useState({
        pharmacy: {
            name: "HackFusion Pharmacy",
            email: "contact@hackfusion.com",
            phone: "+49 123 4567890",
            address: "123 Pharmacy St, Medical City, MC 12345",
            currency: "INR",
            language: "en"
        },
        notifications: {
            emailNotifications: true,
            smsNotifications: false,
            lowStockAlerts: true,
            orderUpdates: true,
            systemAlerts: true
        },
        sync: {
            autoSync: true,
            syncInterval: 30,
            googleSheetsEnabled: true,
            backupEnabled: true
        },
        security: {
            twoFactorAuth: false,
            sessionTimeout: 60,
            ipWhitelist: "",
            auditLogging: true
        }
    });

    const handleSave = async () => {
        setSaving(true);
        try {
            // Simulate saving settings
            await new Promise(resolve => setTimeout(resolve, 1500));
            // In real app, this would call the API
            console.log("Settings saved:", settings);
        } finally {
            setSaving(false);
        }
    };

    const tabs = [
        { id: "general", label: "General", icon: Globe },
        { id: "pharmacy", label: "Pharmacy", icon: Database },
        { id: "notifications", label: "Notifications", icon: Bell },
        { id: "sync", label: "Sync", icon: Cloud },
        { id: "security", label: "Security", icon: Shield }
    ];

    return (
        <AdminLayout>
            <div className="max-w-[1200px] mx-auto px-6 py-6">
                <motion.div className="mb-6" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                    <h1 className="text-3xl font-display font-bold text-gradient-hero bg-clip-text text-transparent">Settings</h1>
                    <p className="font-body text-white/60 text-sm mt-2">Manage your pharmacy system configuration</p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                    {/* Sidebar */}
                    <motion.div className="lg:col-span-1" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
                        <div className="bg-white/[0.03] border border-white/8 rounded-2xl p-4">
                            {tabs.map((tab) => {
                                const Icon = tab.icon;
                                return (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-body font-medium transition-all mb-2 ${
                                            activeTab === tab.id
                                                ? "bg-primary/15 text-primary"
                                                : "text-white/60 hover:text-white hover:bg-white/5"
                                        }`}
                                    >
                                        <Icon size={16} />
                                        {tab.label}
                                    </button>
                                );
                            })}
                        </div>
                    </motion.div>

                    {/* Content */}
                    <motion.div className="lg:col-span-3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                        <div className="bg-white/[0.03] border border-white/8 rounded-2xl p-6">
                            {/* General Settings */}
                            {activeTab === "general" && (
                                <div>
                                    <h2 className="font-display font-bold text-white text-lg mb-6">General Settings</h2>
                                    
                                    <div className="space-y-6">
                                        <div>
                                            <label className="block text-sm font-body font-medium text-white/70 mb-2">System Language</label>
                                            <select 
                                                value={settings.pharmacy.language}
                                                onChange={(e) => setSettings(prev => ({
                                                    ...prev,
                                                    pharmacy: { ...prev.pharmacy, language: e.target.value }
                                                }))}
                                                className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white font-body text-sm outline-none focus:border-primary/40 transition-all"
                                            >
                                                <option value="en">English</option>
                                                <option value="de">German</option>
                                                <option value="hi">Hindi</option>
                                            </select>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-body font-medium text-white/70 mb-2">Default Currency</label>
                                            <select 
                                                value={settings.pharmacy.currency}
                                                onChange={(e) => setSettings(prev => ({
                                                    ...prev,
                                                    pharmacy: { ...prev.pharmacy, currency: e.target.value }
                                                }))}
                                                className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white font-body text-sm outline-none focus:border-primary/40 transition-all"
                                            >
                                                <option value="INR">Indian Rupee (₹)</option>
                                                <option value="EUR">Euro (€)</option>
                                                <option value="USD">US Dollar ($)</option>
                                            </select>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-body font-medium text-white/70 mb-2">Timezone</label>
                                            <select className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white font-body text-sm outline-none focus:border-primary/40 transition-all">
                                                <option value="UTC">UTC</option>
                                                <option value="Asia/Kolkata">Asia/Kolkata (IST)</option>
                                                <option value="Europe/Berlin">Europe/Berlin (CET)</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Pharmacy Settings */}
                            {activeTab === "pharmacy" && (
                                <div>
                                    <h2 className="font-display font-bold text-white text-lg mb-6">Pharmacy Information</h2>
                                    
                                    <div className="space-y-6">
                                        <div>
                                            <label className="block text-sm font-body font-medium text-white/70 mb-2">Pharmacy Name</label>
                                            <input 
                                                type="text"
                                                value={settings.pharmacy.name}
                                                onChange={(e) => setSettings(prev => ({
                                                    ...prev,
                                                    pharmacy: { ...prev.pharmacy, name: e.target.value }
                                                }))}
                                                className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white font-body text-sm outline-none focus:border-primary/40 transition-all"
                                            />
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-body font-medium text-white/70 mb-2">Email</label>
                                                <input 
                                                    type="email"
                                                    value={settings.pharmacy.email}
                                                    onChange={(e) => setSettings(prev => ({
                                                        ...prev,
                                                        pharmacy: { ...prev.pharmacy, email: e.target.value }
                                                    }))}
                                                    className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white font-body text-sm outline-none focus:border-primary/40 transition-all"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-body font-medium text-white/70 mb-2">Phone</label>
                                                <input 
                                                    type="tel"
                                                    value={settings.pharmacy.phone}
                                                    onChange={(e) => setSettings(prev => ({
                                                        ...prev,
                                                        pharmacy: { ...prev.pharmacy, phone: e.target.value }
                                                    }))}
                                                    className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white font-body text-sm outline-none focus:border-primary/40 transition-all"
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-body font-medium text-white/70 mb-2">Address</label>
                                            <textarea 
                                                value={settings.pharmacy.address}
                                                onChange={(e) => setSettings(prev => ({
                                                    ...prev,
                                                    pharmacy: { ...prev.pharmacy, address: e.target.value }
                                                }))}
                                                rows={3}
                                                className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white font-body text-sm outline-none focus:border-primary/40 transition-all resize-none"
                                            />
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Notification Settings */}
                            {activeTab === "notifications" && (
                                <div>
                                    <h2 className="font-display font-bold text-white text-lg mb-6">Notification Preferences</h2>
                                    
                                    <div className="space-y-4">
                                        {Object.entries(settings.notifications).map(([key, value]) => (
                                            <div key={key} className="flex items-center justify-between">
                                                <div>
                                                    <p className="text-sm font-body font-medium text-white capitalize">
                                                        {key.replace(/([A-Z])/g, ' $1').trim()}
                                                    </p>
                                                    <p className="text-xs font-body text-white/40">
                                                        {key === 'emailNotifications' && 'Receive email notifications for important events'}
                                                        {key === 'smsNotifications' && 'Receive SMS alerts for urgent updates'}
                                                        {key === 'lowStockAlerts' && 'Get notified when medication stock is low'}
                                                        {key === 'orderUpdates' && 'Receive updates about order status changes'}
                                                        {key === 'systemAlerts' && 'Get notified about system maintenance and issues'}
                                                    </p>
                                                </div>
                                                <button
                                                    onClick={() => setSettings(prev => ({
                                                        ...prev,
                                                        notifications: { ...prev.notifications, [key]: !value }
                                                    }))}
                                                    className={`relative w-12 h-6 rounded-full transition-colors ${
                                                        value ? 'bg-primary' : 'bg-white/10'
                                                    }`}
                                                >
                                                    <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                                                        value ? 'translate-x-6' : 'translate-x-0'
                                                    }`} />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Sync Settings */}
                            {activeTab === "sync" && (
                                <div>
                                    <h2 className="font-display font-bold text-white text-lg mb-6">Sync Configuration</h2>
                                    
                                    <div className="space-y-6">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <p className="text-sm font-body font-medium text-white">Auto Sync</p>
                                                <p className="text-xs font-body text-white/40">Automatically sync data with external systems</p>
                                            </div>
                                            <button
                                                onClick={() => setSettings(prev => ({
                                                    ...prev,
                                                    sync: { ...prev.sync, autoSync: !prev.sync.autoSync }
                                                }))}
                                                className={`relative w-12 h-6 rounded-full transition-colors ${
                                                    settings.sync.autoSync ? 'bg-primary' : 'bg-white/10'
                                                }`}
                                            >
                                                <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                                                    settings.sync.autoSync ? 'translate-x-6' : 'translate-x-0'
                                                }`} />
                                            </button>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-body font-medium text-white/70 mb-2">Sync Interval (minutes)</label>
                                            <input 
                                                type="number"
                                                value={settings.sync.syncInterval}
                                                onChange={(e) => setSettings(prev => ({
                                                    ...prev,
                                                    sync: { ...prev.sync, syncInterval: parseInt(e.target.value) }
                                                }))}
                                                min="1"
                                                max="1440"
                                                className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white font-body text-sm outline-none focus:border-primary/40 transition-all"
                                            />
                                        </div>

                                        <div className="space-y-4">
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <p className="text-sm font-body font-medium text-white">Google Sheets Integration</p>
                                                    <p className="text-xs font-body text-white/40">Sync inventory data with Google Sheets</p>
                                                </div>
                                                <button
                                                    onClick={() => setSettings(prev => ({
                                                        ...prev,
                                                        sync: { ...prev.sync, googleSheetsEnabled: !prev.sync.googleSheetsEnabled }
                                                    }))}
                                                    className={`relative w-12 h-6 rounded-full transition-colors ${
                                                        settings.sync.googleSheetsEnabled ? 'bg-primary' : 'bg-white/10'
                                                    }`}
                                                >
                                                    <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                                                        settings.sync.googleSheetsEnabled ? 'translate-x-6' : 'translate-x-0'
                                                    }`} />
                                                </button>
                                            </div>

                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <p className="text-sm font-body font-medium text-white">Automatic Backups</p>
                                                    <p className="text-xs font-body text-white/40">Create automatic backups of your data</p>
                                                </div>
                                                <button
                                                    onClick={() => setSettings(prev => ({
                                                        ...prev,
                                                        sync: { ...prev.sync, backupEnabled: !prev.sync.backupEnabled }
                                                    }))}
                                                    className={`relative w-12 h-6 rounded-full transition-colors ${
                                                        settings.sync.backupEnabled ? 'bg-primary' : 'bg-white/10'
                                                    }`}
                                                >
                                                    <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                                                        settings.sync.backupEnabled ? 'translate-x-6' : 'translate-x-0'
                                                    }`} />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Security Settings */}
                            {activeTab === "security" && (
                                <div>
                                    <h2 className="font-display font-bold text-white text-lg mb-6">Security Configuration</h2>
                                    
                                    <div className="space-y-6">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <p className="text-sm font-body font-medium text-white">Two-Factor Authentication</p>
                                                <p className="text-xs font-body text-white/40">Add an extra layer of security to your account</p>
                                            </div>
                                            <button
                                                onClick={() => setSettings(prev => ({
                                                    ...prev,
                                                    security: { ...prev.security, twoFactorAuth: !prev.security.twoFactorAuth }
                                                }))}
                                                className={`relative w-12 h-6 rounded-full transition-colors ${
                                                    settings.security.twoFactorAuth ? 'bg-primary' : 'bg-white/10'
                                                }`}
                                            >
                                                <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                                                    settings.security.twoFactorAuth ? 'translate-x-6' : 'translate-x-0'
                                                }`} />
                                            </button>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-body font-medium text-white/70 mb-2">Session Timeout (minutes)</label>
                                            <input 
                                                type="number"
                                                value={settings.security.sessionTimeout}
                                                onChange={(e) => setSettings(prev => ({
                                                    ...prev,
                                                    security: { ...prev.security, sessionTimeout: parseInt(e.target.value) }
                                                }))}
                                                min="5"
                                                max="480"
                                                className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white font-body text-sm outline-none focus:border-primary/40 transition-all"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-body font-medium text-white/70 mb-2">IP Whitelist (optional)</label>
                                            <textarea 
                                                value={settings.security.ipWhitelist}
                                                onChange={(e) => setSettings(prev => ({
                                                    ...prev,
                                                    security: { ...prev.security, ipWhitelist: e.target.value }
                                                }))}
                                                placeholder="Enter IP addresses, one per line"
                                                rows={3}
                                                className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white font-body text-sm outline-none focus:border-primary/40 transition-all resize-none"
                                            />
                                        </div>

                                        <div className="flex items-center justify-between">
                                            <div>
                                                <p className="text-sm font-body font-medium text-white">Audit Logging</p>
                                                <p className="text-xs font-body text-white/40">Log all system activities for security monitoring</p>
                                            </div>
                                            <button
                                                onClick={() => setSettings(prev => ({
                                                    ...prev,
                                                    security: { ...prev.security, auditLogging: !prev.security.auditLogging }
                                                }))}
                                                className={`relative w-12 h-6 rounded-full transition-colors ${
                                                    settings.security.auditLogging ? 'bg-primary' : 'bg-white/10'
                                                }`}
                                            >
                                                <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                                                    settings.security.auditLogging ? 'translate-x-6' : 'translate-x-0'
                                                }`} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Save Button */}
                            <div className="mt-8 pt-6 border-t border-white/5">
                                <motion.button
                                    onClick={handleSave}
                                    disabled={saving}
                                    className="px-6 py-3 rounded-xl text-sm font-body font-medium bg-primary text-white hover:bg-primary/90 transition-all flex items-center gap-2 disabled:opacity-50"
                                    whileTap={{ scale: 0.97 }}
                                >
                                    <Save size={16} />
                                    {saving ? "Saving..." : "Save Changes"}
                                </motion.button>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </AdminLayout>
    );
};

export default Settings;
