import Link from 'next/link';
import {
    LayoutDashboard,
    Shield,
    Video,
    Radio,
    Settings,
    Bell
} from 'lucide-react';

const Sidebar = () => {
    return (
        <aside className="w-64 h-screen fixed left-0 top-0 glass-panel border-r border-slate-700/50 z-20 flex flex-col">
            {/* Logo Area */}
            <div className="p-6 border-b border-white/5">
                <h1 className="text-2xl font-bold tracking-wider text-slate-100 flex items-center gap-2">
                    <Shield className="text-sky-500 fill-sky-500/20" />
                    TOP<span className="text-sky-500">SEC</span>
                </h1>
                <p className="text-[10px] text-slate-500 mt-1 uppercase tracking-widest pl-9">Smart Security</p>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                <NavItem href="/" icon={LayoutDashboard} label="Dashboard" />
                <NavItem href="/monitoring" icon={Video} label="CCTV Monitoring" />
                <NavItem href="/sensors" icon={Radio} label="Sensors & Devices" />
                <NavItem href="/alerts" icon={Bell} label="Alerts & Logs" />
                <NavItem href="/settings" icon={Settings} label="System Config" />
            </nav>

            {/* Footer */}
            <div className="p-4 border-t border-white/5 bg-black/20">
                <div className="flex items-center gap-2 text-xs text-emerald-400">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    System Online
                </div>
                <div className="text-[10px] text-slate-600 mt-1">v.3.0.0 • Next.js</div>
            </div>
        </aside>
    );
};

const NavItem = ({ href, icon: Icon, label }: { href: string; icon: any; label: string }) => (
    <Link
        href={href}
        className="flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 text-slate-400 hover:bg-white/5 hover:text-slate-100 group"
    >
        <Icon size={20} className="group-hover:text-sky-400 transition-colors" />
        <span className="font-medium">{label}</span>
    </Link>
);

export default Sidebar;
