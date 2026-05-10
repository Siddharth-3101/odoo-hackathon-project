import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckSquare, Square, RotateCcw, Plus, Trash2, Tag, Briefcase } from 'lucide-react';
import { useParams } from 'react-router-dom';

export default function PackingChecklist() {
  const [items, setItems] = useState<any[]>([]);

  const [newItemName, setNewItemName] = useState('');
  const [newItemCategory, setNewItemCategory] = useState('Clothing');

  const categories = ['Documents', 'Clothing', 'Electronics', 'Toiletries', 'Accessories'];

  const { id: tripId } = useParams<{ id: string }>();

  import('react').then(react => {
    react.useEffect(() => {
      if (tripId) {
        fetch(`http://localhost:5000/api/trips/${tripId}/packing`)
          .then(res => res.json())
          .then(data => {
            if (Array.isArray(data)) {
              // Map DB schema to component state
              const mapped = data.map(d => ({ ...d, packed: d.isPacked }));
              setItems(mapped);
            }
          });
      }
    }, [tripId]);
  });

  const togglePacked = async (id: string, currentPackedState: boolean) => {
    // Optimistic update
    setItems(items.map(item => item.id === id ? { ...item, packed: !item.packed } : item));
    
    try {
      await fetch(`http://localhost:5000/api/packing/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isPacked: !currentPackedState })
      });
    } catch (err) {
      console.error(err);
      // Revert on failure
      setItems(items.map(item => item.id === id ? { ...item, packed: currentPackedState } : item));
    }
  };

  const deleteItem = async (id: string) => {
    try {
      await fetch(`http://localhost:5000/api/packing/${id}`, { method: 'DELETE' });
      setItems(items.filter(item => item.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const addItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemName.trim() || !tripId) return;

    try {
      const res = await fetch(`http://localhost:5000/api/trips/${tripId}/packing`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ category: newItemCategory, name: newItemName })
      });
      const created = await res.json();
      setItems([...items, { ...created, packed: created.isPacked }]);
      setNewItemName('');
    } catch (err) {
      console.error(err);
    }
  };

  const resetChecklist = () => {
    // This is hard to do globally without a specific backend route, 
    // but we can loop over all items or create a backend route. 
    // For now we'll do it locally.
    setItems(items.map(item => ({ ...item, packed: false })));
    items.forEach(item => {
      if (item.packed) {
         fetch(`http://localhost:5000/api/packing/${item.id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ isPacked: false })
         });
      }
    });
  };

  const packedCount = items.filter(i => i.packed).length;
  const progress = Math.round((packedCount / items.length) * 100) || 0;

  // Group items by category
  const groupedItems = categories.map(cat => ({
    category: cat,
    items: items.filter(i => i.category === cat)
  })).filter(g => g.items.length > 0);

  return (
    <div className="space-y-8 pb-8 max-w-4xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <div className="flex items-center gap-2 text-indigo-400 mb-1">
            <span className="text-sm font-medium uppercase tracking-wider">Summer in Paris</span>
            <span className="w-1.5 h-1.5 rounded-full bg-slate-600"></span>
            <span className="text-sm text-slate-400">Preparation</span>
          </div>
          <h1 className="text-3xl font-bold">Packing Checklist</h1>
        </div>
        
        <button 
          onClick={resetChecklist}
          className="flex items-center gap-2 text-slate-400 hover:text-white bg-slate-800/50 hover:bg-slate-800 px-4 py-2 rounded-xl border border-white/10 transition-colors"
        >
          <RotateCcw size={16} /> Reset All
        </button>
      </div>

      {/* Progress Bar */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card border border-white/10 p-6 flex items-center gap-6"
      >
        <div className="w-16 h-16 rounded-2xl bg-indigo-500/20 flex items-center justify-center text-indigo-400 shrink-0 border border-indigo-500/30">
          <Briefcase size={32} />
        </div>
        <div className="flex-1">
          <div className="flex justify-between items-end mb-2">
            <div>
              <h3 className="font-bold text-white text-lg">Packing Progress</h3>
              <p className="text-sm text-slate-400">{packedCount} of {items.length} items packed</p>
            </div>
            <span className="text-2xl font-black text-indigo-400">{progress}%</span>
          </div>
          <div className="h-3 w-full bg-slate-800 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-indigo-500 to-cyan-500 rounded-full transition-all duration-500 relative"
              style={{ width: `${progress}%` }}
            >
              <div className="absolute top-0 right-0 bottom-0 left-0 bg-[linear-gradient(45deg,rgba(255,255,255,0.2)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.2)_50%,rgba(255,255,255,0.2)_75%,transparent_75%,transparent)] bg-[length:1rem_1rem] animate-[progress_1s_linear_infinite]"></div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Add Item Form */}
      <motion.form 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        onSubmit={addItem}
        className="glass-card border border-white/10 p-4 sm:p-6 flex flex-col sm:flex-row gap-4"
      >
        <div className="flex-1">
          <input 
            type="text" 
            placeholder="Add new item (e.g., Sunglasses)" 
            value={newItemName}
            onChange={(e) => setNewItemName(e.target.value)}
            className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-all"
          />
        </div>
        <div className="sm:w-48">
          <select 
            value={newItemCategory}
            onChange={(e) => setNewItemCategory(e.target.value)}
            className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-all appearance-none"
          >
            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </select>
        </div>
        <button 
          type="submit"
          className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 rounded-xl font-bold transition-colors flex items-center justify-center gap-2"
        >
          <Plus size={20} /> Add
        </button>
      </motion.form>

      {/* Checklist by Category */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {groupedItems.map((group, i) => (
          <motion.div 
            key={group.category}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + (i * 0.1) }}
            className="glass-card border border-white/5 p-0 overflow-hidden"
          >
            <div className="bg-slate-800/50 px-6 py-4 border-b border-white/5 flex items-center gap-2">
              <Tag size={16} className="text-indigo-400" />
              <h3 className="font-bold text-white">{group.category}</h3>
              <span className="ml-auto text-xs bg-slate-700 text-slate-300 px-2 py-1 rounded-md">
                {group.items.filter(i => i.packed).length}/{group.items.length}
              </span>
            </div>
            
            <div className="p-2">
              {group.items.map((item) => (
                <div 
                  key={item.id}
                  className={`flex items-center justify-between p-3 rounded-lg group transition-colors ${
                    item.packed ? 'bg-slate-900/20' : 'hover:bg-slate-800/30'
                  }`}
                >
                  <button 
                    onClick={() => togglePacked(item.id, item.packed)}
                    className="flex items-center gap-3 flex-1 text-left"
                  >
                    {item.packed ? (
                      <CheckSquare size={20} className="text-emerald-400 shrink-0" />
                    ) : (
                      <Square size={20} className="text-slate-500 shrink-0" />
                    )}
                    <span className={`transition-all ${item.packed ? 'text-slate-500 line-through' : 'text-slate-200'}`}>
                      {item.name}
                    </span>
                  </button>
                  <button 
                    onClick={() => deleteItem(item.id)}
                    className="text-slate-600 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity p-2"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
