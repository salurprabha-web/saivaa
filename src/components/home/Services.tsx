"use client";
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { servicesData } from '@/data/mock';

export function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-16 md:py-28 bg-richblack relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-10 md:mb-16"
        >
          <h2 className="text-gold-500 text-xs md:text-sm tracking-[0.3em] font-medium uppercase mb-4">Our Expertise</h2>
          <h3 className="text-3xl md:text-4xl lg:text-5xl font-serif text-white mb-6">Mastering the Art of Construction</h3>
          <p className="text-white/60 text-base md:text-lg">We deliver unparalleled luxury and engineering excellence across multiple domains.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.slice(0, 6).map((service, i) => (
            <Link href={`/services#${service.slug}`} key={service.id}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="group relative h-[300px] md:h-[400px] rounded-sm overflow-hidden border border-white/5 cursor-pointer"
              >
                <Image src={service.image} alt={service.title} fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-richblack via-richblack/50 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-100"></div>
                
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <h4 className="text-2xl font-serif text-gold-500 mb-2 transform translate-y-4 transition-transform duration-300 group-hover:translate-y-0 text-shadow-sm">{service.title}</h4>
                  <p className="text-white/80 text-sm opacity-0 transform translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                    {service.shortDesc}
                  </p>
                  <div className="mt-4 w-12 h-[1px] bg-gold-500 transform origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"></div>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
