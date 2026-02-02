"use client";

import React from 'react';
import {
    FileText,
    Download,
    BarChart3,
    ShieldCheck,
    Smartphone,
    Wifi
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/primitives';

export default function ReportsPage() {
    return (
        <div className="space-y-6">

            {/* 1. Page Header */}
            <div className="pb-2 border-b border-white/5">
                <h1 className="text-3xl font-bold text-slate-100">Reports & Analytics</h1>
                <p className="text-slate-400 mt-1">Security insights and activity reports</p>
            </div>

            {/* 2. Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <ReportStatCard label="Total Events" value="1,247" sub="+12%" />
                <ReportStatCard label="Alerts" value="23" />
                <ReportStatCard label="Uptime" value="99.9%" />
                <ReportStatCard label="Avg Response" value="1.2s" />
            </div>

            {/* 3. Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Weekly Activity */}
                <div className="bg-[#0A0B12] border border-slate-800 rounded-2xl p-6 min-h-[300px]">
                    <h3 className="text-lg font-bold text-slate-100 mb-1">Weekly Activity</h3>
                    <p className="text-slate-500 text-xs mb-8">Events and alerts over the past week</p>

                    {/* Mock Bar Chart (Horizontal) */}
                    <div className="space-y-4">
                        <ActivityRow day="Mon" w1="w-1/3" w2="w-1/4" />
                        <ActivityRow day="Tue" w1="w-1/2" w2="w-1/6" />
                        <ActivityRow day="Wed" w1="w-2/5" w2="w-1/3" />
                        <ActivityRow day="Thu" w1="w-3/4" w2="" />
                        <ActivityRow day="Fri" w1="w-1/2" w2="w-1/4" />
                        <ActivityRow day="Sat" w1="w-1/4" w2="w-1/6" active />
                        <ActivityRow day="Sun" w1="w-1/6" active />
                    </div>
                </div>

                {/* Peak Activity Hours */}
                <div className="bg-[#0A0B12] border border-slate-800 rounded-2xl p-6 min-h-[300px] flex flex-col">
                    <h3 className="text-lg font-bold text-slate-100 mb-8 text-center">Peak activity hours</h3>

                    {/* Mock Bar Chart (Vertical) */}
                    <div className="flex items-end justify-center gap-4 h-full px-8 pb-4">
                        <div className="w-1 bg-slate-700 h-full rounded-full opacity-30" /> {/* Y-Axis Line Mock */}

                        <div className="w-12 h-24 bg-amber-400 rounded-t-sm opacity-90" />
                        <div className="w-12 h-16 bg-rose-400 rounded-t-sm opacity-90" />
                        <div className="w-12 h-32 bg-teal-400 rounded-t-sm opacity-90" />
                        <div className="w-12 h-40 bg-sky-300 rounded-t-sm opacity-90" />
                        <div className="w-12 h-28 bg-emerald-300 rounded-t-sm opacity-90" />
                    </div>
                </div>
            </div>

            {/* 4. Reports & Templates Split */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Recent Reports List (2/3 width) */}
                <div className="lg:col-span-2 bg-[#0A0B12] border border-slate-800 rounded-2xl p-6">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-2 bg-sky-500/10 rounded-lg"><FileText size={20} className="text-sky-500" /></div>
                        <div>
                            <h3 className="text-lg font-bold text-slate-100">Recent Reports</h3>
                            <p className="text-slate-500 text-xs">Previously generated reports</p>
                        </div>
                    </div>

                    <div className="space-y-3">
                        <ReportItem title="Weekly Security Summary" date="Nov 24, 2025 • Automated" />
                        <ReportItem title="Monthly Activity Report" date="Nov 1, 2025 • Automated" />
                        <ReportItem title="Incident Report #1247" date="Oct 28, 2025 • Manual" />
                        <ReportItem title="System Health Check" date="Oct 15, 2024 • Automated" />
                    </div>
                </div>

                {/* Report Templates (1/3 width) */}
                <div className="lg:col-span-1 bg-[#0A0B12] border border-slate-800 rounded-2xl p-6">
                    <h3 className="text-lg font-bold text-slate-100 text-center mb-1">Report Templates</h3>
                    <p className="text-slate-500 text-xs text-center mb-6">Automated report generation</p>

                    <div className="space-y-3">
                        <TemplateItem title="Daily Summary" sub="Daily event overview" />
                        <TemplateItem title="Weekly Report" sub="Comprehensive weekly analysis" />
                        <TemplateItem title="Monthly Analytics" sub="Monthly trends and insights" />
                        <TemplateItem title="Incident Report" sub="Detailed incident documentation" />
                    </div>
                </div>
            </div>

            {/* 5. Security Score Footer */}
            <div className="bg-[#0A0B12] border border-slate-800 rounded-2xl p-8 relative overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center relative z-10">

                    {/* Score */}
                    <div className="text-center md:text-left flex items-center gap-6">
                        <div className="w-16 h-16 rounded-2xl bg-sky-500/10 flex items-center justify-center border border-sky-500/20">
                            <ShieldCheck size={32} className="text-sky-500" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-slate-100">Security Score</h3>
                            <p className="text-slate-500 text-sm">Overall system health assessment</p>
                        </div>
                    </div>

                    {/* Overall Score Big Number */}
                    <div className="bg-[#0F111A] border border-slate-800 rounded-xl p-6 text-center">
                        <span className="text-5xl font-bold text-emerald-500 block mb-1">92</span>
                        <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">Overall Score</span>
                    </div>

                    {/* Health Bars */}
                    <div className="space-y-6">
                        <HealthBar label="Device Health" percent={95} />
                        <HealthBar label="Network Security" percent={88} />
                    </div>
                </div>

                {/* Background Gradient */}
                <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-sky-900/10 to-transparent pointer-events-none" />
            </div>

        </div>
    );
}

// --- Components ---

const ReportStatCard = ({ label, value, sub }: any) => (
    <div className="bg-[#0A0B12] border border-slate-700 rounded-xl p-6 flex flex-col justify-between h-28 relative">
        <div className="flex justify-between items-start">
            <span className="text-slate-100 font-bold text-xs uppercase tracking-wider">{label}</span>
            {sub && <span className="text-emerald-400 text-xs font-bold">{sub}</span>}
        </div>
        <div className="text-3xl font-bold text-slate-100">{value}</div>
    </div>
);

const ActivityRow = ({ day, w1, w2, active }: any) => (
    <div className="flex items-center gap-4">
        <span className="text-xs text-slate-400 font-bold w-8">{day}</span>
        <div className="flex-1 h-8 bg-[#0F111A] rounded flex overflow-hidden relative">
            {active && <div className="absolute bottom-1 left-4 w-1 h-1 bg-red-500 rounded-full animate-pulse z-10" />}
            {w1 && <div className={cn("h-full bg-slate-700/50 rounded-r-sm mr-1", w1)} />}
            {w2 && <div className={cn("h-full bg-red-900/30 rounded-r-sm", w2)} />}
        </div>
    </div>
)

const ReportItem = ({ title, date }: any) => (
    <div className="border border-slate-800 rounded-xl p-4 flex items-center justify-between hover:bg-slate-900/30 transition-colors group">
        <div className="flex items-center gap-4">
            <div className="p-2 bg-slate-800 rounded-lg text-slate-400 group-hover:text-slate-200">
                <FileText size={18} />
            </div>
            <div>
                <h4 className="text-slate-200 font-bold text-sm">{title}</h4>
                <p className="text-slate-500 text-xs mt-0.5">{date}</p>
            </div>
        </div>
        <div className="flex gap-2">
            <button className="px-2 py-1 bg-slate-800 border border-slate-700 rounded text-[10px] font-bold text-slate-300 uppercase">PDF</button>
            <button className="p-1.5 text-slate-400 hover:text-sky-400">
                <Download size={16} />
            </button>
        </div>
    </div>
)

const TemplateItem = ({ title, sub }: any) => (
    <div className="border border-slate-800 rounded-xl p-4 flex flex-col gap-3 hover:border-slate-700 transition-colors">
        <div>
            <h4 className="text-slate-200 font-bold text-sm">{title}</h4>
            <p className="text-slate-500 text-xs mt-0.5">{sub}</p>
        </div>
        <Button variant="outline" className="w-full text-xs h-8 border-slate-700 bg-transparent hover:bg-slate-800">
            Generate
        </Button>
    </div>
)

const HealthBar = ({ label, percent }: any) => (
    <div className="bg-[#0F111A] border border-slate-800 rounded-xl p-4 flex items-center gap-4">
        <span className="text-xs text-slate-200 font-bold w-24 shrink-0">{label}</span>
        <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${percent}%` }} />
        </div>
        <span className="text-xs text-slate-400 font-bold w-8 text-right">{percent}%</span>
    </div>
)
