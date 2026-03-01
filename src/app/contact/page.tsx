"use client";
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="pt-24 bg-richblack min-h-screen">
      <section className="relative h-[40vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-emerald-950"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(198,160,82,0.1)_0,rgba(10,10,10,1)_100%)]"></div>
        <div className="relative z-10 text-center px-6 mt-10">
          <motion.h1 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl lg:text-7xl font-serif text-white mb-4"
          >
            Start a <span className="text-gold-500">Conversation</span>
          </motion.h1>
          <motion.p 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto font-light"
          >
            Let&apos;s discuss how we can bring your architectural dreams to life.
          </motion.p>
        </div>
      </section>

      <section className="py-16 md:py-24 max-w-7xl mx-auto px-6 lg:px-16 grid grid-cols-1 lg:grid-cols-5 gap-10 md:gap-16">
        <div className="lg:col-span-2 flex flex-col gap-8 md:gap-12">
          <div>
            <h2 className="text-gold-500 text-xs md:text-sm tracking-[0.3em] font-medium uppercase mb-4">Contact Information</h2>
            <h3 className="text-3xl lg:text-4xl font-serif text-white mb-6">Our Headquarters</h3>
            <p className="text-white/70 text-base md:text-lg leading-relaxed mb-8 font-light">
              Visit us to experience our commitment to luxury firsthand, or reach out to schedule a private consultation.
            </p>
          </div>
          
          <div className="flex flex-col gap-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full border border-gold-500/30 flex items-center justify-center shrink-0">
                <MapPin className="text-gold-500" size={20} />
              </div>
              <div>
                <h4 className="text-white font-serif text-xl mb-1">Address</h4>
                <p className="text-white/60 font-light leading-relaxed">Plot 31, Central Bank Colony,<br/>LB Nagar, Hyderabad,<br/>Telangana, India</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full border border-gold-500/30 flex items-center justify-center shrink-0">
                <Phone className="text-gold-500" size={20} />
              </div>
              <div>
                <h4 className="text-white font-serif text-xl mb-1">Phone</h4>
                <p className="text-white/60 font-light leading-relaxed">+91 9550862656</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full border border-gold-500/30 flex items-center justify-center shrink-0">
                <Mail className="text-gold-500" size={20} />
              </div>
              <div>
                <h4 className="text-white font-serif text-xl mb-1">Email</h4>
                <p className="text-white/60 font-light leading-relaxed">info@srivaarahiprojects.com</p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-3 bg-darkgray border border-white/5 p-6 md:p-12 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-950/20 blur-[100px] pointer-events-none group-hover:bg-gold-500/10 transition-colors duration-1000"></div>
          <h3 className="text-2xl md:text-3xl font-serif text-white mb-8 relative z-10">Send an Inquiry</h3>
          <form className="flex flex-col gap-6 relative z-10" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-white/70 text-sm tracking-wide">Full Name</label>
                <input type="text" className="bg-richblack border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors" placeholder="John Doe" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-white/70 text-sm tracking-wide">Phone Number</label>
                <input type="tel" className="bg-richblack border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors" placeholder="+91 90000 00000" />
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-white/70 text-sm tracking-wide">Email Address</label>
                <input type="email" className="bg-richblack border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors" placeholder="john@example.com" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-white/70 text-sm tracking-wide">Project Type</label>
                <select className="bg-richblack border border-white/10 px-4 py-3 text-white/70 focus:outline-none focus:border-gold-500 transition-colors appearance-none">
                  <option>Luxury Villa</option>
                  <option>Farmhouse</option>
                  <option>Residential Apartment</option>
                  <option>Commercial Building</option>
                  <option>Other</option>
                </select>
              </div>
            </div>
            
            <div className="flex flex-col gap-2">
              <label className="text-white/70 text-sm tracking-wide">Estimated Budget</label>
              <select className="bg-richblack border border-white/10 px-4 py-3 text-white/70 focus:outline-none focus:border-gold-500 transition-colors appearance-none">
                <option>Under ₹5 Cr</option>
                <option>₹5 Cr - ₹10 Cr</option>
                <option>₹10 Cr - ₹25 Cr</option>
                <option>Above ₹25 Cr</option>
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-white/70 text-sm tracking-wide">Message Details</label>
              <textarea rows={4} className="bg-richblack border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors resize-none" placeholder="Tell us about your architectural vision..."></textarea>
            </div>

            <Button variant="primary" size="lg" className="mt-4 w-full md:w-auto self-start group/btn relative overflow-hidden">
              <span className="relative z-10">Submit Inquiry</span>
              <div className="absolute inset-0 bg-gold-500 transform scale-x-0 origin-left transition-transform duration-500 ease-out group-hover/btn:scale-x-100 mix-blend-multiply opacity-50"></div>
            </Button>
          </form>
        </div>
      </section>
    </div>
  );
}
