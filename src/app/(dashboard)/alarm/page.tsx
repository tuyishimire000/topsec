"use client";

import React, { useRef, useState } from 'react';
import {
    ShieldCheck,
    Phone,
    Flame,
    Heart,
    Volume2,
    VolumeX,
    Lightbulb,
    Siren,
    List
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/primitives';

export default function AlarmPage() {

    // --- Audio Logic ---
    const audioContextRef = useRef<AudioContext | null>(null);
    const oscillatorRef = useRef<OscillatorNode | null>(null);
    const gainNodeRef = useRef<GainNode | null>(null);
    const [isSirenPlaying, setIsSirenPlaying] = useState(false);

    const playSiren = (duration?: number) => {
        if (isSirenPlaying && !duration) {
            stopSiren();
            return;
        }

        if (!audioContextRef.current) {
            audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
        }

        const ctx = audioContextRef.current!;
        const oscillator = ctx.createOscillator();
        const gainNode = ctx.createGain();

        oscillator.type = 'sawtooth';
        oscillator.frequency.setValueAtTime(440, ctx.currentTime);

        // Modulate frequency to create a siren effect (LFO)
        const lfo = ctx.createOscillator();
        lfo.type = 'sine';
        lfo.frequency.setValueAtTime(2, ctx.currentTime); // 2Hz wobble
        const lfoGain = ctx.createGain();
        lfoGain.gain.setValueAtTime(600, ctx.currentTime); // Range of wobble
        lfo.connect(lfoGain);
        lfoGain.connect(oscillator.frequency);
        lfo.start();

        gainNode.gain.setValueAtTime(0.3, ctx.currentTime); // Volume

        oscillator.connect(gainNode);
        gainNode.connect(ctx.destination);
        oscillator.start();

        oscillatorRef.current = oscillator;
        gainNodeRef.current = gainNode;
        setIsSirenPlaying(true);

        if (duration) {
            setTimeout(() => {
                stopSiren();
            }, duration);
        }
    };

    const stopSiren = () => {
        if (oscillatorRef.current) {
            oscillatorRef.current.stop();
            oscillatorRef.current.disconnect();
            oscillatorRef.current = null;
        }
        setIsSirenPlaying(false);
    };

    // --- End Audio Logic ---


    return (
        <div className="space-y-8">

            {/* 1. Header */}
            <div className="pb-6 border-b border-white/5">
                <h1 className="text-3xl font-bold text-slate-100">Alarm Control</h1>
                <p className="text-slate-400 mt-1">Manage alarm settings and emergency responses</p>
            </div>

            {/* 2. System Status Banner */}
            <div className="bg-[#0A0B12] border border-cyan-500/30 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between relative overflow-hidden group">
                <div className="absolute inset-0 bg-cyan-900/5 group-hover:bg-cyan-900/10 transition-colors" />

                <div className="flex items-center gap-6 relative z-10">
                    <div className="p-4 bg-cyan-900/30 rounded-xl border border-cyan-500/30">
                        <ShieldCheck size={32} className="text-cyan-400" />
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-slate-100">System Ready</h2>
                        <p className="text-slate-400 text-sm mt-1">All sensors active • No threats detected</p>
                    </div>
                </div>

                <div className="text-right relative z-10 mt-4 md:mt-0">
                    <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">Countdown Timer</p>
                    <p className="text-3xl font-bold text-slate-200">30 seconds</p>
                </div>
            </div>

            {/* 3. Action Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <ActionCard
                    icon={Phone}
                    title="Police"
                    desc="Emergency dispatch"
                    color="red"
                    onActivate={() => playSiren(3000)}
                />
                <ActionCard
                    icon={Flame}
                    title="Fire"
                    desc="Fire department"
                    color="yellow"
                    onActivate={() => playSiren(3000)}
                />
                <ActionCard
                    icon={Heart}
                    title="Medical"
                    desc="Medical emergency"
                    color="teal"
                    onActivate={() => playSiren(3000)}
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                {/* 4. Siren Controls */}
                <div className="border border-slate-800 rounded-2xl p-8 bg-[#0A0B12] flex flex-col h-full">
                    <div className="mb-8">
                        <h3 className="text-xl font-bold text-slate-100">Siren Controls</h3>
                        <p className="text-slate-500 text-sm mt-1">Configure alarm sound and patterns</p>
                    </div>

                    <div className="space-y-8 flex-1">

                        {/* Volume Slider */}
                        <div>
                            <div className="flex justify-between items-center mb-4">
                                <label className="text-slate-200 font-bold text-sm">Siren Volume</label>
                            </div>
                            <div className="flex items-center gap-4">
                                <Volume2 size={20} className="text-slate-500" />
                                <div className="flex-1 h-2 bg-slate-900 rounded-full overflow-hidden relative group cursor-pointer">
                                    <div className="w-[75%] h-full bg-cyan-500 rounded-full relative">
                                        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-slate-100 rounded-full shadow border border-cyan-600" />
                                    </div>
                                </div>
                                <span className="text-slate-200 font-bold text-sm min-w-[30px]">75%</span>
                            </div>
                        </div>

                        {/* Toggles */}
                        <div className="space-y-6">
                            <ControlToggle
                                label="Silent Alarm Mode"
                                desc="Disable audible alarm"
                                active={false}
                            />
                            <ControlToggle
                                label="Strobe Lights"
                                desc="Flash lights during alarm"
                                active={false}
                            />
                        </div>

                    </div>

                    {/* Buttons */}
                    <div className="space-y-4 mt-8">
                        <Button
                            onClick={() => playSiren(5000)} // Play for 5 seconds
                            variant="outline"
                            className="w-full border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white py-6"
                        >
                            <Lightbulb size={20} className="mr-2 opacity-70" /> Test Siren 5 seconds
                        </Button>
                        <Button
                            onClick={() => playSiren()}
                            className={cn(
                                "w-full py-6 font-bold border border-red-500/30 transition-all",
                                isSirenPlaying
                                    ? "bg-red-600 text-white animate-pulse"
                                    : "bg-red-800/80 hover:bg-red-700 text-red-50"
                            )}
                        >
                            {isSirenPlaying ? (
                                <>
                                    <VolumeX size={20} className="mr-2" /> Stop Siren
                                </>
                            ) : (
                                <>
                                    <Siren size={20} className="mr-2" /> Trigger Manual Alarm
                                </>
                            )}
                        </Button>
                    </div>
                </div>

                {/* 5. Alarm History */}
                <div className="border border-slate-800 rounded-2xl p-8 bg-[#0A0B12] flex flex-col h-full">
                    <div className="mb-8">
                        <h3 className="text-xl font-bold text-slate-100">Alarm History</h3>
                        <p className="text-slate-500 text-sm mt-1">Recent alarm activations</p>
                    </div>

                    <div className="space-y-4">
                        <HistoryRow
                            title="Intrusion"
                            desc="Front Door Sensor"
                            status="resolved"
                        />
                        <HistoryRow
                            title="Panic"
                            desc="Manual activation"
                            status="resolved"
                        />
                        <HistoryRow
                            title="Fire"
                            desc="Smoke detector - Kitchen"
                            status="resolved"
                        />
                        <HistoryRow
                            title="Intrusion"
                            desc="Motion sensor - Garage"
                            status="resolved"
                        />
                    </div>
                </div>

            </div>
        </div>
    );
}

// --- Components ---

const ActionCard = ({ icon: Icon, title, desc, color, onActivate }: any) => {

    const colors: any = {
        red: "text-red-500 bg-red-500/10 border-red-500/20 hover:border-red-500/50 btn-bg-red-800/80 btn-hover-red-700",
        yellow: "text-amber-500 bg-amber-500/10 border-amber-500/20 hover:border-amber-500/50 btn-bg-amber-700/80 btn-hover-amber-600",
        teal: "text-teal-500 bg-teal-500/10 border-teal-500/20 hover:border-teal-500/50 btn-bg-teal-700/80 btn-hover-teal-600"
    };

    const btnClasses = {
        red: "bg-[#A54747] hover:bg-[#B95555]",
        yellow: "bg-[#8A7A3A] hover:bg-[#A39145]",
        teal: "bg-[#1F8B83] hover:bg-[#2CA69D]"
    }

    return (
        <div className="border border-slate-800 rounded-2xl p-8 bg-[#0A0B12] flex flex-col items-center text-center transition-colors">
            <div className={cn("p-4 rounded-xl mb-4", colors[color].split(' ')[0], colors[color].split(' ')[1])}>
                <Icon size={32} strokeWidth={1.5} />
            </div>
            <h3 className="text-lg font-bold text-slate-100 mb-1">{title}</h3>
            <p className="text-slate-500 text-xs mb-6">{desc}</p>

            <Button onClick={onActivate} className={cn("w-full font-bold", btnClasses[color as keyof typeof btnClasses])}>
                Activate
            </Button>
        </div>
    )
}

const ControlToggle = ({ label, desc, active }: any) => (
    <div>
        <h4 className="text-slate-200 font-bold text-sm mb-1">{label}</h4>
        <p className="text-slate-500 text-xs mb-3">{desc}</p>

        {/* Simplified Toggle Visual */}
        <label className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" className="sr-only peer" defaultChecked={active} />
            <div className="w-11 h-6 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-teal-500"></div>
        </label>
    </div>
)

const HistoryRow = ({ title, desc, status }: any) => (
    <div className="border border-slate-800 rounded-xl p-6 bg-[#0F111A] flex items-center justify-between">
        <div>
            <h4 className="text-slate-200 font-bold text-sm">{title}</h4>
            <p className="text-slate-500 text-xs mt-1">{desc}</p>
        </div>
        <span className="px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-400 text-[10px] font-bold uppercase tracking-wider">
            {status}
        </span>
    </div>
)
