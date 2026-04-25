"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import {
  Activity, CheckCircle2, Clock, AlertTriangle, Play,
  Pause, RotateCcw, Plus, ChevronDown, MapPin, Bot,
} from "lucide-react";

const missions = [
  {
    id: "MSN-001",
    title: "Full Kitchen Deep Clean",
    robot: "Alpha",
    status: "active",
    progress: 72,
    priority: "high",
    location: "Kitchen",
    started: "09:14 AM",
    eta: "~8 min",
    subtasks: ["Countertops", "Stovetop", "Floor sweep", "Mop"],
  },
  {
    id: "MSN-002",
    title: "Package Delivery — Room 4B",
    robot: "Gamma",
    status: "active",
    progress: 45,
    priority: "medium",
    location: "Corridor B",
    started: "09:22 AM",
    eta: "~14 min",
    subtasks: ["Pick up package", "Navigate corridor", "Deliver", "Return"],
  },
  {
    id: "MSN-003",
    title: "Perimeter Security Sweep",
    robot: "Zeta",
    status: "queued",
    progress: 0,
    priority: "low",
    location: "Perimeter",
    started: "—",
    eta: "~20 min",
    subtasks: ["Zone A scan", "Zone B scan", "Zone C scan", "Report"],
  },
  {
    id: "MSN-004",
    title: "Living Room Vacuum",
    robot: "Beta",
    status: "completed",
    progress: 100,
    priority: "medium",
    location: "Living Room",
    started: "08:30 AM",
    eta: "Done",
    subtasks: ["Furniture edges", "Center area", "Under couch", "Return"],
  },
  {
    id: "MSN-005",
    title: "Guest Companion Mode",
    robot: "Delta",
    status: "paused",
    progress: 33,
    priority: "high",
    location: "Guest Room",
    started: "08:55 AM",
    eta: "Paused",
    subtasks: ["Greeting", "Guided tour", "Q&A session", "Debrief"],
  },
];

const statusConfig: Record<string, { label: string; color: string; bg: string; icon: React.ElementType }> = {
  active: { label: "ACTIVE", color: "#22d3ee", bg: "rgba(34,211,238,0.1)", icon: Activity },
  completed: { label: "DONE", color: "#10b981", bg: "rgba(16,185,129,0.1)", icon: CheckCircle2 },
  queued: { label: "QUEUED", color: "#f59e0b", bg: "rgba(245,158,11,0.1)", icon: Clock },
  paused: { label: "PAUSED", color: "#a855f7", bg: "rgba(168,85,247,0.1)", icon: Pause },
};

const priorityConfig: Record<string, { color: string }> = {
  high: { color: "#ef4444" },
  medium: { color: "#f59e0b" },
  low: { color: "#10b981" },
};

const MissionCard = ({ mission }: { mission: typeof missions[0] }) => {
  const [expanded, setExpanded] = useState(false);
  const s = statusConfig[mission.status];
  const p = priorityConfig[mission.priority];
  const StatusIcon = s.icon;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-xl overflow-hidden cursor-pointer"
      style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}
      onClick={() => setExpanded(!expanded)}
    >
      {/* Top accent by status */}
      <div className="h-px w-full" style={{ background: `linear-gradient(90deg, transparent, ${s.color}60, transparent)` }} />

      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-white/30 text-[10px] font-mono">{mission.id}</span>
              <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: p.color }} />
              <span className="text-[10px] font-mono uppercase tracking-wider" style={{ color: p.color }}>
                {mission.priority}
              </span>
            </div>
            <h3 className="text-white font-mono font-semibold text-sm truncate">{mission.title}</h3>
            <div className="flex items-center gap-3 mt-2 text-xs font-mono text-white/40">
              <span className="flex items-center gap-1"><Bot className="w-3 h-3" />{mission.robot}</span>
              <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{mission.location}</span>
              <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{mission.eta}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 flex-shrink-0">
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono"
              style={{ backgroundColor: s.bg, color: s.color }}>
              {mission.status === "active" && (
                <motion.div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: s.color }}
                  animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1, repeat: Infinity }} />
              )}
              {mission.status !== "active" && <StatusIcon className="w-3 h-3" />}
              <span>{s.label}</span>
            </div>
            <ChevronDown
              className="w-4 h-4 text-white/30 transition-transform duration-200"
              style={{ transform: expanded ? "rotate(180deg)" : "rotate(0deg)" }}
            />
          </div>
        </div>

        {/* Progress bar */}
        {mission.progress > 0 && (
          <div className="mt-4">
            <div className="flex justify-between text-[10px] font-mono text-white/30 mb-1.5">
              <span>Progress</span>
              <span style={{ color: s.color }}>{mission.progress}%</span>
            </div>
            <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${mission.progress}%` }}
                transition={{ duration: 1, ease: "easeOut" as const }}
                style={{ background: `linear-gradient(90deg, ${s.color}80, ${s.color})` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Expanded subtasks */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 pt-1 border-t border-white/5">
              <p className="text-white/30 text-[10px] font-mono tracking-widest uppercase mb-3">Subtasks</p>
              <div className="grid grid-cols-2 gap-2">
                {mission.subtasks.map((sub, i) => {
                  const done = i < Math.ceil(mission.subtasks.length * (mission.progress / 100));
                  return (
                    <div key={i} className="flex items-center gap-2 text-xs font-mono">
                      <div className="w-3 h-3 rounded-sm flex items-center justify-center flex-shrink-0"
                        style={{ border: `1px solid ${done ? s.color : "rgba(255,255,255,0.15)"}`, background: done ? `${s.color}20` : "transparent" }}>
                        {done && <CheckCircle2 className="w-2 h-2" style={{ color: s.color }} />}
                      </div>
                      <span style={{ color: done ? "rgba(255,255,255,0.6)" : "rgba(255,255,255,0.25)" }}>{sub}</span>
                    </div>
                  );
                })}
              </div>
              <div className="flex gap-2 mt-4">
                {mission.status === "active" && (
                  <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-all"
                    style={{ background: "rgba(245,158,11,0.1)", border: "1px solid rgba(245,158,11,0.2)", color: "#f59e0b" }}
                    onClick={(e) => e.stopPropagation()}>
                    <Pause className="w-3 h-3" /> Pause
                  </button>
                )}
                {mission.status === "paused" && (
                  <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-all"
                    style={{ background: "rgba(34,211,238,0.1)", border: "1px solid rgba(34,211,238,0.2)", color: "#22d3ee" }}
                    onClick={(e) => e.stopPropagation()}>
                    <Play className="w-3 h-3" /> Resume
                  </button>
                )}
                <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-all"
                  style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.4)" }}
                  onClick={(e) => e.stopPropagation()}>
                  <RotateCcw className="w-3 h-3" /> Restart
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default function MissionsPage() {
  const counts = {
    active: missions.filter(m => m.status === "active").length,
    queued: missions.filter(m => m.status === "queued").length,
    completed: missions.filter(m => m.status === "completed").length,
    paused: missions.filter(m => m.status === "paused").length,
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold font-mono text-white tracking-wider">
            MISSION <span className="text-cyan-400">CONTROL</span>
          </h1>
          <p className="text-white/30 text-xs font-mono mt-1">Active robot task management</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-mono"
          style={{ background: "rgba(0,255,255,0.1)", border: "1px solid rgba(0,255,255,0.25)", color: "#22d3ee" }}
        >
          <Plus className="w-4 h-4" />
          New Mission
        </motion.button>
      </div>

      {/* Summary row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {Object.entries(counts).map(([key, val]) => {
          const s = statusConfig[key];
          const Icon = s.icon;
          return (
            <div key={key} className="p-4 rounded-xl text-center"
              style={{ background: s.bg, border: `1px solid ${s.color}25` }}>
              <Icon className="w-5 h-5 mx-auto mb-2" style={{ color: s.color }} />
              <p className="text-2xl font-black font-mono" style={{ color: s.color }}>{val}</p>
              <p className="text-xs font-mono mt-1" style={{ color: `${s.color}80` }}>{s.label}</p>
            </div>
          );
        })}
      </div>

      {/* Mission cards */}
      <motion.div className="space-y-3" layout>
        {missions.map((mission, i) => (
          <motion.div
            key={mission.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            <MissionCard mission={mission} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
