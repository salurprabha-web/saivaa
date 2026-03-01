"use client";
import { motion } from 'framer-motion';
import Image from 'next/image';
import { CheckCircle } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="pt-24 bg-richblack min-h-screen">
      {/* Hero */}
      <section className="relative h-[50vh] md:h-[60vh] flex items-center justify-center overflow-hidden">
        <Image src="/images/team.png" alt="Sri Vaarahi Team" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-emerald-950/70 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-richblack via-richblack/50 to-transparent"></div>
        
        <div className="relative z-10 text-center px-6">
          <motion.h1 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl lg:text-7xl font-serif text-white mb-4 md:mb-6"
          >
            Engineering <span className="text-gold-500">Excellence</span>
          </motion.h1>
          <motion.p 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto font-light"
          >
            Delivering the zenith of luxury construction in Hyderabad and beyond.
          </motion.p>
        </div>
      </section>

      {/* Story, Mission, Vision */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-6 lg:px-16 grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16">
        <div>
          <h2 className="text-gold-500 text-xs md:text-sm tracking-[0.3em] font-medium uppercase mb-4">Our Story</h2>
          <h3 className="text-3xl md:text-4xl font-serif text-white mb-6 md:mb-8">A Legacy of Trust</h3>
          <p className="text-white/70 text-base md:text-lg leading-relaxed mb-6 font-light">
            Sri Vaarahi Projects and Constructions was founded on a singular principle: to redefine luxury construction without compromising on structural integrity. From our headquarters in LB Nagar, Hyderabad, we have orchestrated the successful delivery of over 100,000 square feet of built-up area.
          </p>
          <p className="text-white/70 text-base md:text-lg leading-relaxed font-light">
            Our portfolio spans opulently appointed luxury villas, serene farmhouses, premium residential apartments, and state-of-the-art commercial hubs. Every project we undertake is a testament to our relentless pursuit of perfection and passion for engineering.
          </p>
        </div>
        
        <div className="flex flex-col gap-8 md:gap-12">
          <div className="p-6 md:p-10 bg-darkgray border border-white/5 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-950 blur-[50px] opacity-20 group-hover:opacity-50 transition-opacity"></div>
            <h4 className="text-xl md:text-2xl font-serif text-gold-500 mb-4 flex items-center gap-3">
              <CheckCircle size={24} /> Our Mission
            </h4>
            <p className="text-white/80 leading-relaxed text-base md:text-lg font-light">
              To deliver high-quality, sustainable, and elite construction solutions through transparent management, innovative engineering, and an uncompromising dedication to craftsmanship.
            </p>
          </div>
          
          <div className="p-6 md:p-10 bg-darkgray border border-white/5 relative overflow-hidden group hover:border-gold-500/30 transition-colors">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500 blur-[50px] opacity-10 group-hover:opacity-20 transition-opacity"></div>
            <h4 className="text-xl md:text-2xl font-serif text-white mb-4 flex items-center gap-3">
              <CheckCircle size={24} className="text-gold-500" /> Our Vision
            </h4>
            <p className="text-white/80 leading-relaxed text-base md:text-lg font-light">
              To become the most trusted and leading luxury construction company in India, celebrated for building iconic structures that stand the test of time.
            </p>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-16 md:py-24 bg-darkgray border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-16 text-center">
          <h2 className="text-gold-500 text-xs md:text-sm tracking-[0.3em] font-medium uppercase mb-4">Leadership</h2>
          <h3 className="text-3xl md:text-4xl lg:text-5xl font-serif text-white mb-10 md:mb-16">The Minds Behind The Masterpieces</h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[
              { name: 'K. Vishnu Vardhan', role: 'Principal Founder & CEO' },
              { name: 'R. S. Murthy', role: 'Chief Structural Engineer' },
              { name: 'M. Deepika', role: 'Lead Architect' },
            ].map((leader, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="bg-richblack border border-white/5 p-8 text-center"
              >
                <div className="w-24 h-24 rounded-full bg-emerald-950 mx-auto mb-6 flex items-center justify-center border border-gold-500/30 text-gold-500 font-serif text-3xl">
                  {leader.name.charAt(0)}
                </div>
                <h4 className="text-xl font-serif text-white mb-2">{leader.name}</h4>
                <p className="text-gold-500 text-sm uppercase tracking-wider">{leader.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
