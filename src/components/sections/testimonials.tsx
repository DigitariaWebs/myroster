"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Marcus Johnson",
    role: "Basketball Player",
    quote: "MyRoster helped me connect with coaches from 15 different colleges. I signed with my dream school thanks to this platform!",
  },
  {
    name: "Coach Sarah Williams",
    role: "Division 1 Recruiter",
    quote: "The quality of talent on MyRoster is exceptional. It's become our primary tool for discovering new athletes.",
  },
  {
    name: "David Chen",
    role: "Soccer Parent",
    quote: "Managing my son's recruitment journey has never been easier. The platform keeps everything organized.",
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        
        {/* HEADER : Style Editorial */}
        <div className="mb-20">
          <h2 className="text-5xl md:text-7xl font-[900] text-black leading-[1.1] tracking-[-0.02em] uppercase">
            Success <br />
            <span className="text-gray-300">Stories.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative p-10 rounded-[2.5rem] bg-gray-50 border border-gray-100 flex flex-col justify-between group hover:bg-black transition-all duration-500"
            >
              <Quote className="text-gray-200 group-hover:text-gray-800 transition-colors mb-8" size={40} fill="currentColor" />
              
              <div className="flex-grow">
                <p className="text-xl font-bold text-black group-hover:text-white leading-relaxed tracking-tight transition-colors">
                  "{t.quote}"
                </p>
              </div>

              <div className="mt-12 pt-8 border-t border-gray-200/50 flex items-center gap-4">
                {/* Avatar Minimaliste */}
                <div className="w-12 h-12 rounded-full bg-black group-hover:bg-white flex items-center justify-center text-white group-hover:text-black font-black text-xs transition-colors">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-[900] text-black group-hover:text-white uppercase tracking-tighter transition-colors">
                    {t.name}
                  </h3>
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                    {t.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* STATS RAPIDES EN BAS */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-gray-100 pt-12">
            {[
                { label: "Active Scouts", value: "500+" },
                { label: "Athletes", value: "10K+" },
                { label: "Scholarships", value: "$2M+" },
                { label: "Countries", value: "45+" }
            ].map((stat, i) => (
                <div key={i}>
                    <p className="text-3xl font-[900] text-black uppercase">{stat.value}</p>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{stat.label}</p>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
}