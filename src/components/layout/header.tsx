"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image"; // Import pour le logo optimisé
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  // On aligne les href avec les IDs des sections
  const navItems = [
    { label: "Features", href: "#features" },
    { label: "Success Stories", href: "#testimonials" },
    { label: "Career", href: "#career" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-50">
      <nav className="container mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          
          {/* LOGO : Utilisation du fichier logo.png */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 transition-transform duration-300 group-hover:scale-110">
              <Image 
                src="/images/logo.png" 
                alt="MyRoster Logo" 
                fill
                className="object-contain"
                priority
              />
            </div>
            <span className="text-xl font-[900] tracking-tighter text-black uppercase">
              MyRoster
            </span>
          </Link>

          {/* DESKTOP NAV */}
          <div className="hidden md:flex items-center gap-10">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-[10px] font-black text-gray-400 hover:text-black transition-colors uppercase tracking-[0.2em]"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* DESKTOP CTA */}
          <div className="hidden md:flex items-center gap-6">
            <Link
              href="#"
              className="text-[10px] font-black text-black hover:opacity-50 transition-opacity uppercase tracking-widest"
            >
              Sign In
            </Link>
            <Button className="bg-black text-white hover:bg-gray-800 rounded-xl px-8 h-11 font-black uppercase tracking-tighter text-xs transition-all active:scale-95">
              Get Started
            </Button>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-black"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* MOBILE MENU */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden overflow-hidden bg-white"
            >
              <div className="flex flex-col gap-6 py-8">
                {navItems.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="text-3xl font-[900] text-black uppercase tracking-tighter"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
                <div className="flex flex-col gap-4 pt-6 border-t border-gray-100">
                  <Button className="w-full bg-black text-white h-14 rounded-2xl text-lg font-black uppercase tracking-tight">
                    Get Started
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}