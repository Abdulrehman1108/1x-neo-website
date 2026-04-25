"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import {
  Bot, Battery, Wifi, MapPin, Activity, Thermometer,
  Settings, Power, RefreshCw, Eye, AlertTriangle, CheckCircle2,
} from "lucide-react";

const robots = [
  {
    id: "NEO-Alpha",
    codename: "Alpha",
    model: "NEO Gen-2",
    status: "active",
    battery: 87,
    signal: 98,
    location: "Kitchen",
    temp: 36,
    task: "Deep cleaning cycle",
    uptime: "6h 12m",
    tasksToday: 14,
    efficiency: 96,
    firmware: "v2.4.1",
    lastSync: "12s ago",
  },
  {
    id: "NEO-Beta",
    codename: "Beta",
    model: "NEO Gen-2",
    status: "active",
    battery: 62,
    signal: 91,
    location: "Guest Room",
    temp: 34,
    task: "Companion mode",
    uptime: "4h 55m",
    tasksToday: 9,
    efficiency: 94,
    firmware: "v2.4.1",
    lastSync: "5s ago",
  },
  {
    id: "NEO-Gamma",
    codename: "Gamma",
    model: "NEO Gen-2",
    status: "active",
    battery: 74,
    signal: 87,
    location: "Corridor B",
    temp: 35,
    task: "Package delivery",
    uptime: "3h 30m",
    tasksToday: 11,
    efficiency: 98,
    firmware: "v2.4.1",
    lastSync: "28s ago",
  },
  {
    id: "NEO-Delta",
    codename: "Delta",
    model: "NEO Gen-1",
    status: "charging",
    battery: 23,
    signal: 95,
    location: "Charging Bay 1",
    temp: 38,
    task: "Recharging",
    uptime: "1h 02m",
    tasksToday: 6,
    efficiency: 91,
    firmware: "v2.3.8",
    lastSync: "2m ago",
  },
  {
    id: "NEO-Epsilon",
    codename: "Epsilon",
    model: "NEO Gen-1",
    status: "offline",
    battery: 0,
    signal: 0,
    location: "Maintenance Bay",
    temp: 25,
    task: "Maintenance",
    uptime: "0h 00m",
    tasksToday: 0,
    efficiency: 0,
    firmware: "v2.3.5",
    lastSync: "18h ago",
  },
  {
    id: "NEO-Zeta",
    codename: "Zeta",
    model: "NEO Gen-2",
    status: "active",
    battery: 91,
    signal: 100,
    location: "Perimeter",
    temp: 33,
    task: "Security patrol",
    uptime: "8h 44m",
    tasksToday: 21,
    efficiency: 99,
    firmware: "v2.4.1",
    lastSync: "1s ago",
  },
];

const statusMap: Record<string, { color: string; bg: string; label: string }> = {
  active: { color: "#22d3ee", bg: "rgba(34,211,238,0.08)", label: "ACTIVE" },
  charging: { color: "#f59e0b", bg: "rgba(245,158,11,0.08)", label: "CHARGING" },
  offline: { color: "#6b7280", bg: "rgba(107,114,128,0.08)", label: "OFFLINE" },
};

const getBatteryColor = (pct: number) => {
  if (pct > 60) return "#10b981";
  if (pct > 25) return "#f59e0b";
  return "#ef4444";
};

const RobotCard = ({ robot }: { robot: typeof robots[0] }) => {
  const s = statusMap[robot.status];
  const battColor = getBatteryColor(robot.battery);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ type: "spring" as const, stiffness: 200, damping: 20 }}
      className="rounded-xl overflow-hidden relative"
      style={{ background: s.bg, border: `1px solid ${s.color}20` }}
    >
      {/* Top accent */}
      <div className="h-px w-full" style={{ background: `linear-gradient(90deg, transparent, ${s.color}60, transparent)` }} />

      {/* Header */}
      <div className="p-5 pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ background: `${s.color}15`, border: `1px solid ${s.color}30` }}>
                <Bot className="w-6 h-6" style={{ color: s.color }} />
              </div>
              {robot.status === "active" && (
                <motion.div
                  className="absolute -top-1 -right-1 w-3 h-3 rounded-full"
                  style={{ backgroundColor: s.color }}
                  animate={{ scale: [1, 1.3, 1], opacity: [1, 0.6, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
              )}
            </div>
            <div>
              <h3 className="text-white font-mono font-bold text-sm">{robot.codename}</h3>
              <p className="text-white/40 text-[10px] font-mono">{robot.model}</p>
              <p className="text-white/25 text-[10px] font-mono">{robot.id}</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 px-2 py-1 rounded-full text-[10px] font-mono"
            style={{ backgroundColor: `${s.color}20`, color: s.color }}>
            {robot.status === "active" && (
              <motion.div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: s.color }}
                animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1, repeat: Infinity }} />
            )}
            {robot.status === "offline" && <Power className="w-2.5 h-2.5" />}
            {robot.status === "charging" && <Battery className="w-2.5 h-2.5" />}
            {s.label}
          </div>
        </div>

        {/* Task */}
        {robot.task && (
          <div className="mt-3 px-3 py-2 rounded-lg" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.05)" }}>
            <p className="text-white/50 text-[10px] font-mono tracking-widest uppercase mb-0.5">Current Task</p>
            <p className="text-white/70 text-xs font-mono">{robot.task}</p>
          </div>
        )}
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 gap-2 px-5 pb-3">
        {/* Battery */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-1">
              <Battery className="w-3 h-3" style={{ color: battColor }} />
              <span className="text-[10px] font-mono text-white/40">Battery</span>
            </div>
            <span className="text-[10px] font-mono" style={{ color: battColor }}>{robot.battery}%</span>
          </div>
          <div className="h-1 rounded-full bg-white/5 overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${robot.battery}%` }}
              transition={{ duration: 1, delay: 0.2 }}
              style={{ backgroundColor: battColor }}
            />
          </div>
        </div>

        {/* Signal */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-1">
              <Wifi className="w-3 h-3 text-cyan-400/60" />
              <span className="text-[10px] font-mono text-white/40">Signal</span>
            </div>
            <span className="text-[10px] font-mono text-cyan-400/80">{robot.signal}%</span>
          </div>
          <div className="h-1 rounded-full bg-white/5 overflow-hidden">
            <div className="h-full rounded-full bg-cyan-400" style={{ width: `${robot.signal}%` }} />
          </div>
        </div>
      </div>

      {/* Bottom info */}
      <div className="grid grid-cols-3 border-t border-white/5 text-center">
        {[
          { label: "Tasks", value: robot.tasksToday },
          { label: "Uptime", value: robot.uptime },
          { label: "Eff.", value: robot.efficiency ? `${robot.efficiency}%` : "—" },
        ].map((item) => (
          <div key={item.label} className="py-3 border-r border-white/5 last:border-0">
            <p className="text-white/60 text-xs font-mono font-semibold">{item.value}</p>
            <p className="text-white/25 text-[9px] font-mono tracking-wider mt-0.5">{item.label}</p>
          </div>
        ))}
      </div>

      {/* Actions */}
      <div className="flex gap-2 px-5 pb-5 pt-2">
        <button className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-[10px] font-mono transition-all hover:bg-white/10"
          style={{ border: "1px solid rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.4)" }}>
          <Eye className="w-3 h-3" /> Monitor
        </button>
        <button className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-[10px] font-mono transition-all hover:bg-white/10"
          style={{ border: "1px solid rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.4)" }}>
          <Settings className="w-3 h-3" /> Configure
        </button>
      </div>
    </motion.div>
  );
};

export default function RobotsPage() {
  const [filter, setFilter] = useState("all");
  const filters = ["all", "active", "charging", "offline"];

  const filtered = filter === "all" ? robots : robots.filter(r => r.status === filter);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold font-mono text-white tracking-wider">
            ROBOT <span className="text-cyan-400">FLEET</span>
          </h1>
          <p className="text-white/30 text-xs font-mono mt-1">{robots.length} units registered · {robots.filter(r => r.status === "active").length} active</p>
        </div>
        <div className="flex gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className="px-3 py-1.5 rounded-lg text-xs font-mono capitalize transition-all"
              style={{
                background: filter === f ? "rgba(0,255,255,0.12)" : "rgba(255,255,255,0.03)",
                border: `1px solid ${filter === f ? "rgba(0,255,255,0.3)" : "rgba(255,255,255,0.06)"}`,
                color: filter === f ? "#22d3ee" : "rgba(255,255,255,0.4)",
              }}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Alert banner */}
      <div className="flex items-center gap-3 px-4 py-3 rounded-xl"
        style={{ background: "rgba(245,158,11,0.06)", border: "1px solid rgba(245,158,11,0.15)" }}>
        <AlertTriangle className="w-4 h-4 text-yellow-400 flex-shrink-0" />
        <p className="text-yellow-400/80 text-xs font-mono">
          NEO-Epsilon requires maintenance attention — scheduled downtime active
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((robot, i) => (
          <motion.div key={robot.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
            <RobotCard robot={robot} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
