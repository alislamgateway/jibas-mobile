import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { School } from "lucide-react";
import LoginScreen from "./screens/LoginScreen";
import HomeScreen from "./screens/HomeScreen";
import PickupStatus from "./screens/PickupStatus";
import InfoScreen from "./screens/InfoScreen";
import ProfileScreen from "./screens/ProfileScreen";
import FinanceScreen from "./screens/FinanceScreen";
import PresenceScreen from "./screens/PresenceScreen";
import LibraryScreen from "./screens/LibraryScreen";
import GradesScreen from "./screens/GradesScreen";
import BottomDock, { TabId } from "./components/BottomDock";
import { UserData } from "./types";
import { auth, signInAnonymously, db, doc, setDoc, serverTimestamp, signOut } from "./firebase";
import { Toaster, toast } from "sonner";

export default function App() {
  const [user, setUser] = useState<UserData | null>(null);
  const [activeTab, setActiveTab] = useState<TabId>("home");
  const [subScreen, setSubScreen] = useState<string | null>(null);
  const [subScreenParams, setSubScreenParams] = useState<any>(null);
  const [isSplashVisible, setIsSplashVisible] = useState(true);

  useEffect(() => {
    // Check local storage for existing session
    const storedUser = localStorage.getItem("jibas_user");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        console.error("Failed to parse stored user:", e);
        localStorage.removeItem("jibas_user");
      }
    }

    // Simulate splash screen
    const timer = setTimeout(() => {
      setIsSplashVisible(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  // Sync with Firebase Auth and save user profile
  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (firebaseUser) => {
      if (user && !firebaseUser) {
        console.log("No firebase user, signing in anonymously...");
        try {
          await signInAnonymously(auth);
        } catch (err) {
          console.error("Anonymous sign-in failed:", err);
        }
      } else if (user && firebaseUser) {
        console.log("Syncing user profile to Firestore:", firebaseUser.uid);
        
        // Update local user state with Firebase UID if missing
        if (user.uid !== firebaseUser.uid) {
          const updatedUser = { ...user, uid: firebaseUser.uid };
          setUser(updatedUser);
          localStorage.setItem("jibas_user", JSON.stringify(updatedUser));
        }

        try {
          await setDoc(doc(db, 'users', firebaseUser.uid), {
            nis: user.nis || null,
            nip: user.nip || null,
            nopendaftaran: user.nopendaftaran || null,
            level: user.level,
            nama: user.nama,
            idkelas: user.idkelas || null,
            nama_kelas: user.nama_kelas || null,
            updatedAt: serverTimestamp()
          }, { merge: true });
          console.log("User profile synced successfully");
        } catch (err) {
          console.error("Failed to sync user profile:", err);
        }
      }
    });

    return () => unsubscribe();
  }, [user]);

  const handleLoginSuccess = (userData: UserData) => {
    setUser(userData);
    localStorage.setItem("jibas_user", JSON.stringify(userData));
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setUser(null);
      localStorage.removeItem("jibas_user");
      setActiveTab("home");
      setSubScreen(null);
      toast.success("Berhasil keluar dari sesi");
    } catch (err) {
      console.error("Logout failed:", err);
      toast.error("Gagal keluar dari sesi");
    }
  };

  const renderScreen = () => {
    if (!user) return null;

    let content;
    if (subScreen === "finance") {
      content = <FinanceScreen user={user} onBack={() => { setSubScreen(null); setSubScreenParams(null); }} />;
    } else if (subScreen === "presence") {
      content = <PresenceScreen 
        user={user} 
        onBack={() => { setSubScreen(null); setSubScreenParams(null); }} 
        initialTab={subScreenParams?.initialTab} 
      />;
    } else if (subScreen === "library") {
      content = <LibraryScreen user={user} onBack={() => { setSubScreen(null); setSubScreenParams(null); }} />;
    } else if (subScreen === "grades") {
      content = <GradesScreen user={user} onBack={() => { setSubScreen(null); setSubScreenParams(null); }} />;
    } else {
      switch (activeTab) {
        case "home":
          content = <HomeScreen user={user} onFeatureClick={(id, params) => { setSubScreen(id); setSubScreenParams(params); }} />;
          break;
        case "pickup":
          content = <PickupStatus user={user} />;
          break;
        case "info":
          content = <InfoScreen user={user} />;
          break;
        case "profile":
          content = <ProfileScreen user={user} onLogout={handleLogout} />;
          break;
        default:
          content = <HomeScreen user={user} onFeatureClick={(id) => setSubScreen(id)} />;
      }
    }

    return content;
  };

  const handleTabChange = (tab: TabId) => {
    setActiveTab(tab);
    setSubScreen(null); // Clear subscreen when changing main tabs
    setSubScreenParams(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-blue-100 selection:text-blue-600">
      <Toaster position="top-center" richColors />
      <AnimatePresence mode="wait">
        {isSplashVisible ? (
          <motion.div
            key="splash"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-blue-600 flex flex-col items-center justify-center text-white"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="w-24 h-24 bg-white/20 rounded-[32px] flex items-center justify-center backdrop-blur-md mb-6"
            >
              <School size={48} className="text-white" />
            </motion.div>
            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="text-3xl font-bold tracking-tight"
            >
              JIBAS Mobile
            </motion.h1>
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="text-blue-100 text-sm mt-2 font-medium uppercase tracking-widest"
            >
              Education System
            </motion.p>
          </motion.div>
        ) : !user ? (
          <motion.div
            key="login"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <LoginScreen onLoginSuccess={handleLoginSuccess} />
          </motion.div>
        ) : (
          <motion.div
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative min-h-screen"
          >
            {/* Main Content Area */}
            <main className="max-w-md mx-auto min-h-screen bg-white shadow-2xl shadow-slate-200/50">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2, ease: "easeInOut" }}
                >
                  {renderScreen()}
                </motion.div>
              </AnimatePresence>
            </main>

            {/* Bottom Navigation */}
            <BottomDock activeTab={activeTab} onTabChange={handleTabChange} user={user} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
