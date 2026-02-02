"use client";

import React from 'react';
import {
  Camera,
  Radio,
  Bell,
  Clock,
  Shield,
  Unlock,
  Lightbulb,
  Siren,
  Home,
  Car,
  TreePine,
  Play,
  Activity,
  AlertTriangle,
  DoorOpen,
  Video,
  WifiOff
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/primitives';

export default function Dashboard() {
  return (
    <div className="space-y-6">

      {/* 1. Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          label="Active Cameras"
          value="8"
          icon={Camera}
          color="text-emerald-400"
          bgIcon="bg-emerald-500/10"
        />
        <MetricCard
          label="Connected Sensors"
          value="24"
          icon={Radio}
          color="text-sky-400"
          bgIcon="bg-sky-500/10"
        />
        <MetricCard
          label="Alerts Today"
          value="3"
          icon={Bell}
          color="text-amber-400"
          bgIcon="bg-amber-500/10"
        />
        <MetricCard
          label="Last Check"
          value="2m ago"
          icon={Clock}
          color="text-slate-200"
          bgIcon="bg-slate-500/10"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Left Column (Main) */}
        <div className="lg:col-span-2 space-y-6">

          {/* System Status */}
          <div className="bg-[#0A0B12] border border-slate-800 rounded-2xl p-6 h-[400px] flex flex-col relative overflow-hidden group">
            <div className="flex justify-between items-start z-10">
              <h2 className="text-xl font-bold text-white">System Status</h2>
              <div className="flex gap-2">
                <div className="px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-xs font-bold uppercase tracking-wider flex items-center gap-2">
                  <Shield size={14} /> Arm
                </div>
                <div className="px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-400 text-xs font-bold uppercase tracking-wider opacity-50 cursor-pointer hover:opacity-100 transition-opacity">
                  Disarm
                </div>
              </div>
            </div>

            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-64 h-64 rounded-full bg-emerald-500/5 border-4 border-emerald-500/10 flex items-center justify-center animate-pulse-slow relative">
                <div className="absolute inset-0 bg-emerald-500/5 blur-3xl rounded-full" />
                <Shield className="w-24 h-24 text-emerald-500/80 drop-shadow-[0_0_15px_rgba(16,185,129,0.5)]" />
              </div>
            </div>
          </div>

          {/* Security Zones */}
          <div className="bg-[#0A0B12] border border-slate-800 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-white mb-4">Security Zone</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <ZoneCard label="Living Room" count="6 devices" status="Secure" icon={Home} color="emerald" />
              <ZoneCard label="Main Entrance" count="4 devices" status="Secure" icon={DoorOpen} color="emerald" />
              <ZoneCard label="Back Garden" count="3 devices" status="Secure" icon={TreePine} color="emerald" />
              <ZoneCard label="Garage" count="2 devices" status="Secure" icon={Car} color="emerald" />
            </div>
          </div>

          {/* Live Cameras */}
          <div className="bg-[#0A0B12] border border-slate-800 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-white mb-4">Live Cameras</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <CameraPreview label="Front Door" location="Main Entrance" />
              <CameraPreview label="Live Backyard" location="Garden Area" />
            </div>
          </div>

        </div>

        {/* Right Column (Utils) */}
        <div className="lg:col-span-1 space-y-6">

          {/* Quick Controls */}
          <div className="bg-[#0A0B12] border border-slate-800 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-white mb-4">Quick Controls</h3>
            <div className="grid grid-cols-2 gap-4">
              <ControlBtn label="All Cameras" status="Active" icon={Camera} active />
              <ControlBtn label="Alarm System" status="Active" icon={Siren} active />
              <ControlBtn label="Smart Locks" status="Active" icon={Unlock} active />
              <ControlBtn label="Security Lights" status="Inactive" icon={Lightbulb} active={false} />
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-[#0A0B12] border border-slate-800 rounded-2xl p-6 h-[500px] overflow-hidden flex flex-col">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-white">Recent Activity</h3>
              <span className="text-xs text-sky-500 font-medium cursor-pointer hover:text-sky-400">View All</span>
            </div>

            <div className="space-y-6 overflow-y-auto pr-2 custom-scrollbar">
              <ActivityItem
                title="Motion detected in garden"
                time="2 minutes ago"
                icon={Activity}
                type="warning"
              />
              <ActivityItem
                title="Front door opened"
                time="2 minutes ago"
                icon={DoorOpen}
                type="neutral"
              />
              <ActivityItem
                title="Motion detected in garden"
                time="2 minutes ago"
                icon={Video}
                type="alert"
              />
              <ActivityItem
                title="Motion detected in garden"
                time="4 minutes ago"
                icon={Bell}
                type="neutral"
              />
              <ActivityItem
                title="Motion detected in garden"
                time="6 minutes ago"
                icon={Bell}
                type="neutral"
              />
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

// --- Sub Components ---

const MetricCard = ({ label, value, icon: Icon, color, bgIcon }: any) => (
  <div className="bg-[#0A0B12] border border-slate-800 rounded-xl p-5 flex flex-col justify-between min-h-[160px] relative overflow-hidden">
    <div className="flex justify-between items-start z-10">
      <h4 className="text-4xl font-bold text-white">{value}</h4>
      <div className={cn("p-2 rounded-lg", bgIcon)}>
        <Icon size={20} className={color} />
      </div>
    </div>
    <p className="text-slate-400 text-sm font-medium z-10">{label}</p>
    {/* Glow effect */}
    <div className={cn("absolute -top-4 -right-4 w-24 h-24 rounded-full blur-2xl opacity-10", color.replace('text-', 'bg-'))} />
  </div>
);

const ZoneCard = ({ label, count, status, icon: Icon, color }: any) => (
  <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-4 flex flex-col gap-3 group hover:border-sky-500/30 transition-colors cursor-pointer">
    <div className="flex justify-between items-start">
      <div className="p-2 bg-slate-800/80 rounded-lg text-sky-500 group-hover:text-white group-hover:bg-sky-500 transition-all">
        <Icon size={18} />
      </div>
      <div className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
        <span className="text-[10px] uppercase font-bold text-emerald-500">{status}</span>
      </div>
    </div>
    <div>
      <h4 className="font-bold text-slate-100 text-sm group-hover:text-sky-400 transition-colors">{label}</h4>
      <p className="text-slate-500 text-xs">{count}</p>
    </div>
  </div>
);

const CameraPreview = ({ label, location }: any) => (
  <div className="aspect-video bg-black rounded-xl relative border border-slate-800 overflow-hidden group cursor-pointer hover:border-sky-500/30 transition-all">
    <div className="absolute top-4 left-4 z-10 px-2 py-1 bg-red-600 rounded flex items-center gap-1.5">
      <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
      <span className="text-[10px] font-bold text-white uppercase">Live</span>
    </div>

    {/* Play Button Overlay */}
    <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-[2px]">
      <div className="w-12 h-12 rounded-full border-2 border-white/50 flex items-center justify-center">
        <Play className="fill-white text-white translate-x-0.5" size={20} />
      </div>
    </div>

    <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
      <h4 className="text-white font-bold text-sm">{label}</h4>
      <p className="text-slate-400 text-xs">{location}</p>
    </div>
  </div>
);

const ControlBtn = ({ label, status, icon: Icon, active }: any) => (
  <button className={cn(
    "flex flex-col items-center justify-center p-6 rounded-2xl border transition-all duration-300 group",
    active
      ? "bg-slate-900/40 border-slate-700 hover:border-sky-500/50"
      : "bg-slate-900/20 border-slate-800 opacity-60 hover:opacity-100"
  )}>
    <Icon size={28} className={cn("mb-3 transition-transform group-hover:scale-110 duration-300", active ? "text-sky-500" : "text-slate-500")} />
    <span className="text-sm font-bold text-slate-200">{label}</span>
    <span className={cn("text-xs font-medium mt-1 uppercase", active ? "text-emerald-500" : "text-slate-600")}>
      {status}
    </span>
  </button>
);

const ActivityItem = ({ title, time, icon: Icon, type }: any) => {
  const colors: any = {
    warning: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    info: 'text-sky-500 bg-sky-500/10 border-sky-500/20',
    alert: 'text-red-500 bg-red-500/10 border-red-500/20',
    neutral: 'text-slate-400 bg-slate-500/10 border-slate-500/20'
  };

  return (
    <div className="flex gap-4 items-start group">
      <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border", colors[type] || colors.neutral)}>
        <Icon size={18} />
      </div>
      <div className="pt-1 border-b border-slate-800 pb-6 w-full group-last:border-0 group-last:pb-0 relative">
        <h4 className="font-bold text-slate-200 text-sm group-hover:text-sky-400 transition-colors">{title}</h4>
        <p className="text-slate-500 text-xs mt-1">{time}</p>
      </div>
    </div>
  );
};
