"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import {
  User, Bell, Shield, Wifi, Cpu, Moon, Sun, Volume2,
  VolumeX, Globe, Save, AlertTriangle, ChevronRight, ToggleLeft, ToggleRight,
} from "lucide-react";

const Toggle = ({ enabled, onToggle }: { enabled: boolean; onToggle: () => void }) => (
  <button
    onClick={onToggle}
    className="relative w-11 h-6 rounded-full transition-all duration-300 flex-shrink-0"
    style={{
      background: enabled
        ? "linear-gradient(135deg, #22d3ee, #0ea5e9)"
        : "rgba(255,255,255,0.08)",
      border: `1px solid ${enabled ? "rgba(34,211,238,0.4)" : "rgba(255,255,255,0.1)"}`,
      boxShadow: enabled ? "0 0 12px rgba(34,211,238,0.3)" : "none",
    }}
  >
    <motion.div
      animate={{ x: enabled ? 20 : 2 }}
      transition={{ type: "spring" as const, stiffness: 300, damping: 25 }}
      className="absolute top-0.5 w-4 h-4 rounded-full bg-white"
      style={{ boxShadow: "0 1px 4px rgba(0,0,0,0.3)" }}
    />
  </button>
);

const Section = ({ title, icon: Icon, color, children }: {
  title: string; icon: React.ElementType; color: string; children: React.ReactNode;
}) => (
  <div className="rounded-xl overflow-hidden"
    style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}>
    <div className="h-px w-full" style={{ background: `linear-gradient(90deg, transparent, ${color}50, transparent)` }} />
    <div className="px-5 py-4 flex items-center gap-3 border-b border-white/5">
      <div className="w-8 h-8 rounded-lg flex items-center justify-center"
        style={{ background: `${color}15`, border: `1px solid ${color}30` }}>
        <Icon className="w-4 h-4" style={{ color }} />
      </div>
      <h2 className="text-white font-mono font-bold text-sm tracking-wider">{title}</h2>
    </div>
    <div className="p-5 space-y-4">{children}</div>
  </div>
);

const SettingRow = ({ label, sub, children }: { label: string; sub?: string; children: React.ReactNode }) => (
  <div className="flex items-center justify-between gap-4">
    <div>
      <p className="text-white/70 text-sm font-mono">{label}</p>
      {sub && <p className="text-white/30 text-xs font-mono mt-0.5">{sub}</p>}
    </div>
    {children}
  </div>
);

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    darkMode: true,
    notifications: true,
    sound: false,
    autoUpdate: true,
    telemetry: true,
    twoFactor: false,
    remoteAccess: true,
    lowPowerMode: false,
    debugMode: false,
    autoReturn: true,
  });

  const toggle = (key: keyof typeof settings) =>
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));

  const [saved, setSaved] = useState(false);
  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold font-mono text-white tracking-wider">
            SYSTEM <span className="text-cyan-400">SETTINGS</span>
          </h1>
          <p className="text-white/30 text-xs font-mono mt-1">NEO fleet configuration & preferences</p>
        </div>
        <motion.button
          onClick={handleSave}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-mono transition-all"
          style={{
            background: saved ? "rgba(16,185,129,0.15)" : "rgba(0,255,255,0.1)",
            border: `1px solid ${saved ? "rgba(16,185,129,0.3)" : "rgba(0,255,255,0.25)"}`,
            color: saved ? "#10b981" : "#22d3ee",
          }}
        >
          <Save className="w-4 h-4" />
          {saved ? "Saved!" : "Save Changes"}
        </motion.button>
      </div>

      {/* Profile */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
        <Section title="Operator Profile" icon={User} color="#a855f7">
          <div className="flex items-center gap-4 p-4 rounded-lg" style={{ background: "rgba(168,85,247,0.06)", border: "1px solid rgba(168,85,247,0.12)" }}>
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center text-white font-bold text-lg font-mono">
              OP
            </div>
            <div className="flex-1">
              <p className="text-white font-mono font-semibold">Operator Admin</p>
              <p className="text-white/40 text-sm font-mono mt-0.5">admin@1x.tech</p>
              <p className="text-purple-400/60 text-xs font-mono mt-1">Access Level: ADMINISTRATOR</p>
            </div>
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono"
              style={{ border: "1px solid rgba(168,85,247,0.25)", color: "rgba(168,85,247,0.8)" }}>
              Edit <ChevronRight className="w-3 h-3" />
            </button>
          </div>

          {[
            { label: "Display Name", value: "Operator Admin" },
            { label: "Email Address", value: "admin@1x.tech" },
            { label: "Time Zone", value: "UTC+0 (London)" },
          ].map((field) => (
            <div key={field.label}>
              <label className="block text-xs text-white/30 font-mono tracking-widest uppercase mb-1.5">{field.label}</label>
              <input
                defaultValue={field.value}
                className="w-full px-4 py-2.5 rounded-lg text-sm font-mono text-white/70 outline-none transition-all"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
                onFocus={(e) => e.target.style.borderColor = "rgba(0,255,255,0.3)"}
                onBlur={(e) => e.target.style.borderColor = "rgba(255,255,255,0.08)"}
              />
            </div>
          ))}
        </Section>
      </motion.div>

      {/* Appearance */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <Section title="Appearance & Interface" icon={Sun} color="#f59e0b">
          <SettingRow label="Dark Mode" sub="Enable dark theme across the dashboard">
            <Toggle enabled={settings.darkMode} onToggle={() => toggle("darkMode")} />
          </SettingRow>
          <SettingRow label="Sound Effects" sub="Play audio feedback on robot events">
            <Toggle enabled={settings.sound} onToggle={() => toggle("sound")} />
          </SettingRow>
          <SettingRow label="Compact Mode" sub="Reduce spacing for denser data display">
            <Toggle enabled={false} onToggle={() => {}} />
          </SettingRow>
          <SettingRow label="Language">
            <select className="px-3 py-1.5 rounded-lg text-xs font-mono text-white/60 outline-none"
              style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)" }}>
              <option>English (US)</option>
              <option>Japanese</option>
              <option>German</option>
            </select>
          </SettingRow>
        </Section>
      </motion.div>

      {/* Notifications */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
        <Section title="Notifications" icon={Bell} color="#22d3ee">
          <SettingRow label="Push Notifications" sub="Receive alerts for mission events">
            <Toggle enabled={settings.notifications} onToggle={() => toggle("notifications")} />
          </SettingRow>
          <SettingRow label="Battery Alerts" sub="Notify when robots fall below 20%">
            <Toggle enabled={true} onToggle={() => {}} />
          </SettingRow>
          <SettingRow label="Mission Complete" sub="Alert when missions finish">
            <Toggle enabled={true} onToggle={() => {}} />
          </SettingRow>
          <SettingRow label="Error Alerts" sub="Critical system notifications">
            <Toggle enabled={true} onToggle={() => {}} />
          </SettingRow>
        </Section>
      </motion.div>

      {/* Security */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <Section title="Security & Access" icon={Shield} color="#10b981">
          <SettingRow label="Two-Factor Authentication" sub="Extra security layer for login">
            <Toggle enabled={settings.twoFactor} onToggle={() => toggle("twoFactor")} />
          </SettingRow>
          <SettingRow label="Remote Access" sub="Allow external system connections">
            <Toggle enabled={settings.remoteAccess} onToggle={() => toggle("remoteAccess")} />
          </SettingRow>
          <SettingRow label="Auto-lock" sub="Lock dashboard after inactivity">
            <select className="px-3 py-1.5 rounded-lg text-xs font-mono text-white/60 outline-none"
              style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)" }}>
              <option>15 minutes</option>
              <option>30 minutes</option>
              <option>1 hour</option>
              <option>Never</option>
            </select>
          </SettingRow>
        </Section>
      </motion.div>

      {/* Robot Settings */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
        <Section title="Robot Configuration" icon={Cpu} color="#6366f1">
          <SettingRow label="Auto-Update Firmware" sub="Automatically apply fleet updates">
            <Toggle enabled={settings.autoUpdate} onToggle={() => toggle("autoUpdate")} />
          </SettingRow>
          <SettingRow label="Low Power Mode" sub="Reduce robot performance to save energy">
            <Toggle enabled={settings.lowPowerMode} onToggle={() => toggle("lowPowerMode")} />
          </SettingRow>
          <SettingRow label="Auto-Return to Base" sub="Return to dock when idle">
            <Toggle enabled={settings.autoReturn} onToggle={() => toggle("autoReturn")} />
          </SettingRow>
          <SettingRow label="Debug Telemetry" sub="Send detailed logs to 1X engineering">
            <Toggle enabled={settings.debugMode} onToggle={() => toggle("debugMode")} />
          </SettingRow>
          <SettingRow label="Max Operating Speed">
            <select className="px-3 py-1.5 rounded-lg text-xs font-mono text-white/60 outline-none"
              style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)" }}>
              <option>Normal (0.8 m/s)</option>
              <option>Slow (0.4 m/s)</option>
              <option>Fast (1.2 m/s)</option>
            </select>
          </SettingRow>
        </Section>
      </motion.div>

      {/* Danger zone */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <div className="rounded-xl overflow-hidden"
          style={{ background: "rgba(239,68,68,0.03)", border: "1px solid rgba(239,68,68,0.15)" }}>
          <div className="px-5 py-4 flex items-center gap-3 border-b border-red-500/10">
            <AlertTriangle className="w-4 h-4 text-red-400" />
            <h2 className="text-red-400 font-mono font-bold text-sm tracking-wider">DANGER ZONE</h2>
          </div>
          <div className="p-5 space-y-3">
            {[
              { label: "Reset All Settings", sub: "Restore all settings to factory defaults" },
              { label: "Wipe Fleet Data", sub: "Permanently delete all mission and telemetry data" },
              { label: "Deactivate Account", sub: "Remove this operator account from the system" },
            ].map((action) => (
              <div key={action.label} className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-white/60 text-sm font-mono">{action.label}</p>
                  <p className="text-white/25 text-xs font-mono mt-0.5">{action.sub}</p>
                </div>
                <button className="px-3 py-1.5 rounded-lg text-xs font-mono transition-all hover:bg-red-500/10"
                  style={{ border: "1px solid rgba(239,68,68,0.25)", color: "rgba(239,68,68,0.7)" }}>
                  Execute
                </button>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
