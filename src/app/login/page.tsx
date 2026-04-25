"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Cpu, Lock, Mail, ArrowRight, Zap } from "lucide-react";

const HexGrid = () => {
  const hexes = Array.from({ length: 80 }, (_, i) => i);
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="hexPattern" x="0" y="0" width="60" height="52" patternUnits="userSpaceOnUse">
            <polygon
              points="30,2 58,17 58,47 30,62 2,47 2,17"
              fill="none"
              stroke="#00ffff"
              strokeWidth="0.5"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hexPattern)" />
      </svg>

      {/* Scanning beam */}
      <motion.div
        className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-60"
        animate={{ top: ["0%", "100%", "0%"] }}
        transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
      />

      {/* Corner decorations */}
      {[
        "top-4 left-4",
        "top-4 right-4",
        "bottom-4 left-4",
        "bottom-4 right-4",
      ].map((pos, i) => (
        <div key={i} className={`absolute ${pos}`}>
          <div className="w-6 h-6 border-cyan-400/60"
            style={{
              borderTopWidth: i < 2 ? "2px" : "0",
              borderBottomWidth: i >= 2 ? "2px" : "0",
              borderLeftWidth: i % 2 === 0 ? "2px" : "0",
              borderRightWidth: i % 2 === 1 ? "2px" : "0",
            }}
          />
        </div>
      ))}
    </div>
  );
};

const GlitchText = ({ text }: { text: string }) => {
  const [glitching, setGlitching] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setGlitching(true);
      setTimeout(() => setGlitching(false), 200);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative">
      <h1 className="text-5xl font-black tracking-widest text-white uppercase"
        style={{ fontFamily: "monospace" }}>
        {text}
      </h1>
      {glitching && (
        <>
          <h1 className="absolute inset-0 text-5xl font-black tracking-widest uppercase text-cyan-400"
            style={{
              fontFamily: "monospace",
              clipPath: "inset(30% 0 40% 0)",
              transform: "translate(-4px, 0)",
              opacity: 0.8,
            }}>
            {text}
          </h1>
          <h1 className="absolute inset-0 text-5xl font-black tracking-widest uppercase text-red-500"
            style={{
              fontFamily: "monospace",
              clipPath: "inset(60% 0 10% 0)",
              transform: "translate(4px, 0)",
              opacity: 0.6,
            }}>
            {text}
          </h1>
        </>
      )}
    </div>
  );
};

const FloatingParticles = () => {
  const [particles, setParticles] = useState<Array<{
    id: number; x: number; y: number; duration: number; delay: number;
  }>>([]);

  // Generate random values only on the client to prevent hydration mismatch
  useEffect(() => {
    setParticles(
      Array.from({ length: 20 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        duration: 3 + Math.random() * 5,
        delay: Math.random() * 3,
      }))
    );
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute w-1 h-1 rounded-full bg-cyan-400"
          style={{ left: `${p.x}%`, top: `${p.y}%` }}
          animate={{
            y: [0, -30, 0],
            opacity: [0, 1, 0],
            scale: [0, 1.5, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring" as const, stiffness: 100, damping: 12 },
    },
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate auth then redirect to dashboard
    setTimeout(() => {
      setIsLoading(false);
      router.push("/dashboard");
    }, 1500);
  };

  const handleSocialLogin = () => {
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen bg-[#020a0a] flex items-center justify-center relative overflow-hidden">
      <HexGrid />
      <FloatingParticles />

      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-cyan-500/5 blur-[100px] pointer-events-none" />
      <div className="absolute top-0 left-0 w-[300px] h-[300px] rounded-full bg-blue-600/10 blur-[80px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] rounded-full bg-cyan-400/10 blur-[80px] pointer-events-none" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 w-full max-w-md px-6"
      >
        {/* Top status bar */}
        <motion.div variants={itemVariants} className="mb-8 flex items-center gap-3">
          <motion.div
            className="w-2 h-2 rounded-full bg-cyan-400"
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
          <span className="text-cyan-400/70 text-xs tracking-[0.3em] uppercase font-mono">
            Secure Auth Protocol v2.4.1
          </span>
        </motion.div>

        {/* Logo / Icon */}
        <motion.div variants={itemVariants} className="mb-6 flex items-center gap-4">
          <div className="relative">
            <motion.div
              className="w-16 h-16 rounded-xl border border-cyan-400/30 bg-cyan-400/5 flex items-center justify-center"
              animate={{ boxShadow: ["0 0 10px rgba(0,255,255,0.1)", "0 0 25px rgba(0,255,255,0.3)", "0 0 10px rgba(0,255,255,0.1)"] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Cpu className="w-8 h-8 text-cyan-400" />
            </motion.div>
            <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-cyan-400 animate-pulse" />
          </div>
          <div>
            <p className="text-cyan-400/60 text-xs tracking-[0.4em] uppercase font-mono">1X Technologies</p>
            <p className="text-white/40 text-xs tracking-widest font-mono mt-1">NEO CONTROL SYSTEM</p>
          </div>
        </motion.div>

        {/* Glitch Title */}
        <motion.div variants={itemVariants} className="mb-2">
          <GlitchText text="AUTHENTICATE" />
        </motion.div>

        <motion.p variants={itemVariants} className="text-white/30 text-sm font-mono mb-8 tracking-wider">
          {"// Enter credentials to access NEO network"}
        </motion.p>

        {/* Card */}
        <motion.div
          variants={itemVariants}
          className="relative rounded-2xl border border-white/5 bg-white/[0.02] backdrop-blur-xl overflow-hidden p-8"
          style={{ boxShadow: "0 0 40px rgba(0,255,255,0.05), inset 0 1px 0 rgba(255,255,255,0.05)" }}
        >
          {/* Top accent line */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent" />
          
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div>
              <label className="block text-xs text-cyan-400/60 font-mono tracking-[0.3em] uppercase mb-2">
                Identification
              </label>
              <div className={`relative flex items-center rounded-lg border transition-all duration-300 ${
                focusedField === "email"
                  ? "border-cyan-400/60 bg-cyan-400/5"
                  : "border-white/10 bg-white/5"
              }`}
                style={focusedField === "email" ? { boxShadow: "0 0 20px rgba(0,255,255,0.1)" } : {}}>
                <Mail className="w-4 h-4 text-cyan-400/60 ml-4 flex-shrink-0" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={() => setFocusedField("email")}
                  onBlur={() => setFocusedField(null)}
                  placeholder="operator@1x.tech"
                  className="w-full bg-transparent px-3 py-3.5 text-white text-sm placeholder:text-white/20 outline-none font-mono"
                />
                {focusedField === "email" && (
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    className="absolute bottom-0 left-0 h-px bg-gradient-to-r from-cyan-400/80 to-transparent"
                    transition={{ duration: 0.3 }}
                  />
                )}
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs text-cyan-400/60 font-mono tracking-[0.3em] uppercase mb-2">
                Authorization Key
              </label>
              <div className={`relative flex items-center rounded-lg border transition-all duration-300 ${
                focusedField === "password"
                  ? "border-cyan-400/60 bg-cyan-400/5"
                  : "border-white/10 bg-white/5"
              }`}
                style={focusedField === "password" ? { boxShadow: "0 0 20px rgba(0,255,255,0.1)" } : {}}>
                <Lock className="w-4 h-4 text-cyan-400/60 ml-4 flex-shrink-0" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onFocus={() => setFocusedField("password")}
                  onBlur={() => setFocusedField(null)}
                  placeholder="••••••••••••"
                  className="w-full bg-transparent px-3 py-3.5 text-white text-sm placeholder:text-white/20 outline-none font-mono"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="px-4 text-white/30 hover:text-cyan-400 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
                {focusedField === "password" && (
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    className="absolute bottom-0 left-0 h-px bg-gradient-to-r from-cyan-400/80 to-transparent"
                    transition={{ duration: 0.3 }}
                  />
                )}
              </div>
            </div>

            <div className="flex items-center justify-between text-xs font-mono">
              <label className="flex items-center gap-2 text-white/30 cursor-pointer select-none">
                <input type="checkbox" className="accent-cyan-400" />
                <span>Maintain Access</span>
              </label>
              <a href="#" className="text-cyan-400/60 hover:text-cyan-400 transition-colors">
                Reset Key
              </a>
            </div>

            {/* Submit */}
            <motion.button
              type="submit"
              disabled={isLoading}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full relative py-4 rounded-lg font-mono font-bold tracking-[0.3em] uppercase text-sm overflow-hidden group"
              style={{
                background: "linear-gradient(135deg, rgba(0,255,255,0.15) 0%, rgba(0,100,200,0.2) 100%)",
                border: "1px solid rgba(0,255,255,0.3)",
                color: "#00ffff",
                boxShadow: "0 0 20px rgba(0,255,255,0.1)",
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/0 via-cyan-400/10 to-cyan-400/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
              {isLoading ? (
                <div className="flex items-center justify-center gap-3">
                  <motion.div
                    className="w-4 h-4 border-2 border-cyan-400/30 border-t-cyan-400 rounded-full"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  />
                  <span>Authenticating...</span>
                </div>
              ) : (
                <div className="flex items-center justify-center gap-2">
                  <Zap className="w-4 h-4" />
                  <span>Initialize Session</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              )}
            </motion.button>
          </form>

          {/* Divider */}
          <div className="my-6 flex items-center gap-3">
            <div className="flex-1 h-px bg-white/5" />
            <span className="text-white/20 text-xs font-mono">OR</span>
            <div className="flex-1 h-px bg-white/5" />
          </div>

          {/* Social auth */}
          <div className="grid grid-cols-2 gap-3">
            {["GOOGLE", "GITHUB"].map((provider) => (
              <button
                key={provider}
                onClick={handleSocialLogin}
                className="py-3 rounded-lg border border-white/10 bg-white/5 text-white/40 hover:text-white/70 hover:border-white/20 transition-all text-xs font-mono tracking-widest"
              >
                {provider}
              </button>
            ))}
          </div>

          {/* Bottom accent */}
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent" />
        </motion.div>

        {/* Signup link */}
        <motion.p variants={itemVariants} className="text-center mt-6 text-white/30 text-xs font-mono">
          No account in system?{" "}
          <Link href="/signup" className="text-cyan-400 hover:text-cyan-300 transition-colors underline underline-offset-4">
            Enroll New Operator
          </Link>
        </motion.p>

        {/* Back to home */}
        <motion.div variants={itemVariants} className="text-center mt-4">
          <Link href="/" className="text-white/20 hover:text-white/50 text-xs font-mono tracking-wider transition-colors">
            ← Return to Base
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}
