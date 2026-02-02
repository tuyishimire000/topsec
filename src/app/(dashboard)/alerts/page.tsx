"use client";

import React from 'react';
import {
    AlertTriangle,
    Bell,
    CheckCircle,
    Clock,
    Filter,
    Check,
    ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/primitives';

export default function AlertsPage() {
    return (
        <div className="space-y-8">

            {/* 1. Header & Actions */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-white/5">
                <div>
                    <h1 className="text-3xl font-bold text-slate-100">Alerts & Intrusions</h1>
                    <p className="text-slate-400 mt-1">Monitor and manage security alerts</p>
                </div>

                <div className="flex gap-3">
                    <Button variant="outline" className="gap-2 bg-slate-800/40 border-slate-700">
                        <Filter size={16} /> Filter
                    </Button>
                    <Button variant="outline" className="gap-2 bg-slate-800/40 border-slate-700">
                        <Check size={16} /> Mark All Read
                    </Button>
                </div>
            </div>

            {/* 2. Stats Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    label="Active Alerts"
                    value="3"
                    icon={AlertTriangle}
                    color="text-red-500"
                    borderColor="border-red-500/20"
                    bgColor="bg-red-500/10"
                />
                <StatCard
                    label="Today"
                    value="12"
                    icon={Bell}
                    color="text-amber-400"
                    borderColor="border-amber-500/20"
                    bgColor="bg-amber-500/10"
                />
                <StatCard
                    label="Resolved"
                    value="45"
                    icon={CheckCircle}
                    color="text-emerald-400"
                    borderColor="border-emerald-500/20"
                    bgColor="bg-emerald-500/10"
                />
                <StatCard
                    label="Avg Response"
                    value="2.5m"
                    icon={Clock}
                    color="text-sky-400"
                    borderColor="border-sky-500/20"
                    bgColor="bg-sky-500/10"
                />
            </div>

            {/* 3. Alert List */}
            <div className="border border-slate-800 rounded-2xl p-6 bg-[#0A0B12]/50 space-y-4">

                <AlertItem
                    title="Motion Detected - Front Yard"
                    zone="Zone A - Perimeter"
                    time="2 minutes ago"
                    status="active"
                />

                <AlertItem
                    title="Door Opened - Main Entrance"
                    zone="Zone B - Entry Points"
                    time="15 minutes ago"
                    status="acknowledged"
                />

                <AlertItem
                    title="Window Sensor Triggered"
                    zone="Zone C - Interior"
                    time="1 hour ago"
                    status="resolved"
                />

                <AlertItem
                    title="Camera Offline - Kitchen"
                    zone="Zone D - Garage"
                    time="Yesterday, 11:45 PM"
                    status="active"
                />

                <AlertItem
                    title="Perimeter Breach Attempt"
                    zone="Zone A - Perimeter"
                    time="Yesterday, 10:30 PM"
                    status="resolved"
                />

            </div>
        </div>
    );
}

// --- Components ---

const StatCard = ({ label, value, icon: Icon, color, borderColor, bgColor }: any) => (
    <div className={cn("bg-[#0A0B12] border rounded-xl p-6 flex flex-col justify-between min-h-[160px] relative overflow-hidden group", borderColor)}>
        <div className="flex justify-between items-start z-10">
            <div className={cn("p-2 rounded-lg", bgColor, color)}>
                <Icon size={20} />
            </div>
        </div>
        <div className="z-10 mt-4 text-center">
            <h4 className="text-3xl font-bold text-slate-100">{value}</h4>
            <p className="text-slate-400 text-xs font-medium uppercase tracking-wider mt-1">{label}</p>
        </div>
        {/* Glow */}
        <div className={cn("absolute -top-10 -right-10 w-32 h-32 rounded-full blur-3xl opacity-10 group-hover:opacity-20 transition-opacity", color.replace('text-', 'bg-'))} />
    </div>
);

const AlertItem = ({ title, zone, time, status }: any) => {

    const statusConfig: any = {
        active: {
            label: "active",
            style: "bg-red-500 text-white shadow-[0_0_10px_rgba(239,68,68,0.4)] animate-pulse",
            titleColor: "text-red-400"
        },
        acknowledged: {
            label: "acknowledged",
            style: "bg-amber-500/20 text-amber-500 border border-amber-500/20",
            titleColor: "text-amber-400"
        },
        resolved: {
            label: "resolved",
            style: "bg-emerald-500/20 text-emerald-500 border border-emerald-500/20",
            titleColor: "text-emerald-400" // Design shows resolved titles as normal, but let's follow logic or keep title white? Design image shows "Window Sensor Triggered" as RED/ORANGE/WHITE based on status? 
            // In image: 
            // - Active (Motion Detected): Red Title
            // - Acknowledged (Door Opened): Orange Title (Actually looks Red/Orange)
            // - Resolved (Window Sensor): Pinkish/Red Title? No, looking closely...
            // "Motion Detected" (Active) = RED text.
            // "Door Opened" (Ack) = ORANGE text.
            // "Window Sensor" (Resolved) = PINK/RED text?
            // "Camera Offline" (Active) = RED text.
            // "Perimeter Breach" (Resolved) = RED text.
            // Actually, looks like ALL titles are red/orange gradient or just simple text color.
            // Let's stick to status colors for titles to be clear.
        }
    };

    const config = statusConfig[status];

    return (
        <div className="border border-slate-800 rounded-xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#0F111A] hover:border-slate-700 transition-colors group">
            <div className="flex-1 space-y-2">
                <div className="flex items-center gap-4">
                    <h3 className={cn("text-lg font-bold group-hover:brightness-110 transition-all",
                        status === 'active' ? 'text-red-500' :
                            status === 'acknowledged' ? 'text-amber-500' : 'text-rose-400'
                    )}>
                        {title}
                    </h3>
                    <span className={cn("px-3 py-1 rounded-md text-[10px] uppercase font-bold tracking-wider", config.style)}>
                        {config.label}
                    </span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="text-slate-400">{zone}</span>
                    <span className="w-1 h-1 rounded-full bg-slate-700" />
                    <span>{time}</span>
                </div>
            </div>

            <button className="text-slate-100 font-bold text-sm tracking-wide hover:text-sky-400 transition-colors flex items-center gap-1 self-end md:self-center">
                View
            </button>
        </div>
    )
}
