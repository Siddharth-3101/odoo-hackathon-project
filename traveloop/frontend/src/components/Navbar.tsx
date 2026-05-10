import { Search, Bell, Menu } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const userName = localStorage.getItem('userName') || 'Alex Johnson';

  return (
    <header className="h-20 glass border-b border-white/5 flex items-center justify-between px-6 z-10 relative">
      <div className="flex items-center gap-4">
        <button className="md:hidden text-slate-300 hover:text-white">
          <Menu size={24} />
        </button>
        <div className="hidden md:flex relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-400 transition-colors" size={20} />
          <input 
            type="text" 
            placeholder="Search destinations, trips..." 
            className="bg-slate-800/50 border border-white/10 rounded-full pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-indigo-500/50 focus:bg-slate-800 w-64 transition-all duration-300 text-white placeholder-slate-400"
          />
        </div>
      </div>
      
      <div className="flex items-center gap-6">
        <Link to="/create-trip" className="hidden sm:flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-cyan-500 hover:from-indigo-400 hover:to-cyan-400 text-white px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 shadow-lg shadow-indigo-500/25">
          Plan New Trip
        </Link>
      
        <button className="relative text-slate-300 hover:text-white transition-colors">
          <Bell size={20} />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-[#FF7E67] rounded-full border-2 border-[#0F172A]"></span>
        </button>
        
        <div className="flex items-center gap-3 border-l border-white/10 pl-6 ml-2">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-medium text-white">{userName}</p>
            <p className="text-xs text-slate-400">Pro Traveler</p>
          </div>
          <Link to="/profile">
            <img 
              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80" 
              alt="User avatar" 
              className="w-10 h-10 rounded-full border-2 border-indigo-500/30 object-cover cursor-pointer hover:border-indigo-400 transition-colors"
            />
          </Link>
        </div>
      </div>
    </header>
  );
}
