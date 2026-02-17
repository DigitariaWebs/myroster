"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const roles = [
  {
    id: 0,
    title: "Showcase Your",
    highlight: "Talent",
    description: "Upload highlights, stats, and videos to get noticed by top recruiters and coaches across all sports.",
    image: "https://images.pexels.com/photos/2202685/pexels-photo-2202685.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    label: "ATHLETE",
    appOverlay: { stat: "Power", value: "92", color: "bg-blue-600" }
  },
  {
    id: 1,
    title: "Build Your",
    highlight: "Roster",
    description: "Discover verified talent, analyze performance data, and manage your recruitment pipeline with ease.",
    image: "https://images.unsplash.com/photo-1504450758481-7338eba7524a?q=80&w=1000&auto=format&fit=crop",
    label: "COACH",
    appOverlay: { stat: "Scouted", value: "148", color: "bg-green-600" }
  },
  {
    id: 2,
    title: "Master Your",
    highlight: "Journey",
    description: "Get personalized guidance, educational resources, and a roadmap to professional recruitment.",
    image: "https://images.unsplash.com/photo-1519315901367-f34ff9154487?q=80&w=1000&auto=format&fit=crop",
    label: "GUIDE",
    appOverlay: { stat: "Skills", value: "Elite", color: "bg-orange-600" }
  }
];

export function HeroSection() {
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTab((prev) => (prev + 1) % roles.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-[95vh] w-full overflow-hidden bg-white">
      {/* Background Decor */}
      <div className="absolute top-1/4 left-[-10%] w-[500px] h-[500px] rounded-full bg-gray-50 blur-3xl pointer-events-none z-0" />

      <div className="container relative z-10 mx-auto px-6 pt-24 pb-12 flex flex-col lg:flex-row items-center justify-between">
        
        {/* COLONNE GAUCHE */}
        <div className="lg:w-1/2 text-left space-y-8 z-20">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.5 }}
              className="space-y-6"
            >
              <h1 className="text-6xl sm:text-7xl lg:text-8xl font-[900] text-black leading-[1.1] tracking-[-0.03em] uppercase">
                {roles[activeTab].title} <br />
                <span className="text-gray-300">{roles[activeTab].highlight}</span>
              </h1>
              <p className="text-lg sm:text-xl text-gray-500 max-w-lg leading-relaxed font-medium">
                {roles[activeTab].description}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center gap-3 pt-8">
            {roles.map((role) => (
              <button key={role.id} onClick={() => setActiveTab(role.id)} className="flex flex-col gap-2 outline-none">
                <div className="relative h-1.5 w-12 bg-gray-100 rounded-full overflow-hidden">
                  {activeTab === role.id && (
                    <motion.div initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: 5, ease: "linear" }} className="absolute h-full bg-black" />
                  )}
                </div>
                <span className={`text-[10px] font-black tracking-widest transition-all ${activeTab === role.id ? "opacity-100" : "opacity-30"}`}>
                  {role.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* COLONNE DROITE : MOCKUP D'APPLICATION MOBILE */}
        <div className="lg:w-1/2 relative mt-12 lg:mt-0 flex justify-center items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.6, ease: "circOut" }}
              className="relative w-[320px] aspect-[9/18.5] z-20"
            >
              {/* COQUE DU TÉLÉPHONE */}
              <div className="w-full h-full bg-black rounded-[3rem] p-3 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] border-[1px] border-gray-800 relative">
                
                {/* ÉCRAN DE L'APP */}
                <div className="w-full h-full bg-white rounded-[2.2rem] overflow-hidden relative">
                  
                  {/* Image de fond du profil */}
                  <img src={roles[activeTab].image} alt="" className="h-2/3 w-full object-cover brightness-90" />
                  
                  {/* UI Overlay de l'app */}
                  <div className="absolute top-8 left-0 right-0 px-4 flex justify-between items-center text-white">
                    <div className="w-8 h-8 rounded-full bg-black/20 backdrop-blur-md flex items-center justify-center">←</div>
                    <div className="bg-black/20 backdrop-blur-md px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest border border-white/20">Pro Profile</div>
                  </div>

                  {/* Carte d'infos UI */}
                  <div className="absolute bottom-0 left-0 right-0 bg-white p-5 pt-8 rounded-t-[2rem] shadow-[0_-20px_40px_rgba(0,0,0,0.1)]">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h4 className="font-black text-black text-lg uppercase leading-none">{roles[activeTab].label}</h4>
                        <span className="text-[10px] text-gray-400 font-bold uppercase tracking-tight">Verified Candidate</span>
                      </div>
                      <div className={`w-10 h-10 rounded-xl ${roles[activeTab].appOverlay.color} flex flex-col items-center justify-center text-white`}>
                        <span className="text-[8px] font-bold uppercase leading-none opacity-70">{roles[activeTab].appOverlay.stat}</span>
                        <span className="text-sm font-black">{roles[activeTab].appOverlay.value}</span>
                      </div>
                    </div>
                    
                    {/* Boutons d'App */}
                    <div className="flex gap-2">
                       <div className="flex-1 bg-black py-3 rounded-xl text-[9px] font-black text-white text-center uppercase tracking-widest">Connect</div>
                       <div className="w-12 bg-gray-100 py-3 rounded-xl flex items-center justify-center">❤️</div>
                    </div>
                  </div>
                </div>

                {/* Caméra avant (Notch) */}
                <div className="absolute top-5 left-1/2 -translate-x-1/2 w-20 h-5 bg-black rounded-full z-40" />
              </div>

              {/* NOTIFICATION FLOATING (L'effet "Wahoo") */}
              <motion.div 
                initial={{ x: 40, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="absolute -right-12 top-1/4 bg-white p-4 rounded-2xl shadow-2xl border border-gray-100 z-50 flex items-center gap-3"
              >
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <p className="text-[10px] font-black uppercase text-black italic">Scout is online</p>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}