import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Plus, Filter, Search, Edit2, Trash2, Eye, Wallet, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function MyTrips() {
  const [searchTerm, setSearchTerm] = useState('');
  const [trips, setTrips] = useState<any[]>([]);

  useEffect(() => {
    const userId = localStorage.getItem('userId') || '1';
    fetch(`http://localhost:5000/api/trips?userId=${userId}`)
      .then(res => res.json())
      .then(data => {
        if(Array.isArray(data)) {
          setTrips(data);
        }
      })
      .catch(err => console.error("Failed to fetch trips:", err));
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this trip?')) return;
    try {
      await fetch(`http://localhost:5000/api/trips/${id}`, { method: 'DELETE' });
      setTrips(trips.filter(t => t.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const handleFinish = async (id: string) => {
    if (!confirm('Mark this trip as completed? This will move it to your travel history.')) return;
    try {
      await fetch(`http://localhost:5000/api/trips/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'COMPLETED' })
      });
      setTrips(trips.map(t => t.id === id ? { ...t, status: 'COMPLETED' } : t));
    } catch (err) {
      console.error(err);
    }
  };

  const filteredTrips = trips.filter(trip => trip.title.toLowerCase().includes(searchTerm.toLowerCase())).map(trip => {
    const start = new Date(trip.startDate);
    const end = new Date(trip.endDate);
    const dateRange = `${start.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - ${end.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`;
    
    // Progress calculation logic: (Days with activities / Total Days) * 100
    const totalDays = trip.itineraries?.length || 1;
    const daysWithActivities = trip.itineraries?.filter((it: any) => it.activities && it.activities.length > 0).length || 0;
    const progress = Math.round((daysWithActivities / totalDays) * 100);

    // Calculate total spent from activities
    const spent = trip.itineraries?.reduce((acc: number, it: any) => {
      return acc + (it.activities?.reduce((sum: number, act: any) => sum + (parseFloat(act.cost) || 0), 0) || 0);
    }, 0) || 0;

    return {
      ...trip,
      date: dateRange,
      progress: progress,
      totalSpent: spent,
      destCount: trip.itineraries?.length || 0,
      status: trip.status === 'COMPLETED' ? 'Completed' : (new Date() < start ? 'Upcoming' : 'In Progress'),
      image: trip.coverImage || `https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=800&q=80`
    };
  });

  return (
    <div className="space-y-8 pb-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-1">My Trips</h1>
          <p className="text-slate-400">Manage and explore all your travel plans</p>
        </div>
        
        <div className="flex gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input 
              type="text" 
              placeholder="Search trips..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-slate-800/50 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-indigo-500 w-full sm:w-64"
            />
          </div>
          <button className="bg-slate-800/50 border border-white/10 p-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 transition-colors" title="Filter trips">
            <Filter size={20} />
          </button>
          <Link to="/create-trip" className="bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white px-4 py-2 rounded-xl text-sm font-medium transition-all shadow-lg shadow-indigo-500/25 flex items-center gap-2">
            <Plus size={18} /> New Trip
          </Link>
        </div>
      </div>

      {trips.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center glass-card border border-white/10">
          <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mb-6">
            <MapPin size={32} className="text-slate-400" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">No trips planned yet</h2>
          <p className="text-slate-400 max-w-md mb-8">Your itinerary is currently empty. Start planning your next adventure to see it here.</p>
          <Link to="/create-trip" className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg shadow-indigo-500/25 flex items-center gap-2">
            <Plus size={20} /> Create Your First Trip
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredTrips.map((trip, i) => (
            <motion.div
              key={trip.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-0 overflow-hidden group flex flex-col h-full border border-white/10"
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={trip.image} 
                  alt={trip.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
                
                <div className="absolute top-4 right-4 flex gap-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-md border ${
                    trip.status === 'Upcoming' ? 'bg-indigo-500/20 border-indigo-500/50 text-indigo-300' :
                    trip.status === 'Completed' ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300' :
                    'bg-orange-500/20 border-orange-500/50 text-orange-300'
                  }`}>
                    {trip.status}
                  </span>
                  <div className="flex bg-slate-900/50 backdrop-blur-md border border-white/10 rounded-lg overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity">
                    <Link to={`/trips/${trip.id}/view`} className="p-1.5 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors" title="View">
                      <Eye size={16} />
                    </Link>
                    <Link to={`/trips/${trip.id}/builder`} className="p-1.5 text-slate-300 hover:text-indigo-400 hover:bg-slate-800 transition-colors border-l border-white/10" title="Edit">
                      <Edit2 size={16} />
                    </Link>
                    <button onClick={() => handleDelete(trip.id)} className="p-1.5 text-slate-300 hover:text-red-400 hover:bg-slate-800 transition-colors border-l border-white/10" title="Delete">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-indigo-400 transition-colors">
                  <Link to={`/trips/${trip.id}/view`}>{trip.title}</Link>
                </h3>
                
                <div className="space-y-2 mb-6">
                  <p className="text-slate-400 flex items-center gap-2 text-sm">
                    <MapPin size={16} className="text-cyan-500" /> {trip.description || 'Exploration'} <span className="text-xs text-slate-500 bg-slate-800 px-2 py-0.5 rounded-full ml-auto">{trip.destCount} Days</span>
                  </p>
                  <p className="text-slate-400 flex items-center gap-2 text-sm">
                    <Calendar size={16} className="text-indigo-500" /> {trip.date}
                  </p>
                  <Link to={`/trips/${trip.id}/budget`} className="block group/budget">
                    <div className="flex justify-between text-xs text-slate-400 mb-1">
                      <span className="flex items-center gap-1 group-hover/budget:text-emerald-400 transition-colors">
                        <Wallet size={14} /> Budget
                      </span>
                      <span className={trip.totalSpent > trip.totalBudget ? 'text-red-400' : 'text-emerald-400'}>
                        ₹{trip.totalSpent.toLocaleString()} / ₹{trip.totalBudget?.toLocaleString()}
                      </span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                      <div 
                        className={`h-full transition-all duration-500 ${trip.totalSpent > trip.totalBudget ? 'bg-red-500' : 'bg-emerald-500'}`}
                        style={{ width: `${Math.min((trip.totalSpent / (trip.totalBudget || 1)) * 100, 100)}%` }}
                      ></div>
                    </div>
                  </Link>
                </div>
                
                <div className="mt-auto">
                  <div className="flex justify-between text-xs text-slate-400 mb-2">
                    <span>Planning Progress</span>
                    <span>{trip.progress}%</span>
                  </div>
                  <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden mb-4">
                    <div 
                      className="h-full bg-gradient-to-r from-indigo-500 to-cyan-500 rounded-full relative"
                      style={{ width: `${trip.progress}%` }}
                    >
                    </div>
                  </div>
                  
                  {trip.status !== 'Completed' && (
                    <button 
                      onClick={() => handleFinish(trip.id)}
                      className="w-full py-2.5 bg-emerald-600/10 hover:bg-emerald-600 text-emerald-400 hover:text-white rounded-xl text-sm font-bold transition-all border border-emerald-500/20 flex items-center justify-center gap-2 group"
                    >
                      <CheckCircle size={16} className="group-hover:scale-110 transition-transform" /> Finish Trip
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
