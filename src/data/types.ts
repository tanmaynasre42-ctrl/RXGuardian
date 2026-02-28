/* ── Shared types for the RXGuardians pharmacy system ── */

export interface Medication {
    id: string;
    productId: number;
    productName: string;
    pzn: string;
    priceRec: number;
    packageSize: string;
    description: string;
    currentStock: number;
    reorderLevel: number;
    suggestedReorderLevel: number;
    status: "In Stock" | "Low" | "Out of Stock";
    lastUpdated: string;
    category: string;
}

export interface Order {
    orderId: string;
    customerId: string;
    customerName: string;
    customerAge: number;
    customerGender: "M" | "F";
    medicationName: string;
    quantity: number;
    totalPrice: number;
    dosageFrequency: string;
    prescriptionRequired: boolean;
    status: "Pending" | "Approved" | "Ready" | "Completed" | "Rejected" | "Backordered";
    fulfillmentMethod: "Auto-Fulfilled" | "Staff-Approved" | "Backorder";
    estimatedPickup: string;
    createdAt: string;
    updatedAt: string;
    staffNotes: string;
}

export interface Customer {
    id: string;
    name: string;
    age: number;
    gender: "M" | "F";
    email: string;
    phone: string;
    address: string;
    totalOrders: number;
    totalSpent: number;
    lastOrder: string;
    preferences: {
        emailNotifications: boolean;
        smsNotifications: boolean;
        inAppNotifications: boolean;
    };
}

export interface SyncLog {
    id: string;
    timestamp: string;
    rowsProcessed: number;
    rowsInserted: number;
    rowsUpdated: number;
    rowsDeleted: number;
    errors: string[];
    status: "Success" | "Failed";
}

export interface Notification {
    id: string;
    customerId: string;
    type: "Order" | "Refill" | "Backorder" | "System";
    message: string;
    read: boolean;
    channels: ("email" | "sms" | "in_app")[];
    sentAt: string;
}

export interface ChatMessage {
    id: string;
    from: "user" | "ai";
    text: string;
    timestamp: string;
}

export interface DashboardStats {
    totalOrders: number;
    pendingOrders: number;
    completedOrders: number;
    totalRevenue: number;
    totalCustomers: number;
    lowStockMedications: number;
    outOfStockMedications: number;
    todayOrders: number;
    weekOrders: number;
    monthOrders: number;
}
