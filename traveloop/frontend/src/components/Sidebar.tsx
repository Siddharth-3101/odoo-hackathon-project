import { Link, useLocation } from 'react-router-dom';
import { Home, Compass, Map, Briefcase, PieChart, Settings, Navigation } from 'lucide-react';
import { motion } from 'framer-motion';

const navItems = [
  { name: 'Dashboard', path: '/', icon: Home },
  { name: 'My Trips', path: '/trips', icon: Map },
  { name: 'Discover', path: '/discover', icon: Compass },
  { name: 'Activities', path: '/activities', icon: Navigation },
  { name: 'Packing List', path: '/trips/1/packing', icon: Briefcase },
  { name: 'Budget', path: '/budget', icon: PieChart },
];

export default function Sidebar() {
  const location = useLocation();

  return (
    <div className="w-64 glass border-r border-white/5 flex flex-col hidden md:flex z-20 relative">
      <div className="h-20 flex items-center px-8 border-b border-white/5">
        <h1 className="text-2xl font-bold text-gradient tracking-tight">Traveloop</h1>
      </div>
      
      <nav className="flex-1 py-8 px-4 space-y-2">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path));
          const Icon = item.icon;
          
          return (
            <Link
              key={item.name}
              to={item.path}
              className={`relative flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 ${
                isActive ? 'text-white font-medium' : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {isActive && (
                <motion.div 
                  layoutId="activeTab"
                  className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 to-cyan-500/20 rounded-xl border border-white/10"
                  initial={false}
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <Icon size={20} className="relative z-10" />
              <span className="relative z-10">{item.name}</span>
            </Link>
          );
        })}
      </nav>
      
      <div className="p-4 border-t border-white/5">
        <Link to="/profile" className="flex items-center gap-4 px-4 py-3 text-slate-400 hover:text-white transition-colors w-full rounded-xl hover:bg-white/5">
          <Settings size={20} />
          <span>Settings</span>
        </Link>
      </div>
    </div>
  );
}
