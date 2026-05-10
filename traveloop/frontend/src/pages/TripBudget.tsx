import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Wallet, TrendingUp, PieChart as PieIcon, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function TripBudget() {
  const [trips, setTrips] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userId = localStorage.getItem('userId') || '1';
    fetch(`http://localhost:5000/api/trips?userId=${userId}`)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          // Process each trip to calculate its spent amount
          const processed = data.map(trip => {
            const spent = trip.itineraries?.reduce((acc: number, it: any) => {
              return acc + (it.activities?.reduce((sum: number, act: any) => sum + (Number(act.cost) || 0), 0) || 0);
            }, 0) || 0;
            return { ...trip, totalSpent: spent };
          });
          setTrips(processed);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const activeTrips = trips.filter(t => t.status !== 'COMPLETED');
  const completedTrips = trips.filter(t => t.status === 'COMPLETED');

  const totalPlanned = trips.reduce((sum, t) => sum + (t.totalBudget || 0), 0);
  const totalSpent = trips.reduce((sum, t) => sum + (t.totalSpent || 0), 0);

  if (loading) return (
    <div className="h-[60vh] flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto py-8 space-y-12">
      {/* Header & Global Stats */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">Budget Overview</h1>
          <p className="text-slate-400 font-medium">Tracking your travel investments across all journeys.</p>
        </div>
        
        <div className="flex gap-4">
          <div className="glass-card p-4 border border-white/5 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-400">
              <Wallet size={24} />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Total Spent</p>
              <p className="text-xl font-black text-white">₹{totalSpent.toLocaleString()}</p>
            </div>
          </div>
          <div className="glass-card p-4 border border-white/5 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-400">
              <TrendingUp size={24} />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Total Planned</p>
              <p className="text-xl font-black text-white">₹{totalPlanned.toLocaleString()}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Active Trips Section */}
      <section>
        <div className="flex items-center gap-3 mb-6">
          <div className="w-1.5 h-6 bg-indigo-500 rounded-full"></div>
          <h2 className="text-2xl font-bold text-white">Active Trip Budgets</h2>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {activeTrips.length > 0 ? (
            activeTrips.map((trip) => (
              <BudgetCard key={trip.id} trip={trip} />
            ))
          ) : (
            <div className="col-span-full py-12 glass-card border-dashed border-2 border-white/5 text-center text-slate-500">
              No active trips found. Start planning a new one!
            </div>
          )}
        </div>
      </section>

      {/* Completed Trips Section */}
      <section>
        <div className="flex items-center gap-3 mb-6">
          <div className="w-1.5 h-6 bg-emerald-500 rounded-full"></div>
          <h2 className="text-2xl font-bold text-white">Travel History (Completed)</h2>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 opacity-80">
          {completedTrips.length > 0 ? (
            completedTrips.map((trip) => (
              <BudgetCard key={trip.id} trip={trip} isCompleted />
            ))
          ) : (
            <div className="col-span-full py-12 glass-card border-dashed border-2 border-white/5 text-center text-slate-500">
              No completed trips yet.
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

function BudgetCard({ trip, isCompleted = false }: { trip: any, isCompleted?: boolean }) {
  const percentage = Math.round((trip.totalSpent / (trip.totalBudget || 1)) * 100) || 0;
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-6 border border-white/5 hover:border-white/10 transition-all group"
    >
      <div className="flex justify-between items-start mb-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl overflow-hidden border border-white/5">
            <img src={trip.coverImage || 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=300'} className="w-full h-full object-cover" alt="" />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors">{trip.title}</h3>
              {isCompleted ? (
                <span className="text-[10px] px-2 py-0.5 bg-emerald-500/20 text-emerald-400 rounded-full font-bold uppercase tracking-widest border border-emerald-500/20">Archived</span>
              ) : (
                <span className="text-[10px] px-2 py-0.5 bg-indigo-500/20 text-indigo-400 rounded-full font-bold uppercase tracking-widest border border-indigo-500/20">Active</span>
              )}
            </div>
            <p className="text-xs text-slate-500 flex items-center gap-1">
              <MapPin size={12} /> {trip.description || 'Global Adventure'}
            </p>
          </div>
        </div>
        
        <Link 
          to={`/trips/${trip.id}/budget`} 
          className="p-2 bg-white/5 hover:bg-white/10 rounded-xl text-slate-400 hover:text-white transition-all"
          title="Full Breakdown"
        >
          <PieIcon size={20} />
        </Link>
      </div>

      <div className="space-y-4">
        <div className="flex justify-between items-end">
          <div className="space-y-1">
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Amount Spent</p>
            <p className="text-2xl font-black text-white">₹{trip.totalSpent.toLocaleString()}</p>
          </div>
          <div className="text-right space-y-1">
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Allocated</p>
            <p className="text-sm font-bold text-slate-300">₹{(trip.totalBudget || 50000).toLocaleString()}</p>
          </div>
        </div>

        <div className="relative pt-2">
          <div className="flex justify-between text-[10px] font-bold uppercase mb-1.5">
            <span className={percentage > 90 ? 'text-red-400' : 'text-indigo-400'}>Utilization</span>
            <span className={percentage > 90 ? 'text-red-400' : 'text-slate-400'}>{percentage}%</span>
          </div>
          <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
            <div 
              className={`h-full transition-all duration-1000 ${
                isCompleted 
                  ? 'bg-slate-600' 
                  : (percentage > 90 ? 'bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]' : 'bg-gradient-to-r from-indigo-500 to-cyan-500')
              }`}
              style={{ width: `${Math.min(percentage, 100)}%` }}
            ></div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
