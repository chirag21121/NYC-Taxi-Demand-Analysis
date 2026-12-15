import { Car, DollarSign, MapPin, TrendingUp } from 'lucide-react';

const iconMap = { Car, DollarSign, MapPin, TrendingUp };

const colorMap = {
  blue: { border: 'border-blue-500/30', icon: 'text-blue-400', bg: 'bg-blue-500/10', glow: 'shadow-blue-500/10' },
  accent: { border: 'border-yellow-400/30', icon: 'text-yellow-400', bg: 'bg-yellow-400/10', glow: 'shadow-yellow-400/10' },
  green: { border: 'border-emerald-500/30', icon: 'text-emerald-400', bg: 'bg-emerald-500/10', glow: 'shadow-emerald-500/10' },
  purple: { border: 'border-purple-500/30', icon: 'text-purple-400', bg: 'bg-purple-500/10', glow: 'shadow-purple-500/10' },
};

export default function StatCard({ label, value, icon, color }) {
  const Icon = iconMap[icon];
  const c = colorMap[color];
  return (
    <div className={`rounded-xl border ${c.border} bg-[#131929] p-5 flex items-center gap-4 hover:bg-[#1a2235] transition-colors shadow-lg ${c.glow}`}>
      <div className={`${c.bg} ${c.icon} rounded-lg p-3`}>
        <Icon size={22} />
      </div>
      <div>
        <p className="text-slate-400 text-xs uppercase tracking-widest mb-1">{label}</p>
        <p className="text-2xl font-bold text-slate-100">{value}</p>
      </div>
    </div>
  );
}
