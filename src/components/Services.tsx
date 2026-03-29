import { motion } from 'motion/react';
import { User, Flame, Dumbbell, Utensils, ArrowRight } from 'lucide-react';

const services = [
  {
    id: 'personal-training',
    title: 'Personal Training',
    description: '1-on-1 coaching tailored to your specific goals, fitness level, and body type. Get the accountability you need to succeed.',
    icon: User,
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 'weight-loss',
    title: 'Weight Loss Programs',
    description: 'High-intensity fat-burning routines combined with sustainable lifestyle changes to help you shed pounds and keep them off.',
    icon: Flame,
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 'muscle-building',
    title: 'Muscle Building',
    description: 'Hypertrophy-focused training plans designed to pack on lean muscle mass, increase strength, and improve your physique.',
    icon: Dumbbell,
    image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 'diet-plans',
    title: 'Diet Plans',
    description: 'Customized nutritional guidance to fuel your workouts, optimize recovery, and ensure you get the most out of your training.',
    icon: Utensils,
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=2053&auto=format&fit=crop',
  }
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-zinc-950 relative border-t border-zinc-900">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold uppercase tracking-tight mb-4">
            Our <span className="text-neon">Services</span>
          </h2>
          <p className="text-zinc-400 text-lg">
            Comprehensive fitness solutions designed to transform your body and elevate your performance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group flex flex-col sm:flex-row bg-zinc-900/50 border border-zinc-800 overflow-hidden hover:border-neon/50 transition-colors"
            >
              <div className="sm:w-2/5 h-48 sm:h-auto relative overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 to-transparent sm:bg-gradient-to-r" />
                <div className="absolute bottom-4 left-4 sm:bottom-auto sm:top-4 sm:left-4 w-10 h-10 bg-neon flex items-center justify-center text-zinc-950 skew-x-[-10deg]">
                  <service.icon className="w-5 h-5 skew-x-[10deg]" />
                </div>
              </div>
              
              <div className="sm:w-3/5 p-6 sm:p-8 flex flex-col justify-center">
                <h3 className="text-2xl font-bold uppercase tracking-wide mb-3">{service.title}</h3>
                <p className="text-zinc-400 leading-relaxed mb-6 flex-grow">{service.description}</p>
                <button className="text-neon font-bold uppercase tracking-wider text-sm flex items-center gap-2 hover:text-white transition-colors w-fit">
                  Learn More <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
