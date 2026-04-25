"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, User, Mail, Lock, Shield, ChevronRight, Sparkles } from "lucide-react";

const ParticleField = () => {
  const [particles, setParticles] = useState<Array<{
    id: number; x: number; y: number; size: number;
    duration: number; delay: number; color: string;
    dx: number; dy: number;
  }>>([]);

  // Client-only: prevents SSR/client mismatch with Math.random()
  useEffect(() => {
    setParticles(
      Array.from({ length: 60 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 3 + 1,
        duration: 8 + Math.random() * 12,
        delay: Math.random() * 5,
        color: i % 3 === 0 ? "#a855f7" : i % 3 === 1 ? "#22d3ee" : "#10b981",
        dx: Math.random() * 60 - 30,
        dy: Math.random() * 60 - 30,
      }))
    );
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
          }}
          animate={{
            x: [0, p.dx, 0],
            y: [0, p.dy, 0],
            opacity: [0, 0.8, 0],
            scale: [0, 1, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
      {/* Grid lines */}
      <svg className="absolute inset-0 w-full h-full opacity-5">
        <defs>
          <pattern id="grid" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#a855f7" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
    </div>
  );
};

const TypewriterText = ({ text, delay = 0 }: { text: string; delay?: number }) => {
  const [displayedText, setDisplayedText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (currentIndex < text.length) {
        const interval = setInterval(() => {
          setCurrentIndex((prev) => {
            if (prev >= text.length) {
              clearInterval(interval);
              return prev;
            }
            setDisplayedText(text.substring(0, prev + 1));
            return prev + 1;
          });
        }, 60);
        return () => clearInterval(interval);
      }
    }, delay);
    return () => clearTimeout(timer);
  }, [text, delay, currentIndex]);

  return (
    <span>
      {displayedText}
      <motion.span
        animate={{ opacity: [1, 0, 1] }}
        transition={{ duration: 0.8, repeat: Infinity }}
        className="text-purple-400"
      >
        |
      </motion.span>
    </span>
  );
};

const StrengthBar = ({ password }: { password: string }) => {
  const strength = Math.min(4, Math.floor(password.length / 3));
  const labels = ["", "Weak", "Fair", "Strong", "Excellent"];
  const colors = ["", "#ef4444", "#f59e0b", "#10b981", "#a855f7"];

  if (!password) return null;

  return (
    <div className="mt-2">
      <div className="flex gap-1">
        {[1, 2, 3, 4].map((level) => (
          <motion.div
            key={level}
            className="h-1 flex-1 rounded-full"
            style={{ backgroundColor: level <= strength ? colors[strength] : "rgba(255,255,255,0.1)" }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.3, delay: level * 0.05 }}
          />
        ))}
      </div>
      {strength > 0 && (
        <p className="text-xs font-mono mt-1" style={{ color: colors[strength] }}>
          {labels[strength]} Signal
        </p>
      )}
    </div>
  );
};

export default function SignupPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "", email: "", password: "", confirm: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) { setStep(2); return; }
    setIsLoading(true);
    // Simulate enrollment then redirect to dashboard
    setTimeout(() => {
      setIsLoading(false);
      router.push("/dashboard");
    }, 1500);
  };

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: { x: 0, opacity: 1 },
    exit: (direction: number) => ({
      x: direction < 0 ? 300 : -300,
      opacity: 0,
    }),
  };

  const fieldStyle = (field: string) => ({
    borderColor: focusedField === field ? "rgba(168,85,247,0.6)" : "rgba(255,255,255,0.08)",
    backgroundColor: focusedField === field ? "rgba(168,85,247,0.05)" : "rgba(255,255,255,0.03)",
    boxShadow: focusedField === field ? "0 0 20px rgba(168,85,247,0.15)" : "none",
  });

  const inputClass = "w-full bg-transparent px-3 py-3.5 text-white text-sm placeholder:text-white/20 outline-none font-mono";

  return (
    <div className="min-h-screen bg-[#06020f] flex items-center justify-center relative overflow-hidden">
      <ParticleField />

      {/* Ambient glows */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-purple-600/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-emerald-500/10 blur-[100px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full bg-purple-900/20 blur-[80px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative z-10 w-full max-w-md px-6"
      >
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="flex gap-1">
              {[1, 2].map((s) => (
                <div
                  key={s}
                  className="h-1 w-12 rounded-full transition-all duration-500"
                  style={{ backgroundColor: s <= step ? "#a855f7" : "rgba(255,255,255,0.1)" }}
                />
              ))}
            </div>
            <span className="text-white/30 text-xs font-mono ml-2">STEP {step}/2</span>
          </div>

          <div className="flex items-center gap-4 mb-2">
            <motion.div
              className="w-14 h-14 rounded-xl flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, rgba(168,85,247,0.2) 0%, rgba(16,185,129,0.1) 100%)",
                border: "1px solid rgba(168,85,247,0.3)",
              }}
              animate={{ boxShadow: ["0 0 20px rgba(168,85,247,0.1)", "0 0 40px rgba(168,85,247,0.3)", "0 0 20px rgba(168,85,247,0.1)"] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <Shield className="w-7 h-7 text-purple-400" />
            </motion.div>
            <div>
              <p className="text-purple-400/60 text-xs tracking-[0.4em] uppercase font-mono">1X Technologies</p>
              <p className="text-white/30 text-xs font-mono mt-0.5">New Operator Registration</p>
            </div>
          </div>

          <h1 className="text-4xl font-black tracking-tighter text-white" style={{ fontFamily: "monospace" }}>
            {step === 1 ? (
              <TypewriterText text="ENROLL.SYS" delay={400} />
            ) : (
              <TypewriterText text="SECURE.KEY" delay={200} />
            )}
          </h1>
          <p className="text-white/30 text-xs font-mono mt-2">
            {step === 1 ? "// Initialize new operator profile" : "// Configure security credentials"}
          </p>
        </motion.div>

        {/* Form Card */}
        <div
          className="relative rounded-2xl overflow-hidden"
          style={{
            background: "rgba(255,255,255,0.02)",
            border: "1px solid rgba(255,255,255,0.05)",
            backdropFilter: "blur(20px)",
            boxShadow: "0 0 60px rgba(168,85,247,0.08), inset 0 1px 0 rgba(255,255,255,0.05)",
          }}
        >
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-400/60 to-transparent" />

          <AnimatePresence mode="wait" custom={step}>
            <motion.div
              key={step}
              custom={step}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="p-8"
            >
              <form onSubmit={handleSubmit} className="space-y-5">
                {step === 1 ? (
                  <>
                    {/* Name */}
                    <div>
                      <label className="block text-xs text-purple-400/60 font-mono tracking-[0.3em] uppercase mb-2">
                        Operator Designation
                      </label>
                      <div className="relative flex items-center rounded-lg border transition-all duration-300" style={fieldStyle("name")}>
                        <User className="w-4 h-4 text-purple-400/60 ml-4 flex-shrink-0" />
                        <input
                          type="text"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          onFocus={() => setFocusedField("name")}
                          onBlur={() => setFocusedField(null)}
                          placeholder="e.g. Alex Chen"
                          className={inputClass}
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-xs text-purple-400/60 font-mono tracking-[0.3em] uppercase mb-2">
                        Network Address
                      </label>
                      <div className="relative flex items-center rounded-lg border transition-all duration-300" style={fieldStyle("email")}>
                        <Mail className="w-4 h-4 text-purple-400/60 ml-4 flex-shrink-0" />
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          onFocus={() => setFocusedField("email")}
                          onBlur={() => setFocusedField(null)}
                          placeholder="operator@1x.tech"
                          className={inputClass}
                        />
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    {/* Password */}
                    <div>
                      <label className="block text-xs text-purple-400/60 font-mono tracking-[0.3em] uppercase mb-2">
                        Primary Auth Key
                      </label>
                      <div className="relative flex items-center rounded-lg border transition-all duration-300" style={fieldStyle("password")}>
                        <Lock className="w-4 h-4 text-purple-400/60 ml-4 flex-shrink-0" />
                        <input
                          type={showPassword ? "text" : "password"}
                          value={formData.password}
                          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                          onFocus={() => setFocusedField("password")}
                          onBlur={() => setFocusedField(null)}
                          placeholder="Min. 8 characters"
                          className={inputClass}
                        />
                        <button type="button" onClick={() => setShowPassword(!showPassword)} className="px-4 text-white/30 hover:text-purple-400 transition-colors">
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                      <StrengthBar password={formData.password} />
                    </div>

                    {/* Confirm */}
                    <div>
                      <label className="block text-xs text-purple-400/60 font-mono tracking-[0.3em] uppercase mb-2">
                        Confirm Auth Key
                      </label>
                      <div className="relative flex items-center rounded-lg border transition-all duration-300" style={fieldStyle("confirm")}>
                        <Shield className="w-4 h-4 text-purple-400/60 ml-4 flex-shrink-0" />
                        <input
                          type={showConfirm ? "text" : "password"}
                          value={formData.confirm}
                          onChange={(e) => setFormData({ ...formData, confirm: e.target.value })}
                          onFocus={() => setFocusedField("confirm")}
                          onBlur={() => setFocusedField(null)}
                          placeholder="Repeat key"
                          className={inputClass}
                        />
                        <button type="button" onClick={() => setShowConfirm(!showConfirm)} className="px-4 text-white/30 hover:text-purple-400 transition-colors">
                          {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                      {formData.confirm && formData.password !== formData.confirm && (
                        <p className="text-red-400 text-xs font-mono mt-1">⚠ Keys do not match</p>
                      )}
                    </div>

                    <div className="flex items-start gap-2">
                      <input type="checkbox" className="mt-0.5 accent-purple-400" />
                      <span className="text-white/30 text-xs font-mono leading-relaxed">
                        I accept the <a href="#" className="text-purple-400/70 hover:text-purple-400">Operator Agreement</a> and <a href="#" className="text-purple-400/70 hover:text-purple-400">Privacy Protocol</a>
                      </span>
                    </div>
                  </>
                )}

                {/* Buttons */}
                <div className="flex gap-3">
                  {step === 2 && (
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="px-5 py-4 rounded-lg border border-white/10 text-white/40 hover:text-white/70 hover:border-white/20 transition-all text-xs font-mono tracking-widest"
                    >
                      BACK
                    </button>
                  )}

                  <motion.button
                    type="submit"
                    disabled={isLoading}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    className="flex-1 relative py-4 rounded-lg font-mono font-bold tracking-[0.2em] uppercase text-sm overflow-hidden group"
                    style={{
                      background: "linear-gradient(135deg, rgba(168,85,247,0.2) 0%, rgba(16,185,129,0.15) 100%)",
                      border: "1px solid rgba(168,85,247,0.4)",
                      color: "#c084fc",
                      boxShadow: "0 0 25px rgba(168,85,247,0.15)",
                    }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-400/0 via-purple-400/10 to-purple-400/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                    {isLoading ? (
                      <div className="flex items-center justify-center gap-3">
                        <motion.div
                          className="w-4 h-4 border-2 border-purple-400/30 border-t-purple-400 rounded-full"
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        />
                        <span>Enrolling...</span>
                      </div>
                    ) : (
                      <div className="flex items-center justify-center gap-2">
                        {step === 1 ? (
                          <>
                            <span>Continue</span>
                            <ChevronRight className="w-4 h-4" />
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-4 h-4" />
                            <span>Activate Account</span>
                          </>
                        )}
                      </div>
                    )}
                  </motion.button>
                </div>
              </form>
            </motion.div>
          </AnimatePresence>

          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-400/30 to-transparent" />
        </div>

        {/* Login link */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center mt-6 text-white/30 text-xs font-mono"
        >
          Already in the system?{" "}
          <Link href="/login" className="text-purple-400 hover:text-purple-300 transition-colors underline underline-offset-4">
            Access Terminal
          </Link>
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="text-center mt-4"
        >
          <Link href="/" className="text-white/20 hover:text-white/50 text-xs font-mono tracking-wider transition-colors">
            ← Return to Base
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}
