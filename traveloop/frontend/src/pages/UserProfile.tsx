import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Globe, Lock, Trash2, Camera, Save, MapPin, Bell, LogOut, ExternalLink } from 'lucide-react';

export default function UserProfile() {
  const [activeTab, setActiveTab] = useState('profile');
  
  const userName = localStorage.getItem('userName') || 'Alex Johnson';
  const userEmail = localStorage.getItem('userEmail') || 'alex.johnson@example.com';
  
  const [firstName, setFirstName] = useState(userName.split(' ')[0] || 'Alex');
  const [lastName, setLastName] = useState(userName.split(' ').slice(1).join(' ') || 'Johnson');
  const [email, setEmail] = useState(userEmail);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    const newName = `${firstName} ${lastName}`.trim();
    try {
      const userId = localStorage.getItem('userId') || '1';
      await fetch(`http://localhost:5000/api/users/${userId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: newName, email })
      });
      localStorage.setItem('userName', newName);
      localStorage.setItem('userEmail', email);
      alert('Profile updated successfully!');
      window.location.reload();
    } catch (err) {
      console.error(err);
      alert('Failed to update profile');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to permanently delete your account? This action cannot be undone.')) return;
    try {
      const userId = localStorage.getItem('userId') || '1';
      await fetch(`http://localhost:5000/api/users/${userId}`, { method: 'DELETE' });
      localStorage.removeItem('isAuthenticated');
      localStorage.removeItem('userName');
      localStorage.removeItem('userEmail');
      window.location.href = '/login';
    } catch (err) {
      console.error(err);
      alert('Failed to delete account');
    }
  };

  return (
    <div className="space-y-8 pb-8 max-w-5xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold mb-2">Account Settings</h1>
        <p className="text-slate-400">Manage your profile, preferences, and privacy.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Settings Sidebar */}
        <div className="w-full md:w-64 shrink-0 space-y-2">
          {[
            { id: 'profile', label: 'Profile Information', icon: User },
            { id: 'preferences', label: 'Preferences', icon: Globe },
            { id: 'security', label: 'Security', icon: Lock },
            { id: 'notifications', label: 'Notifications', icon: Bell },
            { id: 'saved', label: 'Saved Destinations', icon: MapPin },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-sm font-medium ${
                activeTab === tab.id 
                  ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/20' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              <tab.icon size={18} /> {tab.label}
            </button>
          ))}
          <button
            onClick={() => {
              localStorage.removeItem('isAuthenticated');
              window.location.href = '/login';
            }}
            className="w-full flex items-center gap-3 px-4 py-3 mt-4 rounded-xl transition-all text-sm font-medium text-red-400 hover:text-red-300 hover:bg-red-500/10"
          >
            <LogOut size={18} /> Log Out
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1 space-y-6">
          {activeTab === 'profile' && (
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass-card border border-white/5 space-y-8"
            >
              <h2 className="text-xl font-bold text-white mb-6 border-b border-white/10 pb-4">Public Profile</h2>
              
              <div className="flex items-center gap-6">
                <div className="relative group cursor-pointer">
                  <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-slate-800 relative">
                    <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80" alt="Avatar" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Camera size={24} className="text-white" />
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Profile Photo</h3>
                  <p className="text-sm text-slate-400 mb-2">Recommended size: 256x256px.</p>
                  <div className="flex gap-2">
                    <button className="bg-slate-800 text-white px-4 py-1.5 rounded-lg text-sm font-medium hover:bg-slate-700">Change</button>
                    <button className="bg-transparent text-slate-400 px-4 py-1.5 rounded-lg text-sm font-medium hover:text-red-400 border border-transparent hover:border-red-500/30">Remove</button>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-slate-300">First Name</label>
                    <input type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)} className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-slate-300">Last Name</label>
                    <input type="text" value={lastName} onChange={(e) => setLastName(e.target.value)} className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500" />
                  </div>
                </div>
                
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-300">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-white focus:outline-none focus:border-indigo-500" />
                  </div>
                  <p className="text-xs text-slate-500 mt-1">You can now change your email.</p>
                </div>
                
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-300">Bio</label>
                  <textarea rows={4} defaultValue="Pro Traveler & Photographer. Exploring the world one city at a time." className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500 resize-none"></textarea>
                </div>
              </div>

              <div className="pt-6 border-t border-white/10 flex justify-end gap-3">
                <button onClick={() => window.location.reload()} className="bg-slate-800 text-slate-300 px-6 py-2.5 rounded-xl font-medium hover:bg-slate-700">Cancel</button>
                <button disabled={isSaving} onClick={handleSave} className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2.5 rounded-xl font-bold flex items-center gap-2 transition-colors disabled:opacity-50">
                  <Save size={18} /> {isSaving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </motion.div>
          )}

          {activeTab === 'preferences' && (
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass-card border border-white/5 space-y-6"
            >
              <h2 className="text-xl font-bold text-white border-b border-white/10 pb-4">Global Preferences</h2>
              
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-300">Language</label>
                  <select className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500 appearance-none">
                    <option>English (US)</option>
                    <option>French (FR)</option>
                    <option>Spanish (ES)</option>
                    <option>Japanese (JP)</option>
                  </select>
                </div>
                
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-300">Currency</label>
                  <select className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500 appearance-none">
                    <option>INR (₹)</option>
                    <option>EUR (€)</option>
                    <option>GBP (£)</option>
                    <option>JPY (¥)</option>
                  </select>
                </div>
                
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-300">Theme</label>
                  <select className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500 appearance-none">
                    <option>System Default</option>
                    <option>Dark Mode</option>
                    <option>Light Mode</option>
                  </select>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'security' && (
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass-card border border-red-500/20 space-y-6 bg-red-500/5"
            >
              <h2 className="text-xl font-bold text-red-400 border-b border-red-500/20 pb-4 flex items-center gap-2">
                <Trash2 size={20} /> Danger Zone
              </h2>
              <p className="text-sm text-slate-300">
                Permanently delete your account and all associated trip data. This action cannot be undone.
              </p>
              <button onClick={handleDelete} className="bg-red-500/20 hover:bg-red-500/40 border border-red-500/50 text-red-300 px-6 py-2.5 rounded-xl font-bold transition-colors">
                Delete Account
              </button>
            </motion.div>
          )}
          {activeTab === 'saved' && (
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass-card border border-white/5 space-y-6"
            >
              <h2 className="text-xl font-bold text-white border-b border-white/10 pb-4">Saved Destinations</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { name: 'Kyoto, Japan', image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', trips: 0 },
                  { name: 'Santorini, Greece', image: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', trips: 1 },
                  { name: 'Banff, Canada', image: 'https://images.unsplash.com/photo-1603566234585-6490333215be?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', trips: 0 }
                ].map((dest, i) => (
                  <div key={i} className="group relative h-40 rounded-2xl overflow-hidden cursor-pointer">
                    <img src={dest.image} alt={dest.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>
                    <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                      <div>
                        <h3 className="text-lg font-bold text-white">{dest.name}</h3>
                        <p className="text-xs text-slate-300">{dest.trips} planned trips</p>
                      </div>
                      <button className="bg-white/20 hover:bg-white/30 p-2 rounded-full backdrop-blur-md transition-colors">
                        <ExternalLink size={16} className="text-white" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
