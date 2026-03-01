"use client";
import { motion } from 'framer-motion';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { projectsData } from '@/data/mock';
import Link from 'next/link';

export default function ProjectDetailPage({ params }: { params: { slug: string } }) {
  const project = projectsData.find(p => p.slug === params.slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="pt-24 bg-richblack min-h-screen">
      <section className="relative h-[50vh] md:h-[60vh] flex items-center justify-center overflow-hidden">
        <Image src={project.image} alt={project.title} fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-richblack via-richblack/40 to-transparent"></div>
      </section>

      <section className="py-16 md:py-24 max-w-7xl mx-auto px-6 lg:px-16">
        <div className="flex flex-col lg:flex-row gap-10 md:gap-16">
          <div className="lg:w-2/3">
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif text-white mb-6 leading-tight"
            >
              {project.title}
            </motion.h1>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-wrap items-center gap-x-8 gap-y-4 mb-12 text-gold-500 text-sm tracking-widest uppercase"
            >
              <span>{project.category}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-white/30 hidden sm:block"></span>
              <span>{project.location}</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <h3 className="text-2xl font-serif text-white mb-4">Project Overview</h3>
              <p className="text-white/70 text-lg leading-relaxed font-light mb-6">
                This prestigious {project.category.toLowerCase()} development in {project.location.split(',')[0]} represents the pinnacle of modern luxury construction. Every square foot of this {project.area} masterpiece was meticulously planned and executed to exceed the highest international standards.
              </p>
              <p className="text-white/70 text-base md:text-lg leading-relaxed font-light mb-12">
                From the groundbreaking structural engineering to the final bespoke interior finishes, Sri Vaarahi Projects & Constructions delivered an uncompromising vision of elegance. The project integrates state-of-the-art sustainable systems while maintaining an ultra-premium aesthetic.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-12 md:mt-16">
                <div className="h-48 sm:h-64 relative overflow-hidden group">
                  <Image src="/images/interior.png" fill className="object-cover transition-transform duration-1000 group-hover:scale-110" alt="Detail 1" />
                </div>
                <div className="h-48 sm:h-64 relative overflow-hidden group">
                  <Image src="/images/landscape.png" fill className="object-cover transition-transform duration-1000 group-hover:scale-110" alt="Detail 2" />
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="lg:w-1/3"
          >
            <div className="bg-darkgray border border-white/5 p-6 md:p-8 sticky top-32">
              <h4 className="text-xl font-serif text-gold-500 mb-8 border-b border-white/10 pb-4">Project Specifications</h4>
              
              <div className="flex flex-col gap-6">
                <div>
                  <span className="text-white/50 text-xs tracking-widest uppercase block mb-1">Total Built-Up Area</span>
                  <span className="text-white font-medium text-lg">{project.area}</span>
                </div>
                <div>
                  <span className="text-white/50 text-xs tracking-widest uppercase block mb-1">Completion Year</span>
                  <span className="text-white font-medium text-lg">{project.year}</span>
                </div>
                <div>
                  <span className="text-white/50 text-xs tracking-widest uppercase block mb-1">Estimated Budget</span>
                  <span className="text-white font-medium text-lg">{project.budget}</span>
                </div>
                <div>
                  <span className="text-white/50 text-xs tracking-widest uppercase block mb-1">Primary Services</span>
                  <span className="text-white font-medium">Turnkey Construction, Architectural Design, Interior Execution</span>
                </div>
              </div>

              <div className="mt-12">
                <Link href="/projects" className="text-gold-500 hover:text-white transition-colors flex items-center gap-2 text-sm tracking-widest uppercase group">
                  <span className="transform transition-transform group-hover:-translate-x-1">←</span> Back to Projects
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
