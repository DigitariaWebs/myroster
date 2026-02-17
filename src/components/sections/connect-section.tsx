"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, BarChart3, MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";

export function ConnectSection() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        
        {/* HEADER SECTION : Corrigé pour la lisibilité */}
        <div className="mb-20 max-w-4xl">
          <h2 className="text-5xl md:text-7xl font-[900] text-black mb-6 tracking-[-0.02em] leading-[1.1] uppercase">
            Direct Access. <br />
            <span className="text-gray-300">No Middleman.</span>
          </h2>
          <p className="text-xl text-gray-500 font-medium max-w-xl">
            Direct access to the ecosystem that builds professional careers. Connect with scouts from top leagues.
          </p>
        </div>

        {/* BENTO GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[340px]">
          
          {/* CARTE 1: CHAT DIRECT */}
          <motion.div 
            className="md:col-span-2 relative overflow-hidden rounded-[2.5rem] bg-gray-50 border border-gray-100 p-10 flex flex-col justify-between group"
          >
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-black p-2 rounded-lg text-white">
                  <MessageSquare size={20} />
                </div>
                <span className="font-bold uppercase tracking-widest text-[10px] text-gray-400">Communication</span>
              </div>
              <h3 className="text-3xl font-[900] text-black tracking-tight leading-none uppercase">Verified Chat</h3>
              <p className="text-gray-500 font-bold max-w-xs mt-3 text-sm">Chat directly with scouts from NCAA, NFL, and Premier League.</p>
            </div>
            
            {/* Bulles de chat - Ajustées pour ne pas masquer le texte */}
            <div className="absolute right-4 bottom-10 space-y-3 hidden sm:block rotate-[-2deg] group-hover:rotate-0 transition-transform duration-500">
                <div className="bg-black text-white p-4 rounded-2xl rounded-tr-none shadow-xl text-xs font-bold w-60">
                    "Hey! Your highlights from last game were impressive."
                </div>
                <div className="bg-white text-black p-4 rounded-2xl rounded-tl-none shadow-md text-xs font-bold w-60 ml-8 border border-gray-100">
                    "Thanks! I've just uploaded my new stats."
                </div>
            </div>
          </motion.div>

          {/* CARTE 2: VERIFIED */}
          <motion.div 
            className="relative overflow-hidden rounded-[2.5rem] bg-black text-white p-10 flex flex-col justify-between"
          >
            <CheckCircle2 size={40} strokeWidth={2.5} className="text-white" />
            <div>
              <h3 className="text-2xl font-[900] tracking-tight leading-none uppercase">100% Vetted</h3>
              <p className="text-gray-400 text-xs font-bold mt-2">Every recruiter is manually verified by our team.</p>
            </div>
            <div className="absolute top-6 right-6 opacity-20">
                <ArrowUpRight size={32} />
            </div>
          </motion.div>

          {/* CARTE 3: ANALYTICS */}
          <motion.div 
            className="relative overflow-hidden rounded-[2.5rem] bg-gray-50 border border-gray-100 p-10 flex flex-col justify-between group"
          >
            <div>
               <BarChart3 className="mb-4 text-black" size={28} />
               <h3 className="text-2xl font-[900] tracking-tight leading-none uppercase">Live Stats</h3>
            </div>
            
            <div className="flex items-end gap-2 h-20">
                {[40, 70, 50, 90, 65, 85, 45].map((h, i) => (
                  <motion.div 
                    key={i}
                    initial={{ height: 0 }}
                    whileInView={{ height: `${h}%` }}
                    className="flex-1 bg-black rounded-full opacity-10 group-hover:opacity-100 transition-all" 
                  />
                ))}
            </div>
          </motion.div>

          {/* CARTE 4: SMART MATCHING */}
          <motion.div 
            className="md:col-span-2 relative overflow-hidden rounded-[2.5rem] bg-white border-2 border-black p-10 flex flex-col sm:flex-row items-center justify-between group"
          >
            <div className="sm:w-1/2">
               <h3 className="text-4xl font-[900] text-black tracking-tight leading-[0.9] uppercase mb-4">Smart <br/>Matching</h3>
               <p className="text-gray-500 text-sm font-bold">We analyze your performance to match you with teams that actually need your profile.</p>
            </div>
            
            <div className="relative flex items-center justify-center sm:w-1/2 mt-8 sm:mt-0">
                <div className="w-28 h-28 rounded-full border-[6px] border-black flex items-center justify-center font-[900] text-3xl">
                    98%
                </div>
                {/* Effet d'onde décoratif */}
                <div className="absolute w-28 h-28 border border-black/10 rounded-full animate-ping" />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}