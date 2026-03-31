import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { User, School, ShieldCheck, Lock, UserCircle, Loader2 } from "lucide-react";
import axios from "axios";
import { cn } from "@/lib/utils";
import { LoginStatus, LoginResponse, UserData } from "@/types";
import { getClassById } from "@/constants/classes";
import { auth, signInWithPopup, googleProvider, db, doc, getDocFromServer } from "@/firebase";

interface LoginScreenProps {
  onLoginSuccess: (user: UserData) => void;
}

export default function LoginScreen({ onLoginSuccess }: LoginScreenProps) {
  const [status, setStatus] = useState<LoginStatus>("siswa");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Check for existing Firebase session on mount
  useEffect(() => {
    const checkExistingAuth = async () => {
      const currentUser = auth.currentUser;
      if (currentUser && !currentUser.isAnonymous) {
        setLoading(true);
        try {
          const userDoc = await getDocFromServer(doc(db, 'users', currentUser.uid));
          if (userDoc.exists() && userDoc.data().nama) {
            onLoginSuccess(userDoc.data() as UserData);
          }
        } catch (err) {
          console.error("Error checking existing auth:", err);
        } finally {
          setLoading(false);
        }
      }
    };
    checkExistingAuth();
  }, [onLoginSuccess]);

  const handleGoogleLogin = async () => {
    setLoading(true);
    setError(null);
    try {
      console.log("Initiating Google Login popup...");
      const result = await signInWithPopup(auth, googleProvider);
      const firebaseUser = result.user;
      console.log("Google Login successful:", firebaseUser.email);
      
      // Try to find JIBAS data in Firestore
      const userDoc = await getDocFromServer(doc(db, 'users', firebaseUser.uid));
      if (userDoc.exists() && userDoc.data().nama) {
        // Found linked JIBAS data
        onLoginSuccess(userDoc.data() as UserData);
      } else {
        // Not linked or no data
        setError("Akun Google Anda belum terhubung dengan data JIBAS. Silakan login menggunakan NIS/NIP terlebih dahulu untuk menghubungkan akun.");
        // We don't sign out here so they can link it after logging in with JIBAS
      }
    } catch (err: any) {
      console.error("Google login error:", err);
      if (err.code === 'auth/popup-blocked') {
        setError("Popup diblokir oleh browser. Silakan izinkan popup untuk login Google.");
      } else if (err.code === 'auth/cancelled-popup-request') {
        // User closed the popup, don't show error
      } else {
        setError(`Gagal login dengan Google: ${err.message || "Terjadi kesalahan"}`);
      }
    } finally {
      setLoading(false);
    }
  };

  // Form states
  const [nis, setNis] = useState("");
  const [pin, setPin] = useState("");
  const [nopendaftaran, setNopendaftaran] = useState("");
  const [pinsiswa, setPinsiswa] = useState("");
  const [nip, setNip] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const payload: any = { status };
    if (status === "siswa") {
      payload.nis = nis;
      payload.pin = pin;
    } else if (status === "calonsiswa") {
      payload.nopendaftaran = nopendaftaran;
      payload.pinsiswa = pinsiswa;
    } else {
      payload.nip = nip;
      payload.password = password;
    }

    try {
      const response = await axios.post<LoginResponse>(
        "https://api-jibas.hidis.id/api/jbsuser/login",
        payload
      );

      if (response.data.status === "sukses" || response.data.success) {
        let userData = response.data.data || response.data.user;
        if (userData) {
          // Enrich with class data if it's a student and has idkelas
          if (status === "siswa" && userData.idkelas) {
            const classInfo = getClassById(userData.idkelas);
            if (classInfo) {
              userData = {
                ...userData,
                nama_kelas: classInfo.nama_kelas,
                wali_kelas: classInfo.wali_kelas,
                hp_wali: classInfo.hp_wali
              };
            }
          }
          onLoginSuccess(userData);
        } else {
          setError("Data user tidak ditemukan.");
        }
      } else {
        setError(response.data.message || "Login gagal.");
      }
    } catch (err: any) {
      setError(err.response?.data?.message || "Terjadi kesalahan pada server.");
    } finally {
      setLoading(false);
    }
  };

  const tabs = [
    { id: "siswa", label: "Siswa", icon: User },
    { id: "calonsiswa", label: "Calon", icon: School },
    { id: "pegawai", label: "Pegawai", icon: ShieldCheck },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 font-sans">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100"
      >
        <div className="p-8 bg-blue-600 text-white text-center">
          <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
            <School size={40} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">JIBAS Mobile</h1>
          <p className="text-blue-100 text-sm mt-1">Sistem Informasi Sekolah Terpadu</p>
        </div>

        <div className="p-6">
          {/* Tabs */}
          <div className="flex bg-slate-100 p-1 rounded-2xl mb-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setStatus(tab.id as LoginStatus);
                  setError(null);
                }}
                className={cn(
                  "flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium transition-all duration-200",
                  status === tab.id
                    ? "bg-white text-blue-600 shadow-sm"
                    : "text-slate-500 hover:text-slate-700"
                )}
              >
                <tab.icon size={16} />
                {tab.label}
              </button>
            ))}
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={status}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                {status === "siswa" && (
                  <>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider ml-1">NIS</label>
                      <div className="relative">
                        <UserCircle className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                        <input
                          type="text"
                          value={nis}
                          onChange={(e) => setNis(e.target.value)}
                          placeholder="Masukkan NIS"
                          className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                          required
                        />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider ml-1">PIN</label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                        <input
                          type="password"
                          value={pin}
                          onChange={(e) => setPin(e.target.value)}
                          placeholder="Masukkan PIN"
                          className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                          required
                        />
                      </div>
                    </div>
                  </>
                )}

                {status === "calonsiswa" && (
                  <>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider ml-1">No. Pendaftaran</label>
                      <div className="relative">
                        <UserCircle className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                        <input
                          type="text"
                          value={nopendaftaran}
                          onChange={(e) => setNopendaftaran(e.target.value)}
                          placeholder="Masukkan No. Pendaftaran"
                          className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                          required
                        />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider ml-1">PIN</label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                        <input
                          type="password"
                          value={pinsiswa}
                          onChange={(e) => setPinsiswa(e.target.value)}
                          placeholder="Masukkan PIN"
                          className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                          required
                        />
                      </div>
                    </div>
                  </>
                )}

                {status === "pegawai" && (
                  <>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider ml-1">NIP</label>
                      <div className="relative">
                        <UserCircle className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                        <input
                          type="text"
                          value={nip}
                          onChange={(e) => setNip(e.target.value)}
                          placeholder="Masukkan NIP"
                          className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                          required
                        />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider ml-1">Password</label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                        <input
                          type="password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="Masukkan Password"
                          className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                          required
                        />
                      </div>
                    </div>
                  </>
                )}
              </motion.div>
            </AnimatePresence>

            {error && (
              <motion.p
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="text-red-500 text-xs font-medium text-center bg-red-50 py-2 rounded-lg"
              >
                {error}
              </motion.p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl shadow-lg shadow-blue-500/30 transition-all active:scale-95 flex items-center justify-center gap-2 disabled:opacity-70 disabled:active:scale-100"
            >
              {loading ? <Loader2 className="animate-spin" size={20} /> : "Masuk Sekarang"}
            </button>

            <div className="relative py-4">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200"></div>
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-2 text-slate-400 font-medium">Atau</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={loading}
              className="w-full bg-white hover:bg-slate-50 text-slate-700 font-bold py-4 rounded-2xl border border-slate-200 shadow-sm transition-all active:scale-95 flex items-center justify-center gap-3 disabled:opacity-70 disabled:active:scale-100"
            >
              <img src="https://www.google.com/favicon.ico" className="w-5 h-5" alt="Google" />
              Masuk dengan Google
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-slate-400 text-xs">
              Lupa PIN atau Password? <span className="text-blue-600 font-semibold cursor-pointer">Hubungi Admin</span>
            </p>
          </div>
        </div>
      </motion.div>
      <p className="mt-8 text-slate-400 text-xs font-medium uppercase tracking-widest">© 2026 JIBAS Education</p>
    </div>
  );
}
