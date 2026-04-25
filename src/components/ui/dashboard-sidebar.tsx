"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Cpu,
  Bot,
  BarChart3,
  Settings,
  ChevronLeft,
  ChevronRight,
  Zap,
  Bell,
  User,
  LogOut,
  Activity,
} from "lucide-react";

const navItems = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/missions", label: "Missions", icon: Activity },
  { href: "/dashboard/robots", label: "Robot Fleet", icon: Bot },
  { href: "/dashboard/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

export default function DashboardSidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();

  return (
    <motion.aside
      animate={{ width: collapsed ? 70 : 240 }}
      transition={{ type: "spring", stiffness: 200, damping: 30 }}
      className="relative flex flex-col h-full overflow-hidden"
      style={{
        background: "linear-gradient(180deg, rgba(0,20,40,0.95) 0%, rgba(0,8,20,0.98) 100%)",
        borderRight: "1px solid rgba(0,255,255,0.08)",
        backdropFilter: "blur(20px)",
      }}
    >
      {/* Top glow accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent" />
      <div className="absolute top-0 left-0 w-full h-40 bg-gradient-to-b from-cyan-400/5 to-transparent pointer-events-none" />

      {/* Logo area */}
      <div className="flex items-center px-4 h-16 border-b border-white/5 flex-shrink-0">
        <Link href="/" className="flex items-center gap-3 min-w-0">
          <motion.div
            className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
            style={{
              background: "linear-gradient(135deg, rgba(0,255,255,0.2), rgba(0,100,200,0.2))",
              border: "1px solid rgba(0,255,255,0.3)",
            }}
            animate={{ boxShadow: ["0 0 10px rgba(0,255,255,0.1)", "0 0 20px rgba(0,255,255,0.3)", "0 0 10px rgba(0,255,255,0.1)"] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Cpu className="w-4 h-4 text-cyan-400" />
          </motion.div>
          <AnimatePresence>
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <p className="text-white font-bold text-sm font-mono tracking-wider">NEO</p>
                <p className="text-cyan-400/50 text-[10px] font-mono tracking-widest">CONTROL</p>
              </motion.div>
            )}
          </AnimatePresence>
        </Link>
      </div>

      {/* Nav items */}
      <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link key={item.href} href={item.href}>
              <motion.div
                whileHover={{ x: collapsed ? 0 : 4 }}
                className="relative flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-all duration-200 group"
                style={{
                  background: isActive
                    ? "linear-gradient(135deg, rgba(0,255,255,0.12), rgba(0,100,200,0.08))"
                    : "transparent",
                  border: isActive ? "1px solid rgba(0,255,255,0.2)" : "1px solid transparent",
                }}
              >
                {isActive && (
                  <motion.div
                    layoutId="activePill"
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-full bg-cyan-400"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <div className="relative flex-shrink-0">
                  <Icon
                    className="w-5 h-5 transition-colors duration-200"
                    style={{ color: isActive ? "#22d3ee" : "rgba(255,255,255,0.35)" }}
                  />
                  {isActive && (
                    <motion.div
                      className="absolute inset-0 rounded-sm"
                      animate={{ boxShadow: ["0 0 8px rgba(0,255,255,0.3)", "0 0 15px rgba(0,255,255,0.6)", "0 0 8px rgba(0,255,255,0.3)"] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    />
                  )}
                </div>
                <AnimatePresence>
                  {!collapsed && (
                    <motion.span
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -8 }}
                      transition={{ duration: 0.2 }}
                      className="text-sm font-mono tracking-wide whitespace-nowrap overflow-hidden"
                      style={{ color: isActive ? "#e0f9ff" : "rgba(255,255,255,0.35)" }}
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>

                {/* Hover glow */}
                {!isActive && (
                  <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    style={{ background: "rgba(0,255,255,0.04)", border: "1px solid rgba(0,255,255,0.08)" }} />
                )}
              </motion.div>
            </Link>
          );
        })}
      </nav>

      {/* Status indicator */}
      <AnimatePresence>
        {!collapsed && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mx-3 mb-3 p-3 rounded-lg overflow-hidden"
            style={{
              background: "rgba(0,255,255,0.04)",
              border: "1px solid rgba(0,255,255,0.1)",
            }}
          >
            <div className="flex items-center gap-2 mb-1">
              <motion.div
                className="w-2 h-2 rounded-full bg-emerald-400"
                animate={{ opacity: [1, 0.4, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
              <span className="text-emerald-400 text-xs font-mono tracking-wider">SYSTEM ONLINE</span>
            </div>
            <p className="text-white/20 text-[10px] font-mono">NEO Fleet v2.4.1</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom user area */}
      <div className="px-2 pb-4 pt-2 border-t border-white/5 space-y-1">
        <Link href="/dashboard/settings">
          <motion.div
            whileHover={{ x: collapsed ? 0 : 4 }}
            className="flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer group hover:bg-white/5 transition-all"
          >
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center flex-shrink-0">
              <User className="w-3.5 h-3.5 text-white" />
            </div>
            <AnimatePresence>
              {!collapsed && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="overflow-hidden"
                >
                  <p className="text-white/70 text-xs font-mono">Operator</p>
                  <p className="text-white/30 text-[10px] font-mono">admin@1x.tech</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </Link>

        <Link href="/">
          <motion.div
            whileHover={{ x: collapsed ? 0 : 4 }}
            className="flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer group hover:bg-red-500/10 transition-all"
          >
            <LogOut className="w-5 h-5 text-white/25 group-hover:text-red-400 transition-colors flex-shrink-0" />
            <AnimatePresence>
              {!collapsed && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-white/25 group-hover:text-red-400 text-sm font-mono tracking-wide transition-colors whitespace-nowrap"
                >
                  Disconnect
                </motion.span>
              )}
            </AnimatePresence>
          </motion.div>
        </Link>
      </div>

      {/* Collapse toggle */}
      <motion.button
        onClick={() => setCollapsed(!collapsed)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="absolute -right-3 top-20 w-6 h-6 rounded-full flex items-center justify-center z-10"
        style={{
          background: "rgba(0,15,30,0.95)",
          border: "1px solid rgba(0,255,255,0.2)",
          boxShadow: "0 0 10px rgba(0,255,255,0.1)",
        }}
      >
        {collapsed ? (
          <ChevronRight className="w-3 h-3 text-cyan-400" />
        ) : (
          <ChevronLeft className="w-3 h-3 text-cyan-400" />
        )}
      </motion.button>
    </motion.aside>
  );
}
