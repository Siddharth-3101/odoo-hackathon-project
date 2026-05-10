import { motion } from 'framer-motion';
import { Share2, Copy, Calendar, MapPin, Heart, Compass } from 'lucide-react';

export default function PublicItinerary() {
  return (
    <div className="min-h-screen bg-background -m-6 p-6 md:p-12 font-sans text-slate-50">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Header / Nav */}
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-tr from-indigo-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg">
              <Compass size={20} className="text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight">Traveloop</span>
          </div>
          <div className="flex gap-3">
            <button className="bg-slate-800/50 hover:bg-slate-800 text-slate-300 px-4 py-2 rounded-xl text-sm font-medium transition-colors border border-white/10 flex items-center gap-2">
              <Share2 size={16} /> Share
            </button>
            <button className="bg-white text-slate-900 px-4 py-2 rounded-xl text-sm font-bold transition-colors flex items-center gap-2 shadow-lg hover:bg-slate-200">
              <Copy size={16} /> Copy to my trips
            </button>
          </div>
        </div>

        {/* Hero Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative h-[400px] rounded-3xl overflow-hidden border border-white/10"
        >
          <img 
            src="https://images.unsplash.com/photo-1499856871958-5b9627545d1a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
            alt="Paris" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>
          
          <div className="absolute bottom-0 left-0 w-full p-8 md:p-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="bg-indigo-500/80 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-full border border-white/20">
                  PUBLIC ITINERARY
                </span>
                <span className="text-slate-300 text-sm font-medium flex items-center gap-1">
                  <Heart size={14} className="text-red-400" /> 1.2k Likes
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-black text-white mb-3 tracking-tight">Summer in Paris</h1>
              <p className="text-lg text-slate-300 max-w-xl">
                A perfect 7-day blend of art, culture, and gastronomy in the City of Light. 
                Curated by <span className="text-white font-medium">Alex Johnson</span>.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Summary Bar */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-6 border border-white/5 flex flex-wrap gap-8 items-center justify-center md:justify-start"
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center text-indigo-400">
              <Calendar size={20} />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-bold uppercase">Duration</p>
              <p className="font-medium text-white">7 Days</p>
            </div>
          </div>
          
          <div className="w-px h-10 bg-white/10 hidden md:block"></div>
          
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center text-cyan-400">
              <MapPin size={20} />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-bold uppercase">Destinations</p>
              <p className="font-medium text-white">Paris, Versailles</p>
            </div>
          </div>

          <div className="w-px h-10 bg-white/10 hidden md:block"></div>
          
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-slate-800 rounded-full overflow-hidden border-2 border-slate-700">
              <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80" alt="Creator" />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-bold uppercase">Creator</p>
              <p className="font-medium text-white">Alex Johnson</p>
            </div>
          </div>
        </motion.div>

        {/* Itinerary Preview */}
        <div className="py-8">
          <h2 className="text-2xl font-bold text-white mb-8">Itinerary Overview</h2>
          
          <div className="space-y-6">
            {[1, 2, 3].map((day) => (
              <motion.div 
                key={day}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + (day * 0.1) }}
                className="bg-slate-900/50 border border-white/5 rounded-2xl p-6"
              >
                <h3 className="text-lg font-bold text-indigo-400 mb-4 border-b border-white/5 pb-4">Day {day}</h3>
                <div className="space-y-4">
                  <div className="flex gap-4 items-start">
                    <div className="w-16 shrink-0 text-sm font-medium text-slate-500 pt-1">09:00</div>
                    <div className="flex-1">
                      <p className="font-bold text-white text-lg">Morning Activity</p>
                      <p className="text-sm text-slate-400 flex items-center gap-1 mt-1"><MapPin size={14} /> Paris Center</p>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start">
                    <div className="w-16 shrink-0 text-sm font-medium text-slate-500 pt-1">14:00</div>
                    <div className="flex-1">
                      <p className="font-bold text-white text-lg">Afternoon Exploration</p>
                      <p className="text-sm text-slate-400 flex items-center gap-1 mt-1"><MapPin size={14} /> Museum District</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <button className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-lg shadow-indigo-500/25 flex items-center gap-3 mx-auto">
              <Copy size={20} /> Copy Full Trip to Traveloop
            </button>
            <p className="text-sm text-slate-500 mt-4">Join Traveloop to copy, edit, and personalize this itinerary.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
