"use client";

import { motion } from "framer-motion";
import { 
  Video, 
  BarChart3, 
  MessageCircle, 
  Calendar,
  ChevronRight
} from "lucide-react";

const features = [
  {
    icon: Video,
    title: "Video Highlights",
    description: "Upload and showcase your best moments with advanced tools",
    tag: "Pro Media"
  },
  {
    icon: BarChart3,
    title: "Performance Stats",
    description: "Track your progress with detailed analytics and insights",
    tag: "Analytics"
  },
  {
    icon: MessageCircle,
    title: "Direct Messaging",
    description: "Connect instantly with recruiters and coaches",
    tag: "Network"
  },
  {
    icon: Calendar,
    title: "Recruitment Calendar",
    description: "Manage tryouts and important dates",
    tag: "Schedule"
  },
];

export function FeaturesShowcase() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        
        {/* HEADER : Style Mag Sport */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-5xl md:text-7xl font-[900] text-black leading-[1.1] tracking-[-0.02em] uppercase">
              Everything <br />
              <span className="text-gray-300">To Get Noticed.</span>
            </h2>
          </div>
          <p className="text-gray-500 font-bold max-w-xs text-sm uppercase tracking-wider">
            Powerful tools designed to make you stand out from the crowd.
          </p>
        </div>

        {/* LISTE DES FEATURES : Style "Clean List" iOS */}
        <div className="grid grid-cols-1 border-t border-gray-100">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group relative flex flex-col md:flex-row md:items-center justify-between py-12 border-b border-gray-100 hover:bg-gray-50/50 transition-colors px-4 rounded-xl"
            >
              <div className="flex items-center gap-8 lg:w-1/3">
                {/* Numérotation discrète */}
                <span className="hidden md:block text-gray-200 font-black text-2xl">
                  0{index + 1}
                </span>
                <div className="p-4 bg-black text-white rounded-2xl group-hover:scale-110 transition-transform">
                  <feature.icon size={24} />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-1">
                    {feature.tag}
                  </span>
                  <h3 className="text-2xl font-[900] text-black uppercase tracking-tight">
                    {feature.title}
                  </h3>
                </div>
              </div>

              <p className="text-gray-500 font-medium md:max-w-sm my-4 md:my-0">
                {feature.description}
              </p>

              <div className="flex items-center gap-2 text-black font-black uppercase text-xs tracking-widest cursor-pointer group/btn">
                <span>Discover</span>
                <div className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center group-hover/btn:bg-black group-hover/btn:text-white transition-all">
                   <ChevronRight size={16} />
                </div>
              </div>

              {/* Petit trait décoratif au survol */}
              <motion.div 
                className="absolute left-0 w-1 h-0 bg-black group-hover:h-1/2 transition-all duration-300 top-1/4"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}