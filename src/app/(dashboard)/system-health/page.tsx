"use client";

import React from 'react';
import {
    Activity,
    CheckCircle2,
    Wifi,
    BatteryWarning,
    Download,
    RotateCw,
    Server,
    HardDrive,
    Cpu
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/primitives';

export default function SystemHealthPage() {
    return (
        <div className="space-y-8">

            {/* 1. Header & Actions */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-white/5">
                <div>
                    <h1 className="text-3xl font-bold text-slate-100">System Health & Maintenance</h1>
                    <p className="text-slate-400 mt-1">Monitor system performance and manage updates</p>
                </div>

                <div>
                    <Button className="gap-2 bg-cyan-700 hover:bg-cyan-600 text-white border-0 font-bold px-6 shadow-[0_0_15px_rgba(6,182,212,0.3)]">
                        <RotateCw size={18} className="text-white" /> Run Diagnostics
                    </Button>
                </div>
            </div>

            {/* 2. Stats Row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                <HealthStatCard icon={CheckCircle2} value="Healthy" label="Overall Status" color="text-emerald-500" border="border-emerald-500/20" bg="bg-emerald-500/10" />
                <HealthStatCard icon={Wifi} value="95 Mbps" label="Network Speed" color="text-sky-500" border="border-sky-500/20" bg="bg-sky-500/10" />
                <HealthStatCard icon={BatteryWarning} value="2" label="Low Battery" color="text-amber-500" border="border-amber-500/20" bg="bg-amber-500/10" />
                <HealthStatCard icon={Download} value="3" label="Updates Available" color="text-cyan-500" border="border-cyan-500/20" bg="bg-cyan-500/10" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                {/* 3. System Components */}
                <div className="border border-slate-800 rounded-2xl p-8 bg-[#0A0B12] flex flex-col h-full">
                    <div className="mb-8">
                        <h3 className="text-xl font-bold text-slate-100">System Components</h3>
                        <p className="text-slate-500 text-sm mt-1">Core infrastructure status</p>
                    </div>

                    <div className="space-y-6">
                        <ComponentRow
                            name="Main Control Hub"
                            version="v2.4.1"
                            uptime="99.9% uptime"
                            status="healthy"
                        />
                        <ComponentRow
                            name="Network Gateway"
                            version="v1.8.3"
                            uptime="99.8% uptime"
                            status="healthy"
                        />
                        <ComponentRow
                            name="Camera Server"
                            version="v3.1.0"
                            uptime="98.5% uptime"
                            status="healthy"
                        />
                        <ComponentRow
                            name="Sensor Bridge"
                            version="v2.0.5"
                            uptime="99.7% uptime"
                            status="warning"
                        />
                    </div>
                </div>

                {/* 4. Right Column: Performance & Updates */}
                <div className="space-y-8">

                    {/* Storage & Performance */}
                    <div className="border border-slate-800 rounded-2xl p-8 bg-[#0A0B12]">
                        <div className="mb-8 text-center">
                            <h3 className="text-lg font-bold text-slate-100">Storage & Performance</h3>
                            <p className="text-slate-500 text-sm">Resource utilization</p>
                        </div>

                        <div className="space-y-6">
                            <UsageBar label="Video Storage" used="156 GB" total="200 GB" percent={78} />
                            <UsageBar label="CPU Usage" used="" total="" percent={23} showPercent />
                            <UsageBar label="Memory Usage" used="" total="" percent={45} showPercent />
                        </div>

                        <div className="mt-8">
                            <Button variant="outline" className="w-full border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white">
                                <HardDrive size={16} className="mr-2" /> Manage Storage
                            </Button>
                        </div>
                    </div>

                    {/* Firmware Updates */}
                    <div className="border border-slate-800 rounded-2xl p-8 bg-[#0A0B12]">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-1 px-2 bg-cyan-900/30 rounded border border-cyan-500/30">
                                <Download size={16} className="text-cyan-500" />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-slate-100">Firmware Updates</h3>
                                <p className="text-slate-500 text-xs">Available device updates</p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <UpdateRow
                                title="Camera - Front Door"
                                versionDiff="v2.3.1 → v2.4.0"
                            />
                            <UpdateRow
                                title="Motion Sensor Pack"
                                versionDiff="v1.1.0 → v1.2.0"
                            />
                            <UpdateRow
                                title="Smart Lock - Front"
                                versionDiff="v3.0.2 → v3.1.0"
                            />
                        </div>

                        <div className="mt-6">
                            <Button variant="outline" className="w-full border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white py-6">
                                <RotateCw size={16} className="mr-2" /> Check for Update
                            </Button>
                        </div>
                    </div>

                </div>

            </div>
        </div>
    );
}

// --- Components ---

const HealthStatCard = ({ icon: Icon, value, label, color, bg, border }: any) => (
    <div className="bg-[#0A0B12] border border-slate-800 rounded-xl p-6 flex flex-row items-center gap-4 group hover:border-slate-700 transition-colors">
        <div className={cn("p-3 rounded-lg border", bg, border)}>
            <Icon size={24} className={color} />
        </div>
        <div>
            <h3 className="text-2xl font-bold text-slate-100">{value}</h3>
            <p className="text-slate-500 text-xs font-medium uppercase tracking-wide opacity-80">{label}</p>
        </div>
    </div>
);

const ComponentRow = ({ name, version, uptime, status }: any) => {

    const isHealthy = status === 'healthy';

    return (
        <div className="border border-slate-800 rounded-xl p-6 flex items-center justify-between bg-[#0F111A] hover:border-slate-700 transition-colors group">
            <div>
                <h4 className="text-slate-200 font-bold text-sm">{name}</h4>
                <div className="text-slate-500 text-xs mt-1 font-mono">{version}</div>
            </div>

            <div className="text-right flex items-center gap-6">
                <span className="text-slate-400 text-sm font-medium hidden sm:block">{uptime}</span>
                <span className={cn(
                    "px-4 py-1 rounded-full text-[10px] uppercase font-bold tracking-wider",
                    isHealthy ? "bg-emerald-900/30 text-emerald-400 border border-emerald-500/20" : "bg-amber-900/30 text-amber-400 border border-amber-500/20"
                )}>
                    {status}
                </span>
            </div>
        </div>
    )
}

const UsageBar = ({ label, used, total, percent, showPercent }: any) => (
    <div>
        <div className="flex justify-between items-end mb-2">
            <span className="text-slate-300 font-bold text-sm">{label}</span>
            <div className="text-slate-500 text-xs font-bold">
                {used && total ? <span>{used} / {total}</span> : null}
                {showPercent && <span>{percent}%</span>}
            </div>
        </div>
        <div className="h-2 bg-slate-900 rounded-full overflow-hidden flex">
            <div
                className="h-full bg-cyan-500 rounded-full relative"
                style={{ width: `${percent}%` }}
            >
                <div className="absolute inset-0 bg-white/20" />
            </div>
            <div className="flex-1 bg-[#0F111A]" />
        </div>
    </div>
)

const UpdateRow = ({ title, versionDiff }: any) => (
    <div className="border border-slate-800 rounded-xl p-4 flex items-center justify-between bg-[#0F111A] hover:border-slate-700 transition-colors">
        <div>
            <h4 className="text-slate-200 font-bold text-sm">{title}</h4>
            <p className="text-slate-500 text-xs mt-1 font-mono">{versionDiff}</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white transition-colors text-xs font-bold uppercase tracking-wide">
            <Download size={14} /> Update
        </button>
    </div>
)
