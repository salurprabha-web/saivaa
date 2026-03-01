import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-richblack border-t border-white/5 pt-16 md:pt-20 pb-8 md:pb-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-16 flex flex-col lg:flex-row justify-between gap-10 md:gap-16">
        
        <div className="flex flex-col max-w-sm">
          <Link href="/" className="font-serif text-3xl font-bold tracking-widest text-white mb-2">
            SRI VAARAHI
          </Link>
          <span className="text-xs tracking-[0.3em] text-gold-500 font-sans uppercase mb-6">Projects & Constructions</span>
          <p className="text-white/60 text-sm leading-relaxed mb-8">
            &quot;You dream it. We can build it with more passion.&quot;<br/>
            Delivering end-to-end luxury construction solutions with strict quality control and engineering precision.
          </p>
          <div className="flex gap-4">
            {/* Social Icons Placeholders */}
            <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-gold-500 hover:text-richblack hover:border-gold-500 transition-all cursor-pointer">
              <span>IN</span>
            </div>
            <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-gold-500 hover:text-richblack hover:border-gold-500 transition-all cursor-pointer">
              <span>FB</span>
            </div>
            <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-gold-500 hover:text-richblack hover:border-gold-500 transition-all cursor-pointer">
              <span>IG</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <h4 className="text-white font-serif tracking-widest text-lg mb-2">QUICK LINKS</h4>
          <Link href="/about" className="text-white/60 hover:text-gold-500 transition-colors text-sm">About Us</Link>
          <Link href="/services" className="text-white/60 hover:text-gold-500 transition-colors text-sm">Our Services</Link>
          <Link href="/projects" className="text-white/60 hover:text-gold-500 transition-colors text-sm">Featured Projects</Link>
          <Link href="/gallery" className="text-white/60 hover:text-gold-500 transition-colors text-sm">Gallery</Link>
        </div>

        <div className="flex flex-col gap-4">
          <h4 className="text-white font-serif tracking-widest text-lg mb-2">CONTACT US</h4>
          <div className="text-white/60 text-sm flex flex-col gap-2">
            <span className="text-white">Headquarters:</span>
            <p>Plot 31, Central Bank Colony,<br/>LB Nagar, Hyderabad,<br/>Telangana, India</p>
          </div>
          <div className="text-white/60 text-sm flex flex-col gap-1 mt-2">
            <span className="text-white">Phone:</span>
            <a href="tel:+919550862656" className="hover:text-gold-500 transition-colors">+91 9550862656</a>
          </div>
          <div className="text-white/60 text-sm flex flex-col gap-1 mt-2">
            <span className="text-white">Email:</span>
            <a href="mailto:info@srivaarahiprojects.com" className="hover:text-gold-500 transition-colors">info@srivaarahiprojects.com</a>
          </div>
        </div>

      </div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-16 mt-12 md:mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between text-xs text-white/40 gap-4 md:gap-0">
        <p>&copy; {new Date().getFullYear()} Sri Vaarahi Projects & Constructions. All rights reserved.</p>
        <div className="flex gap-4">
          <Link href="#" className="hover:text-gold-500">Privacy Policy</Link>
          <Link href="#" className="hover:text-gold-500">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
