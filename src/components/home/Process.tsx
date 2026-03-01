"use client";
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { processSteps } from '@/data/mock';

export function Process() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-16 md:py-28 bg-richblack relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-12 md:mb-20"
        >
          <h2 className="text-gold-500 text-xs md:text-sm tracking-[0.3em] font-medium uppercase mb-4">Our Methodology</h2>
          <h3 className="text-3xl md:text-4xl lg:text-5xl font-serif text-white mb-6">The Journey to Perfection</h3>
        </motion.div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-[1px] bg-white/10 transform md:-translate-x-1/2 hidden md:block"></div>
          
          <div className="flex flex-col gap-8 md:gap-12 lg:gap-20 relative z-10">
            {processSteps.map((step, i) => (
              <motion.div 
                key={step.num}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className={`relative flex flex-col md:flex-row items-center gap-6 md:gap-8 lg:gap-16 ${i % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
              >
                <div className="md:w-1/2 hidden md:block"></div>
                
                <div className="absolute left-0 md:left-1/2 w-16 h-16 rounded-full bg-richblack border border-gold-500 z-20 hidden md:flex items-center justify-center transform -translate-x-1/2 shadow-[0_0_20px_rgba(198,160,82,0.3)]">
                  <span className="text-gold-500 font-serif text-xl font-bold">{step.num}</span>
                </div>

                <div className={`md:w-1/2 w-full p-8 rounded-sm bg-darkgray border border-white/5 backdrop-blur-sm ${i % 2 === 0 ? 'md:text-right' : 'md:text-left'} relative hover:border-gold-500/30 transition-colors duration-500`}>
                  <div className="md:hidden text-gold-500 font-serif text-lg mb-2">{step.num}</div>
                  <h4 className="text-2xl font-serif text-white mb-3">{step.title}</h4>
                  <p className="text-white/60 leading-relaxed font-light">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
