/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { 
  ChevronRight, 
  Menu, 
  X, 
  Instagram, 
  Twitter, 
  Facebook, 
  Youtube,
  ArrowRight,
  Gauge,
  Zap,
  Shield,
  Trophy
} from 'lucide-react';

const FERRARI_RED = "#EF3340";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-black/90 backdrop-blur-md py-4' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2"
        >
          <div className="w-10 h-14 bg-yellow-400 flex items-center justify-center rounded-sm overflow-hidden">
             {/* Simple representation of the Prancing Horse logo */}
             <span className="text-black font-black text-xl italic">F</span>
          </div>
          <span className="text-white font-bold tracking-[0.3em] text-xl uppercase">Ferrari</span>
        </motion.div>

        <div className="hidden md:flex gap-10">
          {['Models', 'Racing', 'Experience', 'History'].map((item, i) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase()}`}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="text-white/70 hover:text-white text-xs font-semibold uppercase tracking-widest transition-colors"
            >
              {item}
            </motion.a>
          ))}
        </div>

        <div className="flex items-center gap-6">
          <button className="hidden md:block bg-white text-black px-6 py-2 text-xs font-bold uppercase tracking-widest hover:bg-[#EF3340] hover:text-white transition-all">
            Configure
          </button>
          <button onClick={() => setIsOpen(!isOpen)} className="text-white">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: '100vh' }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed inset-0 bg-black z-40 flex flex-col items-center justify-center gap-8"
          >
            {['Models', 'Racing', 'Experience', 'History', 'Store', 'Collectors'].map((item) => (
              <motion.a
                key={item}
                href="#"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-4xl font-light text-white hover:text-[#EF3340] transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {item}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative h-screen w-full overflow-hidden bg-black">
      <motion.div 
        initial={{ scale: 1.2, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.6 }}
        transition={{ duration: 2, ease: "easeOut" }}
        style={{ y: y1, opacity }}
        className="absolute inset-0 z-0"
      >
        <img 
          src="https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&q=80&w=2000" 
          alt="Ferrari SF90 Stradale" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/50" />
      </motion.div>

      <div className="relative z-10 h-full flex flex-col justify-center px-6 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.span 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 }}
            className="text-[#EF3340] font-bold tracking-[0.5em] uppercase text-sm mb-4 block"
          >
            Pure Emotion
          </motion.span>
          <h1 className="text-6xl md:text-9xl font-black text-white leading-tight uppercase tracking-tighter italic">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="block"
            >
              Beyond
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
              className="text-transparent border-text block"
            >
              Excellence
            </motion.span>
          </h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ delay: 1.5 }}
            className="text-white max-w-xl mt-8 text-lg font-light leading-relaxed"
          >
            Experience the pinnacle of Italian automotive engineering. Where every curve is a masterpiece and every engine note a symphony.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.8 }}
            className="mt-12 flex flex-wrap gap-6"
          >
            <button className="bg-[#EF3340] text-white px-10 py-4 font-bold uppercase tracking-widest flex items-center gap-3 hover:bg-white hover:text-black transition-all group">
              Explore Models <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="border border-white/30 text-white px-10 py-4 font-bold uppercase tracking-widest hover:bg-white/10 transition-all">
              The Heritage
            </button>
          </motion.div>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-white/40 text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-px h-12 bg-gradient-to-b from-white/40 to-transparent" 
        />
      </motion.div>
    </section>
  );
};

const Stats = () => {
  const stats = [
    { icon: <Gauge size={32} />, label: "Top Speed", value: "340 km/h" },
    { icon: <Zap size={32} />, label: "0-100 km/h", value: "2.5s" },
    { icon: <Trophy size={32} />, label: "F1 Titles", value: "16" },
    { icon: <Shield size={32} />, label: "Warranty", value: "7 Years" },
  ];

  return (
    <section className="bg-black py-24 border-y border-white/10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12">
        {stats.map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            viewport={{ once: true }}
            className="flex flex-col items-center text-center"
          >
            <div className="text-[#EF3340] mb-4">{stat.icon}</div>
            <span className="text-white/40 text-[10px] uppercase tracking-widest mb-2">{stat.label}</span>
            <span className="text-white text-2xl font-bold tracking-tight italic">{stat.value}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

interface ModelCardProps {
  key?: React.Key;
  name: string;
  type: string;
  image: string;
  delay: number;
}

const ThreeSixtyModal = ({ isOpen, onClose, carName, image }: { isOpen: boolean, onClose: () => void, carName: string, image: string }) => {
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const constraintsRef = React.useRef(null);

  // Reset state when modal opens/closes
  useEffect(() => {
    if (!isOpen) {
      setZoom(1);
      setRotation(0);
    }
  }, [isOpen]);

  const handleWheel = (e: React.WheelEvent) => {
    setZoom(prev => Math.min(Math.max(prev - e.deltaY * 0.001, 1), 3));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-xl p-4 md:p-10"
        >
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={onClose}
            className="absolute top-10 right-10 text-white/50 hover:text-white transition-colors z-[110]"
          >
            <X size={40} strokeWidth={1} />
          </motion.button>

          <div className="absolute top-10 left-10 z-[110]">
            <span className="text-[#EF3340] font-bold tracking-[0.5em] uppercase text-xs mb-2 block">Interactive 360°</span>
            <h2 className="text-4xl font-black uppercase italic tracking-tighter text-white">{carName}</h2>
          </div>

          <div 
            ref={constraintsRef}
            className="relative w-full h-full flex items-center justify-center overflow-hidden cursor-grab active:cursor-grabbing"
            onWheel={handleWheel}
          >
            <motion.div
              drag
              dragConstraints={constraintsRef}
              dragElastic={0.1}
              onDragStart={() => setIsDragging(true)}
              onDragEnd={() => setIsDragging(false)}
              onDrag={(e, info) => {
                // Simulate rotation by horizontal drag
                setRotation(prev => prev + info.delta.x * 0.5);
              }}
              style={{ 
                scale: zoom,
                rotateY: rotation,
                perspective: 1000,
                transformStyle: "preserve-3d"
              }}
              className="relative w-full max-w-6xl aspect-video"
            >
              <img 
                src={image} 
                alt={carName} 
                className="w-full h-full object-contain drop-shadow-[0_50px_100px_rgba(239,51,64,0.2)] select-none pointer-events-none"
                referrerPolicy="no-referrer"
              />
              
              {/* 3D Lighting Overlays */}
              <motion.div 
                style={{ opacity: Math.abs(Math.sin(rotation * Math.PI / 180)) * 0.3 }}
                className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40 pointer-events-none"
              />
            </motion.div>
          </div>

          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-6 z-[110] w-full max-w-md px-6">
            <div className="flex items-center gap-10 w-full">
              <div className="flex-1 h-px bg-white/10 relative">
                <motion.div 
                  className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-[#EF3340] rounded-full shadow-[0_0_15px_#EF3340]"
                  style={{ left: `${((rotation % 360 + 360) % 360) / 3.6}%` }}
                />
              </div>
              <span className="text-white/40 text-[10px] uppercase tracking-widest whitespace-nowrap">Rotate to Explore</span>
            </div>
            
            <div className="flex gap-4">
              <button 
                onClick={() => setZoom(prev => Math.max(prev - 0.5, 1))}
                className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all"
              >
                -
              </button>
              <button 
                onClick={() => setZoom(prev => Math.min(prev + 0.5, 3))}
                className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all"
              >
                +
              </button>
            </div>
          </div>

          {/* Background Decoration */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-20">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] border border-white/5 rounded-full" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-white/5 rounded-full" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const ModelCard = React.memo(({ name, type, image, delay, onOpen360 }: ModelCardProps & { onOpen360: (name: string, img: string) => void }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay }}
    viewport={{ once: true }}
    className="group relative aspect-[4/5] overflow-hidden bg-zinc-900 cursor-pointer"
  >
    <img 
      src={image} 
      alt={name} 
      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-80 group-hover:opacity-100"
      referrerPolicy="no-referrer"
      loading="lazy"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
    
    <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
      <button 
        onClick={(e) => {
          e.stopPropagation();
          onOpen360(name, image);
        }}
        className="bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full text-white hover:bg-[#EF3340] hover:border-[#EF3340] transition-all flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest"
      >
        <Zap size={14} /> 360° View
      </button>
    </div>

    <div className="absolute bottom-0 left-0 p-8 w-full">
      <span className="text-[#EF3340] text-[10px] font-bold uppercase tracking-[0.3em] mb-2 block">{type}</span>
      <h3 className="text-white text-3xl font-black uppercase italic tracking-tighter">{name}</h3>
      <div className="h-px w-0 group-hover:w-full bg-[#EF3340] transition-all duration-500 mt-4" />
      <div className="mt-4 flex items-center gap-2 text-white/0 group-hover:text-white/100 transition-all duration-500 text-xs font-bold uppercase tracking-widest">
        Discover More <ChevronRight size={14} />
      </div>
    </div>
  </motion.div>
));

const Models = () => {
  const [selected360, setSelected360] = useState<{ name: string, img: string } | null>(null);

  const models = [
    { name: "SF90 Stradale", type: "Hybrid Supercar", image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=1000" },
    { name: "296 GTB", type: "V6 Hybrid", image: "https://images.unsplash.com/photo-1514316454349-750a7fd3da3a?auto=format&fit=crop&q=80&w=1000" },
    { name: "Purosangue", type: "V12 Active", image: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=1000" },
    { name: "Roma Spider", type: "V8 Grand Tourer", image: "https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&q=80&w=1000" },
  ];

  return (
    <section id="models" className="bg-black py-32 px-6">
      <ThreeSixtyModal 
        isOpen={!!selected360} 
        onClose={() => setSelected360(null)} 
        carName={selected360?.name || ""} 
        image={selected360?.img || ""} 
      />
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div>
            <span className="text-[#EF3340] font-bold tracking-[0.5em] uppercase text-xs mb-4 block">Current Range</span>
            <h2 className="text-5xl md:text-7xl font-black text-white uppercase italic tracking-tighter">The Lineup</h2>
          </div>
          <p className="text-white/40 max-w-sm text-sm leading-relaxed">
            Our models represent the perfect fusion of technological innovation, performance, and Italian style.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {models.map((model, i) => (
            <ModelCard 
              key={i} 
              name={model.name} 
              type={model.type} 
              image={model.image} 
              delay={i * 0.1} 
              onOpen360={(name, img) => setSelected360({ name, img })}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const Racing = () => {
  return (
    <section id="racing" className="relative min-h-screen flex items-center overflow-hidden bg-black">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1541447271487-09612b3f49f7?auto=format&fit=crop&q=80&w=2000" 
          alt="F1 Racing" 
          className="w-full h-full object-cover opacity-40 grayscale hover:grayscale-0 transition-all duration-1000"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full py-32">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-2xl"
        >
          <span className="text-[#EF3340] font-bold tracking-[0.5em] uppercase text-xs mb-4 block">Scuderia Ferrari</span>
          <h2 className="text-6xl md:text-8xl font-black text-white uppercase italic tracking-tighter leading-none mb-8">
            The Soul <br /> of Racing
          </h2>
          <p className="text-white/60 text-lg font-light leading-relaxed mb-10">
            Since 1929, racing has been our heartbeat. The most successful team in Formula 1 history, driven by a passion that knows no limits.
          </p>
          <button className="group flex items-center gap-4 text-white font-bold uppercase tracking-widest text-sm">
            <span className="w-12 h-px bg-[#EF3340] group-hover:w-20 transition-all duration-500" />
            Explore Scuderia
          </button>
        </motion.div>
      </div>

      <div className="absolute top-0 right-0 h-full w-1/3 hidden lg:flex flex-col justify-center gap-12 px-12 border-l border-white/10 backdrop-blur-sm bg-white/5">
        {[
          { label: "Constructors Titles", value: "16" },
          { label: "Drivers Titles", value: "15" },
          { label: "Race Victories", value: "243" },
        ].map((stat, i) => (
          <div key={i}>
            <span className="text-white/40 text-[10px] uppercase tracking-widest block mb-2">{stat.label}</span>
            <span className="text-white text-5xl font-black italic tracking-tighter">{stat.value}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-zinc-950 pt-32 pb-12 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-8 h-12 bg-yellow-400 flex items-center justify-center rounded-sm">
                <span className="text-black font-black italic">F</span>
              </div>
              <span className="text-white font-bold tracking-[0.3em] uppercase">Ferrari</span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed mb-8">
              Ferrari S.p.A. - A company under Italian law, having its registered office at Via Emilia Est No. 1163, Modena, Italy.
            </p>
            <div className="flex gap-4">
              {[Instagram, Twitter, Facebook, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="text-white/40 hover:text-[#EF3340] transition-colors">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-8">The World</h4>
            <ul className="flex flex-col gap-4">
              {['Racing', 'Sports Cars', 'Collections', 'History', 'Museums'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-white/40 hover:text-white text-sm transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-8">Corporate</h4>
            <ul className="flex flex-col gap-4">
              {['Investors', 'Careers', 'Sustainability', 'Media Centre', 'Ethics'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-white/40 hover:text-white text-sm transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-8">Newsletter</h4>
            <p className="text-white/40 text-sm mb-6">Stay updated with the latest from Maranello.</p>
            <div className="flex border-b border-white/20 pb-2">
              <input 
                type="email" 
                placeholder="Your Email" 
                className="bg-transparent text-white text-sm w-full outline-none placeholder:text-white/20"
              />
              <button className="text-white hover:text-[#EF3340] transition-colors">
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-white/5 gap-6">
          <span className="text-white/20 text-[10px] uppercase tracking-widest">
            © 2026 Ferrari S.p.A. All rights reserved.
          </span>
          <div className="flex gap-8">
            {['Privacy Policy', 'Cookie Policy', 'Legal', 'Contacts'].map((item) => (
              <a key={item} href="#" className="text-white/20 hover:text-white text-[10px] uppercase tracking-widest transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };
    
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'BUTTON' || target.tagName === 'A' || target.closest('.cursor-pointer')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 w-6 h-6 bg-[#EF3340] rounded-full pointer-events-none z-[9999] mix-blend-difference hidden md:block"
      animate={{
        x: position.x - 12,
        y: position.y - 12,
        scale: isHovering ? 2.5 : 1,
        opacity: 1
      }}
      transition={{ type: 'spring', damping: 25, stiffness: 250, mass: 0.5 }}
    />
  );
};

const ScrollExperience = () => {
  const targetRef = React.useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"]
  });

  const x = useTransform(scrollYProgress, [0, 1], ["-120%", "220%"]);
  const rotateY = useTransform(scrollYProgress, [0, 0.5, 1], [45, 0, -45]);
  const rotateZ = useTransform(scrollYProgress, [0, 0.5, 1], [-10, 0, 10]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.7, 1.3, 0.7]);
  const blur = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], ["blur(15px)", "blur(0px)", "blur(0px)", "blur(15px)"]);

  return (
    <section ref={targetRef} className="relative h-[300vh] bg-black overflow-hidden">
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden perspective-1000">
        {/* Dynamic Background Text */}
        <motion.div 
          style={{ x: useTransform(scrollYProgress, [0, 1], ["20%", "-20%"]) }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5"
        >
          <h2 className="text-[30vw] font-black italic uppercase tracking-tighter whitespace-nowrap">
            Maranello • Modena • Scuderia
          </h2>
        </motion.div>

        {/* Speed Lines */}
        <div className="absolute inset-0 opacity-30">
          {[...Array(30)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute h-[2px] bg-gradient-to-r from-transparent via-white to-transparent"
              style={{
                width: Math.random() * 400 + 200,
                left: "-50%",
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                x: ["0vw", "200vw"],
              }}
              transition={{
                duration: Math.random() * 0.4 + 0.1,
                repeat: Infinity,
                ease: "linear",
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        <motion.div
          style={{ 
            x, 
            rotateY, 
            rotateZ,
            scale, 
            filter: blur,
            transformStyle: "preserve-3d"
          }}
          className="relative z-10 w-full max-w-5xl px-6"
        >
          <img 
            src="https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&q=80&w=1200" 
            alt="Ferrari Speeding" 
            className="w-full h-auto object-contain drop-shadow-[0_40px_100px_rgba(239,51,64,0.4)]"
            referrerPolicy="no-referrer"
          />
          
          {/* Engine Glow Effect */}
          <motion.div 
            animate={{ opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 0.1, repeat: Infinity }}
            className="absolute top-1/2 right-0 w-32 h-32 bg-[#EF3340] blur-[80px] rounded-full -translate-y-1/2"
          />
        </motion.div>

        <div className="absolute inset-0 flex flex-col justify-between py-32 px-6 max-w-7xl mx-auto pointer-events-none">
          <motion.div
            style={{ 
              opacity: useTransform(scrollYProgress, [0.1, 0.2, 0.3], [0, 1, 0]),
              y: useTransform(scrollYProgress, [0.1, 0.2, 0.3], [50, 0, -50])
            }}
            className="max-w-md"
          >
            <span className="text-[#EF3340] font-bold tracking-[0.5em] uppercase text-xs mb-4 block">Aerodynamics</span>
            <h2 className="text-6xl font-black uppercase italic tracking-tighter leading-none">Sculpted <br /> by the Wind</h2>
          </motion.div>
          
          <motion.div
            style={{ 
              opacity: useTransform(scrollYProgress, [0.4, 0.5, 0.6], [0, 1, 0]),
              scale: useTransform(scrollYProgress, [0.4, 0.5, 0.6], [0.8, 1, 1.2])
            }}
            className="text-center"
          >
            <h2 className="text-9xl font-black uppercase italic tracking-tighter text-white/20">V12 Heart</h2>
          </motion.div>

          <motion.div
            style={{ 
              opacity: useTransform(scrollYProgress, [0.7, 0.8, 0.9], [0, 1, 0]),
              y: useTransform(scrollYProgress, [0.7, 0.8, 0.9], [50, 0, -50])
            }}
            className="max-w-md ml-auto text-right"
          >
            <span className="text-[#EF3340] font-bold tracking-[0.5em] uppercase text-xs mb-4 block">Performance</span>
            <h2 className="text-6xl font-black uppercase italic tracking-tighter leading-none">Unrivaled <br /> Power</h2>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default function App() {
  return (
    <div className="bg-black text-white selection:bg-[#EF3340] selection:text-white font-sans overflow-x-hidden">
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <ScrollExperience />
        <Models />
        <Racing />
        
        {/* Experience Section */}
        <section id="experience" className="bg-zinc-900 py-32 px-6">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
              className="relative aspect-video lg:aspect-square overflow-hidden"
            >
              <img 
                src="https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&q=80&w=1000" 
                alt="Ferrari Interior" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 border-[20px] border-black/20" />
            </motion.div>
            
            <div>
              <span className="text-[#EF3340] font-bold tracking-[0.5em] uppercase text-xs mb-4 block">Craftsmanship</span>
              <h2 className="text-5xl md:text-7xl font-black text-white uppercase italic tracking-tighter mb-8">Tailor Made</h2>
              <p className="text-white/60 text-lg font-light leading-relaxed mb-10">
                Every Ferrari is a unique expression of its owner. Our Tailor Made program offers an unprecedented level of customization, from the finest leathers to experimental materials.
              </p>
              <div className="space-y-6">
                {[
                  "Exclusive Materials",
                  "Personalized Design Consultations",
                  "Maranello Atelier Experience"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-2 h-2 bg-[#EF3340] rounded-full" />
                    <span className="text-white/80 font-medium tracking-wide">{item}</span>
                  </div>
                ))}
              </div>
              <button className="mt-12 bg-white text-black px-10 py-4 font-bold uppercase tracking-widest hover:bg-[#EF3340] hover:text-white transition-all">
                Start Your Journey
              </button>
            </div>
          </div>
        </section>

        {/* Heritage Section */}
        <section id="history" className="bg-black py-32 px-6 relative overflow-hidden">
          <div className="max-w-7xl mx-auto text-center relative z-10">
            <span className="text-[#EF3340] font-bold tracking-[0.5em] uppercase text-xs mb-4 block">Since 1947</span>
            <h2 className="text-6xl md:text-9xl font-black text-white uppercase italic tracking-tighter mb-12 opacity-10 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full select-none">
              Legacy of Speed
            </h2>
            <div className="max-w-3xl mx-auto">
              <p className="text-white/80 text-2xl font-light leading-relaxed italic">
                "I have never considered myself a manufacturer or a businessman. I am a dreamer."
              </p>
              <span className="text-white/40 block mt-6 uppercase tracking-[0.3em] text-sm">— Enzo Ferrari</span>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      
      <style>{`
        .border-text {
          -webkit-text-stroke: 1px rgba(255, 255, 255, 0.3);
        }
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;700;900&display=swap');
        body {
          font-family: 'Inter', sans-serif;
        }
      `}</style>
    </div>
  );
}
