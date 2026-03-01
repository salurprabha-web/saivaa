"use client";
import { motion } from 'framer-motion';
import Image from 'next/image';

const galleryImages = [
  { src: '/images/hero.png', alt: 'Villa Exterior', colSpan: 'md:col-span-2', rowSpan: 'md:row-span-2' },
  { src: '/images/interior.png', alt: 'Villa Interior', colSpan: 'md:col-span-1', rowSpan: 'md:row-span-1' },
  { src: '/images/landscape.png', alt: 'Landscape', colSpan: 'md:col-span-1', rowSpan: 'md:row-span-2' },
  { src: '/images/farmhouse.png', alt: 'Farmhouse', colSpan: 'md:col-span-2', rowSpan: 'md:row-span-1' },
  { src: '/images/commercial.png', alt: 'Commercial', colSpan: 'md:col-span-1', rowSpan: 'md:row-span-1' },
  { src: '/images/construction.png', alt: 'Construction', colSpan: 'md:col-span-1', rowSpan: 'md:row-span-1' },
  { src: '/images/team.png', alt: 'Team', colSpan: 'md:col-span-2', rowSpan: 'md:row-span-1' },
];

export default function GalleryPage() {
  return (
    <div className="pt-24 bg-richblack min-h-screen">
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-6 lg:px-16">
        <div className="text-center mb-10 md:mb-16">
          <motion.h1 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl lg:text-7xl font-serif text-white mb-4"
          >
            Visual <span className="text-gold-500">Tapestry</span>
          </motion.h1>
          <motion.p 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto font-light"
          >
            A closer look at our architectural mastery and craftsmanship.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 auto-rows-[200px] md:auto-rows-[300px] gap-4">
          {galleryImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative overflow-hidden group cursor-pointer ${img.colSpan} ${img.rowSpan} border border-white/5`}
            >
              <Image src={img.src} alt={img.alt} fill className="object-cover transition-transform duration-1000 group-hover:scale-110" />
              <div className="absolute inset-0 bg-richblack/20 group-hover:bg-transparent transition-colors duration-500"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-richblack/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                <span className="text-white font-serif text-xl tracking-wide font-light">{img.alt}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
