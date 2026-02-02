"use client";

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Shield, LogOut } from 'lucide-react';
import { cn } from '@/lib/utils';
import { createClient } from '@/utils/supabase/client';

const TopNav = () => {
    const pathname = usePathname();
    const router = useRouter();
    const supabase = createClient();

    const handleLogout = async () => {
        await supabase.auth.signOut();
        router.push('/login');
        router.refresh();
    };

    const navItems = [
        { label: 'Dashboard', href: '/' },
        { label: 'Cameras', href: '/monitoring' },
        { label: 'Alerts', href: '/alerts' },
        { label: 'Sensors', href: '/sensors' },
        { label: 'Reports', href: '/reports' },
        { label: 'Users', href: '/users' },
        { label: 'Integrations', href: '/integrations' },
        { label: 'emergency', href: '/emergency' },
        { label: 'Alarm', href: '/alarm' },
        { label: 'System Health', href: '/system-health' },
        { label: 'Settings', href: '/settings' },
    ];

    return (
        <header className="w-full h-16 bg-[#05050A] border-b border-white/10 flex items-center justify-between px-6 fixed top-0 left-0 z-50 overflow-x-auto no-scrollbar">
            {/* Logo */}
            <div className="flex items-center gap-3 shrink-0 mr-8">
                <div className="w-8 h-8 rounded bg-sky-500/10 flex items-center justify-center border border-sky-500/20 shadow-glow">
                    <Shield size={18} className="text-sky-500" />
                </div>
                <span className="font-bold tracking-wide text-slate-100 text-sm whitespace-nowrap">smart Security</span>
            </div>

            {/* Navigation Links */}
            <nav className="flex items-center gap-1 shrink-0">
                {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 whitespace-nowrap",
                                isActive
                                    ? "text-slate-100 bg-white/5"
                                    : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
                            )}
                        >
                            {item.label}
                        </Link>
                    )
                })}
            </nav>

            {/* Logout Button */}
            <div className="hidden md:flex ml-4 pl-4 border-l border-white/10">
                <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-colors"
                >
                    <LogOut size={16} />
                    <span>Logout</span>
                </button>
            </div>
        </header>
    );
};

export default TopNav;
