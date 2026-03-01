import { useState } from 'react';
import { motion } from 'motion/react';
import { Plus, Search, MoreVertical, Edit2, Trash2, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Campaigns() {
  const [isCreating, setIsCreating] = useState(false);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Campaigns</h1>
          <p className="text-white/60 mt-1">Manage your active and upcoming marketing funnels.</p>
        </div>
        <button 
          onClick={() => setIsCreating(true)}
          className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-primary/90 transition-colors flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> New Campaign
        </button>
      </div>

      {isCreating ? (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-6 max-w-2xl"
        >
          <h2 className="text-xl font-bold mb-6">Create New Campaign</h2>
          <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setIsCreating(false); }}>
            <div className="space-y-2">
              <label className="text-sm font-medium text-white/80">Campaign Name</label>
              <input type="text" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 focus:outline-none focus:border-primary transition-colors" placeholder="e.g., Summer Blast 2024" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-white/80">Offer Text</label>
              <input type="text" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 focus:outline-none focus:border-primary transition-colors" placeholder="e.g., Free Waffle Cone Upgrade" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-white/80">Expiry Date</label>
                <input type="date" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 focus:outline-none focus:border-primary transition-colors text-white" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-white/80">WhatsApp Number</label>
                <input type="tel" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 focus:outline-none focus:border-primary transition-colors" placeholder="+1234567890" />
              </div>
            </div>
            <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/10">
              <div>
                <p className="font-medium">Enable Spin Wheel</p>
                <p className="text-sm text-white/50">Add gamification to increase conversions.</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" value="" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-white/20 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>
            <div className="flex justify-end gap-3 pt-4">
              <button 
                type="button"
                onClick={() => setIsCreating(false)}
                className="px-4 py-2 rounded-lg text-sm font-medium hover:bg-white/10 transition-colors"
              >
                Cancel
              </button>
              <button 
                type="submit"
                className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-primary/90 transition-colors"
              >
                Create Campaign
              </button>
            </div>
          </form>
        </motion.div>
      ) : (
        <div className="glass-card overflow-hidden">
          <div className="p-4 border-b border-white/10 flex items-center justify-between">
            <div className="relative w-64">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
              <input 
                type="text" 
                placeholder="Search campaigns..." 
                className="w-full bg-white/5 border border-white/10 rounded-lg pl-9 pr-4 py-2 text-sm focus:outline-none focus:border-primary transition-colors"
              />
            </div>
            <div className="flex gap-2">
              <select className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary transition-colors">
                <option>All Status</option>
                <option>Active</option>
                <option>Draft</option>
                <option>Ended</option>
              </select>
            </div>
          </div>
          <table className="w-full text-left text-sm">
            <thead className="bg-white/5 text-white/60">
              <tr>
                <th className="px-6 py-4 font-medium">Campaign Name</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium">Scans</th>
                <th className="px-6 py-4 font-medium">Conversions</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {[
                { name: "Summer Blast 2024", status: "Active", scans: "1,245", conv: "34%" },
                { name: "Weekend Special", status: "Active", scans: "856", conv: "28%" },
                { name: "New Flavor Launch", status: "Ended", scans: "3,420", conv: "41%" },
              ].map((camp, i) => (
                <tr key={i} className="hover:bg-white/5 transition-colors group">
                  <td className="px-6 py-4 font-medium">{camp.name}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${camp.status === 'Active' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-white/10 text-white/60'}`}>
                      {camp.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-white/80">{camp.scans}</td>
                  <td className="px-6 py-4 text-white/80">{camp.conv}</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Link to={`/campaign/summer-blast`} target="_blank" className="p-2 hover:bg-white/10 rounded-lg transition-colors text-white/60 hover:text-white" title="View Public Page">
                        <ExternalLink className="w-4 h-4" />
                      </Link>
                      <button className="p-2 hover:bg-white/10 rounded-lg transition-colors text-white/60 hover:text-white">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button className="p-2 hover:bg-red-500/20 rounded-lg transition-colors text-white/60 hover:text-red-400">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
