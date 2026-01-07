import { useState, useEffect } from "react";
import { Link as ScrollLink, Events, scrollSpy } from "react-scroll";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Menu, X, CheckCircle2, Building, Waves, Dumbbell, Flower2, GraduationCap, Popcorn, Stethoscope } from "lucide-react";
import { InquiryModal } from "@/components/InquiryModal";
import { SectionHeading } from "@/components/SectionHeading";
import { Button } from "@/components/ui/button";

// --- Sections Components ---

function Hero({ onOpenModal }: { onOpenModal: (type: "brochure" | "register" | "callback") => void }) {
  return (
    <section id="home" className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        {/* Luxury Penthouse View */}
        <img 
          src="https://pixabay.com/get/g397a3221409f39bcd416bd205228c7c15882bad5ec6e4183fe2b238f01f43a0b37396c1abda20be7bd9e899433433efeefd745e7c48f931682c989acbebb50d6_1280.jpg" 
          alt="Luxury Residence Hero" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-azure/80 via-azure/40 to-azure/80 mix-blend-multiply" />
      </div>

      <div className="container relative z-10 px-4 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <p className="text-gold tracking-[0.3em] font-medium text-sm md:text-base uppercase">
            A Masterpiece of Luxury in Versova
          </p>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-medium leading-tight">
            WHERE VISION <br />
            <span className="italic font-light">MEETS REALITY</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl font-light text-white/90 tracking-wide">
            2 & 3 BHK Duplex & Penthouse Residences
          </p>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 pt-8">
            <Button 
              onClick={() => onOpenModal("brochure")}
              className="min-w-[200px] h-14 bg-gold hover:bg-gold-light text-white text-base tracking-widest uppercase rounded-none border border-gold hover:border-gold-light transition-all"
            >
              Download Brochure
            </Button>
            <Button 
              onClick={() => onOpenModal("register")}
              variant="outline"
              className="min-w-[200px] h-14 bg-transparent border-white text-white hover:bg-white hover:text-azure text-base tracking-widest uppercase rounded-none transition-all"
            >
              Pre Register
            </Button>
          </div>
          
          <div className="pt-12 text-white/80 font-light flex items-center justify-center gap-2">
            <Phone className="w-4 h-4 text-gold" />
            <span>+91 98765 43210</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Navbar({ onOpenModal }: { onOpenModal: (type: "callback") => void }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Overview", to: "overview" },
    { name: "Highlights", to: "highlights" },
    { name: "Amenities", to: "amenities" },
    { name: "Location", to: "location" },
    { name: "Residences", to: "residences" },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${isScrolled ? "bg-white/95 backdrop-blur-md shadow-sm border-gray-100 py-3" : "bg-transparent border-transparent py-6"}`}>
      <div className="container mx-auto px-4 flex justify-between items-center">
        <ScrollLink to="home" smooth={true} duration={800} className="cursor-pointer z-50">
          <span className={`text-2xl font-serif font-bold tracking-widest ${isScrolled ? "text-azure" : "text-white"}`}>
            AZURE
          </span>
        </ScrollLink>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <ScrollLink
              key={link.name}
              to={link.to}
              smooth={true}
              duration={800}
              spy={true}
              offset={-100}
              activeClass="text-gold"
              className={`text-sm font-medium uppercase tracking-wider cursor-pointer hover:text-gold transition-colors ${isScrolled ? "text-azure" : "text-white/90"}`}
            >
              {link.name}
            </ScrollLink>
          ))}
          <Button 
            onClick={() => onOpenModal("callback")}
            size="sm"
            className={`rounded-none uppercase tracking-wider text-xs font-semibold px-6 ${isScrolled ? "bg-azure text-white hover:bg-azure/90" : "bg-white text-azure hover:bg-white/90"}`}
          >
            Instant Callback
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden z-50 text-gold"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} className={isScrolled ? "text-azure" : "text-white"} />}
        </button>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            className="fixed inset-0 bg-azure z-40 flex flex-col items-center justify-center gap-8 md:hidden"
          >
            {navLinks.map((link) => (
              <ScrollLink
                key={link.name}
                to={link.to}
                smooth={true}
                duration={800}
                onClick={() => setMobileMenuOpen(false)}
                className="text-white text-2xl font-serif cursor-pointer hover:text-gold"
              >
                {link.name}
              </ScrollLink>
            ))}
            <Button 
              onClick={() => {
                onOpenModal("callback");
                setMobileMenuOpen(false);
              }}
              className="bg-gold text-white px-8 py-6 text-lg rounded-none mt-4"
            >
              Request Callback
            </Button>
          </motion.div>
        )}
      </div>
    </nav>
  );
}

function Overview() {
  return (
    <section id="overview" className="py-24 bg-white">
      <div className="container px-4">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <SectionHeading 
              title="Overview" 
              subtitle="The Azure Lifestyle" 
              alignment="left"
            />
            <p className="text-gray-600 leading-relaxed text-lg mb-6">
              Experience the epitome of luxury living in Versova. Azure Residences offers a unique blend of modern architecture and serene surroundings. Every detail is crafted to perfection, ensuring a lifestyle that is both lavish and comfortable.
            </p>
            <p className="text-gray-600 leading-relaxed text-lg mb-8">
              Rising majestically above the city skyline, Azure captures the essence of sophisticated urban living while providing a tranquil retreat from the bustle of the metropolis.
            </p>
            
            <div className="grid grid-cols-2 gap-8">
              <div>
                <h4 className="text-4xl font-serif text-gold mb-2">24</h4>
                <p className="text-sm uppercase tracking-wider text-gray-500">Stories High</p>
              </div>
              <div>
                <h4 className="text-4xl font-serif text-gold mb-2">50+</h4>
                <p className="text-sm uppercase tracking-wider text-gray-500">Happy Families</p>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gold/10 -translate-x-4 translate-y-4 -z-10" />
            {/* Modern apartment building exterior */}
            <img 
              src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1000&auto=format&fit=crop" 
              alt="Azure Exterior" 
              className="w-full h-auto shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function CTASection({ onOpenModal }: { onOpenModal: (type: "register") => void }) {
  return (
    <section className="py-24 bg-azure relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
      <div className="container relative z-10 text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-6xl font-serif text-white mb-8">
            CLAIM YOUR <span className="text-gold italic">PRIVATE HAVEN</span>
          </h2>
          <p className="text-white/70 max-w-2xl mx-auto mb-10 text-lg">
            Limited residences available. Register your interest today to receive exclusive pre-launch pricing and priority allocation.
          </p>
          <Button 
            onClick={() => onOpenModal("register")}
            className="bg-white text-azure hover:bg-gold hover:text-white px-10 py-6 text-lg tracking-widest uppercase rounded-none transition-all duration-300 border border-transparent hover:border-white"
          >
            Inquire Now
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

function AboutDeveloper() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="container px-4">
        <SectionHeading title="Crafting Timeless Legacies" subtitle="About The Developer" />
        
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h3 className="text-2xl font-serif text-azure mb-4">Alphite Group</h3>
          <p className="text-gray-600">
            Founded by visionary Devraj Sheth, Alphite Group has established itself as a paragon of excellence in the real estate sector. With a focus on quality, transparency, and innovation, we build not just homes, but communities that thrive.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 text-center">
          {[
            { title: "Vision", text: "To redefine the skyline with architectural marvels that stand the test of time.", icon: Building },
            { title: "Mission", text: "Delivering world-class residences that exceed expectations in luxury and comfort.", icon: CheckCircle2 },
            { title: "Values", text: "Integrity, Innovation, and Customer-Centricity are at the core of everything we do.", icon: CheckCircle2 },
          ].map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="bg-white p-8 shadow-lg border-b-4 border-gold hover:-translate-y-1 transition-transform duration-300"
            >
              <item.icon className="w-12 h-12 text-gold mx-auto mb-6" />
              <h4 className="text-xl font-serif text-azure mb-4">{item.title}</h4>
              <p className="text-gray-500 text-sm leading-relaxed">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Highlights() {
  const highlights = [
    { title: "Prime Location", desc: "Heart of Versova", img: "https://images.unsplash.com/photo-1449844908441-8829872d2607?q=80&w=800&auto=format&fit=crop" },
    { title: "Architectural Excellence", desc: "Designed by Masters", img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop" },
    { title: "Sea Views", desc: "Uninterrupted Horizons", img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop" },
    { title: "Vaastu Compliant", desc: "Harmonious Living", img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800&auto=format&fit=crop" },
  ];

  return (
    <section id="highlights" className="py-24 bg-white">
      <div className="container px-4">
        <SectionHeading title="Project Highlights" subtitle="Epicure of Experience" />
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="group relative h-80 overflow-hidden cursor-pointer"
            >
              <img 
                src={item.img} 
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white bg-gradient-to-t from-black/80 to-transparent">
                <h3 className="text-xl font-serif font-medium mb-1">{item.title}</h3>
                <p className="text-sm font-light text-white/80">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Amenities() {
  const amenities = [
    { title: "Infinity Edge Pool", icon: Waves, img: "https://images.unsplash.com/photo-1572331165267-854da2b00ca1?q=80&w=800&auto=format&fit=crop" },
    { title: "State-of-the-art Gym", icon: Dumbbell, img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop" },
    { title: "Sky Yoga Deck", icon: Flower2, img: "https://images.unsplash.com/photo-1544367563-12123d8966cd?q=80&w=800&auto=format&fit=crop" },
  ];

  return (
    <section id="amenities" className="py-24 bg-stone-50">
      <div className="container px-4">
        <SectionHeading title="Premium Amenities" subtitle="Azure Residences" />
        
        <div className="space-y-24">
          {amenities.map((item, idx) => (
            <div key={idx} className={`flex flex-col md:flex-row gap-12 items-center ${idx % 2 !== 0 ? "md:flex-row-reverse" : ""}`}>
              <motion.div 
                initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="flex-1 space-y-6 text-center md:text-left"
              >
                <div className={`inline-flex p-4 rounded-full bg-white shadow-md text-gold mb-4 ${idx % 2 !== 0 && "md:ml-auto"}`}>
                  <item.icon size={32} />
                </div>
                <h3 className="text-3xl font-serif text-azure">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed max-w-md">
                  Experience world-class leisure right at your doorstep. Designed to rejuvenate your mind, body, and soul.
                </p>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="flex-1 h-[400px] w-full"
              >
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="w-full h-full object-cover shadow-xl rounded-sm"
                />
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Location() {
  return (
    <section id="location" className="py-24 bg-white">
      <div className="container px-4">
        <SectionHeading title="Connectivity & Location" subtitle="The Center of Everything" />
        
        <div className="grid md:grid-cols-2 gap-12">
          {/* Map placeholder */}
          <div className="bg-gray-100 h-[400px] rounded-lg overflow-hidden relative group">
             {/* Google Maps Embed Placeholder - using image for visual appeal */}
             <img 
               src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1000&auto=format&fit=crop" 
               alt="Map Location" 
               className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
             />
             <div className="absolute inset-0 flex items-center justify-center">
               <Button variant="secondary" className="bg-white/90 hover:bg-white text-azure shadow-lg font-semibold">
                 <MapPin className="w-4 h-4 mr-2" /> View on Google Maps
               </Button>
             </div>
          </div>

          <div className="space-y-8">
            <div className="space-y-4">
               <h3 className="text-2xl font-serif text-azure">Key Distances</h3>
               <ul className="space-y-3">
                 {[
                   { label: "Versova Metro Station", time: "5 Mins" },
                   { label: "Chhatrapati Shivaji Intl Airport", time: "20 Mins" },
                   { label: "Andheri Railway Station", time: "15 Mins" },
                   { label: "Western Express Highway", time: "10 Mins" },
                 ].map((item, i) => (
                   <li key={i} className="flex justify-between items-center border-b border-gray-100 pb-2">
                     <span className="text-gray-600">{item.label}</span>
                     <span className="font-bold text-azure">{item.time}</span>
                   </li>
                 ))}
               </ul>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
               {[
                 { title: "Education", icon: GraduationCap, items: ["Oberoi Intl", "Ryan Global"] },
                 { title: "Healthcare", icon: Stethoscope, items: ["Kokilaben", "Nanavati"] },
                 { title: "Leisure", icon: Popcorn, items: ["Infiniti Mall", "PVR Icon"] },
               ].map((cat, i) => (
                 <div key={i} className="bg-gray-50 p-4 rounded-sm">
                   <cat.icon className="w-8 h-8 text-gold mb-3" />
                   <h4 className="font-serif text-azure mb-2">{cat.title}</h4>
                   <ul className="text-sm text-gray-500 space-y-1">
                     {cat.items.map(it => <li key={it}>{it}</li>)}
                   </ul>
                 </div>
               ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Residences() {
  return (
    <section id="residences" className="py-24 bg-azure text-white relative">
      <div className="container px-4">
        <SectionHeading title="Residences Designed For You" subtitle="Floor Plans" className="text-white" />
        
        <div className="grid md:grid-cols-2 gap-12 text-center md:text-left items-center">
           <div className="space-y-6">
             <h3 className="text-3xl font-serif text-gold">2 & 3 BHK Duplex & Penthouse</h3>
             <p className="text-white/80 leading-relaxed text-lg">
               Spacious layouts that maximize natural light and ventilation. Each residence is a masterpiece of design, featuring premium finishes, Italian marble flooring, and smart home automation.
             </p>
             <ul className="space-y-3 text-white/70">
               <li className="flex items-center gap-2"><CheckCircle2 className="text-gold w-5 h-5"/> Spacious Living & Dining Areas</li>
               <li className="flex items-center gap-2"><CheckCircle2 className="text-gold w-5 h-5"/> Designer Kitchens with Utility Area</li>
               <li className="flex items-center gap-2"><CheckCircle2 className="text-gold w-5 h-5"/> Master Suites with Walk-in Wardrobes</li>
               <li className="flex items-center gap-2"><CheckCircle2 className="text-gold w-5 h-5"/> Private Decks with Sea Views</li>
             </ul>
           </div>
           
           <div className="bg-white/5 p-8 rounded-lg border border-white/10 backdrop-blur-sm">
             {/* Floor plan placeholder */}
             <div className="aspect-video bg-white/10 flex items-center justify-center border border-white/20">
               <span className="text-white/40 tracking-widest uppercase">Floor Plan Visualization</span>
             </div>
             <p className="mt-4 text-center text-sm text-white/50">*Artist's Impression</p>
           </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-slate-950 text-white py-16 border-t border-white/10">
      <div className="container px-4">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-3xl font-serif font-bold text-white mb-4">AZURE RESIDENCES</h3>
            <p className="text-white/50 max-w-sm mb-6">
              A landmark residential project by Alphite Group, redefining the skyline of Versova with luxury and elegance.
            </p>
            <div className="flex gap-4">
               {/* Social placeholders */}
               <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold transition-colors cursor-pointer">
                 <span className="sr-only">Facebook</span>f
               </div>
               <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold transition-colors cursor-pointer">
                 <span className="sr-only">Instagram</span>ig
               </div>
               <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold transition-colors cursor-pointer">
                 <span className="sr-only">LinkedIn</span>in
               </div>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-serif text-gold mb-6">Quick Links</h4>
            <ul className="space-y-3 text-white/60">
              <li><ScrollLink to="overview" smooth className="cursor-pointer hover:text-white">Overview</ScrollLink></li>
              <li><ScrollLink to="amenities" smooth className="cursor-pointer hover:text-white">Amenities</ScrollLink></li>
              <li><ScrollLink to="location" smooth className="cursor-pointer hover:text-white">Location</ScrollLink></li>
              <li><ScrollLink to="residences" smooth className="cursor-pointer hover:text-white">Residences</ScrollLink></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-serif text-gold mb-6">Contact</h4>
            <ul className="space-y-3 text-white/60">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gold shrink-0" />
                <span>Versova, Andheri West, Mumbai, Maharashtra 400061</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-gold shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gold shrink-0" />
                <span>sales@azureresidences.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-white/30">
          <p>© 2024 Azure Residences. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Use</a>
            <a href="#" className="hover:text-white">Disclaimer</a>
          </div>
        </div>
        
        <p className="mt-8 text-xs text-white/20 text-justify">
          Disclaimer: The images used are for representation purposes only. The project details, amenities, and specifications are subject to change at the discretion of the developer. This does not constitute a legal offer.
        </p>
      </div>
    </footer>
  );
}

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  const [inquiryType, setInquiryType] = useState<"brochure" | "register" | "callback">("register");

  const openModal = (type: "brochure" | "register" | "callback") => {
    setInquiryType(type);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Navbar onOpenModal={openModal} />
      <Hero onOpenModal={openModal} />
      <Overview />
      <CTASection onOpenModal={openModal} />
      <Highlights />
      <Amenities />
      <Location />
      <AboutDeveloper />
      <Residences />
      <div className="py-24 bg-stone-50 text-center">
        <div className="container px-4">
          <SectionHeading title="Invest in Versova's Future" subtitle="A Smart Choice" />
          <p className="max-w-2xl mx-auto text-gray-600 mb-8">
             With upcoming infrastructure projects and limited land availability, Versova continues to see significant appreciation. Azure Residences offers not just a home, but a legacy asset for generations.
          </p>
          <Button 
            onClick={() => openModal("register")} 
            className="bg-azure text-white px-8 py-4 h-auto text-lg hover:bg-azure/90 rounded-none shadow-xl shadow-azure/20"
          >
            Schedule a Private Preview
          </Button>
        </div>
      </div>
      <Footer />
      
      <InquiryModal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)} 
        type={inquiryType} 
      />
    </div>
  );
}
