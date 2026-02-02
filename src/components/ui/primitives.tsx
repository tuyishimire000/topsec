import { cn } from '@/lib/utils';
import { twMerge } from 'tailwind-merge';

// Utility helper imported from lib/utils

// --- Card ---
export const Card = ({ children, className, hover = false }: { children: React.ReactNode; className?: string; hover?: boolean }) => {
    return (
        <div className={cn(
            "glass-panel p-6 rounded-xl",
            hover && "hover:bg-slate-800/60 transition-colors duration-300",
            className
        )}>
            {children}
        </div>
    );
};

// --- Badge ---
interface BadgeProps {
    children: React.ReactNode;
    variant?: 'success' | 'warning' | 'danger' | 'neutral' | 'primary';
    className?: string;
}

export const Badge = ({ children, variant = "neutral", className }: BadgeProps) => {
    const variants = {
        success: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
        warning: "bg-amber-500/10 text-amber-400 border-amber-500/20",
        danger: "bg-red-500/10 text-red-500 border-red-500/20 shadow-[0_0_10px_rgba(239,68,68,0.2)]",
        neutral: "bg-slate-500/10 text-slate-400 border-slate-500/20",
        primary: "bg-sky-500/10 text-sky-400 border-sky-500/20",
    };

    return (
        <span className={cn(
            "px-2.5 py-0.5 rounded-full text-[10px] uppercase font-bold tracking-wider border",
            variants[variant],
            className
        )}>
            {children}
        </span>
    );
};

// --- Button ---
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'ghost' | 'danger' | 'outline';
    icon?: any;
}

export const Button = ({ children, variant = "primary", className, icon: Icon, ...props }: ButtonProps) => {
    const variants = {
        primary: "bg-sky-600 hover:bg-sky-500 text-white shadow-[0_0_15px_rgba(14,165,233,0.3)] border border-transparent",
        ghost: "bg-transparent hover:bg-white/5 text-slate-400 hover:text-white border border-transparent",
        danger: "bg-red-500/20 hover:bg-red-500/30 text-red-500 border border-red-500/50",
        outline: "bg-transparent border border-slate-700 text-slate-300 hover:border-slate-500",
    };

    return (
        <button
            className={cn(
                "flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-medium transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed",
                variants[variant],
                className
            )}
            {...props}
        >
            {Icon && <Icon size={18} />}
            {children}
        </button>
    );
};
