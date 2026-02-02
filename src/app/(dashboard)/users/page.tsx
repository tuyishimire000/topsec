"use client";

import React from 'react';
import {
    Plus,
    Users,
    Activity,
    Key,
    Clock,
    ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/primitives';

export default function UsersPage() {
    return (
        <div className="space-y-8">

            {/* 1. Header & Actions */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-white/5">
                <div>
                    {/* Title is hidden in screenshot but implied context exists */}
                    <h1 className="text-3xl font-bold text-slate-100">User Management</h1>
                    <p className="text-slate-400 mt-1">Manage system access and permissions</p>
                </div>

                <div>
                    <Button className="gap-2 bg-teal-500 hover:bg-teal-400 text-white border-0 font-bold px-6 shadow-[0_0_15px_rgba(20,184,166,0.3)]">
                        <Plus size={20} /> Add User
                    </Button>
                </div>
            </div>

            {/* 2. Stats Row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <UserStatCard icon={Users} value="5" color="text-sky-400" bg="bg-sky-500/10" border="border-sky-500/20" />
                <UserStatCard icon={Activity} value="" color="text-emerald-400" bg="bg-emerald-500/10" border="border-emerald-500/20" />
                <UserStatCard icon={Key} value="" color="text-amber-400" bg="bg-amber-500/10" border="border-amber-500/20" />
                <UserStatCard icon={Clock} value="" color="text-red-400" bg="bg-red-500/10" border="border-red-500/20" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                {/* 3. Users Directory */}
                <div className="border border-slate-800 rounded-2xl p-8 bg-[#0A0B12]">
                    <div className="flex justify-between items-end mb-8">
                        <div>
                            <h3 className="text-xl font-bold text-slate-100">Users Directory</h3>
                            <p className="text-slate-500 text-sm mt-1">Manage household members and guests</p>
                        </div>
                        <div className="text-right">
                            <div className="text-2xl font-bold text-slate-100">4</div>
                            <p className="text-slate-500 text-xs">Active Now</p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <UserRow
                            name="ketia isimbi"
                            email="sarah@example.com"
                            role="owner"
                        />
                        <UserRow
                            name="Gaju ines"
                            email="john@example.com"
                            role="family"
                        />
                        <UserRow
                            name="Guest Access"
                            email="guest@temp.com"
                            role="guest"
                        />
                        <UserRow
                            name="Admin User"
                            email="admin@topsec.com"
                            role="admin"
                        />
                    </div>
                </div>

                {/* 4. PIN Codes */}
                <div className="border border-slate-800 rounded-2xl p-8 bg-[#0A0B12]">
                    <div className="flex justify-between items-end mb-8">
                        <div className="text-left">
                            <div className="text-2xl font-bold text-slate-100">3</div>
                            <p className="text-slate-500 text-xs">Access Codes</p>
                        </div>
                        <div className="text-center">
                            <h3 className="text-xl font-bold text-slate-100">PIN Codes</h3>
                        </div>
                        <div className="text-right">
                            <div className="text-2xl font-bold text-slate-100">1</div>
                            <p className="text-slate-500 text-xs">Expiring Soon</p>
                        </div>
                    </div>

                    <div className="space-y-6">
                        {/* Front Door Group */}
                        <div>
                            <div className="border border-slate-800 rounded-xl p-4 mb-4">
                                <span className="text-slate-100 font-bold text-sm">Front Door Code</span>
                            </div>
                        </div>

                        {/* Keypad Group */}
                        <div>
                            <div className="border border-slate-800 rounded-xl p-4 mb-4">
                                <span className="text-slate-400 font-bold text-sm">Keypad access codes</span>
                            </div>

                            <div className="space-y-6 pl-2">
                                <PinRow
                                    label="All Family"
                                    code="****1234"
                                    expiry="Expires: Never"
                                />
                                <PinRow
                                    label="Guest Code"
                                    sub="Guest Access"
                                    code="****5678"
                                    expiry="Expires: Dec 15, 2024"
                                />
                                <PinRow
                                    label="Service Code"
                                    sub="Maintenance"
                                    code="****9012"
                                    expiry="Expires: Dec 1, 2024"
                                />
                            </div>
                        </div>

                        <div className="pt-4 text-center">
                            <button className="text-slate-100 font-bold text-sm hover:text-teal-400 transition-colors">
                                Generate new code
                            </button>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}

// --- Components ---

const UserStatCard = ({ icon: Icon, value, color, bg, border }: any) => (
    <div className="bg-[#0A0B12] border border-slate-800 rounded-2xl p-6 h-32 flex items-center gap-6 relative overflow-hidden group">
        <div className={cn("w-12 h-12 rounded-lg flex items-center justify-center border", bg, border)}>
            <Icon size={24} className={color} />
        </div>
        {value && <span className="text-4xl font-bold text-slate-100">{value}</span>}
    </div>
);

const UserRow = ({ name, email, role }: any) => {

    const badgeStyles: any = {
        owner: "bg-cyan-500 text-white", // Filled style as per image
        family: "bg-emerald-600 text-white",
        guest: "bg-amber-600 text-white",
        admin: "bg-red-600 text-white"
    };

    return (
        <div className="border border-slate-800 rounded-xl p-5 flex items-center justify-between bg-[#0F111A] hover:border-slate-700 transition-colors">
            <div>
                <h4 className="text-slate-100 font-bold text-sm">{name}</h4>
                <p className="text-slate-500 text-xs mt-0.5">{email}</p>
            </div>
            <span className={cn("px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wide", badgeStyles[role])}>
                {role}
            </span>
        </div>
    )
}

const PinRow = ({ label, sub, code, expiry }: any) => (
    <div className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
        <div>
            <h4 className="text-slate-300 font-bold text-sm">{label}</h4>
            {sub && <p className="text-slate-500 text-xs">{sub}</p>}
        </div>
        <div className="text-right">
            <div className="text-slate-100 font-mono font-bold tracking-widest text-sm">{code}</div>
            <div className="text-slate-500 text-[10px] uppercase font-bold mt-1">{expiry}</div>
        </div>
    </div>
)
