"use client";
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { projectsData } from '@/data/mock';
import { Button } from '@/components/ui/Button';

export function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-16 md:py-28 bg-darkgray relative border-t border-white/5" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-10 md:mb-16 gap-6 md:gap-8"
        >
          <div className="max-w-xl">
            <h2 className="text-gold-500 text-xs md:text-sm tracking-[0.3em] font-medium uppercase mb-4">Featured Work</h2>
            <h3 className="text-3xl md:text-4xl lg:text-5xl font-serif text-white mb-4 md:mb-6">Signatures of Excellence</h3>
            <p className="text-white/60 text-base md:text-lg">A curated selection of our most prestigious and iconic developments across the region.</p>
          </div>
          <Link href="/projects" className="w-full md:w-auto"><Button variant="outline" size="md" className="w-full md:w-auto">View All Projects</Button></Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 lg:gap-16">
          {projectsData.slice(0, 4).map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="group flex flex-col gap-4 md:gap-6"
            >
              <Link href={`/projects/${project.slug}`} className="relative h-[300px] md:h-[400px] lg:h-[500px] w-full overflow-hidden block">
                <Image src={project.image} alt={project.title} fill className="object-cover transition-transform duration-1000 group-hover:scale-105" />
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-richblack to-transparent opacity-60"></div>
                <div className="absolute bottom-6 left-6 px-4 py-1 bg-emerald-950/90 backdrop-blur-sm border border-gold-500/30 text-white text-xs tracking-widest uppercase">
                  {project.category}
                </div>
              </Link>
              
              <div>
                <Link href={`/projects/${project.slug}`}>
                  <h4 className="text-2xl lg:text-3xl font-serif text-white mb-3 hover:text-gold-500 transition-colors">{project.title}</h4>
                </Link>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/50 tracking-wide">
                  <span>{project.location}</span>
                  <span className="w-1 h-1 rounded-full bg-gold-500"></span>
                  <span>{project.area}</span>
                  <span className="w-1 h-1 rounded-full bg-gold-500"></span>
                  <span>{project.year}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
