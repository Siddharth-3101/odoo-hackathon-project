import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, IndianRupee, Clock, Star } from 'lucide-react';

export default function ActivitySearch() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = ['All', 'Sightseeing', 'Food & Drink', 'Adventure', 'Museums', 'Nightlife'];

  const activities = [
    // Paris, France (6 Activities)
    { id: 1, title: 'Louvre Museum Guided Tour', location: 'Paris, France', category: 'Museums', duration: '3 hours', cost: '₹2,000', rating: 4.8, reviews: 1240, image: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', description: 'Skip the line and discover the masterpieces of the Louvre with an expert.' },
    { id: 2, title: 'Seine River Dinner Cruise', location: 'Paris, France', category: 'Food & Drink', duration: '2.5 hours', cost: '₹8,500', rating: 4.9, reviews: 856, image: 'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', description: 'Enjoy a gourmet 3-course dinner while cruising past illuminated monuments.' },
    { id: 3, title: 'Eiffel Tower Summit Access', location: 'Paris, France', category: 'Sightseeing', duration: '2 hours', cost: '₹2,500', rating: 4.7, reviews: 3420, image: 'https://images.unsplash.com/photo-1543349689-9a4d426bee8e?auto=format&fit=crop&w=600', description: 'Take the elevator to the very top of the Eiffel Tower for panoramic views.' },
    { id: 5, title: 'Montmartre Artists Walking Tour', location: 'Paris, France', category: 'Sightseeing', duration: '2 hours', cost: '₹1,500', rating: 4.6, reviews: 520, image: 'https://images.unsplash.com/photo-1503917988258-f87a78e3c995?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', description: 'Explore the bohemian heart of Paris, home to Van Gogh and Picasso.' },
    { id: 6, title: 'Pastry & Chocolate Tasting', location: 'Paris, France', category: 'Food & Drink', duration: '3 hours', cost: '₹4,500', rating: 4.9, reviews: 310, image: 'https://images.unsplash.com/photo-1550617931-e17a7b70dce2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', description: 'Indulge in the finest French macarons, éclairs, and artisanal chocolates.' },
    { id: 7, title: 'Palace of Versailles Day Trip', location: 'Versailles, France', category: 'Sightseeing', duration: '6 hours', cost: '₹5,500', rating: 4.8, reviews: 1890, image: 'https://images.unsplash.com/photo-1590211247051-54b38d7bb24f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', description: 'Marvel at the Hall of Mirrors and the vast gardens of the Sun King.' },

    // Greece (6 Activities)
    { id: 8, title: 'Oia Sunset Catamaran Cruise', location: 'Santorini, Greece', category: 'Adventure', duration: '5 hours', cost: '₹12,000', rating: 4.9, reviews: 1100, image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', description: 'Sail around the caldera, swim in hot springs, and watch the world-famous sunset.' },
    { id: 9, title: 'Acropolis & Parthenon Tour', location: 'Athens, Greece', category: 'Sightseeing', duration: '4 hours', cost: '₹3,500', rating: 4.8, reviews: 2500, image: 'https://images.unsplash.com/photo-1555992336-fb0d29198d83?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', description: 'Journey through ancient history with a guided tour of the Acropolis.' },
    { id: 10, title: 'Santorini Wine Tasting', location: 'Santorini, Greece', category: 'Food & Drink', duration: '4 hours', cost: '₹6,000', rating: 4.7, reviews: 450, image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', description: 'Visit three traditional wineries and sample the unique volcanic wines.' },
    { id: 11, title: 'Delphi Archaeological Site', location: 'Delphi, Greece', category: 'Sightseeing', duration: '10 hours', cost: '₹7,500', rating: 4.6, reviews: 820, image: 'https://images.unsplash.com/photo-1603566232015-8472851509b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', description: 'Visit the "navel of the world" and the famous Oracle of Delphi.' },
    { id: 12, title: 'Mykonos Old Town Walk', location: 'Mykonos, Greece', category: 'Sightseeing', duration: '3 hours', cost: '₹2,000', rating: 4.5, reviews: 630, image: 'https://images.unsplash.com/photo-1601581875309-fad3cd7af122?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', description: 'Wander through the white-washed alleys and see the famous windmills.' },
    { id: 13, title: 'Crete Jeep Safari', location: 'Crete, Greece', category: 'Adventure', duration: '7 hours', cost: '₹6,500', rating: 4.9, reviews: 290, image: 'https://images.unsplash.com/photo-1541410945376-a78726dd9c82?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', description: 'Explore the rugged mountains and hidden beaches of Crete off-road.' },

    // Tokyo, Japan (10 Activities)
    { id: 101, title: 'teamLab Borderless Digital Art', location: 'Tokyo, Japan', category: 'Museums', duration: '3 hours', cost: '₹3,500', rating: 4.9, reviews: 5200, image: 'https://images.unsplash.com/photo-1554629947-334ff61d85dc?auto=format&fit=crop&w=600', description: 'Immerse yourself in a world of digital art without boundaries.' },
    { id: 102, title: 'Tsukiji Fish Market Food Tour', location: 'Tokyo, Japan', category: 'Food & Drink', duration: '3 hours', cost: '₹5,000', rating: 4.8, reviews: 1800, image: 'https://images.unsplash.com/photo-1582450871972-ab5ca641643d?auto=format&fit=crop&w=600', description: 'Taste the freshest sushi and street food at the world-famous market.' },
    { id: 103, title: 'Shibuya Crossing & Hachiko', location: 'Tokyo, Japan', category: 'Sightseeing', duration: '1 hour', cost: '₹0', rating: 4.7, reviews: 8500, image: 'https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=600', description: 'Experience the world’s busiest pedestrian crossing and visit the loyal dog statue.' },
    { id: 104, title: 'Asakusa Senso-ji Temple', location: 'Tokyo, Japan', category: 'Sightseeing', duration: '2 hours', cost: '₹0', rating: 4.8, reviews: 4100, image: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=600', description: 'Tokyo’s oldest temple, famous for its giant red lantern and Nakamise street.' },
    { id: 105, title: 'Akihabara Electronic Town', location: 'Tokyo, Japan', category: 'Adventure', duration: '4 hours', cost: '₹500', rating: 4.6, reviews: 2900, image: 'https://images.unsplash.com/photo-1566131444457-3f30739c9f2b?auto=format&fit=crop&w=600', description: 'The hub of anime, gaming, and electronics culture in the heart of Tokyo.' },
    { id: 106, title: 'Harajuku Takeshita Street', location: 'Tokyo, Japan', category: 'Food & Drink', duration: '2 hours', cost: '₹1,500', rating: 4.5, reviews: 3300, image: 'https://images.unsplash.com/photo-1551641580-92850993077e?auto=format&fit=crop&w=600', description: 'Colorful street food, quirky fashion, and the center of teenage culture.' },
    { id: 107, title: 'Tokyo Skytree Observatory', location: 'Tokyo, Japan', category: 'Sightseeing', duration: '2 hours', cost: '₹2,500', rating: 4.7, reviews: 1900, image: 'https://images.unsplash.com/photo-1536098565842-c4586247085b?auto=format&fit=crop&w=600', description: 'Panoramic views of the Tokyo skyline from the tallest tower in Japan.' },
    { id: 108, title: 'Meiji Jingu Forest Shrine', location: 'Tokyo, Japan', category: 'Sightseeing', duration: '2 hours', cost: '₹0', rating: 4.8, reviews: 2700, image: 'https://images.unsplash.com/photo-1524413139049-122ca5109609?auto=format&fit=crop&w=600', description: 'A peaceful oasis dedicated to Emperor Meiji, set in a massive forest.' },
    { id: 109, title: 'Shinjuku Gyoen Garden', location: 'Tokyo, Japan', category: 'Sightseeing', duration: '2 hours', cost: '₹300', rating: 4.9, reviews: 1500, image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600', description: 'A large park blending Japanese, French, and English garden styles.' },
    { id: 110, title: 'Robot Restaurant Show', location: 'Tokyo, Japan', category: 'Nightlife', duration: '1.5 hours', cost: '₹6,000', rating: 4.4, reviews: 4200, image: 'https://images.unsplash.com/photo-1553010336-1c34887539df?auto=format&fit=crop&w=600', description: 'A high-energy, neon-lit cabaret show with robots and lasers.' },

    // Kyoto, Japan (10 Activities)
    { id: 201, title: 'Fushimi Inari Torii Path', location: 'Kyoto, Japan', category: 'Sightseeing', duration: '3 hours', cost: '₹0', rating: 5.0, reviews: 9200, image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600', description: 'Walk through thousands of vibrant orange torii gates up Mt. Inari.' },
    { id: 202, title: 'Arashiyama Bamboo Grove', location: 'Kyoto, Japan', category: 'Sightseeing', duration: '2 hours', cost: '₹0', rating: 4.9, reviews: 7500, image: 'https://images.unsplash.com/photo-1528164344705-4754268799af?auto=format&fit=crop&w=600', description: 'A magical walk through towering stalks of green bamboo.' },
    { id: 203, title: 'Kinkaku-ji Golden Pavilion', location: 'Kyoto, Japan', category: 'Sightseeing', duration: '1.5 hours', cost: '₹300', rating: 4.8, reviews: 5600, image: 'https://images.unsplash.com/photo-1493780474015-ba834ffb22f1?auto=format&fit=crop&w=600', description: 'The famous Zen temple whose top two floors are completely covered in gold leaf.' },
    { id: 204, title: 'Kiyomizu-dera Temple', location: 'Kyoto, Japan', category: 'Sightseeing', duration: '2 hours', cost: '₹300', rating: 4.9, reviews: 4800, image: 'https://images.unsplash.com/photo-1478436127897-769e1b3f0f36?auto=format&fit=crop&w=600', description: 'An iconic temple with a massive wooden stage overlooking the city.' },
    { id: 205, title: 'Gion Geisha District Walk', location: 'Kyoto, Japan', category: 'Sightseeing', duration: '2 hours', cost: '₹0', rating: 4.7, reviews: 3100, image: 'https://images.unsplash.com/photo-1524413139049-122ca5109609?auto=format&fit=crop&w=600', description: 'Explore the traditional wooden machiya houses and spot real geikos.' },
    { id: 206, title: 'Tea Ceremony Experience', location: 'Kyoto, Japan', category: 'Food & Drink', duration: '1 hour', cost: '₹2,500', rating: 4.8, reviews: 950, image: 'https://images.unsplash.com/photo-1512100356956-c1c4701a04a9?auto=format&fit=crop&w=600', description: 'Learn the ritual of preparing and drinking matcha tea in a quiet teahouse.' },
    { id: 207, title: 'Nishiki Food Market', location: 'Kyoto, Japan', category: 'Food & Drink', duration: '2 hours', cost: '₹1,500', rating: 4.7, reviews: 2200, image: 'https://images.unsplash.com/photo-1543353071-873f17a7a088?auto=format&fit=crop&w=600', description: 'Kyoto’s Kitchen, a narrow street with over 100 stalls of traditional food.' },
    { id: 208, title: 'Nijo Castle Shogun Palace', location: 'Kyoto, Japan', category: 'Museums', duration: '2 hours', cost: '₹800', rating: 4.6, reviews: 1400, image: 'https://images.unsplash.com/photo-1587413645037-7f9e80277259?auto=format&fit=crop&w=600', description: 'See the "nightingale floors" designed to chirp when someone walks on them.' },
    { id: 209, title: 'Philosopher’s Path Walk', location: 'Kyoto, Japan', category: 'Sightseeing', duration: '1 hour', cost: '₹0', rating: 4.8, reviews: 1200, image: 'https://images.unsplash.com/photo-1522383225053-ed62ecd0403b?auto=format&fit=crop&w=600', description: 'A scenic canal-side path, especially beautiful during cherry blossom season.' },
    { id: 210, title: 'Pontocho Alley Dinner', location: 'Kyoto, Japan', category: 'Nightlife', duration: '3 hours', cost: '₹5,000', rating: 4.7, reviews: 800, image: 'https://images.unsplash.com/photo-1533758348633-887467614d95?auto=format&fit=crop&w=600', description: 'Atmospheric narrow alley lined with traditional restaurants and bars.' }
  ];

  const filteredActivities = activities.filter(a => {
    const matchesCategory = activeCategory === 'All' || a.category === activeCategory;
    const matchesSearch = a.title.toLowerCase().includes(searchTerm.toLowerCase()) || a.location.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });


  return (
    <div className="space-y-8 pb-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-2">Explore Activities</h1>
          <p className="text-slate-400">Find the best experiences and tours for your upcoming trip.</p>
        </div>
        
        <div className="flex gap-3 w-full md:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input 
              type="text" 
              placeholder="Search experiences..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-slate-800/50 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-indigo-500 w-full text-white"
            />
          </div>
          <button className="bg-slate-800/50 border border-white/10 p-2.5 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 transition-colors shrink-0" title="Filter activities">
            <Filter size={20} />
          </button>
        </div>
      </div>

      {/* Categories */}
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-colors border ${
              activeCategory === cat 
                ? 'bg-indigo-600 text-white border-indigo-500' 
                : 'bg-slate-800/50 text-slate-300 border-white/10 hover:bg-slate-700'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Activity Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-6">
        {filteredActivities.map((activity, i) => (
          <motion.div
            key={activity.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-0 overflow-hidden flex flex-col sm:flex-row h-full border border-white/10 group"
          >
            <div className="w-full sm:w-48 h-48 sm:h-auto relative shrink-0 bg-slate-800">
              <img 
                src={activity.image} 
                alt={activity.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                onError={(e: any) => { e.target.src = 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=600'; }}
              />
              <div className="absolute top-2 left-2">
                <span className="text-[10px] font-bold uppercase tracking-wider bg-slate-900/80 backdrop-blur-md px-2 py-1 rounded border border-white/10 text-white">
                  {activity.category}
                </span>
              </div>
            </div>
            
            <div className="p-5 flex-1 flex flex-col relative bg-slate-900/20">
              <div className="flex justify-between items-start mb-1">
                <h3 className="text-lg font-bold text-white leading-tight">{activity.title}</h3>
              </div>
              
              <div className="flex items-center gap-1 text-sm text-yellow-400 mb-2">
                <Star size={14} className="fill-yellow-400" /> 
                <span className="font-bold">{activity.rating}</span> 
                <span className="text-slate-500">({activity.reviews})</span>
              </div>
              
              <p className="text-slate-400 text-sm line-clamp-2 mb-4">{activity.description}</p>
              
              <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between">
                <div className="flex gap-4">
                  <div className="flex items-center gap-1 text-xs text-slate-300 bg-slate-800/50 px-2 py-1 rounded-md">
                    <Clock size={12} className="text-indigo-400" /> {activity.duration}
                  </div>
                  <div className="flex items-center gap-1 text-xs text-slate-300 bg-slate-800/50 px-2 py-1 rounded-md">
                    <IndianRupee size={12} className="text-emerald-400" /> {activity.cost}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
