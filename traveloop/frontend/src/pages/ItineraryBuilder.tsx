import { useState, useEffect } from 'react';
import { motion, Reorder, AnimatePresence } from 'framer-motion';
import { 
  MapPin, 
  IndianRupee, 
  Plus, 
  Edit2, 
  Trash2, 
  Calendar, 
  GripVertical, 
  Search, 
  Check, 
  Clock, 
  Star,
  Sparkles,
  ListTodo
} from 'lucide-react';
import { Link, useParams, useNavigate } from 'react-router-dom';

const MOCK_DISCOVER_ACTIVITIES = [
  // Paris, France
  { id: 'm1', title: 'Louvre Museum Tour', type: 'sightseeing', location: 'Paris, France', cost: 2000, rating: 4.8, image: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=300' },
  { id: 'm2', title: 'Seine Dinner Cruise', type: 'food', location: 'Paris, France', cost: 8500, rating: 4.9, image: 'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?auto=format&fit=crop&w=300' },
  { id: 'm3', title: 'Eiffel Tower Summit', type: 'sightseeing', location: 'Paris, France', cost: 2500, rating: 4.7, image: 'https://images.unsplash.com/photo-1543305113-82772555543c?auto=format&fit=crop&w=300' },
  { id: 'm4', title: 'Montmartre Walking Tour', type: 'sightseeing', location: 'Paris, France', cost: 1500, rating: 4.6, image: 'https://images.unsplash.com/photo-1503917988258-f87a78e3c995?auto=format&fit=crop&w=300' },
  { id: 'm5', title: 'Pastry Tasting', type: 'food', location: 'Paris, France', cost: 4500, rating: 4.9, image: 'https://images.unsplash.com/photo-1550617931-e17a7b70dce2?auto=format&fit=crop&w=300' },
  { id: 'm6', title: 'Versailles Day Trip', type: 'sightseeing', location: 'Versailles, France', cost: 5500, rating: 4.8, image: 'https://images.unsplash.com/photo-1590211247051-54b38d7bb24f?auto=format&fit=crop&w=300' },

  // Greece
  { id: 'm7', title: 'Oia Catamaran Cruise', type: 'adventure', location: 'Santorini, Greece', cost: 12000, rating: 4.9, image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=300' },
  { id: 'm8', title: 'Acropolis Tour', type: 'sightseeing', location: 'Athens, Greece', cost: 3500, rating: 4.8, image: 'https://images.unsplash.com/photo-1555992336-fb0d29198d83?auto=format&fit=crop&w=300' },
  { id: 'm9', title: 'Wine Tasting', type: 'food', location: 'Santorini, Greece', cost: 6000, rating: 4.7, image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=300' },
  { id: 'm10', title: 'Delphi Oracle Site', type: 'sightseeing', location: 'Delphi, Greece', cost: 7500, rating: 4.6, image: 'https://images.unsplash.com/photo-1603566232015-8472851509b5?auto=format&fit=crop&w=300' },
  { id: 'm11', title: 'Mykonos Alleys Walk', type: 'sightseeing', location: 'Mykonos, Greece', cost: 2000, rating: 4.5, image: 'https://images.unsplash.com/photo-1601581875309-fad3cd7af122?auto=format&fit=crop&w=300' },
  { id: 'm12', title: 'Crete Jeep Safari', type: 'adventure', location: 'Crete, Greece', cost: 6500, rating: 4.9, image: 'https://images.unsplash.com/photo-1541410945376-a78726dd9c82?auto=format&fit=crop&w=300' },
];

export default function ItineraryBuilder() {
  const { id: tripId } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [stops, setStops] = useState<any[]>([]);
  const [activeStop, setActiveStop] = useState('');
  const [isAddingStop, setIsAddingStop] = useState(false);
  const [newStopCity, setNewStopCity] = useState('');
  const [newStopDate, setNewStopDate] = useState('');
  const [isAddingActivity, setIsAddingActivity] = useState(false);
  const [editingActivity, setEditingActivity] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'schedule' | 'discover'>('schedule');
  const [newActivity, setNewActivity] = useState({ 
    title: '', 
    type: 'sightseeing', 
    location: '', 
    cost: '0', 
    startTime: '09:00',
    image: ''
  });

  const handleAddActivity = async (overrideData?: any) => {
    const activityData = overrideData || newActivity;
    try {
      const url = editingActivity 
        ? `http://localhost:5000/api/activities/${editingActivity.id}`
        : `http://localhost:5000/api/itineraries/${activeStop}/activities`;
      
      const method = editingActivity ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...activityData,
          cost: parseFloat(activityData.cost),
          startTime: new Date(`${activeStopData.date.split('T')[0]}T${activityData.startTime}:00`).toISOString(),
          image: activityData.image || ''
        })
      });
      const data = await res.json();
      
      const updatedStops = stops.map(stop => {
        if (stop.id === activeStop) {
          const updatedActivities = editingActivity
            ? stop.activities.map((a: any) => a.id === editingActivity.id ? data : a)
            : [...stop.activities, data];
          
          return {
            ...stop,
            activities: updatedActivities,
            activitiesCount: updatedActivities.length
          };
        }
        return stop;
      });
      
      setStops(updatedStops);
      setIsAddingActivity(false);
      setEditingActivity(null);
      setNewActivity({ title: '', type: 'sightseeing', location: '', cost: '0', startTime: '09:00', image: '' });
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (tripId) {
      fetch(`http://localhost:5000/api/trips/${tripId}/itineraries`)
        .then(res => res.json())
        .then(data => {
           if (Array.isArray(data)) {
             const mappedStops = data.map(it => ({
                id: it.id,
                city: it.city || `Day ${it.dayIndex}`,
                date: it.date,
                dates: new Date(it.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
                activitiesCount: it.activities ? it.activities.length : 0,
                activities: it.activities || []
             }));
             setStops(mappedStops);
             if (mappedStops.length > 0 && !activeStop) {
                setActiveStop(mappedStops[0].id);
             }
           }
        });
    }
  }, [tripId]);

  const activeStopData = stops.find(s => s.id === activeStop);
  const activities = activeStopData ? [...activeStopData.activities].sort((a, b) => {
    return new Date(a.startTime).getTime() - new Date(b.startTime).getTime();
  }) : [];

  const handleAddStop = async () => {
    try {
      const cityNameToSave = newStopCity.trim() || `Day ${stops.length + 1}`;
      const dateToSave = newStopDate || new Date().toISOString();
      const res = await fetch(`http://localhost:5000/api/trips/${tripId}/itineraries`, {
         method: 'POST',
         headers: { 'Content-Type': 'application/json' },
         body: JSON.stringify({ dayIndex: stops.length + 1, date: dateToSave, city: cityNameToSave })
      });
      const data = await res.json();
      setStops([...stops, { 
        id: data.id, 
        city: data.city || `Day ${data.dayIndex}`, 
        date: data.date,
        dates: new Date(data.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }), 
        activitiesCount: 0, 
        activities: [] 
      }]);
      setIsAddingStop(false);
      setNewStopCity('');
      setNewStopDate('');
    } catch (err) {
      console.error(err);
    }
  };


  const deleteActivity = async (id: string) => {
    if (!confirm('Are you sure you want to delete this activity?')) return;
    try {
      await fetch(`http://localhost:5000/api/activities/${id}`, { method: 'DELETE' });
      const updatedStops = stops.map(stop => {
        if (stop.id === activeStop) {
          const updatedActivities = stop.activities.filter((a: any) => a.id !== id);
          return {
            ...stop,
            activities: updatedActivities,
            activitiesCount: updatedActivities.length
          };
        }
        return stop;
      });
      setStops(updatedStops);
    } catch (err) {
      console.error(err);
    }
  };

  const startEditing = (activity: any) => {
    const time = new Date(activity.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
    setNewActivity({
      title: activity.title,
      type: activity.type,
      location: activity.location || '',
      cost: activity.cost.toString(),
      startTime: time,
      image: activity.image || ''
    });
    setEditingActivity(activity);
    setIsAddingActivity(true);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)]">
      {/* Header */}
      <div className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-900/50 p-4 rounded-2xl border border-white/5 backdrop-blur-sm">
        <div>
          <div className="flex items-center gap-2 text-indigo-400 mb-1">
            <span className="text-sm font-medium uppercase tracking-wider">Plan Your Escape</span>
            <span className="w-1.5 h-1.5 rounded-full bg-slate-600"></span>
            <span className="flex items-center gap-1.5 text-sm text-cyan-400 bg-cyan-400/10 px-2 py-0.5 rounded-full">
              <Sparkles size={12} /> Builder Mode
            </span>
          </div>
          <h1 className="text-3xl font-bold text-white">Trip Builder</h1>
        </div>
        <div className="flex gap-3 w-full sm:w-auto">
          <Link 
            to={`/trips/${tripId}/view`} 
            className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-slate-800 border border-white/10 hover:bg-slate-700 text-white px-5 py-2.5 rounded-xl text-sm font-medium transition-all hover:scale-105 active:scale-95"
          >
            Preview Plan
          </Link>
          <button 
            onClick={() => {
              // Simulated final save/sync
              const btn = document.activeElement as HTMLButtonElement;
              if (btn) btn.innerText = 'Saving...';
              setTimeout(() => {
                navigate(`/trips/${tripId}/view`);
              }, 600);
            }}
            className="flex-1 sm:flex-none bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white px-6 py-2.5 rounded-xl text-sm font-bold transition-all shadow-lg shadow-indigo-500/25 flex items-center justify-center gap-2 hover:scale-105 active:scale-95"
          >
            <Check size={18} /> Finish Planning
          </button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-6 flex-1 min-h-0 overflow-hidden">
        {/* Stops Sidebar */}
        <div className="w-full md:w-80 glass-card p-4 overflow-y-auto flex flex-col border border-white/5">
          <div className="flex justify-between items-center mb-4 pb-4 border-b border-white/10">
            <h3 className="font-bold text-white">Trip Stops</h3>
            <span className="text-xs font-semibold bg-indigo-500/20 text-indigo-400 px-2 py-1 rounded-md">{stops.length} Days</span>
          </div>

          <div className="flex-1 overflow-y-auto pr-2 space-y-2">
            <Reorder.Group axis="y" values={stops} onReorder={setStops} className="space-y-3">
              {stops.map((stop) => (
                <Reorder.Item key={stop.id} value={stop}>
                  <div
                    onClick={() => setActiveStop(stop.id)}
                    className={`p-3 rounded-xl transition-all cursor-pointer border flex items-center gap-3 group ${
                      activeStop === stop.id 
                        ? 'bg-gradient-to-r from-indigo-500/20 to-cyan-500/20 border-indigo-500/30 ring-1 ring-indigo-500/20' 
                        : 'bg-slate-800/40 border-white/5 hover:border-white/20'
                    }`}
                  >
                    <div className="cursor-grab active:cursor-grabbing text-slate-500 hover:text-white transition-colors p-1">
                      <GripVertical size={16} />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <h4 className={`font-bold text-base truncate ${activeStop === stop.id ? 'text-white' : 'text-slate-300'}`}>
                        {stop.city}
                      </h4>
                      <p className="text-xs text-slate-500 truncate mt-0.5 flex items-center gap-1">
                        <Calendar size={12} /> {stop.dates}
                      </p>
                    </div>

                    <div className="shrink-0 flex flex-col items-end gap-1">
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${activeStop === stop.id ? 'bg-indigo-500/30 text-indigo-300' : 'bg-slate-700 text-slate-400'}`}>
                        {stop.activitiesCount} acts
                      </span>
                    </div>
                  </div>
                </Reorder.Item>
              ))}
            </Reorder.Group>

            {isAddingStop ? (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-4 p-4 border border-indigo-500/30 bg-indigo-500/5 rounded-xl space-y-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                  <select value={newStopCity} onChange={(e) => setNewStopCity(e.target.value)} className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:border-indigo-500 text-white appearance-none">
                    <option value="" disabled>Select City...</option>
                    <option value="Paris, France">Paris, France</option>
                    <option value="London, UK">London, UK</option>
                    <option value="Tokyo, Japan">Tokyo, Japan</option>
                    <option value="Rome, Italy">Rome, Italy</option>
                    <option value="Bali, Indonesia">Bali, Indonesia</option>
                    <option value="Santorini, Greece">Santorini, Greece</option>
                  </select>
                </div>
                <input type="date" value={newStopDate} onChange={(e) => setNewStopDate(e.target.value)} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-500 text-white" />
                <div className="flex gap-2">
                  <button onClick={() => setIsAddingStop(false)} className="flex-1 bg-slate-800 text-slate-300 py-2 rounded-lg text-xs font-bold hover:bg-slate-700">Cancel</button>
                  <button onClick={handleAddStop} className="flex-1 bg-indigo-600 text-white py-2 rounded-lg text-xs font-bold hover:bg-indigo-500">Add Stop</button>
                </div>
              </motion.div>
            ) : (
              <button 
                onClick={() => setIsAddingStop(true)}
                className="w-full mt-4 py-4 border-2 border-dashed border-white/10 hover:border-indigo-500/50 rounded-xl text-slate-400 hover:text-indigo-400 hover:bg-indigo-500/5 transition-all flex items-center justify-center gap-2 font-medium text-sm"
              >
                <Plus size={18} /> Add Day
              </button>
            )}
          </div>
        </div>

        {/* Main Builder Area */}
        <div className="flex-1 flex flex-col gap-6 min-w-0">
          <div className="glass-card flex-1 overflow-hidden flex flex-col border border-white/5">
            {activeStopData ? (
              <>
                {/* Builder Tabs */}
                <div className="flex border-b border-white/10 p-2 gap-2">
                  <button 
                    onClick={() => setActiveTab('schedule')}
                    className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all ${
                      activeTab === 'schedule' 
                        ? 'bg-white/10 text-white shadow-inner' 
                        : 'text-slate-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <ListTodo size={16} /> Daily Schedule
                  </button>
                  <button 
                    onClick={() => setActiveTab('discover')}
                    className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all ${
                      activeTab === 'discover' 
                        ? 'bg-white/10 text-white shadow-inner' 
                        : 'text-slate-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <Sparkles size={16} /> Discover Activities
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto p-6 scrollbar-hide">
                  <AnimatePresence mode="wait">
                    {activeTab === 'schedule' ? (
                      <motion.div 
                        key="schedule"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        className="space-y-6"
                      >
                        <div className="flex justify-between items-center">
                          <div>
                            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                              {activeStopData.city}
                            </h2>
                            <p className="text-sm text-slate-400">{activeStopData.dates}</p>
                          </div>
                          {!isAddingActivity && (
                            <button onClick={() => { setIsAddingActivity(true); setEditingActivity(null); setNewActivity({ title: '', type: 'sightseeing', location: '', cost: '0', startTime: '09:00', image: '' }); }} className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-xl text-sm font-medium transition-all flex items-center gap-2">
                              <Plus size={16} /> Custom Activity
                            </button>
                          )}
                        </div>

                        {isAddingActivity && (
                          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} className="p-4 border border-indigo-500/30 bg-indigo-500/5 rounded-xl space-y-4 overflow-hidden">
                            <h3 className="text-sm font-bold text-indigo-400 uppercase tracking-wider">
                              {editingActivity ? 'Edit Activity' : 'Add New Activity'}
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="space-y-1.5">
                                <label className="text-xs font-bold text-slate-400 uppercase">Activity Title</label>
                                <input type="text" placeholder="e.g. Visit Eiffel Tower" value={newActivity.title} onChange={(e) => setNewActivity({...newActivity, title: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-500 text-white" />
                              </div>
                              <div className="space-y-1.5">
                                <label className="text-xs font-bold text-slate-400 uppercase">Category</label>
                                <select value={newActivity.type} onChange={(e) => setNewActivity({...newActivity, type: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-500 text-white appearance-none">
                                  <option value="sightseeing">Sightseeing</option>
                                  <option value="food">Food & Drink</option>
                                  <option value="hotel">Accommodation</option>
                                  <option value="flight">Transport</option>
                                </select>
                              </div>
                            </div>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                              <div className="col-span-2 space-y-1.5">
                                <label className="text-xs font-bold text-slate-400 uppercase">Location</label>
                                <input type="text" placeholder="Search location..." value={newActivity.location} onChange={(e) => setNewActivity({...newActivity, location: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-500 text-white" />
                              </div>
                              <div className="space-y-1.5">
                                <label className="text-xs font-bold text-slate-400 uppercase">Start Time</label>
                                <input type="time" value={newActivity.startTime} onChange={(e) => setNewActivity({...newActivity, startTime: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-500 text-white" />
                              </div>
                              <div className="space-y-1.5">
                                <label className="text-xs font-bold text-slate-400 uppercase">Cost (₹)</label>
                                <input type="number" placeholder="0" value={newActivity.cost} onChange={(e) => setNewActivity({...newActivity, cost: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-500 text-white" />
                              </div>
                            </div>
                            <div className="flex gap-2 justify-end pt-2">
                              <button onClick={() => { setIsAddingActivity(false); setEditingActivity(null); }} className="px-4 py-2 bg-slate-800 text-slate-300 rounded-lg text-xs font-bold hover:bg-slate-700">Cancel</button>
                              <button onClick={() => handleAddActivity()} className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-xs font-bold hover:bg-indigo-500">
                                {editingActivity ? 'Update Activity' : 'Add to Schedule'}
                              </button>
                            </div>
                          </motion.div>
                        )}

                        <div className="relative pl-8 space-y-8 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-slate-800 before:content-['']">
                          {activities.length > 0 ? (
                            activities.map((activity, index) => (
                              <motion.div 
                                key={activity.id}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="relative group"
                              >
                                <div className="absolute -left-[27px] top-4 w-4 h-4 rounded-full bg-indigo-500 border-4 border-slate-900 z-10 shadow-[0_0_0_4px_rgba(99,102,241,0.1)] group-hover:scale-125 transition-transform"></div>
                                <div className="bg-slate-800/30 border border-white/5 hover:border-white/10 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 group transition-all">
                                  <div className="flex items-start gap-4">
                                    <div className="relative shrink-0">
                                      {activity.image ? (
                                        <div className="w-14 h-14 rounded-xl overflow-hidden border border-white/10">
                                          <img src={activity.image} alt={activity.title} className="w-full h-full object-cover" />
                                          <div className="absolute inset-0 bg-slate-900/40 flex flex-col items-center justify-center">
                                            <span className="text-[10px] font-bold text-white uppercase">
                                              {new Date(activity.startTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                                            </span>
                                          </div>
                                        </div>
                                      ) : (
                                        <div className="w-14 h-14 rounded-xl bg-indigo-500/10 flex flex-col items-center justify-center border border-indigo-500/20">
                                          <Clock size={16} className="text-indigo-400 mb-0.5" />
                                          <span className="text-[10px] font-bold text-indigo-300 uppercase">
                                            {new Date(activity.startTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                                          </span>
                                        </div>
                                      )}
                                    </div>
                                    <div>
                                      <div className="flex items-center gap-2 mb-1">
                                        <h3 className="font-bold text-white">{activity.title}</h3>
                                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-700 text-slate-400 font-medium uppercase tracking-wider">{activity.type}</span>
                                      </div>
                                      <p className="text-xs text-slate-400 flex items-center gap-4">
                                        <span className="flex items-center gap-1"><MapPin size={12} className="text-cyan-400" /> {activity.location || 'Unknown'}</span>
                                        <span className="flex items-center gap-1 text-emerald-400"><IndianRupee size={12} /> {activity.cost}</span>
                                      </p>
                                    </div>
                                  </div>
                                  
                                  <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button 
                                      onClick={() => startEditing(activity)}
                                      className="p-2 bg-slate-800 rounded-lg text-slate-400 hover:text-indigo-400 hover:bg-slate-700 transition-colors"
                                    >
                                      <Edit2 size={14} />
                                    </button>
                                    <button 
                                      onClick={() => deleteActivity(activity.id)}
                                      className="p-2 bg-slate-800 rounded-lg text-slate-400 hover:text-red-400 hover:bg-slate-700 transition-colors"
                                    >
                                      <Trash2 size={14} />
                                    </button>
                                  </div>
                                </div>
                              </motion.div>
                            ))
                          ) : (
                            <div className="py-12 flex flex-col items-center justify-center text-center opacity-50">
                              <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center mb-4">
                                <ListTodo size={32} className="text-slate-600" />
                              </div>
                              <h3 className="text-lg font-bold text-white mb-1">Empty Schedule</h3>
                              <p className="text-sm text-slate-400 max-w-[250px]">Start adding activities to build your perfect day.</p>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div 
                        key="discover"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                      >
                        <div className="flex justify-between items-center">
                          <h2 className="text-2xl font-bold text-white">Popular in {activeStopData.city}</h2>
                          <div className="flex gap-2">
                             <div className="relative">
                               <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={14} />
                               <input type="text" placeholder="Search experiences..." className="bg-slate-900 border border-slate-700 rounded-lg pl-9 pr-4 py-2 text-xs focus:outline-none focus:border-indigo-500 text-white" />
                             </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {MOCK_DISCOVER_ACTIVITIES.map((activity) => (
                            <div key={activity.id} className="bg-slate-800/40 border border-white/5 rounded-2xl overflow-hidden group hover:border-indigo-500/30 transition-all">
                              <div className="h-32 relative">
                                <img src={activity.image} alt={activity.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
                                <div className="absolute bottom-3 left-3 right-3 flex justify-between items-end">
                                   <div className="flex items-center gap-1 text-xs text-yellow-400 font-bold">
                                     <Star size={12} className="fill-yellow-400" /> {activity.rating}
                                   </div>
                                   <span className="text-xs font-bold text-white bg-indigo-600 px-2 py-1 rounded-lg shadow-lg">
                                     ₹{activity.cost}
                                   </span>
                                </div>
                              </div>
                              <div className="p-4">
                                <h4 className="font-bold text-white mb-1">{activity.title}</h4>
                                <p className="text-[10px] text-slate-400 mb-4 flex items-center gap-1 uppercase tracking-wider">
                                  <MapPin size={10} className="text-indigo-400" /> {activity.location}
                                </p>
                                <button 
                                  onClick={() => handleAddActivity({
                                    title: activity.title,
                                    type: activity.type,
                                    location: activity.location,
                                    cost: activity.cost.toString(),
                                    startTime: '10:00'
                                  })}
                                  className="w-full py-2 bg-white/5 hover:bg-white/10 text-white rounded-xl text-xs font-bold transition-all border border-white/5 flex items-center justify-center gap-2"
                                >
                                  <Plus size={14} /> Add to Trip
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center p-8">
                <div className="w-20 h-20 rounded-3xl bg-slate-800 flex items-center justify-center mb-6 border border-white/5 shadow-xl">
                  <MapPin size={40} className="text-slate-600" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">No Stop Selected</h2>
                <p className="text-slate-400 max-w-sm">Select a stop from the sidebar or add a new one to start building your itinerary.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
