import { motion } from 'motion/react';
import { 
  IceCream, 
  UtensilsCrossed, 
  Scissors, 
  Store, 
  PartyPopper,
  ArrowRight
} from 'lucide-react';

export default function Models() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Growth Models</h1>
        <p className="text-white/60 mt-1">Explore and activate new marketing funnels for your business.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Active Model */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-8 relative overflow-hidden group border-primary/30 glossy-glow"
        >
          <div className="absolute top-0 right-0 p-4">
            <span className="bg-primary/20 text-primary text-xs font-bold px-3 py-1 rounded-full">
              Active
            </span>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-primary/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
            <IceCream className="w-7 h-7 text-primary" />
          </div>
          <h3 className="text-2xl font-bold mb-3">Summer Dessert Funnel</h3>
          <p className="text-white/60 mb-6 text-sm">
            QR-based marketing funnels using cone sleeves and popsicle drip cards to capture leads and drive repeat visits.
          </p>
          <button className="text-primary font-medium flex items-center gap-2 hover:gap-3 transition-all">
            Manage Campaigns <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>

        {/* Future Models */}
        {[
          { icon: UtensilsCrossed, title: "Restaurant Retention Engine", desc: "Table-top QR games that turn one-time diners into regulars." },
          { icon: Scissors, title: "Salon Loyalty System", desc: "Mirror-sticker campaigns that reward referrals and re-bookings." },
          { icon: Store, title: "Retail Gamification", desc: "Receipt-based scan-to-win mechanics for offline stores." },
          { icon: PartyPopper, title: "Festival Campaign Builder", desc: "Time-sensitive event funnels for pop-ups and food trucks." }
        ].map((model, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: (i + 1) * 0.1 }}
            className="glass-card p-8 relative overflow-hidden group opacity-60 hover:opacity-100 transition-opacity"
          >
            <div className="absolute top-0 right-0 p-4">
              <span className="bg-white/10 text-white/40 text-xs font-bold px-3 py-1 rounded-full">
                Coming Soon
              </span>
            </div>
            <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <model.icon className="w-7 h-7 text-white/60" />
            </div>
            <h3 className="text-xl font-bold mb-3">{model.title}</h3>
            <p className="text-white/50 text-sm mb-6">{model.desc}</p>
            <button className="w-full py-2 rounded-lg bg-white/5 text-white/60 font-medium text-sm hover:bg-white/10 transition-colors">
              Notify Me
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
