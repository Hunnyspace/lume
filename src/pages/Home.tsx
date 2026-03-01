import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  IceCream, 
  UtensilsCrossed, 
  Scissors, 
  Store, 
  PartyPopper,
  Smartphone,
  QrCode,
  Gift,
  LineChart,
  MessageCircle,
  Clock,
  CheckCircle2,
  ArrowRight,
  ExternalLink
} from 'lucide-react';
import { cn } from '../lib/utils';

export default function Home() {
  return (
    <div className="flex flex-col gap-32 pb-24">
      {/* 1. Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-background to-background"></div>
        
        <div className="max-w-5xl mx-auto text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sm font-medium text-primary mb-4"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            LUME 1.0 is Live
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-6xl md:text-8xl font-extrabold tracking-tighter leading-[1.1]"
          >
            Light Up Your <br className="hidden md:block" />
            <span className="text-gradient">Sales Engine</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl md:text-2xl text-white/60 max-w-2xl mx-auto font-light"
          >
            Offline Attention. Online Conversion. Repeat Growth.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8"
          >
            <Link 
              to="/dashboard" 
              className="group relative px-8 py-4 bg-white text-black rounded-full font-bold text-lg hover:scale-105 transition-all duration-300"
            >
              <div className="absolute inset-0 rounded-full bg-white/20 blur-xl group-hover:bg-white/40 transition-all duration-300"></div>
              <span className="relative flex items-center gap-2">
                Launch Your Campaign <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
            <a 
              href="#models" 
              className="px-8 py-4 rounded-full font-semibold text-lg text-white/80 hover:text-white glass-card hover:bg-white/5 transition-all duration-300"
            >
              Explore Models
            </a>
          </motion.div>
        </div>
      </section>

      {/* 2. Modular Growth Models Section */}
      <section id="models" className="px-6 max-w-7xl mx-auto w-full">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Modular Growth Models</h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Plug-and-play marketing funnels designed for specific industries.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Primary Model */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="glass-card p-8 relative overflow-hidden group border-primary/30 glossy-glow"
          >
            <div className="absolute top-0 right-0 p-4">
              <span className="bg-primary/20 text-primary text-xs font-bold px-3 py-1 rounded-full">
                Live Now
              </span>
            </div>
            <div className="w-14 h-14 rounded-2xl bg-primary/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <IceCream className="w-7 h-7 text-primary" />
            </div>
            <h3 className="text-2xl font-bold mb-3">Summer Dessert Funnel</h3>
            <p className="text-white/60 mb-6">
              QR-based marketing funnels using cone sleeves and popsicle drip cards to capture leads and drive repeat visits.
            </p>
            <Link to="/dashboard" className="text-primary font-medium flex items-center gap-2 hover:gap-3 transition-all">
              Start Building <ArrowRight className="w-4 h-4" />
            </Link>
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
              whileHover={{ y: -5 }}
              className="glass-card p-8 relative overflow-hidden group opacity-60 hover:opacity-100 transition-opacity"
            >
              <div className="absolute top-0 right-0 p-4">
                <span className="bg-white/10 text-white/40 text-xs font-bold px-3 py-1 rounded-full">
                  Launching Soon
                </span>
              </div>
              <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <model.icon className="w-7 h-7 text-white/60" />
              </div>
              <h3 className="text-xl font-bold mb-3">{model.title}</h3>
              <p className="text-white/50 text-sm">{model.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. How LUME Works */}
      <section id="how-it-works" className="px-6 max-w-7xl mx-auto w-full relative">
        <div className="text-center mb-20 space-y-4">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">How It Works</h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            From physical touchpoint to digital conversion in four simple steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-primary/0 via-primary/50 to-highlight/0 -translate-y-1/2 z-0"></div>

          {[
            { icon: QrCode, title: "Physical Touchpoint", desc: "Customer scans QR on cone sleeve or product tag." },
            { icon: Smartphone, title: "Smart Redirect", desc: "Instantly routes to your branded campaign microsite." },
            { icon: Gift, title: "Capture & Gamify", desc: "Customer spins wheel or claims offer via WhatsApp." },
            { icon: LineChart, title: "Analyze & Grow", desc: "Track conversions and retarget leads in the dashboard." }
          ].map((step, i) => (
            <div key={i} className="relative z-10 flex flex-col items-center text-center space-y-4">
              <div className="w-20 h-20 rounded-full glass-card flex items-center justify-center bg-background relative group">
                <div className="absolute inset-0 rounded-full bg-primary/20 blur-md group-hover:bg-primary/40 transition-colors"></div>
                <step.icon className="w-8 h-8 text-white relative z-10" />
                <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-primary text-white font-bold flex items-center justify-center text-sm border-4 border-background">
                  {i + 1}
                </div>
              </div>
              <h3 className="text-xl font-bold">{step.title}</h3>
              <p className="text-white/60 text-sm">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Feature Highlights */}
      <section id="features" className="px-6 max-w-7xl mx-auto w-full">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Platform Features</h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Everything you need to run high-converting offline campaigns.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: QrCode, title: "Real-time QR Tracking", desc: "Monitor scan rates, locations, and peak hours instantly." },
            { icon: Smartphone, title: "Campaign Microsites", desc: "Beautiful, mobile-optimized landing pages built in seconds." },
            { icon: MessageCircle, title: "WhatsApp Automation", desc: "Seamlessly capture leads and deliver offers via WhatsApp." },
            { icon: Gift, title: "Spin Wheel Gamification", desc: "Increase conversion rates with interactive reward mechanics." },
            { icon: Clock, title: "Countdown Timers", desc: "Drive urgency with customizable expiring offers." },
            { icon: LineChart, title: "Conversion Analytics", desc: "Track the exact ROI of your physical marketing spend." }
          ].map((feature, i) => (
            <motion.div 
              key={i}
              whileHover={{ scale: 1.02 }}
              className="glass-card p-6 group hover:border-primary/50 transition-colors"
            >
              <feature.icon className="w-8 h-8 text-primary mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
              <p className="text-white/60 text-sm">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 5. Founder Section */}
      <section className="px-6 max-w-4xl mx-auto w-full">
        <div className="glass-card p-8 md:p-12 relative overflow-hidden flex flex-col md:flex-row items-center gap-10">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent pointer-events-none"></div>
          
          <div className="relative shrink-0">
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary via-highlight to-accent animate-spin-slow blur-md opacity-70"></div>
            <img 
              src="https://picsum.photos/seed/founder/200/200" 
              alt="Anuroop Batta" 
              className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover relative z-10 border-2 border-background"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="text-center md:text-left space-y-4 relative z-10">
            <div>
              <h2 className="text-3xl font-bold">Anuroop Batta</h2>
              <p className="text-primary font-medium">Founder, LUME</p>
            </div>
            <p className="text-white/70 text-lg leading-relaxed">
              "Marketing technologist building scalable offline-to-online growth engines for modern brands. We're bridging the gap between physical attention and digital retention."
            </p>
            <div className="flex items-center justify-center md:justify-start gap-4 pt-2">
              <a 
                href="https://www.linkedin.com/in/anuroopbatta99" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-full glass-card hover:bg-white/10 transition-colors text-sm font-medium"
              >
                LinkedIn <ExternalLink className="w-3 h-3" />
              </a>
              <a 
                href="https://www.instagram.com/thecommittedceo/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-full glass-card hover:bg-white/10 transition-colors text-sm font-medium"
              >
                Instagram <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Pricing Section */}
      <section id="pricing" className="px-6 max-w-7xl mx-auto w-full">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Simple, Transparent Pricing</h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Start small and scale as your campaigns grow.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {[
            {
              name: "Starter",
              desc: "Perfect for a single location testing the waters.",
              price: "$49",
              features: ["1 Active Campaign", "Up to 1,000 Scans/mo", "Basic Analytics", "Standard Templates"]
            },
            {
              name: "Growth",
              desc: "For growing brands running multiple promotions.",
              price: "$149",
              popular: true,
              features: ["5 Active Campaigns", "Up to 10,000 Scans/mo", "Advanced Analytics", "WhatsApp Integration", "Spin Wheel Feature"]
            },
            {
              name: "Enterprise",
              desc: "City-level campaigns for established franchises.",
              price: "Custom",
              features: ["Unlimited Campaigns", "Unlimited Scans", "Custom Domain", "Dedicated Support", "API Access"]
            }
          ].map((plan, i) => (
            <div 
              key={i} 
              className={cn(
                "glass-card p-8 flex flex-col relative",
                plan.popular ? "border-primary glossy-glow scale-105 z-10" : "border-white/10"
              )}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full">
                  Most Popular
                </div>
              )}
              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <p className="text-white/60 text-sm mb-6 h-10">{plan.desc}</p>
              <div className="mb-8">
                <span className="text-4xl font-extrabold">{plan.price}</span>
                {plan.price !== "Custom" && <span className="text-white/50">/mo</span>}
              </div>
              
              <ul className="space-y-4 mb-8 flex-1">
                {plan.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-3 text-sm">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              
              <Link 
                to="/dashboard" 
                className={cn(
                  "w-full py-3 rounded-xl font-bold text-center transition-all",
                  plan.popular 
                    ? "bg-primary text-white hover:bg-primary/90" 
                    : "bg-white/10 text-white hover:bg-white/20"
                )}
              >
                Get Started
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
