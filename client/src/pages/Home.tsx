import React, { useState, useEffect } from "react";
import { Link as ScrollLink } from "react-scroll";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Phone, 
  Building, 
  Waves, 
  Dumbbell, 
  Flower2, 
  GraduationCap, 
  Popcorn, 
  Stethoscope, 
  Search,
  MapPin, 
  ShieldCheck, 
  TrendingUp,
  TreePine,
  Car,
  GlassWater,
  Sparkles,
  Award
} from "lucide-react";
import logoImg from "@assets/image_1767770777825.png";
import { InquiryModal } from "@/components/InquiryModal";
import { SectionHeading } from "@/components/SectionHeading";
import { Button } from "@/components/ui/button";

function Hero({ onOpenModal }: { onOpenModal: (type: "brochure" | "register" | "callback") => void }) {
  return (
    <section id="home" className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1449824913935-59a10b8d2000?q=80&w=2000&auto=format&fit=crop" 
          alt="Azure Residences Hero" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div className="container relative z-10 px-4 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center"
        >
          {/* Azure Logo Placeholder in Hero */}
          <div className="mb-8">
             <div className="flex flex-col items-center">
                <svg className="w-24 h-24 text-gold mb-2" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M50 10L90 80H10L50 10Z" stroke="currentColor" strokeWidth="2" />
                  <path d="M50 30L75 70H25L50 30Z" stroke="currentColor" strokeWidth="2" />
                </svg>
                <h2 className="text-4xl md:text-6xl font-serif tracking-[0.3em] uppercase">AZURE</h2>
                <div className="w-full h-[1px] bg-gold my-2" />
                <p className="text-lg tracking-[0.4em] uppercase">RESIDENCES</p>
                <p className="text-sm tracking-[0.2em] mt-1">—VERSOVA—</p>
             </div>
          </div>

          <div className="mt-12 space-y-4">
            <h3 className="text-5xl md:text-7xl font-serif tracking-widest">2 & 3 BHK</h3>
            <p className="text-lg md:text-xl tracking-[0.2em] uppercase font-light">DUPLEX & PENTHOUSE RESIDENCES</p>
          </div>

          <div className="mt-16">
            <h4 className="text-xl md:text-2xl tracking-[0.3em] uppercase font-medium">WHERE VISION MEETS REALITY</h4>
          </div>

          <div className="mt-12">
            <Button 
              onClick={() => onOpenModal("brochure")}
              className="min-w-[280px] h-12 bg-[#b3906e] hover:bg-[#a08060] text-white text-xs tracking-[0.2em] uppercase rounded-none transition-all"
            >
              DOWNLOAD BROCHURE
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Floating Vertical Buttons */}
      <div className="fixed right-0 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-1">
        <button 
          onClick={() => onOpenModal("register")}
          className="bg-white text-black py-6 px-3 [writing-mode:vertical-lr] rotate-180 text-xs font-bold tracking-widest uppercase border border-gray-200 hover:bg-gray-50 transition-colors"
        >
          GET QUOTE
        </button>
        <button 
          onClick={() => onOpenModal("register")}
          className="bg-white text-black py-8 px-3 [writing-mode:vertical-lr] rotate-180 text-xs font-bold tracking-widest uppercase border border-gray-200 hover:bg-gray-50 transition-colors"
        >
          QUICK ENQUIRY
        </button>
      </div>
    </section>
  );
}

function Navbar({ onOpenModal }: { onOpenModal: (type: "register" | "callback") => void }) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Overview", to: "overview" },
    { name: "About Us", to: "about" },
    { name: "Amenities", to: "amenities" },
    { name: "Gallery", to: "highlights" },
    { name: "Location", to: "location" },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-[#111111]/95 py-3" : "bg-black/20 py-6"}`}>
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div className="flex items-center gap-16">
          <ScrollLink to="home" smooth={true} duration={800} className="cursor-pointer">
            <img src={logoImg} alt="ALPHITE" className="h-14 w-auto" />
          </ScrollLink>
          
          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <ScrollLink
                key={link.name}
                to={link.to}
                smooth={true}
                duration={800}
                spy={true}
                offset={-100}
                activeClass="text-gold"
                className="text-[11px] font-medium uppercase tracking-[0.2em] cursor-pointer text-white hover:text-gold transition-colors"
              >
                {link.name}
              </ScrollLink>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-end gap-2">
          <Button 
            onClick={() => onOpenModal("register")}
            className="bg-[#b3906e] hover:bg-[#a08060] text-white text-[10px] h-8 px-6 tracking-[0.2em] uppercase rounded-none rounded-b-lg"
          >
            PRE REGISTER
          </Button>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-white">
              <Phone className="w-4 h-4 text-white" />
              <span className="text-lg font-bold tracking-wider">+91 000 0000000</span>
            </div>
            <div className="w-8 h-8 bg-black/40 flex items-center justify-center cursor-pointer hover:bg-black/60 transition-colors">
              <Search className="w-4 h-4 text-white" />
            </div>
          </div>
          <button 
            onClick={() => onOpenModal("callback")}
            className="bg-[#b3906e]/80 hover:bg-[#b3906e] text-white text-[9px] px-4 py-1 tracking-[0.15em] uppercase transition-colors"
          >
            A INSTANT CALL BACK
          </button>
        </div>
      </div>
    </nav>
  );
}

function CTASection({ onOpenModal }: { onOpenModal: (type: "register") => void }) {
  return (
    <section className="py-24 bg-azure relative overflow-hidden text-center">
      <div className="container relative z-10 px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-serif text-white tracking-widest uppercase mb-12">
            CLAIM YOUR PRIVATE HAVEN
          </h2>
          <Button 
            onClick={() => onOpenModal("register")}
            className="bg-gold hover:bg-gold-dark text-white px-12 py-7 text-sm tracking-[0.3em] uppercase rounded-none transition-all duration-300"
          >
            REGISTER NOW
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

function Overview() {
  return (
    <section id="overview" className="relative py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start mb-24 gap-12">
          <div className="md:w-1/3">
            <h2 className="text-3xl md:text-4xl font-serif text-[#b3906e] leading-tight">
              A Masterpiece of <br /> Luxury in Versova
            </h2>
          </div>
          <div className="md:w-2/3">
            <p className="text-gray-600 text-lg font-light leading-relaxed max-w-2xl">
              Azure Residences redefines contemporary living with a seamless blend of modern design, coastal serenity, and sustainable luxury. Nestled in Versova, this architectural marvel offers an elite lifestyle, unmatched connectivity, and world-class amenities.
            </p>
          </div>
        </div>

        <div className="flex justify-center mb-32">
          <button className="bg-[#2a2a2a] text-[#b3906e] px-10 py-3 text-xs tracking-[0.3em] uppercase font-medium hover:bg-black transition-colors">
            CLAIM YOUR PRIVATE HAVEN
          </button>
        </div>

        <div className="flex flex-col md:flex-row gap-12 relative">
          <div className="md:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h3 className="text-3xl font-serif text-[#b3906e] mb-8 tracking-wide">Crafting Timeless Legacies</h3>
              <p className="text-gray-600 text-sm font-light leading-relaxed mb-12">
                Founded by Devraj Sheth, Alphite Group is a pioneering real estate developer with a legacy of excellence, innovation, and sustainability. With landmark projects redefining Mumbai's skyline, Alphite blends contemporary architecture with cutting-edge development strategies to create iconic luxury spaces.
              </p>

              <div className="flex flex-wrap gap-8">
                <div className="flex-1 min-w-[120px]">
                  <h4 className="text-[#b3906e] font-medium mb-3">Vision:</h4>
                  <p className="text-gray-600 text-xs font-light leading-relaxed">Shaping the future of luxury living.</p>
                </div>
                <div className="w-[1px] h-20 bg-black hidden md:block"></div>
                <div className="flex-1 min-w-[120px]">
                  <h4 className="text-[#b3906e] font-medium mb-3">Mission:</h4>
                  <p className="text-gray-600 text-xs font-light leading-relaxed">Delivering excellence through sustainable innovation</p>
                </div>
                <div className="w-[1px] h-20 bg-black hidden md:block"></div>
                <div className="flex-1 min-w-[120px]">
                  <h4 className="text-[#b3906e] font-medium mb-3">Values:</h4>
                  <p className="text-gray-600 text-xs font-light leading-relaxed">Transparency, Quality, Sustainability</p>
                </div>
              </div>
            </motion.div>
          </div>
          
          <div className="md:w-1/2 flex justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="relative w-full max-w-md"
            >
              <img 
                src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1000&auto=format&fit=crop" 
                alt="Azure Building" 
                className="w-full h-auto object-cover shadow-2xl"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutDeveloper() {
  return null; // Combined with Overview for the 2nd page design
}

function Highlights() {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const highlights = [
    { 
      title: "PRIME VERSOVA LOCATION:", 
      desc: "Enjoy the best of city life with coastal tranquility", 
      img: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1000&auto=format&fit=crop" 
    },
    { 
      title: "ARCHITECTURAL EXCELLENCE", 
      desc: "Inspired by nature, designed for timeless grandeur", 
      img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1000&auto=format&fit=crop" 
    },
    { 
      title: "LUXURY INTERIORS", 
      desc: "Exquisite details crafted for the modern elite", 
      img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1000&auto=format&fit=crop" 
    },
    { 
      title: "PANORAMIC VIEWS", 
      desc: "Stunning vistas of the Arabian Sea and city skyline", 
      img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1000&auto=format&fit=crop" 
    },
  ];

  React.useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % Math.ceil(highlights.length / 2));
    }, 5000);
    return () => clearInterval(timer);
  }, [highlights.length]);

  const visibleItems = highlights.slice(activeIndex * 2, activeIndex * 2 + 2);

  return (
    <section id="highlights" className="py-32 bg-white relative">
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <div className="w-full h-full border-[100px] border-[#b3906e] rounded-full scale-150 -translate-y-1/2" />
      </div>

      <div className="container px-4 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-[#b3906e] text-sm tracking-[0.5em] uppercase mb-4">PROJECT HIGHLIGHTS</h2>
          <h3 className="text-4xl md:text-5xl font-serif text-[#2a2a2a] tracking-[0.2em] uppercase">EPICURE OF EXPERIENCE</h3>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div 
              key={activeIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.8 }}
              className="grid md:grid-cols-2 gap-8 w-full col-span-2"
            >
              {visibleItems.map((item, idx) => (
                <div key={idx} className="group">
                  <div className={`relative h-[500px] overflow-hidden ${activeIndex === 0 && idx === 0 ? 'rounded-tr-[100px]' : ''}`}>
                    <img 
                      src={item.img} 
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    />
                  </div>
                  <div className="bg-[#1a1a1a] p-8 text-white">
                    <h4 className="text-sm font-medium tracking-[0.2em] uppercase mb-2 text-[#b3906e]">{item.title}</h4>
                    <p className="text-sm font-light tracking-wide text-gray-400">{item.desc}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex justify-center gap-3 mt-12">
          {Array.from({ length: Math.ceil(highlights.length / 2) }).map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`w-3 h-3 rounded-full transition-colors ${
                activeIndex === idx ? 'bg-[#b3906e]' : 'bg-[#2a2a2a]'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Amenities() {
  const amenities = [
    { title: "Edge Pool", icon: Waves, img: "https://images.unsplash.com/photo-1572331165267-854da2b00ca1?q=80&w=800&auto=format&fit=crop" },
    { title: "Gym", icon: Dumbbell, img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop" },
    { title: "Yoga Deck", icon: Flower2, img: "https://images.unsplash.com/photo-1544367563-12123d8966cd?q=80&w=800&auto=format&fit=crop" },
  ];

  return (
    <section id="amenities" className="py-32 bg-stone-50">
      <div className="container px-4">
        <SectionHeading title="PREMIUM AMENITIES OF AZURE RESIDENCES" subtitle="Luxury Living" />
        <div className="grid md:grid-cols-3 gap-8">
          {amenities.map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="group cursor-pointer"
            >
              <div className="h-[400px] overflow-hidden mb-6">
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <h3 className="text-xl font-serif text-azure uppercase tracking-widest text-center">{item.title}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Location() {
  return (
    <section id="location" className="py-32 bg-background">
      <div className="container px-4">
        <SectionHeading title="Location & Connectivity" subtitle="Prime Versova" />
        
        <div className="grid md:grid-cols-3 gap-12 mb-20">
          {[
            { title: "Education", icon: GraduationCap, items: ["Oberoi International School", "Ryan Global School", "Podar International School"] },
            { title: "Entertainment & Leisure", icon: Popcorn, items: ["Infiniti Mall", "PVR Icon", "Versova Beach"] },
            { title: "Healthcare", icon: Stethoscope, items: ["Kokilaben Hospital", "Nanavati Hospital", "Criticare Hospital"] },
          ].map((cat, i) => (
            <div key={i} className="text-center p-8 border border-gray-100 bg-gray-50">
              <cat.icon className="w-10 h-10 text-gold mx-auto mb-6" />
              <h4 className="text-xl font-serif text-azure mb-6 tracking-widest uppercase">{cat.title}</h4>
              <ul className="text-sm text-gray-500 space-y-3 font-light">
                {cat.items.map(it => <li key={it}>{it}</li>)}
              </ul>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button variant="outline" className="border-gold text-gold hover:bg-gold hover:text-white px-12 py-7 rounded-none uppercase tracking-[0.3em] text-sm">
            VIEW LOCATION
          </Button>
        </div>
      </div>
    </section>
  );
}

function Residences() {
  return (
    <section id="residences" className="py-32 bg-stone-50">
      <div className="container px-4">
        <SectionHeading title="RESIDENCES DESIGNED FOR YOU" subtitle="Signature Living" />
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-gray-600 text-lg font-light leading-relaxed">
            Every residence at Azure is a masterpiece of space and light. Our 2 & 3 BHK Duplex and Penthouse residences are designed to offer the ultimate in privacy and sophistication, with expansive views and premium finishes throughout.
          </p>
        </div>
      </div>
    </section>
  );
}

function Investment() {
  return (
    <section className="py-32 bg-background">
      <div className="container px-4 text-center">
        <SectionHeading title="INVEST IN VERSOVA’S FUTURE" subtitle="Exclusive Opportunity" />
        <div className="max-w-3xl mx-auto">
          <p className="text-gray-600 text-lg font-light leading-relaxed mb-12">
            Versova continues to be one of Mumbai's most desirable residential locations. With its blend of coastal charm and urban connectivity, an investment in Azure Residences is an investment in a lifestyle that only appreciates over time.
          </p>
          <div className="h-[400px] bg-gray-100 mb-8 overflow-hidden">
             <img src="https://images.unsplash.com/photo-1582407947304-fd86f028f716?q=80&w=1200&auto=format&fit=crop" className="w-full h-full object-cover" alt="Investment" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-azure text-white py-20">
      <div className="container px-4 text-center">
        <div className="mb-12">
          <img src={logoImg} alt="ALPHITE" className="h-16 w-auto mx-auto mb-4" />
          <div className="w-20 h-[1px] bg-gold mx-auto" />
        </div>
        
        <p className="text-[10px] text-white/40 max-w-4xl mx-auto leading-relaxed uppercase tracking-widest mb-12">
          Disclaimer: The images shown are artist's impressions and for representation purposes only. The actual project details, specifications and amenities shall be as per the agreement for sale. RERA registration details available on the official website.
        </p>

        <div className="flex justify-center gap-8 text-[10px] uppercase tracking-[0.2em] text-white/60">
          <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-gold transition-colors">Terms & Conditions</a>
          <a href="#" className="hover:text-gold transition-colors">Cookie Policy</a>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  const [modalType, setModalType] = useState<"brochure" | "register" | "callback" | null>(null);

  return (
    <div className="min-h-screen bg-background selection:bg-gold/30 selection:text-white">
      <Navbar onOpenModal={(type) => setModalType(type)} />
      
      <main>
        <Hero onOpenModal={(type) => setModalType(type)} />
        <Overview />
        <Highlights />
        <Amenities />
        <Location />
        <Residences />
        <Investment />
        <CTASection onOpenModal={(type) => setModalType(type)} />
      </main>

      <Footer />

      <InquiryModal 
        isOpen={!!modalType} 
        onClose={() => setModalType(null)} 
        type={modalType || "register"} 
      />
    </div>
  );
}

function CheckCircle2(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  );
}
