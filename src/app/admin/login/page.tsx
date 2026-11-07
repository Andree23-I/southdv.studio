"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ShieldCheck,
  KeyRound,
  Smartphone,
  ArrowRight,
  RefreshCw,
  AlertCircle,
  Eye,
  EyeOff,
  Lock,
} from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Remaining timer for 30s TOTP cycle
  const [remainingSeconds, setRemainingSeconds] = useState(30);

  useEffect(() => {
    // Calculate live seconds remaining in 30s step
    const updateSeconds = () => {
      const now = Math.floor(Date.now() / 1000);
      setRemainingSeconds(30 - (now % 30));
    };

    updateSeconds();
    const interval = setInterval(updateSeconds, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password, code: code.trim() }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Accesso non autorizzato.");
        setLoading(false);
        return;
      }

      // Success -> Redirect to Admin Dashboard
      router.push("/admin");
    } catch {
      setError("Errore di connessione. Riprova più tardi.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen py-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center relative">
      <div className="w-full max-w-xl">
        {/* Top Header Badge */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 border-2 border-black bg-[#1c9cf0] text-white font-mono text-xs font-black uppercase tracking-wider shadow-[3px_3px_0px_0px_#000000] mb-4">
            <Lock className="w-3.5 h-3.5" />
            <span>Pannello Riservato · Protezione 2FA Attiva</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-black tracking-tight">
            Autenticazione Amministratore
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-zinc-600 font-mono">
            Richiesta Password Master + Codice Google Authenticator (TOTP a 6 cifre)
          </p>
        </div>

        {/* Neo-Brutalist Main Login Card */}
        <div className="border-2 border-black bg-white shadow-[8px_8px_0px_0px_#000000] p-6 sm:p-8">
          {error && (
            <div className="mb-6 p-4 border-2 border-[#f4212e] bg-red-50 text-[#f4212e] font-mono text-xs flex items-start gap-3 shadow-[3px_3px_0px_0px_#f4212e]">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <div>
                <p className="font-black uppercase">Errore di Accesso</p>
                <p className="mt-0.5">{error}</p>
              </div>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-6">
            {/* Step 1: Password */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="font-mono text-xs font-black uppercase tracking-wider text-black flex items-center gap-2">
                  <KeyRound className="w-4 h-4 text-[#1c9cf0]" />
                  1. Password Master
                </label>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  required
                  className="w-full px-4 py-3 bg-zinc-50 border-2 border-black font-mono text-sm text-black focus:outline-none focus:bg-white focus:shadow-[3px_3px_0px_0px_#1c9cf0] transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-black"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Step 2: 2FA TOTP Code */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="font-mono text-xs font-black uppercase tracking-wider text-black flex items-center gap-2">
                  <Smartphone className="w-4 h-4 text-[#1c9cf0]" />
                  2. Codice Google Authenticator
                </label>
                <div className="flex items-center gap-1.5 text-[10px] font-mono text-zinc-600">
                  <RefreshCw className="w-3 h-3 animate-spin text-[#1c9cf0]" />
                  <span>Si rinnova in: </span>
                  <span className="font-black text-[#1c9cf0]">{remainingSeconds}s</span>
                </div>
              </div>

              <div className="relative">
                <input
                  type="text"
                  maxLength={6}
                  value={code}
                  onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
                  placeholder="000000"
                  required
                  className="w-full px-4 py-3 bg-zinc-50 border-2 border-black font-mono text-2xl font-black text-center tracking-[0.35em] text-black focus:outline-none focus:bg-white focus:shadow-[3px_3px_0px_0px_#1c9cf0] transition-all placeholder:text-zinc-300 placeholder:tracking-[0.2em]"
                />
              </div>

              <p className="mt-2 text-[11px] font-mono text-zinc-500 leading-relaxed">
                Inserisci il codice temporaneo a 6 cifre visualizzato nella tua app di autenticazione.
              </p>
            </div>

            {/* Login Action Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 px-6 bg-[#1c9cf0] hover:bg-[#1a8cd8] text-white font-mono text-xs font-black uppercase tracking-wider border-2 border-black shadow-[4px_4px_0px_0px_#000000] hover:shadow-[1px_1px_0px_0px_#000000] hover:translate-x-[2px] hover:translate-y-[2px] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Verifica credenziali e token 2FA...</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" />
                  <span>Sblocca & Entra nel Pannello</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </div>

        {/* Back Link */}
        <div className="text-center mt-6">
          <Link
            href="/"
            className="font-mono text-xs text-zinc-600 hover:text-black underline transition-colors"
          >
            ← Torna alla Home di southdv.studio
          </Link>
        </div>
      </div>
    </div>
  );
}
