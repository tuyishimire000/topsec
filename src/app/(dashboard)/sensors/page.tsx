

import React from 'react';
import {
    Wifi,
    Battery,
    ShieldCheck,
    AlertTriangle,
    Activity,
    Signal,
    BatteryMedium,
    BatteryWarning,
    Power
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { createClient } from '@/utils/supabase/server';

export default async function SensorsPage() {
    const supabase = await createClient();
    const { data: sensors } = await supabase.from('sensors').select('*');

    // Fallback for demo if DB is empty or error
    const sensorsList = sensors && sensors.length > 0 ? sensors : [
        { id: '1', name: 'Front Door Sensor', location: 'Front Door', battery_level: 98, status: 'online', type: 'door', is_active: true },
        { id: '2', name: 'Back Door Sensor', location: 'Kitchen', battery_level: 85, status: 'online', type: 'door', is_active: true },
        { id: '3', name: 'Living Room Motion', location: 'Living Room', battery_level: 92, status: 'online', type: 'motion', is_active: true },
        { id: '4', name: 'Basement Window', location: 'Basement', battery_level: 0, status: 'offline', type: 'window', is_active: true },
        { id: '5', name: 'Garage Motion', location: 'Garage', battery_level: 45, status: 'online', type: 'motion', is_active: true },
    ];

    /* Stats Calculation */
    const total = sensorsList.length;
    const online = sensorsList.filter((s: any) => s.status === 'online').length;
    const offline = sensorsList.filter((s: any) => s.status === 'offline').length;
    const lowBatt = sensorsList.filter((s: any) => s.battery_level < 20).length;

    return (
        <div className="space-y-8">
            {/* 1. Header & Quick Stats */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-white/5">
                <div>
                    <h1 className="text-3xl font-bold text-slate-100">Sensor Status</h1>
                    <p className="text-slate-400 mt-1">Manage and monitor all connected security sensors</p>
                </div>
            </div>

            {/* 2. Stats Row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard icon={Wifi} label="Online Sensors" value={online} total={total} color="text-emerald-400" />
                <StatCard icon={Signal} label="Offline Sensors" value={offline} color="text-slate-400" />
                <StatCard icon={BatteryWarning} label="Low Battery" value={lowBatt} color="text-amber-400" />
                <StatCard icon={Activity} label="Events (24h)" value="12" color="text-cyan-400" />
            </div>

            {/* 3. Sensor List */}
            <div className="bg-[#0A0B12] border border-slate-800 rounded-2xl overflow-hidden">
                <div className="p-6 border-b border-slate-800 flex justify-between items-center">
                    <h3 className="font-bold text-lg text-slate-100">All Sensors</h3>
                    <span className="text-xs font-mono text-slate-500 bg-slate-900 px-2 py-1 rounded border border-slate-800">{total} DEVICES</span>
                </div>

                <div className="divide-y divide-slate-800/50">
                    {sensorsList.map((sensor: any) => (
                        <SensorRow key={sensor.id} sensor={sensor} />
                    ))}
                </div>
            </div>
        </div>
    );
}

// --- Subcomponents ---

const StatCard = ({ icon: Icon, label, value, total, color }: any) => (
    <div className="bg-[#0A0B12] border border-slate-800 p-5 rounded-xl flex items-center gap-4 hover:border-slate-700 transition-colors">
        <div className={cn("p-3 rounded-lg bg-slate-900/50 border border-slate-800", color)}>
            <Icon size={20} />
        </div>
        <div>
            <div className="text-2xl font-bold text-slate-100 flex items-baseline gap-1">
                {value} <span className="text-xs font-normal text-slate-500">{total ? `/ ${total}` : ''}</span>
            </div>
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">{label}</p>
        </div>
    </div>
);

const SensorRow = ({ sensor }: any) => {
    const isOnline = sensor.status === 'online';
    const isLowBatt = sensor.battery_level < 20;

    return (
        <div className="p-4 hover:bg-white/[0.02] transition-colors flex items-center justify-between group">
            <div className="flex items-center gap-4">
                <div className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center border",
                    isOnline
                        ? "bg-teal-500/10 border-teal-500/20 text-teal-500"
                        : "bg-slate-800 border-slate-700 text-slate-500"
                )}>
                    <ShieldCheck size={18} />
                </div>
                <div>
                    <h4 className="font-bold text-slate-200 text-sm">{sensor.name}</h4>
                    <p className="text-xs text-slate-500">{sensor.location} • <span className="capitalize">{sensor.type}</span></p>
                </div>
            </div>

            <div className="flex items-center gap-6">
                {/* Battery */}
                <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
                    <span className={cn(isLowBatt ? "text-red-400" : "text-slate-400")}>{sensor.battery_level}%</span>
                    <BatteryMedium size={16} className={cn(isLowBatt ? "text-red-400" : "text-slate-600")} />
                </div>

                {/* Status Badge */}
                <div className={cn(
                    "px-2.5 py-1 rounded text-[10px] uppercase font-bold tracking-wider border",
                    isOnline
                        ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                        : "bg-slate-800 text-slate-400 border-slate-700"
                )}>
                    {sensor.status}
                </div>

                {/* Toggle Switch (Visual Only for Server Component) */}
                <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked={sensor.is_active} disabled />
                    <div className="w-9 h-5 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-teal-600 opacity-80"></div>
                </label>
            </div>
        </div>
    )
}
