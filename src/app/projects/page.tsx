"use client";
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { projectsData } from '@/data/mock';

export default function ProjectsPage() {
  return (
    <div className="pt-24 bg-richblack min-h-screen">
      <section className="relative h-[40vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <Image src="/images/farmhouse.png" alt="Projects" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-richblack/80"></div>
        <div className="relative z-10 text-center px-6 mt-10">
          <motion.h1 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl lg:text-7xl font-serif text-white mb-4"
          >
            Our <span className="text-gold-500">Projects</span>
          </motion.h1>
          <motion.p 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto font-light"
          >
            Explore our curated portfolio of luxury developments.
          </motion.p>
        </div>
      </section>

      <section className="py-16 md:py-24 max-w-7xl mx-auto px-6 lg:px-16">
        <div className="flex justify-center mb-10 md:mb-16 gap-2 md:gap-4 flex-wrap">
          {['All', 'Villa', 'Farmhouse', 'Residential', 'Commercial'].map((filter, i) => (
            <button 
              key={filter} 
              className={`px-4 py-2 text-xs md:px-6 md:py-2 md:text-sm tracking-widest uppercase border transition-colors ${i === 0 ? 'bg-gold-500 text-richblack border-gold-500' : 'text-white/70 border-white/20 hover:border-gold-500 hover:text-gold-500'}`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 lg:gap-16">
          {projectsData.map((project) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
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
      </section>
    </div>
  );
}
