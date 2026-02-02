"use client";

import React from 'react';
import {
    Plus,
    Speaker,
    Home,
    Smartphone,
    Zap,
    Wifi,
    Radio,
    Play,
    Settings,
    ToggleRight,
    ToggleLeft
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/primitives';

export default function IntegrationsPage() {
    return (
        <div className="space-y-8">

            {/* 1. Header & Actions */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-white/5">
                <div>
                    <h1 className="text-3xl font-bold text-slate-100">Integration & Automation</h1>
                    <p className="text-slate-400 mt-1">Connect smart devices and create automation scenes</p>
                </div>

                <div>
                    <Button className="gap-2 bg-teal-500 hover:bg-teal-400 text-white border-0 font-bold px-6 shadow-[0_0_15px_rgba(20,184,166,0.3)]">
                        <Plus size={20} /> Add Devices
                    </Button>
                </div>
            </div>

            {/* 2. Platform Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <PlatformCard icon={Speaker} title="Amazon Alexa" sub="12 devices" />
                <PlatformCard icon={Home} title="Google Home" sub="8 devices" />
                <PlatformCard icon={Smartphone} title="Apple HomeKit" sub="Not connected" faded />
                <PlatformCard icon={Zap} title="IFTTT" sub="5 devices" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                {/* 3. Connected Devices */}
                <div className="border border-slate-800 rounded-2xl p-8 bg-[#0A0B12] flex flex-col h-full">
                    <div className="mb-6">
                        <div className="flex items-center gap-3 mb-1">
                            <Wifi size={20} className="text-teal-500" />
                            <h3 className="text-xl font-bold text-slate-100">Connected Devices</h3>
                        </div>
                        <p className="text-slate-500 text-sm">Smart home devices linked to TopSec</p>
                    </div>

                    <div className="space-y-4">
                        <DeviceRow name="Smart Lock - Front Door" type="Z-Wave" status="online" />
                        <DeviceRow name="Smart Lock - Back Door" type="Z-Wave" status="online" />
                        <DeviceRow name="Living Room Lights" type="Zigbee" status="online" />
                        <DeviceRow name="Bedroom Lights" type="Wi-Fi" status="online" />
                        <DeviceRow name="Thermostat" type="Wi-Fi" status="online" />
                        <DeviceRow name="Garage Door" type="Z-Wave" status="offline" />
                    </div>
                </div>

                {/* 4. Automation Scenes */}
                <div className="border border-slate-800 rounded-2xl p-8 bg-[#0A0B12] flex flex-col h-full">
                    <div className="mb-6">
                        <div className="flex items-center gap-3 mb-1">
                            <Play size={20} className="text-teal-500 fill-teal-500" />
                            <h3 className="text-xl font-bold text-slate-100">Automation Scenes</h3>
                        </div>
                        <p className="text-slate-500 text-sm">Pre-configured automation routines</p>
                    </div>

                    <div className="space-y-6 flex-1">
                        <SceneCard
                            title="Goodnight"
                            meta="Manual / 11:00 PM"
                            desc="Lock doors, arm system, turn off lights"
                            active={true}
                        />

                        <SceneCard
                            title="Good Morning"
                            meta="6:30 AM weekdays"
                            desc="Disarm system, turn on lights, adjust thermostat"
                            active={true}
                        />

                        <SceneCard
                            title="Welcome Home"
                            meta="Geofence entry"
                            desc="Disarm, unlock front door, lights on"
                            active={true}
                        />
                    </div>

                    <div className="pt-6 mt-auto">
                        <Button variant="outline" className="w-full border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white py-6">
                            +Create new scene
                        </Button>
                    </div>
                </div>

            </div>
        </div>
    );
}

// --- Components ---

const PlatformCard = ({ icon: Icon, title, sub, faded }: any) => (
    <div className={cn(
        "bg-[#0A0B12] border border-slate-800 rounded-xl p-6 relative group hover:border-teal-500/30 transition-all",
        faded && "opacity-60 grayscale hover:grayscale-0 hover:opacity-100"
    )}>
        <div className="flex flex-col gap-4">
            <div className="text-teal-500">
                <Icon size={28} />
            </div>
            <div>
                <h3 className="text-lg font-bold text-slate-100 mb-1">{title}</h3>
                <p className="text-slate-500 text-xs font-medium">{sub}</p>
            </div>
        </div>
    </div>
);

const DeviceRow = ({ name, type, status }: any) => {
    return (
        <div className="border border-slate-800 rounded-xl p-4 flex items-center justify-between bg-[#0F111A] hover:border-slate-700 transition-colors">
            <div>
                <h4 className="text-slate-200 font-bold text-sm">{name}</h4>
                <p className="text-slate-500 text-xs mt-0.5">{type}</p>
            </div>
            {status === 'online' ? (
                <span className="px-3 py-1 rounded bg-cyan-500 text-white text-[10px] font-bold uppercase tracking-wider">
                    online
                </span>
            ) : (
                <span className="px-3 py-1 rounded bg-slate-800 text-slate-500 text-[10px] font-bold uppercase tracking-wider">
                    offline
                </span>
            )}
        </div>
    )
}

const SceneCard = ({ title, meta, desc, active }: any) => (
    <div className="border border-slate-800 rounded-xl p-5 bg-[#0F111A] hover:border-teal-500/30 transition-all">
        <div className="flex justify-between items-start mb-2">
            <div>
                <div className="flex items-center gap-3">
                    <h4 className="text-slate-100 font-bold text-lg">{title}</h4>
                    <span className="text-slate-500 text-xs font-medium">{meta}</span>
                </div>
                <p className="text-slate-400 text-sm mt-1">{desc}</p>
            </div>

            {/* Custom Toggle Switch */}
            <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked={active} />
                <div className="w-11 h-6 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-teal-500"></div>
            </label>
        </div>

        <div className="flex gap-4 mt-6">
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 bg-[#0A0B12] text-slate-300 hover:text-white hover:border-slate-600 transition-colors text-xs font-bold uppercase tracking-wide">
                <Play size={14} className="fill-current" /> Run
            </button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 bg-[#0A0B12] text-slate-300 hover:text-white hover:border-slate-600 transition-colors text-xs font-bold uppercase tracking-wide">
                <Settings size={14} /> Edit
            </button>
        </div>
    </div>
)
