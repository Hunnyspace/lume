import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  QrCode, 
  Users, 
  Percent, 
  Timer, 
  TrendingUp,
  ArrowUpRight,
  MoreHorizontal
} from 'lucide-react';
import { cn } from '../lib/utils';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

const data = [
  { name: 'Mon', scans: 400 },
  { name: 'Tue', scans: 300 },
  { name: 'Wed', scans: 550 },
  { name: 'Thu', scans: 450 },
  { name: 'Fri', scans: 700 },
  { name: 'Sat', scans: 900 },
  { name: 'Sun', scans: 850 },
];

function AnimatedCounter({ value, duration = 1 }: { value: number, duration?: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = value;
    if (start === end) return;

    let totalMilSecDur = duration * 1000;
    let incrementTime = (totalMilSecDur / end) * 2;

    let timer = setInterval(() => {
      start += Math.ceil(end / 50); // Increment by a chunk
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [value, duration]);

  return <span>{count.toLocaleString()}</span>;
}

export default function Dashboard() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Overview</h1>
          <p className="text-white/60 mt-1">Track your campaign performance in real-time.</p>
        </div>
        <div className="flex items-center gap-3">
          <select className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm font-medium focus:outline-none focus:border-primary transition-colors">
            <option>Last 7 Days</option>
            <option>Last 30 Days</option>
            <option>All Time</option>
          </select>
          <button className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-primary/90 transition-colors">
            Export Report
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { title: "Total QR Scans", value: 12450, icon: QrCode, trend: "+14.5%", color: "text-primary" },
          { title: "Unique Visitors", value: 8200, icon: Users, trend: "+8.2%", color: "text-highlight" },
          { title: "Conversion Rate", value: 24, icon: Percent, trend: "+2.4%", color: "text-accent", isPercent: true },
          { title: "Active Campaigns", value: 3, icon: Timer, trend: "0%", color: "text-emerald-400" },
        ].map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-6 relative overflow-hidden group"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={cn("p-3 rounded-xl bg-white/5", stat.color)}>
                <stat.icon className="w-6 h-6" />
              </div>
              <span className="flex items-center gap-1 text-xs font-medium text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-full">
                <TrendingUp className="w-3 h-3" /> {stat.trend}
              </span>
            </div>
            <p className="text-white/60 text-sm font-medium mb-1">{stat.title}</p>
            <h3 className="text-3xl font-bold">
              <AnimatedCounter value={stat.value} />
              {stat.isPercent && "%"}
            </h3>
            
            {/* Decorative glow */}
            <div className={cn("absolute -bottom-6 -right-6 w-24 h-24 rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity", stat.color.replace('text-', 'bg-'))}></div>
          </motion.div>
        ))}
      </div>

      {/* Charts & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2 glass-card p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold">Scan Activity</h3>
            <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
              <MoreHorizontal className="w-5 h-5 text-white/60" />
            </button>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorScans" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                <XAxis dataKey="name" stroke="rgba(255,255,255,0.5)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="rgba(255,255,255,0.5)" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0B0B0F', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '12px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area type="monotone" dataKey="scans" stroke="#8B5CF6" strokeWidth={3} fillOpacity={1} fill="url(#colorScans)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Recent Leads */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass-card p-6 flex flex-col"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold">Recent Leads</h3>
            <button className="text-sm text-primary hover:text-primary/80 font-medium">View All</button>
          </div>
          
          <div className="space-y-4 flex-1">
            {[
              { name: "Sarah J.", phone: "+1 (555) 019...", offer: "Free Cone", time: "2m ago" },
              { name: "Mike T.", phone: "+1 (555) 023...", offer: "BOGO Sundae", time: "15m ago" },
              { name: "Emma W.", phone: "+1 (555) 087...", offer: "10% Off", time: "1h ago" },
              { name: "David L.", phone: "+1 (555) 042...", offer: "Free Topping", time: "3h ago" },
              { name: "Alex K.", phone: "+1 (555) 091...", offer: "Free Cone", time: "5h ago" },
            ].map((lead, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-colors cursor-pointer group">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-sm">
                    {lead.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-bold">{lead.name}</p>
                    <p className="text-xs text-white/50">{lead.offer}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs text-white/50">{lead.time}</p>
                  <ArrowUpRight className="w-4 h-4 text-white/30 group-hover:text-primary transition-colors ml-auto mt-1" />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
