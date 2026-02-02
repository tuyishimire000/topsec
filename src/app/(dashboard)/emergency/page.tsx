

import React from 'react';
import {
    Phone,
    Clock,
    AlertTriangle,
    Star,
    Plus,
    Siren,
    Activity,
    User
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/primitives';
import { createClient } from '@/utils/supabase/server';

export default async function EmergencyPage() {
    const supabase = await createClient();
    const { data: contacts } = await supabase.from('emergency_contacts').select('*');

    // Fallback
    const contactList = contacts && contacts.length > 0 ? contacts : [
        { id: '1', name: 'Local Police (Mock)', number: '112' },
        { id: '2', name: 'Fire Department (Mock)', number: '112' },
        { id: '3', name: 'Medical Emergency (Mock)', number: '112' },
        { id: '4', name: 'SecureGuard Monitoring (Mock)', number: '+250 788 123 456' },
    ];

    return (
        <div className="space-y-8">

            {/* 1. Header & Actions */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-white/5">
                <div>
                    <h1 className="text-3xl font-bold text-slate-100">Emergency Response</h1>
                    <p className="text-slate-400 mt-1">Emergency contacts and incident management</p>
                </div>

                <div>
                    <Button className="gap-2 bg-red-700 hover:bg-red-600 text-white border-0 font-bold px-8 py-6 shadow-[0_0_20px_rgba(220,38,38,0.5)]">
                        <AlertTriangle size={20} className="fill-white text-white" /> SOS Emergency
                    </Button>
                </div>
            </div>

            {/* 2. Stats Row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                <EmergencyStatCard icon={Clock} value="2m 30s" label="Avg Response Time" color="text-emerald-500" />
                <EmergencyStatCard icon={Phone} value={contactList.length} label="Emergency Contacts" color="text-sky-500" />
                <EmergencyStatCard icon={AlertTriangle} value="3" label="Incidents This Month" color="text-amber-500" />
                <EmergencyStatCard icon={Star} value="4.7" label="Service Rating" color="text-emerald-400" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                {/* 3. Emergency Contact List */}
                <div className="border border-slate-800 rounded-2xl p-8 bg-[#0A0B12] flex flex-col h-full">
                    <div className="mb-8">
                        <div className="flex items-center gap-3 mb-1">
                            <div className="p-2 bg-sky-500/10 rounded-lg">
                                <Phone size={20} className="text-sky-500" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-100">Emergency Contact List</h3>
                        </div>
                        <p className="text-slate-500 text-sm ml-11">Emergency contacts and incident management</p>
                    </div>

                    <div className="space-y-4 flex-1">
                        {contactList.map((contact: any) => (
                            <ContactRow key={contact.id} name={contact.name} number={contact.number} />
                        ))}
                    </div>

                    <div className="pt-8 mt-auto text-center">
                        <Button variant="outline" className="border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white px-8">
                            + Add contact
                        </Button>
                    </div>
                </div>

                {/* 4. Right Column: Messages & Incidents */}
                <div className="space-y-8">

                    {/* Emergency Messages */}
                    <div className="border border-slate-800 rounded-2xl p-8 bg-[#0A0B12]">
                        <div className="mb-6 text-center">
                            <h3 className="text-lg font-bold text-slate-100">Emergency Messages</h3>
                            <p className="text-slate-500 text-sm">Pre-configured emergency alerts</p>
                        </div>

                        <div className="space-y-4">
                            <MessageCard
                                title="Intrusion Detection"
                                color="text-red-500"
                                message='"SECURITY ALERT: Intrusion detected at [ADDRESS]. Please send assistance immediately."'
                            />
                            <MessageCard
                                title="Medical Emergency"
                                color="text-amber-400"
                                message='MEDICAL EMERGENCY at [ADDRESS]. Please send medical assistance."'
                            />
                            <MessageCard
                                title="Panic Alert"
                                color="text-cyan-400"
                                message='"PANIC ALERT: Help needed at [ADDRESS]. Location shared."'
                            />
                        </div>
                    </div>

                    {/* Recent Incidents */}
                    <div className="border border-slate-800 rounded-2xl p-8 bg-[#0A0B12]">
                        <div className="flex items-center gap-3 mb-6">
                            <Clock size={20} className="text-cyan-500" />
                            <h3 className="text-lg font-bold text-slate-100">Recent Incidents</h3>
                        </div>

                        <div className="space-y-4">
                            <IncidentRow
                                title="Intrusion Alert"
                                date="Nov 22, 2025"
                                response="2m 34s"
                            />
                            <IncidentRow
                                title="Panic Button"
                                date="Oct 15, 2025"
                                response="1m 45s"
                            />
                            <IncidentRow
                                title="Smoke Detection"
                                date="Sep 02, 2025"
                                response="3m 12s"
                            />
                        </div>
                    </div>

                </div>

            </div>
        </div>
    );
}

// --- Components ---

const EmergencyStatCard = ({ icon: Icon, value, label, color }: any) => (
    <div className="bg-[#0A0B12] border border-slate-800 rounded-xl p-6 flex flex-row items-center gap-4 group hover:border-slate-700 transition-colors">
        <div className={cn("p-3 rounded-lg bg-slate-900 border border-slate-800", color)}>
            <Icon size={24} />
        </div>
        <div>
            <h3 className="text-2xl font-bold text-slate-100">{value}</h3>
            <p className="text-slate-500 text-xs font-medium">{label}</p>
        </div>
    </div>
);

const ContactRow = ({ name, number }: any) => (
    <div className="border border-slate-800 rounded-xl p-5 flex items-center justify-between bg-[#0F111A] hover:border-slate-700 transition-colors">
        <div>
            <h4 className="text-slate-200 font-bold text-sm">{name}</h4>
            <p className="text-slate-500 text-sm mt-1">{number}</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 bg-[#0A0B12] text-slate-400 hover:text-white hover:border-slate-600 transition-colors text-xs font-bold uppercase tracking-wide">
            <Phone size={14} /> Call
        </button>
    </div>
)

const MessageCard = ({ title, message, color }: any) => (
    <div className="border border-slate-800 rounded-xl p-6 bg-[#0F111A] hover:border-slate-700 transition-colors text-center">
        <h4 className={cn("font-bold text-sm mb-2 uppercase tracking-wide", color)}>{title}</h4>
        <p className="text-slate-400 text-xs font-medium leading-relaxed italic">{message}</p>
    </div>
)

const IncidentRow = ({ title, date, response }: any) => (
    <div className="border border-slate-800 rounded-xl p-4 flex items-center justify-between bg-[#0F111A] hover:border-slate-700 transition-colors">
        <div>
            <h4 className="text-slate-200 font-bold text-sm">{title}</h4>
            <p className="text-slate-500 text-xs mt-1">{date}</p>
        </div>
        <div className="text-right">
            <span className="px-3 py-1 rounded-full bg-cyan-900/30 border border-cyan-500/30 text-cyan-400 text-[10px] uppercase font-bold tracking-wider block mb-2 w-fit ml-auto">
                resolved
            </span>
            <p className="text-slate-400 text-xs">Response: <span className="text-slate-200 font-bold">{response}</span></p>
        </div>
    </div>
)
