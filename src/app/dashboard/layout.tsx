"use client";

import DashboardSidebar from "@/components/ui/dashboard-sidebar";
import { motion } from "framer-motion";
import { Bell, Search, Zap } from "lucide-react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#020d1a] flex overflow-hidden">
      {/* Background grid */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <svg className="absolute inset-0 w-full h-full opacity-[0.03]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="dashGrid" x="0" y="0" width="50" height="50" patternUnits="userSpaceOnUse">
              <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#00ffff" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dashGrid)" />
        </svg>
        <div className="absolute top-0 right-0 w-[600px] h-[400px] rounded-full bg-cyan-500/5 blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[300px] rounded-full bg-blue-500/5 blur-[100px]" />
      </div>

      {/* Sidebar */}
      <div className="relative flex-shrink-0 h-screen sticky top-0">
        <DashboardSidebar />
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top header bar */}
        <header className="h-16 flex items-center justify-between px-6 border-b border-white/5 flex-shrink-0 relative"
          style={{ background: "rgba(2,13,26,0.8)", backdropFilter: "blur(12px)" }}
        >
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent" />

          {/* Search */}
          <div className="flex items-center gap-3 rounded-lg px-4 py-2 max-w-xs w-full"
            style={{ background: "rgba(0,255,255,0.04)", border: "1px solid rgba(0,255,255,0.08)" }}
          >
            <Search className="w-4 h-4 text-white/30 flex-shrink-0" />
            <input
              type="text"
              placeholder="Search systems..."
              className="bg-transparent text-white/60 text-sm placeholder:text-white/20 outline-none font-mono w-full"
            />
          </div>

          {/* Right controls */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 text-xs font-mono"
              style={{ color: "rgba(52,211,153,0.8)" }}
            >
              <motion.div
                className="w-1.5 h-1.5 rounded-full bg-emerald-400"
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
              <span>ALL SYSTEMS NOMINAL</span>
            </div>

            <button className="relative w-9 h-9 rounded-lg flex items-center justify-center transition-all hover:bg-white/5"
              style={{ border: "1px solid rgba(255,255,255,0.06)" }}
            >
              <Bell className="w-4 h-4 text-white/40" />
              <div className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-cyan-400" />
            </button>

            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg"
              style={{ background: "rgba(0,255,255,0.06)", border: "1px solid rgba(0,255,255,0.12)" }}
            >
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center">
                <span className="text-white text-[9px] font-bold">OP</span>
              </div>
              <span className="text-white/60 text-xs font-mono hidden sm:block">Operator</span>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-6">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  );
}
