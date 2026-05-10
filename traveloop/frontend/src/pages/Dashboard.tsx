import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Compass, Plane, Wallet, Plus, ArrowRight, Heart, Clock } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const userName = localStorage.getItem('userName') || 'Alex';
  const firstName = userName.split(' ')[0] || 'Alex';
  const [trips, setTrips] = useState<any[]>([]);
  const [stats, setStats] = useState({
    totalTrips: 0,
    countries: 0,
    upcomingDays: 0,
    totalBudget: 0
  });
  const [chartData, setChartData] = useState<any[]>([]);

  useEffect(() => {
    const userId = localStorage.getItem('userId') || '1';
    fetch(`http://localhost:5000/api/trips?userId=${userId}`)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setTrips(data);
          
          // Calculate stats
          const totalTrips = data.length;
          const totalBudget = data.reduce((sum, t) => sum + (t.totalBudget || 0), 0);
          const totalDays = data.reduce((sum, t) => sum + (t.itineraries?.length || 0), 0);
          
          setStats({
            totalTrips,
            countries: new Set(data.map(t => t.description)).size, // Using description as destination placeholder
            upcomingDays: totalDays,
            totalBudget
          });

          // Prepare chart data (Monthly expenses across all trips)
          const monthlyData: any = {};
          data.forEach(trip => {
            const month = new Date(trip.startDate).toLocaleString('default', { month: 'short' });
            const tripSpent = trip.itineraries?.reduce((sum: number, it: any) => {
              return sum + (it.activities?.reduce((aSum: number, act: any) => aSum + (parseFloat(act.cost) || 0), 0) || 0);
            }, 0) || 0;
            
            monthlyData[month] = (monthlyData[month] || 0) + tripSpent;
          });

          const formattedChart = Object.keys(monthlyData).map(month => ({
            name: month,
            expenses: monthlyData[month]
          }));
          setChartData(formattedChart.length > 0 ? formattedChart : [{ name: 'No Data', expenses: 0 }]);
        }
      })
      .catch(console.error);
  }, []);

  return (
    <div className="space-y-8 pb-8">
      {/* Welcome Section */}
      <section className="flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
        <div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl font-bold mb-2 text-white"
          >
            Welcome back, <span className="text-gradient">{firstName}</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-slate-400"
          >
            {trips.length > 0 ? `You have ${trips.length} active adventures planned.` : 'Start your journey by creating your first trip.'}
          </motion.p>
        </div>
        
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <Link to="/create-trip" className="bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white px-6 py-3 rounded-xl font-medium transition-all shadow-lg shadow-indigo-500/25 flex items-center gap-2">
            <Plus size={20} /> Plan New Trip
          </Link>
        </motion.div>
      </section>

      {/* Stats Cards - Budget Highlights */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Trips" value={stats.totalTrips.toString()} icon={Plane} delay={0.1} color="indigo" />
        <StatCard title="Destinations" value={stats.countries.toString()} icon={MapPin} delay={0.2} color="cyan" />
        <StatCard title="Total Days" value={stats.upcomingDays.toString()} icon={Calendar} delay={0.3} color="orange" />
        <StatCard title="Planned Budget" value={`₹${stats.totalBudget.toLocaleString()}`} icon={Wallet} delay={0.4} color="emerald" />
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content Area */}
        <div className="lg:col-span-2 space-y-8">
          {/* Recent / Upcoming Trips */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex justify-between items-end mb-6">
              <h3 className="text-xl font-bold text-white">Your Recent Trips</h3>
              <Link to="/trips" className="text-sm text-indigo-400 hover:text-indigo-300 flex items-center gap-1">
                View All <ArrowRight size={16} />
              </Link>
            </div>
            
            {trips.length === 0 ? (
              <div className="glass-card border border-white/10 p-8 flex flex-col items-center justify-center text-center">
                <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mb-4">
                  <MapPin size={24} className="text-slate-400" />
                </div>
                <h4 className="text-lg font-bold text-white mb-2">No trips yet</h4>
                <p className="text-sm text-slate-400 max-w-sm mb-6">You haven't planned any trips. Create one to see it appear here.</p>
                <Link to="/create-trip" className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-xl text-sm font-bold transition-all shadow-lg shadow-indigo-500/25 flex items-center gap-2 mx-auto">
                  <Plus size={16} /> Plan New Trip
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {trips.slice(0, 2).map((trip) => (
                  <Link key={trip.id} to={`/trips/${trip.id}/view`} className="glass-card p-4 border border-white/10 hover:border-white/20 transition-all group">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 rounded-xl bg-indigo-500/20 flex items-center justify-center text-indigo-400">
                        <MapPin size={24} />
                      </div>
                      <span className="text-xs font-bold text-slate-500 flex items-center gap-1">
                        <Clock size={12} /> {new Date(trip.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                      </span>
                    </div>
                    <h4 className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors mb-1">{trip.title}</h4>
                    <p className="text-xs text-slate-400 mb-4">{trip.itineraries?.length || 0} Days Plan</p>
                    <div className="flex items-center justify-between pt-4 border-t border-white/5">
                      <span className="text-xs text-slate-500">Budget</span>
                      <span className="text-sm font-bold text-emerald-400">₹{trip.totalBudget?.toLocaleString()}</span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </motion.div>

          {/* Budget Highlights Chart */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="glass-card border border-white/5"
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Wallet size={20} className="text-emerald-400" /> Expense Analytics
              </h3>
            </div>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorExpenses" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10B981" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" stroke="#475569" tick={{fill: '#94A3B8'}} axisLine={false} tickLine={false} />
                  <YAxis stroke="#475569" tick={{fill: '#94A3B8'}} axisLine={false} tickLine={false} tickFormatter={(value) => `₹${value}`} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1E293B', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '0.5rem' }}
                    itemStyle={{ color: '#fff' }}
                    formatter={(value: any) => [`₹${value.toLocaleString()}`, 'Expenses']}
                  />
                  <Area type="monotone" dataKey="expenses" stroke="#10B981" strokeWidth={3} fillOpacity={1} fill="url(#colorExpenses)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>

        {/* Sidebar Widgets - Recommended Destinations */}
        <div className="space-y-8">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="glass-card border border-white/5"
          >
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-white">
              <Compass size={20} className="text-cyan-400" /> Travel Inspiration
            </h3>
            <p className="text-sm text-slate-400 mb-4">Trending destinations curated for you based on your preferences.</p>
            
            <div className="space-y-4">
              {[
                { name: 'Kyoto, Japan', type: 'Culture & Nature', price: '₹₹₹', image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80' },
                { name: 'Santorini, Greece', type: 'Relaxation', price: '₹₹₹₹', image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80' },
                { name: 'Bali, Indonesia', type: 'Adventure', price: '₹₹', image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80' },
              ].map((dest, i) => (
                <div key={i} className="flex gap-4 group cursor-pointer p-2 -mx-2 rounded-xl hover:bg-slate-800/50 transition-colors">
                  <img src={dest.image} alt={dest.name} className="w-16 h-16 rounded-lg object-cover shadow-md" />
                  <div className="flex-1">
                    <h4 className="font-bold text-white text-sm group-hover:text-indigo-400 transition-colors">{dest.name}</h4>
                    <p className="text-xs text-slate-400 mt-1">{dest.type}</p>
                    <p className="text-xs font-medium text-emerald-400 mt-1">{dest.price}</p>
                  </div>
                  <button className="text-slate-500 hover:text-red-400 p-2">
                    <Heart size={18} />
                  </button>
                </div>
              ))}
            </div>
            
            <button className="w-full mt-4 bg-white/5 hover:bg-white/10 text-white py-2.5 rounded-xl text-sm font-medium transition-colors border border-white/10">
              Explore More
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon: Icon, delay, color }: { title: string, value: string, icon: any, delay: number, color: string }) {
  const colors = {
    indigo: 'from-indigo-500/20 to-indigo-500/0 text-indigo-400 border-indigo-500/20 text-indigo-400',
    cyan: 'from-cyan-500/20 to-cyan-500/0 text-cyan-400 border-cyan-500/20 text-cyan-400',
    orange: 'from-orange-500/20 to-orange-500/0 text-orange-400 border-orange-500/20 text-orange-400',
    emerald: 'from-emerald-500/20 to-emerald-500/0 text-emerald-400 border-emerald-500/20 text-emerald-400',
  };

  const colorClass = colors[color as keyof typeof colors];
  const textColor = colorClass.split(' ').find(c => c.startsWith('text-') && !c.includes('/')) || '';

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className={`glass-card relative overflow-hidden group border border-white/5`}
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${colorClass} opacity-10 group-hover:opacity-20 transition-opacity`}></div>
      <div className="relative flex justify-between items-start">
        <div>
          <p className="text-slate-400 text-sm font-medium mb-1">{title}</p>
          <p className="text-3xl font-bold text-white">{value}</p>
        </div>
        <div className={`p-3 rounded-xl bg-slate-800/50 backdrop-blur-md border border-white/5`}>
          <Icon size={24} className={textColor} />
        </div>
      </div>
    </motion.div>
  );
}
