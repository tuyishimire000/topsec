"use client";

import { createBrowserClient } from '@supabase/ssr';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Mail, Lock, Loader2 } from 'lucide-react';
import Image from 'next/image';

export default function LoginPage() {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const supabase = createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        const { error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });

        if (error) {
            setError(error.message);
            setLoading(false);
        } else {
            router.push('/');
            router.refresh();
        }
    };

    return (
        <div className="min-h-screen w-full grid lg:grid-cols-2 bg-[#05050A] text-slate-100 overflow-hidden font-sans">
            {/* Left: Form Section */}
            <div className="flex flex-col justify-center px-8 sm:px-12 lg:px-24 xl:px-32 relative z-20">

                <div className="mb-12">
                    {/* Logo */}
                    <div className="flex items-center gap-2 mb-6 text-sky-500">
                        <div className="w-8 h-8 rounded bg-sky-500/10 flex items-center justify-center border border-sky-500/20 shadow-glow">
                            <Lock size={16} />
                        </div>
                        <span className="font-bold tracking-widest uppercase text-xs">TopSec Security</span>
                    </div>

                    <h1 className="text-4xl font-bold tracking-tight text-white mb-3">Welcome back</h1>
                    <p className="text-slate-500 text-sm"> Authenticate to access the command center.</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-5">
                    {error && (
                        <div className="p-3 rounded bg-red-500/10 border border-red-500/20 text-red-500 text-xs flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span>
                            {error}
                        </div>
                    )}

                    <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-400 ml-1 uppercase tracking-wider">Email Address</label>
                        <div className="relative group">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4 transition-colors group-focus-within:text-sky-500" />
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full bg-slate-900/50 border border-slate-800 text-slate-100 rounded-lg py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-sky-500/50 focus:ring-1 focus:ring-sky-500/50 transition-all placeholder:text-slate-600"
                                placeholder="operative@topsec.com"
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-400 ml-1 uppercase tracking-wider">Passcode</label>
                        <div className="relative group">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4 transition-colors group-focus-within:text-sky-500" />
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-slate-900/50 border border-slate-800 text-slate-100 rounded-lg py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-sky-500/50 focus:ring-1 focus:ring-sky-500/50 transition-all placeholder:text-slate-600"
                                placeholder="••••••••"
                                required
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-sky-600 hover:bg-sky-500 text-white font-medium py-3 rounded-lg mt-6 transition-all hover:shadow-[0_0_20px_rgba(14,165,233,0.3)] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center uppercase tracking-wide text-xs h-12"
                    >
                        {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Authenticate System'}
                    </button>
                </form>

                <div className="mt-8 text-center border-t border-slate-900/50 pt-6">
                    <p className="text-xs text-slate-600">Restricted Access. <span className="text-sky-500/80 cursor-pointer hover:text-sky-400 transition-colors">Contact Administrator</span> for clearance.</p>
                </div>
            </div>

            {/* Right: Hero Image - Hidden on mobile, block on lg */}
            <div className="hidden lg:block relative bg-slate-950 h-full w-full">
                <div className="absolute inset-0 bg-gradient-to-l from-transparent via-[#05050A]/20 to-[#05050A] z-10" />
                <Image
                    src="/assets/login-hero.png"
                    alt="Security Grid"
                    fill
                    className="object-cover opacity-60 mix-blend-screen"
                    priority
                />
                <div className="absolute bottom-12 left-12 right-12 z-20">
                    <div className="backdrop-blur-md bg-black/40 p-6 rounded-2xl border border-white/5 max-w-md">
                        <div className="flex items-center gap-2 mb-2">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                            <span className="text-emerald-500 text-xs font-mono font-bold">SYSTEM ONLINE</span>
                        </div>
                        <p className="text-slate-300 text-sm leading-relaxed">
                            "Secure the perimeter. Monitor the unexpected."
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
