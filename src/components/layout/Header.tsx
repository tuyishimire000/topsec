import { Bell } from 'lucide-react';

const Header = () => {
    return (
        <header className="h-16 fixed top-0 right-0 left-64 glass-card border-b border-transparent z-10 flex items-center justify-between px-6 rounded-none">
            <div className="flex items-center gap-4">
                <span className="text-slate-400 text-sm">Reviewing <span className="text-slate-100 font-medium">Home Sector A</span></span>
            </div>

            <div className="flex items-center gap-6">
                {/* Notifications */}
                <button className="relative p-2 text-slate-400 hover:text-slate-100 transition-colors">
                    <Bell size={20} />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full animate-ping" />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
                </button>

                {/* User Profile */}
                <div className="flex items-center gap-3 pl-6 border-l border-white/10">
                    <div className="text-right hidden sm:block">
                        <div className="text-sm font-medium text-slate-100">Admin User</div>
                        <div className="text-xs text-slate-500">Security Manager</div>
                    </div>
                    <div className="w-9 h-9 rounded-full bg-sky-900/50 border border-sky-500/30 flex items-center justify-center text-sky-400 font-bold shadow-[0_0_10px_rgba(14,165,233,0.3)]">
                        AD
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
