import { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Download, Filter } from 'lucide-react';

export default function Leads() {
  const [searchTerm, setSearchTerm] = useState('');

  const leads = [
    { name: "Sarah Jenkins", phone: "+1 (555) 019-2834", offer: "Free Waffle Cone", campaign: "Summer Blast", time: "2 mins ago", status: "Claimed" },
    { name: "Mike Thompson", phone: "+1 (555) 023-4411", offer: "BOGO Sundae", campaign: "Weekend Special", time: "15 mins ago", status: "Pending" },
    { name: "Emma Watson", phone: "+1 (555) 087-9922", offer: "10% Off Order", campaign: "Summer Blast", time: "1 hour ago", status: "Claimed" },
    { name: "David Lee", phone: "+1 (555) 042-1188", offer: "Free Topping", campaign: "New Flavor Launch", time: "3 hours ago", status: "Claimed" },
    { name: "Alex Kim", phone: "+1 (555) 091-7733", offer: "Free Waffle Cone", campaign: "Summer Blast", time: "5 hours ago", status: "Pending" },
    { name: "Jessica Alba", phone: "+1 (555) 012-3456", offer: "BOGO Sundae", campaign: "Weekend Special", time: "1 day ago", status: "Claimed" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Leads</h1>
          <p className="text-white/60 mt-1">Manage and export your captured customer data.</p>
        </div>
        <button className="bg-white/10 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-white/20 transition-colors flex items-center gap-2">
          <Download className="w-4 h-4" /> Export CSV
        </button>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card overflow-hidden"
      >
        <div className="p-4 border-b border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:w-96">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
            <input 
              type="text" 
              placeholder="Search by name or phone..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg pl-9 pr-4 py-2 text-sm focus:outline-none focus:border-primary transition-colors"
            />
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            <button className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm font-medium hover:bg-white/10 transition-colors">
              <Filter className="w-4 h-4" /> Filter
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-white/5 text-white/60">
              <tr>
                <th className="px-6 py-4 font-medium">Customer Name</th>
                <th className="px-6 py-4 font-medium">Phone Number</th>
                <th className="px-6 py-4 font-medium">Offer Claimed</th>
                <th className="px-6 py-4 font-medium">Campaign</th>
                <th className="px-6 py-4 font-medium">Timestamp</th>
                <th className="px-6 py-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {leads.filter(l => l.name.toLowerCase().includes(searchTerm.toLowerCase()) || l.phone.includes(searchTerm)).map((lead, i) => (
                <tr key={i} className="hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4 font-medium flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xs">
                      {lead.name.charAt(0)}
                    </div>
                    {lead.name}
                  </td>
                  <td className="px-6 py-4 text-white/80">{lead.phone}</td>
                  <td className="px-6 py-4 text-white/80">{lead.offer}</td>
                  <td className="px-6 py-4 text-white/60">{lead.campaign}</td>
                  <td className="px-6 py-4 text-white/50">{lead.time}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${lead.status === 'Claimed' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-orange-500/20 text-orange-400'}`}>
                      {lead.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
