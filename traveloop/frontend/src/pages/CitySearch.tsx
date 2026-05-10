import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, MapPin, Filter, Star, CloudSun } from 'lucide-react';

export default function CitySearch() {
  const [searchTerm, setSearchTerm] = useState('');
  const [regionFilter, setRegionFilter] = useState('All');

  const cities = [
    { id: 1, name: 'Tokyo', country: 'Japan', region: 'Asia', costIndex: '$$$', popularity: 'High', weather: '18°C', image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', tags: ['Culture', 'Food', 'Technology'] },
    { id: 2, name: 'Paris', country: 'France', region: 'Europe', costIndex: '$$$$', popularity: 'Very High', weather: '15°C', image: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', tags: ['Romance', 'Art', 'Architecture'] },
    { id: 3, name: 'Bali', country: 'Indonesia', region: 'Asia', costIndex: '$$', popularity: 'High', weather: '28°C', image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', tags: ['Beaches', 'Nature', 'Relaxation'] },
    { id: 4, name: 'Rome', country: 'Italy', region: 'Europe', costIndex: '$$$', popularity: 'Very High', weather: '22°C', image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', tags: ['History', 'Food', 'Culture'] },
    { id: 5, name: 'Cape Town', country: 'South Africa', region: 'Africa', costIndex: '$$', popularity: 'Medium', weather: '20°C', image: 'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', tags: ['Adventure', 'Wine', 'Nature'] },
    { id: 6, name: 'New York City', country: 'USA', region: 'North America', costIndex: '$$$$', popularity: 'Very High', weather: '12°C', image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', tags: ['City Life', 'Shopping', 'Entertainment'] },
  ];

  const filteredCities = cities.filter(city => {
    const matchesSearch = city.name.toLowerCase().includes(searchTerm.toLowerCase()) || city.country.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRegion = regionFilter === 'All' || city.region === regionFilter;
    return matchesSearch && matchesRegion;
  });

  return (
    <div className="space-y-8 pb-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-2">Discover Destinations</h1>
          <p className="text-slate-400">Search and find the perfect cities to add to your itinerary.</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input 
              type="text" 
              placeholder="Search by city or country..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-slate-800/50 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-indigo-500 w-full text-white"
            />
          </div>
          <div className="flex gap-2">
            <select 
              value={regionFilter}
              onChange={(e) => setRegionFilter(e.target.value)}
              className="bg-slate-800/50 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-indigo-500 text-slate-300"
            >
              <option value="All">All Regions</option>
              <option value="Europe">Europe</option>
              <option value="Asia">Asia</option>
              <option value="North America">North America</option>
              <option value="Africa">Africa</option>
            </select>
            <button className="bg-slate-800/50 border border-white/10 p-2.5 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 transition-colors" title="Advanced Filters">
              <Filter size={20} />
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredCities.map((city, i) => (
          <motion.div
            key={city.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            className="glass-card p-0 overflow-hidden flex flex-col h-full border border-white/10 group"
          >
            <div className="relative h-48 overflow-hidden">
              <img 
                src={city.image} 
                alt={city.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-90"></div>
              
              <div className="absolute top-3 left-3 flex gap-2">
                <span className="bg-slate-900/60 backdrop-blur-md text-white text-xs px-2.5 py-1 rounded-md font-medium border border-white/10 flex items-center gap-1">
                  <Star size={12} className="text-yellow-400 fill-yellow-400" /> {city.popularity}
                </span>
              </div>
              
              <div className="absolute top-3 right-3 flex gap-2">
                <span className="bg-slate-900/60 backdrop-blur-md text-emerald-400 text-xs px-2.5 py-1 rounded-md font-bold border border-white/10">
                  {city.costIndex}
                </span>
              </div>
            </div>
            
            <div className="p-5 flex-1 flex flex-col relative bg-slate-900/40">
              <div className="absolute -top-12 left-5 w-12 h-12 bg-indigo-500 rounded-xl flex items-center justify-center text-white shadow-lg border-2 border-slate-900">
                <MapPin size={24} />
              </div>
              
              <div className="mt-2 mb-4">
                <h3 className="text-xl font-bold text-white mb-1">{city.name}</h3>
                <p className="text-slate-400 text-sm flex items-center gap-1.5">
                  {city.country} • {city.region}
                </p>
              </div>

              <div className="flex gap-2 flex-wrap mb-6 mt-auto">
                {city.tags.map(tag => (
                  <span key={tag} className="text-[11px] px-2 py-1 bg-white/5 border border-white/10 rounded-md text-slate-300">
                    {tag}
                  </span>
                ))}
              </div>
              
              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-1 text-slate-400 text-sm">
                  <CloudSun size={16} /> {city.weather}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
