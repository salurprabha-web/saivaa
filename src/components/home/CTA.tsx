"use client";
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';
import Image from 'next/image';

export function CTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-24 md:py-40 overflow-hidden" ref={ref}>
      <div className="absolute inset-0 z-0">
        <Image src="/images/hero.png" alt="Luxury Background" fill className="object-cover" />
        <div className="absolute inset-0 bg-emerald-950/80 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-richblack via-richblack/50 to-richblack opacity-90"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-6 md:mb-8 drop-shadow-xl leading-tight">
            Start Building Your <br className="hidden md:block"/>Dream Today
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-white/80 font-light mb-8 md:mb-12 max-w-2xl mx-auto tracking-wide">
            Schedule a private consultation with our principal engineers and architects to discuss your bespoke project requirements.
          </p>
          <Link href="/contact" className="w-full sm:w-auto block sm:inline-block">
            <Button variant="secondary" size="lg" className="w-full sm:w-auto">Contact Us Now</Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
