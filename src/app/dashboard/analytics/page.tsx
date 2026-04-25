"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import {
  AreaChart, Area, BarChart, Bar, RadarChart, Radar, PolarGrid,
  PolarAngleAxis, LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PolarRadiusAxis,
} from "recharts";
import { TrendingUp, TrendingDown, Minus, Filter, Download, Calendar } from "lucide-react";

const timeSeriesData = Array.from({ length: 30 }, (_, i) => ({
  day: `Apr ${i + 1}`,
  alpha: 60 + Math.random() * 40,
  beta: 50 + Math.random() * 35,
  gamma: 70 + Math.random() * 28,
  avg: 55 + Math.random() * 42,
}));

const radarData = [
  { subject: "Speed", Alpha: 90, Beta: 75, Gamma: 88 },
  { subject: "Accuracy", Alpha: 95, Beta: 88, Gamma: 92 },
  { subject: "Endurance", Alpha: 80, Beta: 92, Gamma: 70 },
  { subject: "Adaptability", Alpha: 70, Beta: 85, Gamma: 95 },
  { subject: "Safety", Alpha: 98, Beta: 96, Gamma: 97 },
  { subject: "Efficiency", Alpha: 88, Beta: 80, Gamma: 93 },
];

const hourlyData = Array.from({ length: 24 }, (_, i) => ({
  hour: `${i}:00`,
  tasks: Math.floor(5 + Math.random() * 25),
  energy: (0.1 + Math.random() * 0.4).toFixed(2),
}));

const metrics = [
  { label: "Avg. Task Duration", value: "4.2 min", change: -8, unit: "vs last week" },
  { label: "Fleet Efficiency", value: "94.6%", change: 2.1, unit: "vs last month" },
  { label: "Total Uptime Hours", value: "1,284h", change: 12, unit: "this month" },
  { label: "Energy Per Task", value: "0.18 kWh", change: -5, unit: "vs last week" },
  { label: "Tasks Completed", value: "2,841", change: 18, unit: "this month" },
  { label: "Error Rate", value: "0.4%", change: -43, unit: "vs last month" },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg p-3 text-xs font-mono"
      style={{ background: "rgba(0,15,30,0.95)", border: "1px solid rgba(0,255,255,0.2)" }}>
      <p className="text-cyan-400/70 mb-1">{label}</p>
      {payload.map((p: any, i: number) => (
        <p key={i} style={{ color: p.color }}>{p.name}: {typeof p.value === "number" ? p.value.toFixed(1) : p.value}</p>
      ))}
    </div>
  );
};

export default function AnalyticsPage() {
  const [range, setRange] = useState("30d");
  const ranges = ["7d", "30d", "90d", "1y"];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold font-mono text-white tracking-wider">
            DEEP <span className="text-cyan-400">ANALYTICS</span>
          </h1>
          <p className="text-white/30 text-xs font-mono mt-1">Fleet performance intelligence</p>
        </div>
        <div className="flex items-center gap-2">
          {ranges.map(r => (
            <button key={r} onClick={() => setRange(r)}
              className="px-3 py-1.5 rounded-lg text-xs font-mono transition-all"
              style={{
                background: range === r ? "rgba(0,255,255,0.12)" : "rgba(255,255,255,0.03)",
                border: `1px solid ${range === r ? "rgba(0,255,255,0.3)" : "rgba(255,255,255,0.06)"}`,
                color: range === r ? "#22d3ee" : "rgba(255,255,255,0.4)",
              }}>
              {r}
            </button>
          ))}
          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-all"
            style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.4)" }}>
            <Download className="w-3 h-3" /> Export
          </button>
        </div>
      </div>

      {/* Metric cards */}
      <div className="grid grid-cols-2 xl:grid-cols-3 gap-3">
        {metrics.map((m, i) => {
          const isPos = m.change > 0;
          const isNeg = m.change < 0;
          const isNeutral = m.change === 0;
          const trendColor = isPos ? "#10b981" : isNeg ? "#ef4444" : "#6b7280";
          const TrendIcon = isPos ? TrendingUp : isNeg ? TrendingDown : Minus;
          return (
            <motion.div key={i}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              whileHover={{ y: -3 }}
              className="p-4 rounded-xl"
              style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}>
              <p className="text-white/35 text-[10px] font-mono tracking-widest uppercase mb-2">{m.label}</p>
              <p className="text-2xl font-black font-mono text-white mb-2">{m.value}</p>
              <div className="flex items-center gap-1.5 text-xs font-mono" style={{ color: trendColor }}>
                <TrendIcon className="w-3 h-3" />
                <span>{Math.abs(m.change)}% {m.unit}</span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Time series chart */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
        className="p-5 rounded-xl relative"
        style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent" />
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-white font-mono font-bold text-sm tracking-wider">ROBOT PERFORMANCE OVER TIME</h2>
            <p className="text-white/30 text-xs font-mono mt-0.5">Tasks completed per robot · Last {range}</p>
          </div>
          <div className="flex gap-4 text-xs font-mono">
            {[{ name: "Alpha", color: "#22d3ee" }, { name: "Beta", color: "#a855f7" }, { name: "Gamma", color: "#10b981" }].map(r => (
              <div key={r.name} className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: r.color }} />
                <span className="text-white/40">{r.name}</span>
              </div>
            ))}
          </div>
        </div>
        <ResponsiveContainer width="100%" height={240}>
          <AreaChart data={timeSeriesData}>
            <defs>
              {[["alpha", "#22d3ee"], ["beta", "#a855f7"], ["gamma", "#10b981"]].map(([key, color]) => (
                <linearGradient key={key} id={`g_${key}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={color} stopOpacity={0.2} />
                  <stop offset="95%" stopColor={color} stopOpacity={0} />
                </linearGradient>
              ))}
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
            <XAxis dataKey="day" tick={{ fill: "rgba(255,255,255,0.25)", fontSize: 9, fontFamily: "monospace" }} axisLine={false} tickLine={false} interval={4} />
            <YAxis tick={{ fill: "rgba(255,255,255,0.25)", fontSize: 9, fontFamily: "monospace" }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="alpha" name="Alpha" stroke="#22d3ee" strokeWidth={1.5} fill="url(#g_alpha)" />
            <Area type="monotone" dataKey="beta" name="Beta" stroke="#a855f7" strokeWidth={1.5} fill="url(#g_beta)" />
            <Area type="monotone" dataKey="gamma" name="Gamma" stroke="#10b981" strokeWidth={1.5} fill="url(#g_gamma)" />
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {/* Radar chart */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="p-5 rounded-xl relative"
          style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}>
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-400/30 to-transparent" />
          <h2 className="text-white font-mono font-bold text-sm tracking-wider mb-4">CAPABILITY MATRIX</h2>
          <ResponsiveContainer width="100%" height={260}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="rgba(255,255,255,0.08)" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: "rgba(255,255,255,0.35)", fontSize: 10, fontFamily: "monospace" }} />
              <PolarRadiusAxis tick={false} axisLine={false} />
              <Radar name="Alpha" dataKey="Alpha" stroke="#22d3ee" fill="#22d3ee" fillOpacity={0.12} strokeWidth={1.5} />
              <Radar name="Beta" dataKey="Beta" stroke="#a855f7" fill="#a855f7" fillOpacity={0.1} strokeWidth={1.5} />
              <Radar name="Gamma" dataKey="Gamma" stroke="#10b981" fill="#10b981" fillOpacity={0.1} strokeWidth={1.5} />
              <Tooltip content={<CustomTooltip />} />
            </RadarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Hourly bar */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
          className="p-5 rounded-xl relative"
          style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}>
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-400/30 to-transparent" />
          <h2 className="text-white font-mono font-bold text-sm tracking-wider mb-4">HOURLY TASK DISTRIBUTION</h2>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={hourlyData} barSize={6}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis dataKey="hour" tick={{ fill: "rgba(255,255,255,0.25)", fontSize: 8, fontFamily: "monospace" }} axisLine={false} tickLine={false} interval={3} />
              <YAxis tick={{ fill: "rgba(255,255,255,0.25)", fontSize: 9, fontFamily: "monospace" }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="tasks" name="Tasks" fill="#22d3ee" radius={[3, 3, 0, 0]} opacity={0.75} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>
    </div>
  );
}
