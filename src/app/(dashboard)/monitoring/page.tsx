"use client";

import React, { useEffect, useRef, useState } from 'react';
import {
    Grid,
    List,
    Download,
    Play,
    Video,
    VideoOff,
    HardDrive,
    Activity,
    Clock
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/primitives';

export default function MonitoringPage() {
    return (
        <div className="space-y-8">

            {/* 1. Page Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-white/5">
                <div>
                    <h1 className="text-3xl font-bold text-slate-100">CCTV Monitoring</h1>
                    <p className="text-slate-400 mt-1">Live feeds from all security cameras</p>
                </div>

                <div className="flex gap-2">
                    <Button variant="outline" className="w-10 h-10 p-0 flex items-center justify-center bg-slate-800/40 border-slate-700">
                        <Grid size={18} />
                    </Button>
                    <Button variant="outline" className="w-10 h-10 p-0 flex items-center justify-center bg-slate-800/40 border-slate-700">
                        <List size={18} />
                    </Button>
                    <Button variant="outline" className="gap-2 bg-slate-800/40 border-slate-700 ml-2">
                        <Download size={16} /> Export
                    </Button>
                </div>
            </div>

            {/* 2. Camera Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <CameraFeed label="Front Door (Webcam)" status="live" useWebcam={true} />
                <CameraFeed label="Backyard" status="live" />
                <CameraFeed label="Garage" status="live" />
                <CameraFeed label="Living Room" sub="Interior" status="live" />
                <CameraFeed label="Kitchen" status="offline" />
                <CameraFeed label="Driveway" status="live" />
            </div>

            {/* 3. Recording Schedule Panel */}
            <div className="bg-[#0A0B12] border border-slate-800 rounded-2xl p-6 relative mt-8">
                {/* Section Header */}
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-lg bg-sky-500/10 flex items-center justify-center border border-sky-500/20">
                        <Video size={20} className="text-sky-500" />
                    </div>
                    <h3 className="text-lg font-bold text-white">Recording Schedule</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <ScheduleCard
                        title="Continuous Recording"
                        sub="All cameras - 24/7"
                        icon={Clock}
                    />
                    <ScheduleCard
                        title="Motion Detection"
                        sub="Active on all zones"
                        icon={Activity}
                    />
                    <StorageCard
                        used={156}
                        total={200}
                    />
                </div>
            </div>

        </div>
    );
}

// --- Components ---

const CameraFeed = ({ label, sub, status, useWebcam }: { label: string, sub?: string, status: 'live' | 'offline', useWebcam?: boolean }) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [webcamState, setWebcamState] = useState<'idle' | 'loading' | 'active' | 'error'>('idle');
    const [errorMessage, setErrorMessage] = useState('');

    useEffect(() => {
        let stream: MediaStream | null = null;

        if (useWebcam && status === 'live') {
            const startWebcam = async () => {
                setWebcamState('loading');
                try {
                    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
                        throw new Error("Browser not supported");
                    }

                    stream = await navigator.mediaDevices.getUserMedia({ video: true });

                    if (videoRef.current) {
                        videoRef.current.srcObject = stream;
                        await videoRef.current.play();
                        setWebcamState('active');
                    }
                } catch (err: any) {
                    console.error("Error accessing webcam:", err);
                    setWebcamState('error');
                    setErrorMessage(err.message || "Access denied");
                }
            };

            // Short timeout to allow mounting before asking
            const timer = setTimeout(startWebcam, 500);
            return () => clearTimeout(timer);
        }

        return () => {
            if (stream) {
                stream.getTracks().forEach(track => track.stop());
            }
        };
    }, [useWebcam, status]);

    const handleRetry = () => {
        setWebcamState('idle'); // Will trigger effect again
        window.location.reload(); // Hard reset sometimes needed for permissions
    };

    return (
        <div className="aspect-video bg-slate-900/40 border border-slate-800 rounded-2xl relative overflow-hidden group hover:border-sky-500/30 transition-all">

            {/* Status Badge */}
            <div className="absolute top-4 left-4 z-10 transition-transform duration-300">
                {status === 'live' && webcamState !== 'error' ? (
                    <div className="px-2.5 py-1 bg-red-600 rounded flex items-center gap-2 shadow-lg">
                        <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
                        <span className="text-[10px] font-bold text-white uppercase tracking-wider">Live</span>
                    </div>
                ) : (
                    <div className="px-2.5 py-1 bg-slate-700/80 rounded flex items-center gap-2 backdrop-blur-sm">
                        <VideoOff size={12} className="text-slate-400" />
                        <span className="text-[10px] font-bold text-slate-300 uppercase tracking-wider">Offline</span>
                    </div>
                )}
            </div>

            {/* Main Content Area */}
            <div className="absolute inset-0 flex items-center justify-center bg-black">

                {useWebcam ? (
                    // --- WEBCAM LOGIC ---
                    <>
                        {webcamState === 'active' && (
                            <video
                                ref={videoRef}
                                autoPlay
                                muted
                                playsInline
                                className="w-full h-full object-cover transform scale-x-[-1]"
                            />
                        )}

                        {webcamState === 'loading' && (
                            <div className="flex flex-col items-center gap-3">
                                <Activity className="animate-spin text-sky-500" size={32} />
                                <span className="text-xs text-sky-500 font-mono">CONNECTING...</span>
                            </div>
                        )}

                        {webcamState === 'error' && (
                            <div className="flex flex-col items-center gap-3 px-4 text-center">
                                <VideoOff size={32} className="text-red-500" />
                                <span className="text-xs text-red-400 font-bold uppercase">{errorMessage}</span>
                                <button onClick={handleRetry} className="px-3 py-1 bg-slate-800 text-xs text-slate-300 rounded border border-slate-700 hover:bg-slate-700">
                                    Retry
                                </button>
                            </div>
                        )}

                        {/* Fallback tip if active but black */}
                        {webcamState === 'active' && (
                            <div className="absolute bottom-12 right-4 text-[10px] text-white/30 pointer-events-none">
                                Check privacy shutter if black
                            </div>
                        )}
                    </>
                ) : status === 'live' ? (
                    // --- NORMAL LIVE FEED PLACEHOLDER ---
                    <div className="w-full h-full bg-slate-800 flex items-center justify-center relative">
                        <div className="w-14 h-14 rounded-full border-2 border-slate-400/30 flex items-center justify-center group-hover:scale-110 group-hover:border-white/50 transition-all cursor-pointer z-10">
                            <Play className="fill-slate-200 text-slate-200 translate-x-0.5 opacity-50 group-hover:opacity-100 transition-opacity" size={24} />
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-900" />
                    </div>
                ) : (
                    // --- OFFLINE STATE ---
                    <div className="flex flex-col items-center gap-2 opacity-50">
                        <VideoOff size={32} className="text-slate-500" />
                        <span className="text-xs font-medium text-slate-500">Signal Lost</span>
                    </div>
                )}
            </div>

            {/* Footer Label */}
            <div className="absolute bottom-4 left-4 z-10">
                <h4 className="text-white font-bold text-sm tracking-wide shadow-black drop-shadow-md">{label}</h4>
                {sub && <p className="text-slate-400 text-xs">{sub}</p>}
            </div>

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 pointer-events-none" />
        </div>
    )
}

const ScheduleCard = ({ title, sub, icon: Icon }: any) => (
    <div className="bg-slate-800/20 border border-slate-700/50 rounded-xl p-6 flex flex-col items-center justify-center text-center hover:bg-slate-800/40 transition-colors">
        <h4 className="text-slate-200 font-medium mb-1">{title}</h4>
        <p className="text-slate-500 text-sm">{sub}</p>
    </div>
)

const StorageCard = ({ used, total }: { used: number, total: number }) => {
    const percentage = Math.round((used / total) * 100);
    return (
        <div className="bg-slate-800/20 border border-slate-700/50 rounded-xl p-6 flex flex-col items-center justify-center text-center">
            <h4 className="text-slate-200 font-medium mb-2">Storage</h4>
            <p className="text-slate-500 text-sm mb-3">{percentage}% used ({used}GB / {total}GB)</p>
            {/* Simple Bar */}
            <div className="w-full h-1.5 bg-slate-700 rounded-full overflow-hidden max-w-[150px]">
                <div className="h-full bg-emerald-500" style={{ width: `${percentage}%` }} />
            </div>
        </div>
    )
}
