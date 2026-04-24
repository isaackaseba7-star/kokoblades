import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Scissors, 
  MapPin, 
  PhoneCall, 
  Menu, 
  X, 
  Clock, 
  CheckCircle2,
  CalendarDays,
  Instagram,
  Facebook,
  Star
} from 'lucide-react';

const WHATSAPP_NUMBER = "260978668813";
const PHONE_NUMBER = "097 8668813";
const LOCATION = "H7JJ+J6V, Lusaka, Zambia";

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { name: 'About', id: 'about' },
    { name: 'Services', id: 'services' },
    { name: 'Team', id: 'team' },
    { name: 'Gallery', id: 'gallery' },
    { name: 'Contact', id: 'contact' },
  ];

  return (
    <div className="min-h-screen bg-ink-950 font-sans text-neutral-200">
      
      {/* NAVIGATION */}
      <nav 
        className={`fixed w-full z-50 transition-all duration-300 ${
          isScrolled ? 'bg-ink-900/95 backdrop-blur-md py-4 border-b border-white/5' : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo(0, 0)}>
            <Scissors className="text-gold-400 w-6 h-6" />
            <span className="font-serif font-bold text-xl tracking-wider text-white uppercase">Koko Blades</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button 
                key={link.id} 
                onClick={() => scrollTo(link.id)}
                className="text-sm tracking-widest uppercase text-neutral-400 hover:text-gold-400 transition-colors"
              >
                {link.name}
              </button>
            ))}
            <a 
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noreferrer"
              className="border border-gold-400 text-gold-400 px-6 py-2 rounded-full text-sm font-medium tracking-wide hover:bg-gold-400 hover:text-ink-950 transition-all"
            >
              Book Now
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-ink-950 pt-24 px-6 md:hidden flex flex-col"
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <button 
                  key={link.id} 
                  onClick={() => scrollTo(link.id)}
                  className="text-xl font-serif text-white uppercase tracking-wider text-left border-b border-white/10 pb-4"
                >
                  {link.name}
                </button>
              ))}
              <div className="pt-6 flex flex-col gap-4">
                <a 
                  href={`tel:${PHONE_NUMBER.replace(/\s+/g, '')}`}
                  className="w-full bg-white/10 text-white text-center py-4 rounded-xl font-medium flex items-center justify-center gap-2"
                >
                  <PhoneCall className="w-5 h-5" /> Call {PHONE_NUMBER}
                </a>
                <a 
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full bg-gold-400 text-ink-950 text-center py-4 rounded-xl font-medium flex items-center justify-center gap-2"
                >
                  <CalendarDays className="w-5 h-5" /> WhatsApp Booking
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HERO SECTION */}
      <section className="relative h-screen flex border-b border-white/5">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=2600&auto=format&fit=crop" 
            alt="Barbershop interior" 
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center opacity-40 grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/80 to-transparent" />
        </div>
        
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col justify-end pb-24 md:pb-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <div className="flex items-center gap-2 mb-6">
              <span className="h-[1px] w-8 bg-gold-400"></span>
              <span className="text-gold-400 font-medium tracking-widest text-sm uppercase">Serving Lusaka Since 2012</span>
            </div>
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white font-bold leading-[1.1] tracking-tight mb-8">
              Precision Cuts.<br/>
              <span className="italic font-light text-neutral-300">Timeless Style.</span>
            </h1>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noreferrer"
                className="bg-gold-400 text-ink-950 px-8 py-4 rounded-none font-medium tracking-wider uppercase text-sm hover:bg-white transition-colors flex justify-center items-center gap-2"
              >
                Book Appointment
              </a>
              <a 
                href={`tel:${PHONE_NUMBER.replace(/\s+/g, '')}`}
                className="bg-transparent border border-white/20 text-white px-8 py-4 rounded-none font-medium tracking-wider uppercase text-sm hover:bg-white/10 transition-colors flex justify-center items-center gap-2"
              >
                Call {PHONE_NUMBER}
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-24 bg-ink-950 relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-serif text-4xl md:text-5xl text-white mb-6">Over a decade of <span className="text-gold-400 italic">excellence.</span></h2>
              <p className="text-neutral-400 text-lg leading-relaxed mb-6 font-light">
                Established in 2012, Koko Blades Hair Studios has been at the forefront of premium grooming in Lusaka. We believe in more than just haircuts; we believe in the transformation that comes with looking sharp and feeling confident.
              </p>
              <p className="text-neutral-400 text-lg leading-relaxed mb-8 font-light">
                Our trusted, highly skilled barbers combine old-school craftsmanship with modern techniques in a clean, welcoming environment. Whether it's a razor-sharp fade or meticulous beard grooming, we treat every client like our only client.
              </p>

              <div className="grid grid-cols-2 gap-6 pt-6 border-t border-white/10">
                <div>
                  <h3 className="text-4xl font-serif text-white mb-2">4.0<span className="text-gold-400 text-2xl">★</span></h3>
                  <p className="text-sm text-neutral-500 uppercase tracking-widest">Trusted Local Rating</p>
                </div>
                <div>
                  <h3 className="text-4xl font-serif text-white mb-2">12+</h3>
                  <p className="text-sm text-neutral-500 uppercase tracking-widest">Years of Service</p>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-[3/4] relative z-10 w-[85%] ml-auto">
                <img 
                  src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=2000&auto=format&fit=crop" 
                  alt="Barber cutting hair" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover filtered grayscale sepia-[0.2]"
                />
              </div>
              <div className="absolute top-1/2 left-0 -translate-y-1/2 w-48 aspect-square z-20 border-8 border-ink-950">
                <img 
                  src="https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=1000&auto=format&fit=crop" 
                  alt="Barber tools" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="py-24 bg-ink-900 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-gold-400 font-medium tracking-widest text-sm uppercase">What We Do</span>
              </div>
              <h2 className="font-serif text-4xl md:text-6xl text-white">Our Services</h2>
            </div>
            <p className="text-neutral-400 max-w-md font-light">
              Premium grooming tailored to your personal style. We use top-tier tools and products for an unmatched finish.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              { title: "Classic Haircuts", desc: "Tailored classic and modern cuts designed to suit your profile and lifestyle." },
              { title: "Beard Grooming", desc: "Expert trimming, shaping, lining, and hot towel treatments for a perfect beard." },
              { title: "Line-Ups & Fades", desc: "Crisp, razor-sharp lines and seamless fading techniques for a clean finish." },
              { title: "Kids Cuts", desc: "Patience and precision to give the little ones extra stylish swagger." },
            ].map((service, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group p-8 border border-white/5 bg-ink-950 hover:border-gold-400/50 transition-colors"
              >
                <h3 className="font-serif text-2xl text-white mb-3 group-hover:text-gold-400 transition-colors">{service.title}</h3>
                <p className="text-neutral-500 font-light leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM SECTION */}
      <section id="team" className="py-24 bg-ink-950 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8 text-center md:text-left">
            <div>
              <div className="flex items-center justify-center md:justify-start gap-2 mb-4">
                <span className="text-gold-400 font-medium tracking-widest text-sm uppercase">The Masters</span>
              </div>
              <h2 className="font-serif text-4xl md:text-5xl text-white">Meet the Barbers</h2>
            </div>
            <p className="text-neutral-400 max-w-md font-light mx-auto md:mx-0">
              Our team of seasoned professionals brings years of experience, precision, and passion to every chair.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Michael K.",
                role: "Master Barber",
                bio: "With over 15 years in the game, Michael specializes in classic cuts and hot towel shaves. His attention to detail sets the standard for Koko.",
                img: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=800&auto=format&fit=crop"
              },
              {
                name: "David M.",
                role: "Fading Specialist",
                bio: "Known for the sharpest skin fades in Lusaka. David blends modern trends with flawless execution, making sure every client leaves looking crisp.",
                img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=800&auto=format&fit=crop"
              },
              {
                name: "James T.",
                role: "Beard Expert",
                bio: "James is an artist with facial hair. From sculpting to full beard restoration treatments, he guarantees your beard is in the best hands.",
                img: "https://images.unsplash.com/photo-1618077360395-f3068be8e001?q=80&w=800&auto=format&fit=crop"
              }
            ].map((barber, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group"
              >
                <div className="aspect-[4/5] overflow-hidden mb-6 relative">
                  <img
                    src={barber.img}
                    alt={barber.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-transparent to-transparent opacity-60"></div>
                </div>
                <h3 className="font-serif text-2xl text-white mb-1 group-hover:text-gold-400 transition-colors">{barber.name}</h3>
                <p className="text-gold-400 text-sm uppercase tracking-widest mb-4 font-medium">{barber.role}</p>
                <p className="text-neutral-400 font-light leading-relaxed">{barber.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-24 bg-ink-900 border-t border-white/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-ink-900/40 rounded-l-[100px] -z-10 blur-3xl"></div>
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl text-white mb-6">The Koko Blades <span className="italic text-gold-400">Difference</span></h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <Clock className="w-8 h-8"/>, title: "12+ Years Experience", desc: "Mastering the craft since 2012." },
              { icon: <Scissors className="w-8 h-8"/>, title: "Skilled Barbers", desc: "Professionals who take pride in precision." },
              { icon: <CheckCircle2 className="w-8 h-8"/>, title: "Clean Environment", desc: "Strict hygiene and premium ambiance." },
              { icon: <Star className="w-8 h-8"/>, title: "Highly Rated", desc: "Trusted by our loyal local community." },
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex flex-col items-center text-center p-6 border border-white/5 rounded-2xl bg-white/[0.02]"
              >
                <div className="text-gold-400 mb-6 bg-gold-400/10 p-4 rounded-full">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-medium text-white mb-2">{feature.title}</h3>
                <p className="text-neutral-500 text-sm">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" className="py-24 bg-ink-900">
        <div className="max-w-7xl mx-auto px-6 md:px-12 mb-12 flex justify-between items-end">
          <h2 className="font-serif text-4xl md:text-5xl text-white">Our Work</h2>
          <a href="#" className="hidden sm:flex text-gold-400 hover:text-white transition-colors text-sm uppercase tracking-widest items-center gap-2">
            Follow our Instagram <Instagram className="w-4 h-4" />
          </a>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-7xl mx-auto px-6 md:px-12">
          {[
            "https://images.unsplash.com/photo-1598965403089-f24ed8d129aa?q=80&w=800&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?q=80&w=800&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1621607512214-68297480165e?q=80&w=800&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1512496015851-a1fbbfc6d4e1?q=80&w=800&auto=format&fit=crop"
          ].map((img, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="aspect-square relative group overflow-hidden"
            >
              <img 
                src={img} 
                alt={`Barber work ${i+1}`} 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover grayscale-[0.5] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-ink-950/20 group-hover:bg-transparent transition-colors"></div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* REVIEWS */}
      <section className="py-24 bg-ink-950 border-t border-white/5 relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl text-white italic">"Trusted by local customers"</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { review: "Great location and service.", author: "Local Client" },
              { review: "Big time great.", author: "Satisfied Customer" },
              { review: "Good experience.", author: "Regular Client" },
            ].map((review, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="p-8 border border-white/10 bg-white/[0.01] flex flex-col justify-between"
              >
                <div>
                  <div className="flex gap-1 text-gold-400 mb-6">
                    <Star className="w-4 h-4 fill-current"/>
                    <Star className="w-4 h-4 fill-current"/>
                    <Star className="w-4 h-4 fill-current"/>
                    <Star className="w-4 h-4 fill-current"/>
                    <Star className="w-4 h-4 text-neutral-600"/>
                  </div>
                  <p className="text-lg text-neutral-300 font-serif leading-relaxed mb-6">"{review.review}"</p>
                </div>
                <p className="text-sm text-neutral-500 uppercase tracking-widest">{review.author}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT / CTA */}
      <section id="contact" className="py-24 bg-ink-950 border-t border-white/5 relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-2 gap-16">
            
            {/* Booking Form UI Component (Functional Demo leading to WA) */}
            <div className="bg-ink-900 border border-white/5 p-8 md:p-12 relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-gold-400 text-ink-950 text-xs font-bold uppercase tracking-widest py-1 px-3">
                Limited Daily Slots
              </div>
              <h3 className="font-serif text-3xl text-white mb-2">Book Your Chair</h3>
              <p className="text-neutral-400 mb-8 font-light">Enter your details to secure your slot. We'll confirm via WhatsApp.</p>
              
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  const form = e.target as HTMLFormElement;
                  const name = (form.elements.namedItem('name') as HTMLInputElement).value;
                  const service = (form.elements.namedItem('service') as HTMLSelectElement).value;
                  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=Hi, I would like to book an appointment.%0A%0AName: ${name}%0AService: ${service}`;
                  window.open(url, '_blank');
                }}
                className="space-y-6"
              >
                <div>
                  <label className="block text-xs uppercase tracking-widest text-neutral-500 mb-2">Name</label>
                  <input required name="name" type="text" className="w-full bg-ink-950 border border-white/10 text-white px-4 py-3 focus:border-gold-400 outline-none transition-colors" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-neutral-500 mb-2">Service</label>
                  <select required name="service" className="w-full bg-ink-950 border border-white/10 text-white px-4 py-3 focus:border-gold-400 outline-none transition-colors appearance-none">
                    <option value="Haircut">Classic Haircut</option>
                    <option value="Beard trim">Beard Trim & Line-up</option>
                    <option value="Haircut + Beard">Haircut + Beard Treatment</option>
                    <option value="Kids Cut">Kids Cut</option>
                  </select>
                </div>
                <button type="submit" className="w-full bg-gold-400 text-ink-950 font-bold tracking-widest uppercase text-sm py-4 hover:bg-white transition-colors mt-4">
                  Request Appointment
                </button>
              </form>
            </div>

            {/* Contact Info container */}
            <div className="flex flex-col justify-between">
              <div>
                <h3 className="font-serif text-4xl text-white mb-8">Visit the Studio</h3>
                <div className="space-y-8">
                  <div className="flex items-start gap-4">
                    <div className="bg-white/5 p-3 rounded-full text-gold-400">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-white font-medium mb-1 tracking-wide">Location</h4>
                      <p className="text-neutral-400 font-light">{LOCATION}</p>
                      <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(LOCATION)}`} target="_blank" rel="noreferrer" className="text-gold-400 text-sm mt-2 inline-block hover:underline">Get Directions →</a>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="bg-white/5 p-3 rounded-full text-gold-400">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-white font-medium mb-1 tracking-wide">Hours</h4>
                      <p className="text-neutral-400 font-light">Open Daily: 8:00 AM - 5:00 PM</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-white/5 p-3 rounded-full text-gold-400">
                      <PhoneCall className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-white font-medium mb-1 tracking-wide">Contact</h4>
                      <p className="text-neutral-400 font-light">{PHONE_NUMBER}</p>
                      <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer" className="text-gold-400 text-sm mt-2 font-medium tracking-wide border-b border-gold-400/30 hover:border-gold-400 transition-colors inline-block mr-4">Message on WhatsApp</a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map embed placeholder */}
              <div className="mt-12 h-64 w-full bg-ink-900 border border-white/5 relative overflow-hidden grayscale contrast-125 opacity-80 hover:opacity-100 transition-opacity">
                 <iframe 
                    title="Google Maps Location"
                    src={`https://www.google.com/maps?q=${encodeURIComponent('Lusaka, Zambia')}&output=embed`}
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen={true} 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FINAL CTA & FOOTER */}
      <footer className="bg-ink-900 border-t border-white/10 pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col items-center text-center pb-20 border-b border-white/10">
          <Scissors className="text-gold-400 w-10 h-10 mb-6" />
          <h2 className="font-serif text-3xl md:text-5xl text-white mb-6">Look sharp. Feel confident.</h2>
          <p className="text-neutral-400 max-w-lg mb-10 font-light">Walk in today or book your next cut to experience the standard of grooming in Lusaka.</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noreferrer"
              className="bg-gold-400 text-ink-950 px-8 py-4 font-bold tracking-widest uppercase text-sm hover:bg-white transition-colors"
            >
              Book Now
            </a>
            <a 
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(LOCATION)}`}
              target="_blank"
              rel="noreferrer" 
              className="border border-white/20 text-white px-8 py-4 font-bold tracking-widest uppercase text-sm hover:bg-white/5 transition-colors"
            >
              Get Directions
            </a>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 md:px-12 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-neutral-500 text-sm">© {new Date().getFullYear()} Koko Blades Hair Studios. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="text-neutral-500 hover:text-gold-400 transition-colors"><Instagram className="w-5 h-5"/></a>
            <a href="#" className="text-neutral-500 hover:text-gold-400 transition-colors"><Facebook className="w-5 h-5"/></a>
          </div>
        </div>
      </footer>

    </div>
  );
}
