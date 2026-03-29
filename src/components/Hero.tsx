import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop"
          alt="Gym Background"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/80 to-transparent" />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block py-1 px-3 border border-neon/30 bg-neon/10 text-neon text-sm font-bold tracking-widest uppercase mb-6">
              Push Your Limits
            </span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-6xl md:text-8xl lg:text-9xl font-bold uppercase leading-[0.9] tracking-tighter mb-6"
          >
            Build Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon to-green-400">
              Best Self
            </span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-zinc-400 mb-10 max-w-xl leading-relaxed"
          >
            Join the ultimate fitness community. State-of-the-art equipment, expert trainers, and a culture that breeds success. Stop making excuses.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <button className="group bg-neon text-zinc-950 px-8 py-4 font-bold uppercase tracking-wider text-base hover:bg-neon-hover transition-all flex items-center justify-center gap-2 skew-x-[-10deg]">
              <span className="block skew-x-[10deg] flex items-center gap-2">
                Start Free Trial
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
            <button className="group bg-transparent border border-zinc-700 text-white px-8 py-4 font-bold uppercase tracking-wider text-base hover:border-neon hover:text-neon transition-all flex items-center justify-center skew-x-[-10deg]">
              <span className="block skew-x-[10deg]">
                View Programs
              </span>
            </button>
          </motion.div>
        </div>
      </div>
      
      {/* Decorative Elements */}
      <div className="absolute right-0 bottom-0 w-1/3 h-full bg-neon/5 blur-[150px] rounded-full pointer-events-none" />
    </section>
  );
}
