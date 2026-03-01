"use client";
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import Image from 'next/image';
import Link from 'next/link';

export function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      <motion.div 
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 10, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <Image src="/images/hero.png" alt="Ultra Luxury Villa" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-b from-richblack/60 via-richblack/40 to-richblack"></div>
      </motion.div>
      
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto flex flex-col items-center mt-20">
        <motion.h1 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 md:mb-6 leading-tight drop-shadow-2xl"
        >
          SRI VAARAHI <br/> <span className="text-gold-500">PROJECTS AND CONSTRUCTIONS</span>
        </motion.h1>
        
        <motion.p 
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-base sm:text-lg md:text-2xl text-white/90 mb-8 md:mb-10 max-w-3xl font-light tracking-wide drop-shadow-md"
        >
          Luxury Villas, Farmhouses, Residential and Commercial Construction
        </motion.p>
        
        <motion.div 
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 sm:gap-6 w-full sm:w-auto"
        >
          <Link href="/projects" className="w-full sm:w-auto"><Button variant="primary" size="lg" className="w-full">View Projects</Button></Link>
          <Link href="/contact" className="w-full sm:w-auto"><Button variant="secondary" size="lg" className="w-full">Start Your Project</Button></Link>
        </motion.div>
      </div>
    </section>
  );
}
