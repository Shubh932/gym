import { motion } from 'motion/react';
import { Dumbbell, Timer, Users, Trophy } from 'lucide-react';

const features = [
  {
    icon: Dumbbell,
    title: 'Premium Equipment',
    description: 'Access to top-tier machines and free weights for every muscle group.',
  },
  {
    icon: Timer,
    title: '24/7 Access',
    description: 'Train on your schedule. Our doors are open 24 hours a day, 7 days a week.',
  },
  {
    icon: Users,
    title: 'Expert Trainers',
    description: 'Learn from certified professionals dedicated to your fitness journey.',
  },
  {
    icon: Trophy,
    title: 'Proven Results',
    description: 'Join thousands of members who have transformed their bodies and lives.',
  },
];

export function Features() {
  return (
    <section id="features" className="py-24 bg-zinc-950 relative border-t border-zinc-900">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold uppercase tracking-tight mb-4">
            Why Choose <span className="text-neon">GymJunkies</span>
          </h2>
          <p className="text-zinc-400 text-lg">
            We provide everything you need to reach your peak performance. No gimmicks, just results.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-zinc-900/50 border border-zinc-800 p-8 hover:border-neon/50 transition-colors group"
            >
              <div className="w-14 h-14 bg-zinc-800 flex items-center justify-center mb-6 group-hover:bg-neon group-hover:text-zinc-950 transition-colors text-neon">
                <feature.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold uppercase tracking-wide mb-3">{feature.title}</h3>
              <p className="text-zinc-400 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
