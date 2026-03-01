"use client";
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { testimonialsData } from '@/data/mock';
import { Quote } from 'lucide-react';

export function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-16 md:py-28 bg-darkgray relative border-t border-white/5" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-10 md:mb-16"
        >
          <h2 className="text-gold-500 text-xs md:text-sm tracking-[0.3em] font-medium uppercase mb-4">Client Voices</h2>
          <h3 className="text-3xl md:text-4xl lg:text-5xl font-serif text-white mb-6">Testaments of Trust</h3>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {testimonialsData.map((testimonial, i) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="p-6 md:p-10 bg-richblack border border-white/5 relative flex flex-col text-left hover:border-gold-500/20 transition-colors duration-500 group"
            >
              <Quote className="text-emerald-950 mb-6 group-hover:text-gold-500/50 transition-colors duration-500" size={48} />
              <p className="text-white/80 italic text-lg leading-relaxed flex-grow mb-8 font-serif">&quot;{testimonial.text}&quot;</p>
              <div>
                <h5 className="text-white font-serif tracking-wide text-lg">{testimonial.name}</h5>
                <span className="text-gold-500 text-xs uppercase tracking-widest">{testimonial.role}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
