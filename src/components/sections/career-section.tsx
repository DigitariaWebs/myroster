"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Trophy, Users, Globe } from "lucide-react";

export function CareerSection() {
  return (
    <section className="relative py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        {/* CARTE GÉANTE NOIRE (Look App) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="relative rounded-[3rem] bg-black p-8 md:p-20 overflow-hidden"
        >
          {/* Cercles de fond subtils pour la profondeur */}
          <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-gray-800 rounded-full blur-[100px] opacity-50" />
          <div className="absolute bottom-[-10%] left-[-10%] w-64 h-64 bg-gray-900 rounded-full blur-[80px] opacity-50" />

          <div className="relative z-10 max-w-3xl mx-auto text-center">
            {/* Petit Badge Style iOS */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8">
              <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/70">
                Join the Elite
              </span>
            </div>

            <h2 className="text-5xl md:text-7xl font-[900] text-white mb-8 tracking-[-0.03em] leading-[1.1] uppercase">
              Ready to <br />
              <span className="text-gray-500">Go Pro?</span>
            </h2>

            <p className="text-lg md:text-xl text-gray-400 font-medium mb-12 max-w-xl mx-auto">
              Your roster is your legacy. Start showcasing your talent to the world's best scouts today.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Button size="lg" className="h-16 px-10 bg-white text-black hover:bg-gray-200 rounded-2xl font-black uppercase tracking-tighter text-lg group">
                Get Started Now
                <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Button>
              <button className="text-white font-black uppercase tracking-widest text-xs hover:text-gray-400 transition-colors">
                Contact Sales
              </button>
            </div>

            {/* STATS HORIZONTALES Style Minimaliste */}
            <div className="mt-20 grid grid-cols-2 md:grid-cols-3 gap-8 border-t border-white/10 pt-12">
              {[
                { label: "Sign Rate", value: "85%", icon: Trophy },
                { label: "Recruiters", value: "500+", icon: Users },
                { label: "Global", value: "World", icon: Globe },
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <p className="text-2xl font-black text-white uppercase">{stat.value}</p>
                  <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}