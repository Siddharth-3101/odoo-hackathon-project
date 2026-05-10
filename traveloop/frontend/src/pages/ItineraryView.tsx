import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock, MapPin, LayoutList, Calendar as CalendarIcon, ChevronLeft, Wallet } from 'lucide-react';
import { useParams, Link } from 'react-router-dom';

export default function ItineraryView() {
  const { id: tripId } = useParams<{ id: string }>();
  const [viewMode, setViewMode] = useState<'list' | 'calendar'>('list');
  const [trip, setTrip] = useState<any>(null);
  const [itineraries, setItineraries] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (tripId) {
      fetch(`http://localhost:5000/api/trips/${tripId}`) 
        .then(res => {
          if (!res.ok) throw new Error('Trip not found or access denied');
          return res.json();
        })
        .then(data => {
          setTrip(data);
          if (data.itineraries) {
            setItineraries([...data.itineraries].sort((a: any, b: any) => a.dayIndex - b.dayIndex));
          }
        })
        .catch(err => {
          console.error(err);
          setError(err.message);
        });
    }
  }, [tripId]);

  if (error) return (
    <div className="p-12 text-center">
      <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-red-500/20">
        <MapPin size={24} className="text-red-400" />
      </div>
      <h2 className="text-xl font-bold text-white mb-2">Trip Not Found</h2>
      <p className="text-slate-400 mb-6">{error}</p>
      <Link to="/trips" className="bg-slate-800 text-white px-6 py-2 rounded-xl text-sm font-medium hover:bg-slate-700 transition-colors">
        Back to My Trips
      </Link>
    </div>
  );

  if (!trip) return (
    <div className="p-20 text-center flex flex-col items-center justify-center space-y-4">
      <div className="w-12 h-12 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin"></div>
      <p className="text-slate-400 font-medium animate-pulse">Loading your itinerary...</p>
    </div>
  );

  const totalCost = itineraries.reduce((sum, it) => {
    return sum + (it.activities?.reduce((aSum: number, act: any) => aSum + (parseFloat(act.cost) || 0), 0) || 0);
  }, 0);

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-12">
      <div className="flex items-center gap-2 text-slate-400 mb-2">
        <Link to="/trips" className="hover:text-white transition-colors flex items-center gap-1 text-sm">
          <ChevronLeft size={16} /> My Trips
        </Link>
        <span className="text-slate-600">/</span>
        <span className="text-white font-medium text-sm">{trip.title}</span>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 bg-slate-800/50 p-6 sm:p-8 rounded-3xl border border-white/10 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <span className="bg-indigo-500 text-white text-xs font-bold px-2 py-1 rounded">TRIP PLAN</span>
            <span className="text-slate-400 text-sm">{itineraries.length} Days • {trip.description || 'Exploration'}</span>
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">{trip.title}</h1>
          <div className="text-slate-300 flex flex-wrap items-center gap-y-2 gap-x-4">
            <div className="flex items-center gap-2">
              <CalendarIcon size={18} className="text-indigo-400" /> 
              {new Date(trip.startDate).toLocaleDateString()} - {new Date(trip.endDate).toLocaleDateString()}
            </div>
            <div className="flex items-center gap-2 text-emerald-400 font-bold bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
              <Wallet size={16} /> ₹{totalCost.toLocaleString()}
            </div>
          </div>
        </div>
        
        <div className="flex gap-3 relative z-10 w-full md:w-auto">
          <Link to={`/trips/${tripId}/builder`} className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-xl text-sm font-medium transition-all shadow-lg shadow-indigo-500/25 flex items-center gap-2">
            Edit Itinerary
          </Link>
          <div className="flex bg-slate-900/60 p-1 rounded-xl border border-white/10">
            <button 
              onClick={() => setViewMode('list')}
              className={`flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${viewMode === 'list' ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-white'}`}
            >
              <LayoutList size={16} />
            </button>
            <button 
              onClick={() => setViewMode('calendar')}
              className={`flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${viewMode === 'calendar' ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-white'}`}
            >
              <CalendarIcon size={16} />
            </button>
          </div>
        </div>
      </div>

      {viewMode === 'list' ? (
        <div className="space-y-12">
          {itineraries.map((itinerary, i) => (
            <motion.div 
              key={itinerary.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="sticky top-0 z-20 bg-[#0F172A]/90 backdrop-blur-md py-4 border-b border-white/10 mb-6 flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-indigo-500/20 border border-indigo-500/50 flex flex-col items-center justify-center text-indigo-300">
                    <span className="text-xs font-bold leading-none">DAY</span>
                    <span className="text-lg font-black leading-none">{itinerary.dayIndex}</span>
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white flex items-center gap-2">
                      <MapPin size={20} className="text-cyan-400" /> {itinerary.city || `Day ${itinerary.dayIndex}`}
                    </h2>
                    <p className="text-sm text-slate-400">{new Date(itinerary.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4 pl-4 md:pl-16 border-l-2 border-dashed border-slate-700 ml-6 md:ml-6 relative">
                {itinerary.activities && itinerary.activities.length > 0 ? (
                  itinerary.activities
                    .sort((a: any, b: any) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime())
                    .map((activity: any) => (
                      <div key={activity.id} className="relative group">
                        <div className="absolute -left-[23px] md:-left-[71px] top-6 w-3 h-3 rounded-full bg-indigo-500 ring-4 ring-[#0F172A]"></div>
                        
                        <div className="glass-card p-5 border border-white/5 hover:border-white/20 transition-all flex flex-col sm:flex-row gap-4 sm:items-center justify-between ml-2">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <span className="text-indigo-400 font-bold flex items-center gap-1.5 text-sm bg-indigo-500/10 px-2.5 py-1 rounded-md">
                                <Clock size={14} /> 
                                {new Date(activity.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                              </span>
                              <span className="text-xs uppercase tracking-wider text-slate-500 font-medium">
                                {activity.type}
                              </span>
                            </div>
                            <h3 className="text-lg font-bold text-white">{activity.title}</h3>
                            <p className="text-slate-400 text-sm flex items-center gap-1.5 mt-1">
                              <MapPin size={14} className="text-cyan-400/60" /> {activity.location || 'No location set'}
                            </p>
                          </div>
                          
                          <div className="bg-slate-900/50 px-4 py-2.5 rounded-xl border border-white/5 flex items-center justify-center shrink-0">
                            <span className="font-bold text-emerald-400 flex items-center gap-0.5">
                              ₹{activity.cost}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))
                ) : (
                  <div className="py-8 text-slate-500 text-sm italic ml-4">No activities planned for this day.</div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="glass-card flex items-center justify-center p-12 h-64 border border-white/10">
          <div className="text-center">
            <CalendarIcon size={48} className="text-indigo-500/50 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">Calendar View</h3>
            <p className="text-slate-400">Calendar grid visualization is coming soon.</p>
          </div>
        </div>
      )}
    </div>
  );
}
