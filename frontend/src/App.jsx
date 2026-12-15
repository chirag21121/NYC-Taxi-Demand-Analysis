import { useState, useEffect, Suspense, lazy } from 'react';
import Sidebar from './components/Sidebar';

const sections = {
  overview: lazy(() => import('./sections/Overview')),
  demand: lazy(() => import('./sections/DemandAnalytics')),
  routes: lazy(() => import('./sections/RouteAnalytics')),
  fare: lazy(() => import('./sections/FareAnalytics')),
  payment: lazy(() => import('./sections/PaymentAnalytics')),
  benchmark: lazy(() => import('./sections/PerformanceBenchmark')),
  about: lazy(() => import('./sections/AboutProject')),
};

const sectionTitles = {
  overview: 'Overview',
  demand: 'Demand Analytics',
  routes: 'Route Analytics',
  fare: 'Fare Analytics',
  payment: 'Payment Analytics',
  benchmark: 'Performance Benchmark',
  about: 'About Project',
};

function Loader() {
  return (
    <div className="flex items-center justify-center h-64">
      <div className="flex gap-1.5">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="w-2 h-2 bg-yellow-400 rounded-full animate-bounce"
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [active, setActive] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const ActiveSection = sections[active];

  const navigate = (id) => {
    setActive(id);
    setSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Close sidebar on resize to desktop
  useEffect(() => {
    const handler = () => { if (window.innerWidth >= 1024) setSidebarOpen(false); };
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);

  return (
    <div className="flex h-screen bg-[#0a0e1a] overflow-hidden">
      <Sidebar
        active={active}
        onNavigate={navigate}
        open={sidebarOpen}
        onToggle={() => setSidebarOpen((o) => !o)}
      />

      <main className="flex-1 overflow-y-auto">
        {/* Top bar */}
        <header className="sticky top-0 z-10 bg-[#0a0e1a]/80 backdrop-blur border-b border-[#1e2d45] px-6 py-4 flex items-center justify-between">
          <div className="pl-8 lg:pl-0">
            <h1 className="text-slate-100 font-semibold text-sm">{sectionTitles[active]}</h1>
            <p className="text-slate-500 text-xs">NYC Yellow Taxi Demand Analysis · 2024</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden sm:flex items-center gap-1.5 text-xs text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 px-2.5 py-1 rounded-full">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
              Static Data
            </span>
          </div>
        </header>

        {/* Content */}
        <div className="p-6 max-w-7xl mx-auto">
          <Suspense fallback={<Loader />}>
            <ActiveSection />
          </Suspense>
        </div>
      </main>
    </div>
  );
}
