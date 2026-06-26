"use client";

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Minus, ArrowRight } from 'lucide-react';

export default function Home() {
  // --- REFERENCJE I PARALLAX ---
  const heroRef = useRef(null);
  const { scrollYProgress: heroScroll } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(heroScroll, [0, 1], ["0%", "40%"]);
  const heroOpacity = useTransform(heroScroll, [0, 1], [1, 0]);

  const projectsRef = useRef(null);
  const { scrollYProgress: projectsScroll } = useScroll({ target: projectsRef, offset: ["start end", "end start"] });
  const imageY1 = useTransform(projectsScroll, [0, 1], ["-10%", "10%"]);
  const imageY2 = useTransform(projectsScroll, [0, 1], ["10%", "-10%"]);

  // --- ANIMACJE ---
  const cinematicEase = [0.16, 1, 0.3, 1];
  
  const fadeUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0, transition: { duration: 1.4, ease: cinematicEase } }
  };

  const staggerSlow = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  return (
    <div className="min-h-screen bg-zinc-50 font-sans text-zinc-950 selection:bg-zinc-900 selection:text-white overflow-x-hidden">
      
      {/* --- NAVBAR (Zaktualizowany: czarny, lekko przezroczysty z rozmyciem) --- */}
      <nav className="fixed w-full z-50 bg-zinc-950/80 backdrop-blur-md text-white transition-all duration-300">
        <div className="max-w-[90rem] mx-auto px-6 lg:px-12 h-24 flex items-center justify-between border-b border-white/10">
          <div className="text-xl font-bold tracking-[0.2em] uppercase">
            Solid<span className="font-light">Bud.</span>
          </div>
          <div className="hidden md:flex space-x-12 text-xs font-semibold tracking-[0.15em] uppercase">
            <a href="#kompetencje" className="hover:opacity-50 transition-opacity duration-500">Kompetencje</a>
            <a href="#projekty" className="hover:opacity-50 transition-opacity duration-500">Projekty</a>
            <a href="#kontakt" className="hover:opacity-50 transition-opacity duration-500">Kontakt</a>
          </div>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <section ref={heroRef} className="relative h-screen flex items-end pb-24 lg:pb-32 overflow-hidden bg-zinc-950">
        <motion.div 
          style={{ y: heroY, opacity: heroOpacity }}
          className="absolute inset-0 z-0"
        >
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop&grayscale=true')] bg-cover bg-center opacity-40 mix-blend-luminosity" />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
        </motion.div>
        
        <div className="max-w-[90rem] mx-auto px-6 lg:px-12 relative z-10 w-full">
          <motion.div initial="hidden" animate="visible" variants={staggerSlow} className="max-w-5xl">
            <motion.div variants={fadeUp} className="flex items-center gap-4 mb-8">
              <Minus className="text-zinc-400" />
              <span className="text-zinc-400 text-xs font-semibold tracking-[0.2em] uppercase">
                Generalne Wykonawstwo Premium
              </span>
            </motion.div>
            
            <motion.h1 variants={fadeUp} className="text-5xl md:text-7xl lg:text-[7rem] font-medium tracking-tighter text-white mb-10 leading-[0.9]">
              Kształtujemy <br/>
              <span className="text-zinc-500 italic font-serif tracking-normal">przestrzeń.</span>
            </motion.h1>
            
            <motion.div variants={fadeUp} className="flex flex-col md:flex-row gap-12 md:items-end justify-between border-t border-zinc-800 pt-10 mt-16">
              <p className="text-zinc-400 text-lg md:text-xl font-light max-w-xl leading-relaxed">
                Realizujemy inwestycje o najwyższym stopniu skomplikowania. 
                Precyzja, inżynieria i bezkompromisowa jakość dla wymagających inwestorów.
              </p>
              <button className="group flex items-center gap-4 text-white text-sm font-semibold tracking-[0.1em] uppercase hover:text-zinc-400 transition-colors duration-500 cursor-pointer">
                Inicjuj Projekt
                <span className="w-12 h-12 border border-zinc-700 flex items-center justify-center group-hover:border-zinc-400 group-hover:bg-white group-hover:text-black transition-all duration-500">
                  <ArrowUpRight size={20} />
                </span>
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* --- KOMPETENCJE (Brutalist Grid) --- */}
      <section id="kompetencje" className="py-32 lg:py-48 bg-zinc-50 text-zinc-950">
        <div className="max-w-[90rem] mx-auto px-6 lg:px-12">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp} className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8">
            <h2 className="text-4xl md:text-6xl font-medium tracking-tight">Nasze <br/> Kompetencje</h2>
            <p className="max-w-md text-zinc-600 font-light text-lg">
              Od koncepcji po klucz. Optymalizujemy procesy budowlane, dostarczając obiekty komercyjne i industrialne najwyższej klasy.
            </p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerSlow} className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-zinc-300">
            {[
              { id: "01", title: "Konstrukcje Żelbetowe", desc: "Fundamenty, stropy i szkielety nośne. Wykorzystujemy zaawansowane technologie szalunkowe, gwarantując integralność strukturalną." },
              { id: "02", title: "Generalne Wykonawstwo", desc: "Całkowite zarządzanie inwestycją. Koordynacja podwykonawców, optymalizacja harmonogramów i rygorystyczna kontrola budżetu." },
              { id: "03", title: "Obiekty Przemysłowe", desc: "Hale magazynowe, zakłady produkcyjne i parki logistyczne. Projektowane pod surowe normy wydajnościowe." }
            ].map((item, i) => (
              <motion.div key={i} variants={fadeUp} className="group p-12 border-b border-r border-zinc-300 hover:bg-zinc-950 hover:text-white transition-colors duration-700">
                <div className="text-zinc-400 text-sm font-mono mb-16 group-hover:text-zinc-500 transition-colors duration-500">{item.id} //</div>
                <h3 className="text-2xl lg:text-3xl font-medium mb-6">{item.title}</h3>
                <p className="text-zinc-500 font-light leading-relaxed group-hover:text-zinc-400 transition-colors duration-500">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* --- STATYSTYKI --- */}
      <section className="py-24 bg-zinc-950 text-white border-y border-zinc-900">
        <div className="max-w-[90rem] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-0 divide-x divide-zinc-900">
            {[
              { num: "24+", label: "Lata Doświadczenia" },
              { num: "150", label: "Zrealizowanych Projektów" },
              { num: "4M", label: "M² Powierzchni" },
              { num: "0", label: "Wypadków na budowie" }
            ].map((stat, idx) => (
              <div key={idx} className="flex flex-col items-center text-center px-4">
                <span className="text-5xl md:text-7xl font-medium mb-4">{stat.num}</span>
                <span className="text-xs tracking-[0.2em] text-zinc-500 uppercase">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- PROJEKTY (Asymmetric Parallax Grid) --- */}
      <section id="projekty" ref={projectsRef} className="py-32 lg:py-48 bg-zinc-50">
        <div className="max-w-[90rem] mx-auto px-6 lg:px-12">
          <div className="flex justify-between items-end mb-24">
            <h2 className="text-4xl md:text-6xl font-medium tracking-tight">Wybrane <br/> Realizacje</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
            <div className="col-span-1 lg:col-span-7 flex flex-col">
              <div className="relative h-[60vh] lg:h-[80vh] w-full overflow-hidden mb-6 bg-zinc-200 group cursor-pointer">
                <motion.div style={{ y: imageY1 }} className="absolute inset-0 -top-[20%] -bottom-[20%]">
                  <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2071&auto=format&fit=crop&grayscale=true')] bg-cover bg-center transition-transform duration-1000 group-hover:scale-105" />
                </motion.div>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-2xl font-medium mb-2">Kompleks Biurowy "Aura"</h3>
                  <p className="text-zinc-500 font-light">Warszawa, Polska</p>
                </div>
                <span className="text-xs font-mono text-zinc-400">2023</span>
              </div>
            </div>

            <div className="col-span-1 lg:col-span-5 flex flex-col lg:mt-48">
              <div className="relative h-[50vh] lg:h-[60vh] w-full overflow-hidden mb-6 bg-zinc-200 group cursor-pointer">
                <motion.div style={{ y: imageY2 }} className="absolute inset-0 -top-[20%] -bottom-[20%]">
                  <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop&grayscale=true')] bg-cover bg-center transition-transform duration-1000 group-hover:scale-105" />
                </motion.div>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-2xl font-medium mb-2">Centrum Logistyczne X1</h3>
                  <p className="text-zinc-500 font-light">Poznań, Polska</p>
                </div>
                <span className="text-xs font-mono text-zinc-400">2022</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- FOOTER / KONTAKT (Monumentalny) --- */}
      <footer id="kontakt" className="bg-zinc-950 text-white pt-32 pb-12 overflow-hidden">
        <div className="max-w-[90rem] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-24 mb-32">
            <div>
              <h2 className="text-4xl md:text-5xl font-medium mb-8 leading-tight">
                Gotowy na <br/>
                <span className="text-zinc-500 italic font-serif">kolejny krok?</span>
              </h2>
              <button className="group flex items-center gap-4 text-white text-sm font-semibold tracking-[0.1em] uppercase border-b border-white pb-2 hover:text-zinc-400 hover:border-zinc-400 transition-colors duration-500 cursor-pointer">
                Skontaktuj się z nami <ArrowUpRight size={18} className="group-hover:rotate-45 transition-transform duration-500" />
              </button>
            </div>
            
            <div className="grid grid-cols-2 gap-12 text-sm font-light text-zinc-400">
              <div className="flex flex-col gap-4">
                <h4 className="text-white font-semibold tracking-[0.1em] uppercase mb-4">Biuro</h4>
                <p>Złota 44, 00-120<br/>Warszawa, Polska</p>
                <a href="mailto:office@solidbud.pl" className="hover:text-white transition-colors mt-4">office@solidbud.pl</a>
                <a href="tel:+48123456789" className="hover:text-white transition-colors">+48 123 456 789</a>
              </div>
              <div className="flex flex-col gap-4">
                <h4 className="text-white font-semibold tracking-[0.1em] uppercase mb-4">Social</h4>
                <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
                <a href="#" className="hover:text-white transition-colors">Instagram</a>
                <a href="#" className="hover:text-white transition-colors">ArchDaily</a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-zinc-900 pt-12 flex flex-col items-center text-center">
            <h1 className="text-[15vw] leading-none font-bold tracking-tighter text-zinc-900 select-none">
              SOLIDBUD.
            </h1>
            <div className="w-full flex justify-between text-xs font-mono text-zinc-600 mt-8">
              <span>© {new Date().getFullYear()} Wszelkie prawa zastrzeżone.</span>
              <span>Design by AI.</span>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}