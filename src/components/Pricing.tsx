import { motion } from 'motion/react';
import { Check } from 'lucide-react';

const plans = [
  {
    name: 'Basic',
    price: '29',
    period: '/mo',
    description: 'Perfect for beginners looking to get started.',
    features: [
      'Access to gym floor',
      'Locker room access',
      'Free Wi-Fi',
      '1 Free intro session',
    ],
    highlighted: false,
  },
  {
    name: 'Pro',
    price: '59',
    period: '/mo',
    description: 'For dedicated athletes who want more.',
    features: [
      'Everything in Basic',
      'Unlimited group classes',
      'Sauna & Spa access',
      'Guest pass (1/month)',
      'Nutrition guide',
    ],
    highlighted: true,
  },
  {
    name: 'Elite',
    price: '99',
    period: '/mo',
    description: 'The ultimate fitness experience.',
    features: [
      'Everything in Pro',
      '2 Personal training sessions',
      'Unlimited guest passes',
      'Priority class booking',
      'Exclusive merch pack',
    ],
    highlighted: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-zinc-950 relative border-t border-zinc-900">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold uppercase tracking-tight mb-4">
            Membership <span className="text-neon">Plans</span>
          </h2>
          <p className="text-zinc-400 text-lg">
            Choose the plan that fits your goals. No hidden fees, cancel anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative p-8 border ${
                plan.highlighted 
                  ? 'bg-zinc-900 border-neon' 
                  : 'bg-zinc-900/30 border-zinc-800'
              } flex flex-col`}
            >
              {plan.highlighted && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-neon text-zinc-950 px-4 py-1 font-bold text-sm uppercase tracking-wider">
                  Most Popular
                </div>
              )}
              
              <h3 className="text-2xl font-bold uppercase tracking-wide mb-2">{plan.name}</h3>
              <p className="text-zinc-400 text-sm mb-6 h-10">{plan.description}</p>
              
              <div className="mb-8">
                <span className="text-5xl font-display font-bold">${plan.price}</span>
                <span className="text-zinc-500">{plan.period}</span>
              </div>
              
              <ul className="space-y-4 mb-8 flex-1">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className={`w-5 h-5 shrink-0 ${plan.highlighted ? 'text-neon' : 'text-zinc-500'}`} />
                    <span className="text-zinc-300">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <button
                className={`w-full py-4 font-bold uppercase tracking-wider text-sm transition-colors skew-x-[-10deg] ${
                  plan.highlighted
                    ? 'bg-neon text-zinc-950 hover:bg-neon-hover'
                    : 'bg-zinc-800 text-white hover:bg-zinc-700'
                }`}
              >
                <span className="block skew-x-[10deg]">Choose {plan.name}</span>
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
