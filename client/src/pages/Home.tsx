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
import heroBgImg from "@assets/image_1767855522818.png";
import { InquiryModal } from "@/components/InquiryModal";
import { SectionHeading } from "@/components/SectionHeading";
import { Button } from "@/components/ui/button";

function Hero({ onOpenModal }: { onOpenModal: (type: "brochure" | "register" | "callback") => void }) {
  return (
    <section id="home" className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src={heroBgImg} 
          alt="Azure Residences Hero" 
          className="w-full h-full object-cover brightness-125 contrast-110"
          onError={(e) => {
            console.error("Hero image failed to load:", e.currentTarget.src);
            e.currentTarget.src = "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?q=80&w=2000&auto=format&fit=crop";
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-transparent opacity-50 pointer-events-none mix-blend-overlay" />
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
  const [activeIndex, setActiveIndex] = useState(0);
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

  useEffect(() => {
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
                  <div className={`relative h-[500px] overflow-hidden ${idx === 0 ? 'rounded-tl-[100px]' : 'rounded-tr-[100px]'}`}>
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
    { title: "Double-height grand entrance lobby", img: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?q=80&w=800&auto=format&fit=crop" },
    { title: "Expansive floor-to-ceiling windows", img: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=800&auto=format&fit=crop" },
    { title: "Flexible layouts for personalized living", img: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=800&auto=format&fit=crop" },
    { title: "DGE POOL", img: "https://images.unsplash.com/photo-1572331165267-854da2b00ca1?q=80&w=800&auto=format&fit=crop" },
    { title: "STATE-OF-THE-ART GYM", img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop" },
    { title: "YOGA DECK & ZEN GARDEN", img: "https://images.unsplash.com/photo-1545208393-216c7ad81015?q=80&w=800&auto=format&fit=crop" },
  ];

  return (
    <section id="amenities" className="py-32 bg-[#1a1a1a] text-white overflow-hidden">
      <div className="container px-4">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div className="order-2 lg:order-1 grid grid-cols-2 gap-6 relative">
            <div className="space-y-6">
              <div className="h-[300px] overflow-hidden rounded-tl-[100px]">
                <img 
                  src="https://images.unsplash.com/photo-1600607687644-c7171b42498f?q=80&w=600&auto=format&fit=crop" 
                  alt="Amenity 1" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="h-[200px] overflow-hidden rounded-bl-[100px]">
                <img 
                  src="https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=600&auto=format&fit=crop" 
                  alt="Amenity 2" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="space-y-6 pt-12">
              <div className="h-[200px] overflow-hidden rounded-tr-[100px]">
                <img 
                  src="https://images.unsplash.com/photo-1574362848149-11496d93a7c7?q=80&w=800&auto=format&fit=crop" 
                  alt="Amenity 3" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="h-[300px] overflow-hidden rounded-br-[100px]">
                <img 
                  src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=800&auto=format&fit=crop" 
                  alt="Amenity 4" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
          
          <div className="order-1 lg:order-2">
            <h2 className="text-[#b3906e] text-sm tracking-[0.5em] uppercase mb-8">PREMIUM AMENITIES</h2>
            <h3 className="text-4xl md:text-5xl font-serif tracking-[0.2em] uppercase mb-12 leading-tight">
              A WORLD OF<br />EXCLUSIVE<br />PRIVILEGES
            </h3>
            <div className="grid grid-cols-1 gap-6">
              {amenities.map((item, idx) => (
                <div key={idx} className="flex items-center gap-6 group cursor-pointer">
                  <div className="w-12 h-[1px] bg-[#b3906e] group-hover:w-20 transition-all duration-500" />
                  <p className="text-xs tracking-[0.3em] uppercase group-hover:text-[#b3906e] transition-colors">{item.title}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Location() {
  return (
    <section id="location" className="relative py-32 overflow-hidden min-h-[600px] flex items-center">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2000&auto=format&fit=crop" 
          alt="Location background" 
          className="w-full h-full object-cover"
          onError={(e) => {
            e.currentTarget.src = "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?q=80&w=2000&auto=format&fit=crop";
          }}
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="container relative z-10 px-4">
        <div className="flex flex-col md:flex-row justify-end">
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="md:w-1/2 bg-black/40 backdrop-blur-md p-12 border border-white/10 rounded-bl-[100px]"
          >
            <h2 className="text-[#b3906e] text-sm tracking-[0.5em] uppercase mb-8">LOCATION & CONNECTIVITY</h2>
            <p className="text-white text-lg font-light mb-12 leading-relaxed">
              Azure Residences offers unparalleled connectivity to Mumbai's key destinations:
            </p>

            <div className="space-y-8">
              {[
                { label: "Versova Metro Station : 450m (5-minute walk)", icon: Waves },
                { label: "Versova-Bandra Sea Link (VBSL) : Quick access for seamless travel", icon: Building },
                { label: "Western Express Highway : 15 minutes by car", icon: Car },
                { label: "Chhatrapati Shivaji Maharaj International Airport : 8 km (20 minutes by car)", icon: Popcorn },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-6">
                  <div className="w-10 h-10 flex items-center justify-center text-white">
                    <item.icon className="w-6 h-6 stroke-[1.5]" />
                  </div>
                  <p className="text-gray-200 text-sm font-light tracking-wide">{item.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-12">
              <Button className="bg-[#2a2a2a] text-[#b3906e] px-12 py-6 text-xs tracking-[0.3em] uppercase rounded-none hover:bg-black transition-all">
                VIEW LOCATION
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Residences() {
  return (
    <section id="residences" className="py-32 bg-white">
      <div className="container px-4">
        <div className="grid md:grid-cols-3 gap-12 mb-20">
          {[
            { title: "EDUCATION:", items: ["Jamnabai Narsee School", "3.5 km (10 min by car)", "Vibgyor High School", "4 km (12 min by car)"] },
            { title: "HEALTHCARE:", items: ["Kokilaben Dhirubhai Ambani Hospital", "3 km (8 min by car)"] },
            { title: "ENTERTAINMENT & LEISURE:", items: ["Versova Beach", "1.8 km (5 min by car, 20 min walk)", "Infinity Mall", "3.2 km (10 min by car)", "Lokhandwala Market", "Minutes away"] },
          ].map((cat, idx) => (
            <div key={idx} className="border-l border-gray-200 pl-8">
              <h4 className="text-[#b3906e] text-sm tracking-[0.3em] font-medium mb-6 uppercase">{cat.title}</h4>
              <div className="space-y-4">
                {cat.items.map((item, i) => (
                  <p key={i} className={`text-sm tracking-wide ${i % 2 === 0 ? 'text-gray-900 font-medium' : 'text-gray-500 font-light mb-4'}`}>
                    {item}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mb-20">
          <h2 className="text-[#b3906e] text-sm tracking-[0.5em] uppercase mb-4">RESIDENCES</h2>
          <h3 className="text-4xl md:text-5xl font-serif text-[#2a2a2a] tracking-[0.2em] uppercase mb-12">DESIGNED FOR YOU</h3>
          <p className="text-gray-600 text-lg font-light leading-relaxed max-w-4xl mx-auto">
            Azure Residences offers 2 BHK, 3 BHK, Grand Residences, Duplex & Penthouses, thoughtfully crafted with luxury, comfort, and elegance.
          </p>
        </div>

        <div className="relative h-[600px] overflow-hidden rounded-tr-[150px]">
          <img 
            src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2000&auto=format&fit=crop" 
            alt="Residence interior" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        </div>
      </div>
    </section>
  );
}

function Investment() {
  return (
    <section id="investment" className="relative py-32">
      <div className="absolute top-0 left-0 w-full h-[300px] bg-gradient-to-b from-white to-transparent z-10" />
      
      <div className="container relative z-20 px-4 text-center mb-24">
        <div className="flex justify-center gap-3 mb-16">
          {[0, 1, 2, 3].map((_, i) => (
            <div key={i} className={`w-3 h-3 rounded-full ${i === 0 ? 'bg-[#b3906e]' : 'bg-[#2a2a2a]'}`} />
          ))}
        </div>
        
        <h2 className="text-[#b3906e] text-xl tracking-[0.5em] uppercase mb-12">INVEST IN VERSOVA'S FUTURE</h2>
        <p className="text-gray-600 text-lg font-light leading-relaxed max-w-4xl mx-auto mb-20">
          Versova is emerging as Mumbai's most promising real estate hub. With rising property values, high rental demand, and landmark connectivity projects, Azure Residences offers unmatched investment potential.
        </p>

        <div className="relative w-full h-[600px] rounded-bl-[150px] overflow-hidden shadow-2xl">
          <img 
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2000&auto=format&fit=crop" 
            alt="Beach background" 
            className="w-full h-full object-cover"
          />
          <a 
            href="https://wa.me/910000000000" 
            target="_blank" 
            rel="noopener noreferrer"
            className="absolute bottom-8 right-8 w-16 h-16 bg-[#25D366] rounded-full flex items-center justify-center text-white shadow-xl hover:scale-110 transition-transform z-30"
          >
            <svg viewBox="0 0 24 24" className="w-10 h-10 fill-current">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
          </a>
        </div>
      </div>

      <div className="container px-4 text-center mt-32">
        <p className="text-[10px] text-gray-500 max-w-5xl mx-auto leading-relaxed uppercase tracking-wider mb-8">
          Disclaimer: We are an authorised marketing partner for this project. Provided content is given by respective owners and this website and content is for information purpose only and it does not constitute any offer to avail for any services. Prices mentioned are subject to change without prior notice and properties mentioned are subject to availability. You can expect a call, SMS or emails on details registered with us.
        </p>
        <p className="text-[10px] text-gray-400 font-medium pb-12">
          © Copyright | Terms & Conditions | Privacy Policy | Cookies Policy
        </p>
      </div>
    </section>
  );
}

function Footer() {
  return null;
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
