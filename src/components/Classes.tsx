import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const classes = [
  {
    title: 'Strength & Conditioning',
    image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2070&auto=format&fit=crop',
    time: 'Mon, Wed, Fri - 6:00 PM',
  },
  {
    title: 'HIIT Burn',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=2070&auto=format&fit=crop',
    time: 'Tue, Thu - 7:00 AM',
  },
  {
    title: 'Combat / MMA',
    image: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?q=80&w=2070&auto=format&fit=crop',
    time: 'Mon, Wed - 8:00 PM',
  },
  {
    title: 'Power Yoga',
    image: 'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?q=80&w=2070&auto=format&fit=crop',
    time: 'Tue, Thu, Sat - 9:00 AM',
  },
];

export function Classes() {
  return (
    <section id="classes" className="py-24 bg-zinc-900 relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="font-display text-4xl md:text-5xl font-bold uppercase tracking-tight mb-4">
              Featured <span className="text-neon">Programs</span>
            </h2>
            <p className="text-zinc-400 text-lg">
              From high-intensity intervals to heavy lifting, find the perfect class to crush your goals.
            </p>
          </div>
          <button className="text-neon font-bold uppercase tracking-wider flex items-center gap-2 hover:text-white transition-colors">
            View All Classes <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {classes.map((cls, index) => (
            <motion.div
              key={cls.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative h-80 overflow-hidden bg-zinc-800 cursor-pointer"
            >
              <img
                src={cls.image}
                alt={cls.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-40"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />
              
              <div className="absolute bottom-0 left-0 p-8 w-full">
                <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-neon font-bold text-sm tracking-widest uppercase mb-2">
                    {cls.time}
                  </p>
                  <h3 className="font-display text-3xl font-bold uppercase tracking-wide mb-4">
                    {cls.title}
                  </h3>
                  <div className="h-0 opacity-0 group-hover:h-auto group-hover:opacity-100 transition-all duration-300">
                    <button className="bg-white text-zinc-950 px-6 py-2 font-bold uppercase tracking-wider text-sm hover:bg-neon transition-colors">
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
