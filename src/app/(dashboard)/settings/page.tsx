"use client";

import React from 'react';
import {
    Shield,
    Bell,
    User,
    Wifi,
    Clock,
    Database,
    Lock,
    Upload,
    Download,
    RotateCcw,
    Plus
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/primitives';

export default function SettingsPage() {
    return (
        <div className="space-y-8">

            {/* 1. Header */}
            <div className="pb-6 border-b border-white/5">
                <div className="flex items-center gap-3 mb-1">
                    <div className="p-2 bg-sky-500/10 rounded-lg border border-sky-500/20">
                        <Shield size={24} className="text-sky-500" />
                    </div>
                    <h1 className="text-3xl font-bold text-slate-100">Settings</h1>
                </div>
                <p className="text-slate-400 ml-12">Configure your security system</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                {/* 2. Security Panel */}
                <SectionCard icon={Shield} title="Security" subtitle="Configure system security options">
                    <div className="space-y-6">
                        <ToggleRow
                            label="Auto-Arm System"
                            desc="Automatically arm when leaving"
                            active={true}
                        />
                        <ToggleRow
                            label="Entry Delay"
                            desc="30 second delay before alarm"
                            active={true}
                        />
                        <ToggleRow
                            label="Night Mode"
                            desc="Partial arm for night time"
                            active={true}
                        />
                        <ToggleRow
                            label="Panic Button"
                            desc="Quick emergency activation"
                            active={true}
                        />
                    </div>
                </SectionCard>

                {/* 3. Notifications Panel */}
                <SectionCard icon={Bell} title="Notifications" subtitle="Manage alert preferences">
                    <div className="space-y-6">
                        <ToggleRow
                            label="Push Notifications"
                            desc="Mobile app alerts"
                            active={true}
                        />
                        <ToggleRow
                            label="Email Alerts"
                            desc="Send alerts to email"
                            active={true}
                        />
                        <ToggleRow
                            label="SMS Alerts"
                            desc="Text message notifications"
                            active={true}
                        />
                        <ToggleRow
                            label="Sound Alerts"
                            desc="Audible notification sounds"
                            active={true}
                        />
                    </div>
                </SectionCard>

                {/* 4. User Profile */}
                <SectionCard icon={User} title="User Profile" subtitle="Manage your account">
                    <div className="space-y-4">
                        <InputGroup label="Full Name" value="Queen Igihozo" />
                        <InputGroup label="Email" value="queenigihozo1@example.com" />
                        <InputGroup label="Phone Number" value="+1 (555) 123-4567" />
                        <Button className="w-full mt-4 bg-teal-600 hover:bg-teal-500 text-white font-bold py-6">
                            Update Profile
                        </Button>
                    </div>
                </SectionCard>

                {/* 5. System Config */}
                <SectionCard icon={Wifi} title="System" subtitle="System configuration">
                    <div className="space-y-4">
                        <div className="space-y-4 mb-6">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h4 className="text-slate-200 font-bold text-sm">Dark Mode</h4>
                                    <p className="text-slate-500 text-xs mt-1">Use dark theme</p>
                                </div>
                                {/* Static Text as per design implies maybe it's just info, but usually a toggle. Design shows inputs style. Let's assume standard inputs for Timezone/Lang */}
                            </div>
                            <div>
                                <h4 className="text-slate-200 font-bold text-sm">24-Hour Time</h4>
                                <p className="text-slate-500 text-xs mt-1">Use 24-hour format</p>
                            </div>
                        </div>

                        <InputGroup label="Timezone" value="America/New_York" />
                        <InputGroup label="Language" value="English (US)" />

                        <Button variant="outline" className="w-full mt-4 border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white py-6">
                            <Lock size={16} className="mr-2" /> Change Password
                        </Button>
                    </div>
                </SectionCard>

                {/* 6. Scheduled Modes */}
                <SectionCard icon={Clock} title="Scheduled Modes" subtitle="Automated security mode changes">
                    <div className="space-y-4">
                        <ScheduleRow
                            title="Weekday Night"
                            time="10:00 PM • Mon-Fri"
                            mode="Night"
                            active={true}
                        />
                        <ScheduleRow
                            title="Weekend Away"
                            time="9:00 AM • Sat-Sun"
                            mode="Armed Away"
                            active={true}
                        />
                        <ScheduleRow
                            title="Work Hours"
                            time="8:00 AM • Mon-Fri"
                            mode="Armed Home"
                            active={true}
                        />

                        <Button variant="outline" className="w-full mt-4 border-slate-700 bg-black/20 text-slate-300 hover:bg-slate-800 hover:text-white py-6 border-dashed">
                            <Clock size={16} className="mr-2" /> Add Schedule
                        </Button>
                    </div>
                </SectionCard>

                {/* 7. Backup & Maintenance */}
                <SectionCard icon={Database} title="Backup & Maintenance" subtitle="System backup and restore options">
                    <div className="flex flex-col items-center justify-center text-center py-4">
                        <p className="text-slate-400 text-sm font-bold mb-1">Last Backup</p>
                        <p className="text-slate-200 text-sm font-medium">November 24, 2024 at 3:00 AM</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mt-4">
                        <Button variant="outline" className="border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white py-6">
                            <Download size={16} className="mr-2" /> Export
                        </Button>
                        <Button variant="outline" className="border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white py-6">
                            <Upload size={16} className="mr-2" /> Import
                        </Button>
                    </div>

                    <Button variant="outline" className="w-full mt-4 border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white py-6">
                        <RotateCcw size={16} className="mr-2" /> Restore Defaults
                    </Button>
                </SectionCard>

            </div>
        </div>
    );
}

// --- Components ---

const SectionCard = ({ icon: Icon, title, subtitle, children }: any) => (
    <div className="border border-slate-800 rounded-2xl p-8 bg-[#0A0B12] flex flex-col h-full">
        <div className="mb-8">
            <div className="flex items-center gap-3 mb-1">
                {Icon && <Icon size={20} className="text-teal-500" />}
                <h3 className="text-xl font-bold text-slate-100">{title}</h3>
            </div>
            <p className="text-slate-500 text-sm ml-8">{subtitle}</p>
        </div>
        <div className="flex-1">
            {children}
        </div>
    </div>
)

const ToggleRow = ({ label, desc, active }: any) => (
    <div className="flex items-center justify-between pb-4 border-b border-white/5 last:border-0 last:pb-0">
        <div>
            <h4 className="text-slate-200 font-bold text-sm">{label}</h4>
            <p className="text-slate-500 text-xs mt-1">{desc}</p>
        </div>
        <label className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" className="sr-only peer" defaultChecked={active} />
            <div className="w-12 h-7 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-teal-500"></div>
        </label>
    </div>
)

const InputGroup = ({ label, value }: any) => (
    <div>
        <label className="block text-slate-400 text-xs font-bold mb-2 ml-1">{label}</label>
        <div className="w-full bg-[#0F111A] border border-slate-800 rounded-xl px-4 py-3 text-slate-200 text-sm">
            {value}
        </div>
    </div>
)

const ScheduleRow = ({ title, time, mode, active }: any) => (
    <div className="border border-slate-800 rounded-xl p-4 flex items-center justify-between bg-[#0F111A]">
        <div>
            <h4 className="text-slate-200 font-bold text-sm">{title}</h4>
            <p className="text-slate-500 text-xs mt-1">{time}</p>
        </div>
        <div className="flex items-center gap-4">
            <span className="px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-300 text-[10px] font-bold uppercase tracking-wider">
                {mode}
            </span>
            <label className="relative inline-flex items-center cursor-pointer scale-75">
                <input type="checkbox" className="sr-only peer" defaultChecked={active} />
                <div className="w-12 h-7 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-teal-500"></div>
            </label>
        </div>
    </div>
)
