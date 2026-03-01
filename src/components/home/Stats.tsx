"use client";
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const stats = [
  { value: '100,000+', label: 'Sq Ft Completed' },
  { value: '50,000+', label: 'Sq Ft Under Construction' },
  { value: '5+', label: 'Completed Luxury Projects' },
  { value: '1000+', label: 'Workforce Network' },
  { value: '450+', label: 'Quality Checks Per Project' },
];

export function Stats() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-12 md:py-20 bg-emerald-950 border-y border-white/10" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-16 relative">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-y-10 gap-x-4 lg:gap-4 md:divide-x md:divide-white/10">
          {stats.map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="px-4 flex flex-col items-center justify-center text-center"
            >
              <h3 className="text-3xl md:text-4xl font-serif text-gold-500 mb-2">{stat.value}</h3>
              <p className="text-xs tracking-widest uppercase text-white/80">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
