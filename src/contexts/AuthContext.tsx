import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import {
    onAuthStateChanged,
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    signInWithPopup,
    signOut,
    updateProfile,
    type User,
} from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { auth, db, googleProvider } from "@/lib/firebase";

/* ── Types ── */
export interface UserProfile {
    uid: string;
    name: string;
    email: string;
    role: "patient" | "pharmacist" | "";
    onboarded: boolean;
    createdAt: string;
}

interface AuthContextType {
    user: User | null;
    profile: UserProfile | null;
    loading: boolean;
    signup: (email: string, password: string, name: string, role: "patient" | "pharmacist") => Promise<void>;
    login: (email: string, password: string) => Promise<void>;
    loginWithGoogle: () => Promise<{ isNew: boolean }>;
    logout: () => Promise<void>;
    refreshProfile: () => Promise<void>;
    updateUserProfile: (data: Partial<UserProfile>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

/* ── Provider ── */
export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [profile, setProfile] = useState<UserProfile | null>(null);
    const [loading, setLoading] = useState(true);

    /* Fetch profile from Firestore */
    const fetchProfile = async (u: User): Promise<UserProfile | null> => {
        try {
            const snap = await getDoc(doc(db, "users", u.uid));
            if (snap.exists()) return snap.data() as UserProfile;
        } catch (err) {
            console.error("Error fetching profile:", err);
        }
        return null;
    };

    /* Listen to auth state - Optimized */
    useEffect(() => {
        const unsub = onAuthStateChanged(auth, async (u) => {
            setUser(u);
            if (u) {
                // Fetch profile from Firestore
                const profile = await fetchProfile(u);
                setProfile(profile);
            } else {
                setProfile(null);
            }
            setLoading(false);
        });
        return unsub;
    }, []);

    /* Sign up with email/password - Optimized */
    const signup = async (email: string, password: string, name: string, role: "patient" | "pharmacist") => {
        const cred = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(cred.user, { displayName: name });

        const profileData: UserProfile = {
            uid: cred.user.uid,
            name,
            email,
            role,
            onboarded: false,
            createdAt: new Date().toISOString(),
        };
        
        // Save to Firestore only
        await setDoc(doc(db, "users", cred.user.uid), profileData);
        
        setProfile(profileData);
    };

    /* Sign in with email/password - Optimized */
    const login = async (email: string, password: string) => {
        const cred = await signInWithEmailAndPassword(auth, email, password);
        
        // Fetch profile from Firestore
        const profile = await fetchProfile(cred.user);
        
        if (profile) {
            setProfile(profile);
        }
    };

    /* Sign in with Google - Optimized */
    const loginWithGoogle = async (): Promise<{ isNew: boolean }> => {
        try {
            const cred = await signInWithPopup(auth, googleProvider);
            
            // Fetch profile from Firestore
            const existing = await fetchProfile(cred.user);

            if (existing) {
                setProfile(existing);
                return { isNew: false };
            }

            // New Google user — create profile
            const profileData: UserProfile = {
                uid: cred.user.uid,
                name: cred.user.displayName || "User",
                email: cred.user.email || "",
                role: "patient", // Default role for new users
                onboarded: false,
                createdAt: new Date().toISOString(),
            };
            
            // Save to Firestore only
            await setDoc(doc(db, "users", cred.user.uid), profileData);
            
            setProfile(profileData);
            return { isNew: true };
        } catch (error: any) {
            console.error("Google sign-in error:", error);
            
            // Handle specific Google auth errors
            if (error.code === 'auth/popup-closed-by-user') {
                throw new Error("Sign-in popup was closed before completion");
            } else if (error.code === 'auth/popup-blocked') {
                throw new Error("Sign-in popup was blocked by the browser. Please allow popups for this site.");
            } else if (error.code === 'auth/cancelled-popup-request') {
                throw new Error("Sign-in was cancelled");
            } else {
                throw new Error("Failed to sign in with Google. Please try again.");
            }
        }
    };

    /* Sign out */
    const logout = async () => {
        await signOut(auth);
        setProfile(null);
    };

    /* Refresh profile from Firestore */
    const refreshProfile = async () => {
        if (user) {
            const p = await fetchProfile(user);
            setProfile(p);
        }
    };

    /* Update profile fields */
    const updateUserProfile = async (data: Partial<UserProfile>) => {
        if (!user) return;
        await setDoc(doc(db, "users", user.uid), data, { merge: true });
        setProfile((prev) => (prev ? { ...prev, ...data } : prev));
    };

    return (
        <AuthContext.Provider
            value={{ user, profile, loading, signup, login, loginWithGoogle, logout, refreshProfile, updateUserProfile }}
        >
            {children}
        </AuthContext.Provider>
    );
};

/* ── Hook ── */
export const useAuth = () => {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error("useAuth must be used within AuthProvider");
    return ctx;
};
