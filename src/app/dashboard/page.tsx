"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line,
} from "recharts";
import {
  Bot, Zap, Activity, TrendingUp, Clock, Shield,
  ArrowUpRight, ArrowDownRight, Battery, Wifi, Cpu,
} from "lucide-react";

const areaData = [
  { time: "00:00", tasks: 12, efficiency: 88 },
  { time: "03:00", tasks: 8, efficiency: 91 },
  { time: "06:00", tasks: 22, efficiency: 85 },
  { time: "09:00", tasks: 45, efficiency: 94 },
  { time: "12:00", tasks: 67, efficiency: 97 },
  { time: "15:00", tasks: 52, efficiency: 93 },
  { time: "18:00", tasks: 38, efficiency: 89 },
  { time: "21:00", tasks: 29, efficiency: 92 },
  { time: "Now", tasks: 41, efficiency: 96 },
];

const barData = [
  { day: "Mon", completed: 34, failed: 2, queued: 8 },
  { day: "Tue", completed: 47, failed: 1, queued: 12 },
  { day: "Wed", completed: 52, failed: 3, queued: 6 },
  { day: "Thu", completed: 39, failed: 0, queued: 15 },
  { day: "Fri", completed: 61, failed: 2, queued: 9 },
  { day: "Sat", completed: 28, failed: 1, queued: 4 },
  { day: "Sun", completed: 19, failed: 0, queued: 3 },
];

const pieData = [
  { name: "Cleaning", value: 38, color: "#22d3ee" },
  { name: "Delivery", value: 24, color: "#a855f7" },
  { name: "Companion", value: 18, color: "#10b981" },
  { name: "Security", value: 12, color: "#f59e0b" },
  { name: "Other", value: 8, color: "#6366f1" },
];

const recentActivity = [
  { id: "NEO-01", task: "Kitchen cleaning cycle", status: "completed", time: "2m ago", bot: "Alpha" },
  { id: "NEO-03", task: "Package delivery - Room 4", status: "active", time: "8m ago", bot: "Gamma" },
  { id: "NEO-07", task: "Perimeter security scan", status: "completed", time: "15m ago", bot: "Zeta" },
  { id: "NEO-02", task: "Companion mode - User B", status: "active", time: "22m ago", bot: "Beta" },
  { id: "NEO-05", task: "Battery recharge cycle", status: "pending", time: "31m ago", bot: "Epsilon" },
];

const kpis = [
  { label: "Active Robots", value: "7", sub: "of 12 fleet", icon: Bot, color: "#22d3ee", trend: "+2", up: true },
  { label: "Tasks Today", value: "284", sub: "97.2% success", icon: Activity, color: "#a855f7", trend: "+18%", up: true },
  { label: "System Uptime", value: "99.7%", sub: "Last 30 days", icon: Shield, color: "#10b981", trend: "+0.3%", up: true },
  { label: "Energy Used", value: "2.4kWh", sub: "Per unit avg", icon: Zap, color: "#f59e0b", trend: "-12%", up: false },
];

const CountUp = ({ target, duration = 2000 }: { target: number; duration?: number }) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(current));
    }, duration / steps);
    return () => clearInterval(timer);
  }, [target, duration]);
  return <>{count}</>;
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg p-3 text-xs font-mono"
      style={{ background: "rgba(0,20,40,0.95)", border: "1px solid rgba(0,255,255,0.2)" }}>
      <p className="text-cyan-400/70 mb-1">{label}</p>
      {payload.map((p: any, i: number) => (
        <p key={i} style={{ color: p.color }}>
          {p.name}: {p.value}
        </p>
      ))}
    </div>
  );
};

export default function DashboardPage() {
  const stagger = {
    visible: { transition: { staggerChildren: 0.08 } },
    hidden: {},
  };
  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  };

  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Page header */}
      <motion.div variants={fadeUp} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold font-mono text-white tracking-wider">
            COMMAND <span className="text-cyan-400">CENTER</span>
          </h1>
          <p className="text-white/30 text-xs font-mono mt-1 tracking-wider">
            Real-time fleet intelligence — {new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono px-3 py-1.5 rounded-lg"
          style={{ background: "rgba(0,255,255,0.06)", border: "1px solid rgba(0,255,255,0.15)" }}
        >
          <motion.div className="w-1.5 h-1.5 rounded-full bg-cyan-400"
            animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1.2, repeat: Infinity }} />
          <span className="text-cyan-400">LIVE</span>
        </div>
      </motion.div>

      {/* KPI Cards */}
      <motion.div variants={fadeUp} className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {kpis.map((kpi, i) => {
          const Icon = kpi.icon;
          return (
            <motion.div
              key={i}
              whileHover={{ y: -4, scale: 1.02 }}
              className="relative p-5 rounded-xl overflow-hidden cursor-pointer"
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <div className="absolute top-0 left-0 right-0 h-px"
                style={{ background: `linear-gradient(90deg, transparent, ${kpi.color}60, transparent)` }} />
              <div className="absolute top-4 right-4 w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ background: `${kpi.color}15`, border: `1px solid ${kpi.color}30` }}>
                <Icon className="w-5 h-5" style={{ color: kpi.color }} />
              </div>

              <p className="text-white/40 text-xs font-mono tracking-widest uppercase mb-2">{kpi.label}</p>
              <p className="text-3xl font-black font-mono text-white mb-1">{kpi.value}</p>
              <p className="text-white/30 text-xs font-mono">{kpi.sub}</p>

              <div className={`flex items-center gap-1 mt-3 text-xs font-mono ${kpi.up ? "text-emerald-400" : "text-red-400"}`}>
                {kpi.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {kpi.trend} vs last week
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Charts row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* Area chart */}
        <motion.div variants={fadeUp} className="xl:col-span-2 p-5 rounded-xl"
          style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}>
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent" />
          <div className="flex items-center justify-between mb-4 relative">
            <div>
              <h2 className="text-white font-mono font-bold text-sm tracking-wider">TASK THROUGHPUT</h2>
              <p className="text-white/30 text-xs font-mono mt-0.5">Last 24 hours</p>
            </div>
            <div className="flex items-center gap-4 text-xs font-mono">
              <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-cyan-400" /><span className="text-white/40">Tasks</span></div>
              <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-purple-400" /><span className="text-white/40">Efficiency</span></div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={areaData}>
              <defs>
                <linearGradient id="gTasks" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#22d3ee" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gEff" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#a855f7" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#a855f7" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="time" tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10, fontFamily: "monospace" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10, fontFamily: "monospace" }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="tasks" name="Tasks" stroke="#22d3ee" strokeWidth={2} fill="url(#gTasks)" />
              <Area type="monotone" dataKey="efficiency" name="Efficiency %" stroke="#a855f7" strokeWidth={2} fill="url(#gEff)" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Pie chart */}
        <motion.div variants={fadeUp} className="p-5 rounded-xl relative"
          style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}>
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-400/30 to-transparent" />
          <h2 className="text-white font-mono font-bold text-sm tracking-wider mb-4">TASK CATEGORIES</h2>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={45} outerRadius={75} paddingAngle={3} dataKey="value">
                {pieData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} stroke="transparent" />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {pieData.map((item, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
                  <span className="text-white/50 text-xs font-mono">{item.name}</span>
                </div>
                <span className="text-white/70 text-xs font-mono">{item.value}%</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bar chart + Activity feed */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-4">
        {/* Bar chart */}
        <motion.div variants={fadeUp} className="xl:col-span-3 p-5 rounded-xl relative"
          style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}>
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-400/30 to-transparent" />
          <h2 className="text-white font-mono font-bold text-sm tracking-wider mb-4">WEEKLY MISSION LOG</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={barData} barSize={10}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis dataKey="day" tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10, fontFamily: "monospace" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10, fontFamily: "monospace" }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="completed" name="Completed" fill="#22d3ee" radius={[4, 4, 0, 0]} opacity={0.8} />
              <Bar dataKey="failed" name="Failed" fill="#ef4444" radius={[4, 4, 0, 0]} opacity={0.8} />
              <Bar dataKey="queued" name="Queued" fill="#a855f7" radius={[4, 4, 0, 0]} opacity={0.8} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Activity feed */}
        <motion.div variants={fadeUp} className="xl:col-span-2 p-5 rounded-xl relative"
          style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}>
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent" />
          <h2 className="text-white font-mono font-bold text-sm tracking-wider mb-4">LIVE ACTIVITY</h2>
          <div className="space-y-3">
            {recentActivity.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-start gap-3 p-3 rounded-lg"
                style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.04)" }}
              >
                <div className="flex-shrink-0 mt-0.5">
                  <div className={`w-2 h-2 rounded-full ${
                    item.status === "completed" ? "bg-emerald-400" :
                    item.status === "active" ? "bg-cyan-400" : "bg-yellow-400"
                  }`}
                    style={item.status === "active" ? { boxShadow: "0 0 8px rgba(0,255,255,0.6)" } : {}}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white/70 text-xs font-mono truncate">{item.task}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-white/30 text-[10px] font-mono">{item.bot}</span>
                    <span className="text-white/20 text-[10px] font-mono">·</span>
                    <span className="text-white/30 text-[10px] font-mono">{item.time}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom robot status strip */}
      <motion.div variants={fadeUp} className="p-5 rounded-xl relative"
        style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent" />
        <h2 className="text-white font-mono font-bold text-sm tracking-wider mb-4">QUICK FLEET STATUS</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-7 gap-3">
          {["Alpha", "Beta", "Gamma", "Delta", "Epsilon", "Zeta", "Eta"].map((name, i) => {
            const battery = 40 + Math.floor(Math.random() * 60);
            const online = i !== 4;
            return (
              <div key={name} className="p-3 rounded-lg text-center"
                style={{ background: "rgba(0,255,255,0.03)", border: `1px solid ${online ? "rgba(0,255,255,0.1)" : "rgba(255,255,255,0.04)"}` }}>
                <div className="w-8 h-8 rounded-full mx-auto mb-2 flex items-center justify-center"
                  style={{ background: online ? "rgba(0,255,255,0.1)" : "rgba(255,255,255,0.04)" }}>
                  <Bot className="w-4 h-4" style={{ color: online ? "#22d3ee" : "rgba(255,255,255,0.2)" }} />
                </div>
                <p className="text-xs font-mono text-white/60 mb-1">{name}</p>
                <div className="flex items-center gap-1 justify-center">
                  <Battery className="w-3 h-3" style={{ color: battery > 50 ? "#10b981" : "#f59e0b" }} />
                  <span className="text-[10px] font-mono" style={{ color: battery > 50 ? "#10b981" : "#f59e0b" }}>{battery}%</span>
                </div>
                <div className="mt-1.5 h-1 rounded-full bg-white/5 overflow-hidden">
                  <div className="h-full rounded-full transition-all"
                    style={{ width: `${battery}%`, background: battery > 50 ? "#10b981" : "#f59e0b" }} />
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>
    </motion.div>
  );
}
