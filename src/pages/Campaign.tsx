import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Gift, Clock, MessageCircle, CheckCircle2, Sparkles } from 'lucide-react';
import { cn } from '../lib/utils';
import { recordScan, createLead } from '../lib/db';

export default function Campaign() {
  const { slug } = useParams();
  const [claimed, setClaimed] = useState(false);
  const [timeLeft, setTimeLeft] = useState({ hours: 23, minutes: 59, seconds: 59 });
  const [spinning, setSpinning] = useState(false);
  const [prize, setPrize] = useState<string | null>(null);

  // Mock campaign data based on slug
  const campaign = {
    id: "mock-campaign-id-123", // Assuming this is fetched from DB
    name: "Summer Blast 2024",
    brand: "Sweet Scoops",
    offer: "Free Waffle Cone Upgrade",
    description: "Scan this code to instantly upgrade your next single scoop to a premium waffle cone for free!",
    color: "#8B5CF6", // Primary
    hasSpinWheel: true,
    whatsappNumber: "1234567890",
    expiresIn: 86400, // 24 hours in seconds
  };

  useEffect(() => {
    // Record scan on load
    const userAgent = navigator.userAgent;
    let deviceType = "Other";
    if (/android/i.test(userAgent)) deviceType = "Android";
    if (/iPad|iPhone|iPod/.test(userAgent)) deviceType = "iOS";
    
    // In a real app, you'd fetch the campaign by slug first, then record the scan
    recordScan(campaign.id, deviceType).catch(console.error);

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleClaim = async () => {
    let wonPrize = null;
    
    if (campaign.hasSpinWheel && !prize) {
      setSpinning(true);
      // Simulate spin delay
      await new Promise(resolve => setTimeout(resolve, 3000));
      wonPrize = "Free Sundae Topping";
      setPrize(wonPrize);
      setSpinning(false);
    }

    try {
      // Record the lead in Firestore
      await createLead({
        campaignId: campaign.id,
        name: "Anonymous User", // In a real app, you might ask for a name first
        phone: "Unknown", // Or capture phone number
        offerClaimed: wonPrize || campaign.offer,
        status: 'Pending'
      });
      setClaimed(true);
    } catch (error) {
      console.error("Failed to claim offer:", error);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/20 via-background to-background"></div>
      <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-primary/10 to-transparent"></div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md glass-card p-8 relative overflow-hidden glossy-glow"
      >
        {/* Brand Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/5 mb-4 relative group">
            <div className="absolute inset-0 rounded-2xl bg-primary/20 blur-md group-hover:bg-primary/40 transition-colors"></div>
            <Sparkles className="w-8 h-8 text-primary relative z-10" />
          </div>
          <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-1">{campaign.brand}</h2>
          <h1 className="text-3xl font-extrabold tracking-tight leading-tight">
            {campaign.offer}
          </h1>
        </div>

        {/* Countdown Timer */}
        {!claimed && (
          <div className="mb-8">
            <div className="flex items-center justify-center gap-2 text-sm font-medium text-white/60 mb-3">
              <Clock className="w-4 h-4" /> Offer expires in:
            </div>
            <div className="flex justify-center gap-4">
              {[
                { label: 'HOURS', value: timeLeft.hours },
                { label: 'MINS', value: timeLeft.minutes },
                { label: 'SECS', value: timeLeft.seconds }
              ].map((unit, i) => (
                <div key={i} className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-2xl font-bold font-mono text-white shadow-inner">
                    {unit.value.toString().padStart(2, '0')}
                  </div>
                  <span className="text-[10px] text-white/40 mt-2 font-bold tracking-widest">{unit.label}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Main Action Area */}
        <AnimatePresence mode="wait">
          {!claimed ? (
            <motion.div
              key="unclaimed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <p className="text-center text-white/70 text-sm leading-relaxed px-4">
                {campaign.description}
              </p>

              {campaign.hasSpinWheel && (
                <div className="relative w-48 h-48 mx-auto my-8">
                  <motion.div 
                    animate={{ rotate: spinning ? 1080 : 0 }}
                    transition={{ duration: 3, ease: "circOut" }}
                    className="w-full h-full rounded-full border-4 border-primary/30 border-t-primary border-r-highlight shadow-[0_0_30px_rgba(139,92,246,0.3)] flex items-center justify-center bg-background relative"
                  >
                    <div className="absolute inset-2 rounded-full border border-white/10 border-dashed"></div>
                    <Gift className={cn("w-12 h-12 text-primary", spinning && "animate-pulse")} />
                  </motion.div>
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[10px] border-r-[10px] border-t-[20px] border-l-transparent border-r-transparent border-t-white z-10 drop-shadow-md"></div>
                </div>
              )}

              <button 
                onClick={handleClaim}
                disabled={spinning}
                className={cn(
                  "w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all duration-300 relative overflow-hidden group",
                  spinning ? "bg-white/10 text-white/50 cursor-not-allowed" : "bg-primary text-white hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(139,92,246,0.5)]"
                )}
              >
                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
                {spinning ? (
                  "Spinning..."
                ) : campaign.hasSpinWheel ? (
                  <>Spin to Win <Gift className="w-5 h-5" /></>
                ) : (
                  <>Claim Offer Now <MessageCircle className="w-5 h-5" /></>
                )}
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="claimed"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center space-y-6 py-8"
            >
              <div className="w-24 h-24 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-6 relative">
                <div className="absolute inset-0 rounded-full bg-emerald-500/20 animate-ping"></div>
                <CheckCircle2 className="w-12 h-12 text-emerald-400 relative z-10" />
              </div>
              
              <div>
                <h3 className="text-2xl font-bold text-emerald-400 mb-2">Offer Unlocked!</h3>
                <p className="text-white/70 mb-6">
                  {prize ? `You won: ${prize}` : "Your offer is ready to be claimed."}
                </p>
              </div>

              <a 
                href={`https://wa.me/${campaign.whatsappNumber}?text=Hi! I just unlocked the ${prize || campaign.offer} from the ${campaign.name} campaign.`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 bg-[#25D366] text-white hover:bg-[#20BD5A] transition-colors hover:scale-[1.02] shadow-[0_0_20px_rgba(37,211,102,0.3)]"
              >
                Claim via WhatsApp <MessageCircle className="w-5 h-5" />
              </a>
              
              <p className="text-xs text-white/40 mt-4">
                Show the WhatsApp message to the cashier to redeem.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Footer Branding */}
      <div className="mt-8 text-center opacity-50 flex items-center gap-2 text-xs font-medium">
        Powered by <Sparkles className="w-3 h-3 text-primary" /> LUME
      </div>
    </div>
  );
}
