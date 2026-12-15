import {
  LayoutDashboard, TrendingUp, Route, DollarSign,
  CreditCard, Gauge, Info, Menu, X,
} from 'lucide-react';

const navItems = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'demand', label: 'Demand Analytics', icon: TrendingUp },
  { id: 'routes', label: 'Route Analytics', icon: Route },
  { id: 'fare', label: 'Fare Analytics', icon: DollarSign },
  { id: 'payment', label: 'Payment Analytics', icon: CreditCard },
  { id: 'benchmark', label: 'Performance', icon: Gauge },
  { id: 'about', label: 'About Project', icon: Info },
];

export default function Sidebar({ active, onNavigate, open, onToggle }) {
  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/60 z-20 lg:hidden"
          onClick={onToggle}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed top-0 left-0 h-full z-30 flex flex-col
        bg-[#0f1629] border-r border-[#1e2d45]
        transition-transform duration-300
        w-64
        ${open ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:static lg:z-auto
      `}>
        {/* Logo */}
        <div className="flex items-center justify-between px-5 py-5 border-b border-[#1e2d45]">
          <div>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-yellow-400 rounded-md flex items-center justify-center">
                <span className="text-black font-black text-xs">NYC</span>
              </div>
              <span className="text-slate-100 font-bold text-sm">Taxi Analytics</span>
            </div>
            <p className="text-slate-500 text-xs mt-1 ml-9">Big Data Dashboard</p>
          </div>
          <button onClick={onToggle} className="lg:hidden text-slate-400 hover:text-slate-200">
            <X size={18} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map(({ id, label, icon: Icon }) => {
            const isActive = active === id;
            return (
              <button
                key={id}
                onClick={() => { onNavigate(id); }}
                className={`
                  w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium
                  transition-all duration-150 text-left
                  ${isActive
                    ? 'bg-yellow-400/10 text-yellow-400 border border-yellow-400/20'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-[#1a2235]'}
                `}
              >
                <Icon size={16} />
                {label}
              </button>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="px-5 py-4 border-t border-[#1e2d45]">
          <p className="text-slate-600 text-xs">Jan–Mar 2024 · 9.55M records</p>
          <p className="text-slate-600 text-xs mt-0.5">Static data · No live Hive connection</p>
        </div>
      </aside>

      {/* Mobile hamburger */}
      <button
        onClick={onToggle}
        className="fixed top-4 left-4 z-40 lg:hidden bg-[#0f1629] border border-[#1e2d45] rounded-lg p-2 text-slate-400 hover:text-slate-200"
      >
        <Menu size={18} />
      </button>
    </>
  );
}
