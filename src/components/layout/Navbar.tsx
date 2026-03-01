"use client";
import { useState } from 'react';
import Link from 'next/link';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { Menu, X } from 'lucide-react';

export function Navbar() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
    setIsScrolled(latest > 50);
  });

  const links = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Projects', href: '/projects' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <>
      <motion.header
        variants={{
          visible: { y: 0 },
          hidden: { y: "-100%" },
        }}
        animate={hidden ? "hidden" : "visible"}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className={cn(
          "fixed top-0 inset-x-0 z-50 flex items-center justify-between px-6 md:px-16 py-4 transition-all duration-500",
          isScrolled ? "bg-richblack/90 backdrop-blur-md border-b border-white/5 shadow-2xl" : "bg-transparent py-6"
        )}
      >
        <Link href="/" className="font-serif text-2xl md:text-3xl font-bold tracking-widest text-white flex flex-col">
          <span>SRI VAARAHI</span>
          <span className="text-[10px] tracking-[0.3em] text-gold-500 font-sans font-normal mt-1">PROJECTS & CONSTRUCTIONS</span>
        </Link>
        
        <nav className="hidden lg:flex items-center gap-10">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-xs font-medium tracking-[0.15em] uppercase text-white/80 hover:text-gold-500 transition-colors duration-300 relative group"
            >
              {link.name}
              <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-gold-500 transition-all duration-300 group-hover:w-full"></span>
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link href="/contact">
            <Button variant="secondary" size="sm">Start Your Project</Button>
          </Link>
        </div>
        
        <button className="lg:hidden text-white hover:text-gold-500 transition-colors" onClick={() => setMobileMenuOpen(true)}>
          <Menu size={28} />
        </button>
      </motion.header>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[100] bg-richblack flex flex-col">
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
            <Link href="/" onClick={() => setMobileMenuOpen(false)} className="font-serif text-2xl font-bold tracking-widest text-white">
              SRI VAARAHI
            </Link>
            <button className="text-white hover:text-gold-500" onClick={() => setMobileMenuOpen(false)}>
              <X size={32} />
            </button>
          </div>
          <nav className="flex flex-col items-center justify-center flex-1 gap-8">
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-2xl font-serif tracking-widest text-white hover:text-gold-500 transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <Link href="/contact" onClick={() => setMobileMenuOpen(false)} className="mt-8">
              <Button variant="secondary" size="md">Start Your Project</Button>
            </Link>
          </nav>
        </div>
      )}
    </>
  );
}
