"use client";
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { CheckCircle } from 'lucide-react';

const points = [
  "End-to-end project execution",
  "Architectural and structural expertise",
  "Digital project monitoring",
  "Strict quality control standards",
  "On-time delivery commitment",
  "Transparent project management",
  "Experienced engineering team"
];

export function WhyChooseUs() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-16 md:py-28 bg-emerald-950 relative border-t border-white/10" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-16 flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="lg:w-1/2"
        >
          <h2 className="text-gold-500 text-xs md:text-sm tracking-[0.3em] font-medium uppercase mb-4">Why Choose Us</h2>
          <h3 className="text-3xl md:text-4xl lg:text-5xl font-serif text-white mb-6 md:mb-8 leading-tight">
            Building Legacies with Precision and Passion
          </h3>
          <p className="text-white/80 text-base md:text-lg mb-8 md:mb-10 leading-relaxed font-light">
            We don&apos;t just build structures; we craft environments that elevate lifestyles. With decades of combined engineering expertise and a relentless commitment to perfection, we set the benchmark for luxury construction.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="lg:w-1/2"
        >
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-6">
            {points.map((point, i) => (
              <li key={i} className="flex items-start gap-3">
                <CheckCircle className="text-gold-500 shrink-0 mt-0.5" size={20} />
                <span className="text-white/90 font-medium tracking-wide">{point}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
