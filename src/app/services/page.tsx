"use client";
import { motion } from 'framer-motion';
import Image from 'next/image';
import { servicesData } from '@/data/mock';
import { CheckCircle } from 'lucide-react';

export default function ServicesPage() {
  return (
    <div className="pt-24 bg-richblack min-h-screen">
      <section className="relative h-[40vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <Image src="/images/construction.png" alt="Our Services" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-richblack/80"></div>
        <div className="relative z-10 text-center px-6 mt-10">
          <motion.h1 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl lg:text-7xl font-serif text-white mb-4"
          >
            Capabilities & <span className="text-gold-500">Expertise</span>
          </motion.h1>
          <motion.p 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto font-light"
          >
            Comprehensive luxury construction solutions from concept to key handover.
          </motion.p>
        </div>
      </section>

      <section className="py-16 md:py-24 max-w-7xl mx-auto px-6 lg:px-16 flex flex-col gap-16 md:gap-32">
        {servicesData.map((service, index) => (
          <div key={service.id} id={service.slug} className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 md:gap-16 items-center`}>
            <div className="lg:w-1/2 w-full h-[300px] md:h-[400px] lg:h-[600px] relative">
              <Image src={service.image} alt={service.title} fill className="object-cover border border-white/5" />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-richblack/80 to-transparent"></div>
            </div>
            <div className="lg:w-1/2 w-full">
              <h2 className="text-gold-500 text-xs md:text-sm tracking-[0.3em] font-medium uppercase mb-4">Service {index + 1 < 10 ? `0${index + 1}` : index + 1}</h2>
              <h3 className="text-3xl md:text-4xl font-serif text-white mb-4 md:mb-6 leading-tight">{service.title}</h3>
              <p className="text-white/70 text-base md:text-lg leading-relaxed mb-6 md:mb-8 font-light">
                {service.shortDesc} We ensure every material, layout, and structural element reflects the highest standard of modern luxury. Our dedicated team of architects and engineers work harmoniously to manifest visionary spaces that inspire.
              </p>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {['Meticulous Planning', 'Premium Materials', 'Skilled Craftsmanship', 'On-Time Delivery'].map((benefit) => (
                  <li key={benefit} className="flex items-center gap-3 text-white/90">
                    <CheckCircle className="text-gold-500" size={18} />
                    <span className="font-medium tracking-wide">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
