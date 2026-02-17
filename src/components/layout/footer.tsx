"use client";

import Link from "next/link";
import Image from "next/image"; // Importation pour le logo
import { Twitter, Instagram, Linkedin } from "lucide-react";

const footerLinks = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "#features" },
      { label: "Pricing", href: "#" },
      { label: "How It Works", href: "#" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Help Center", href: "#" },
      { label: "Contact Us", href: "#" },
      { label: "Privacy", href: "#" },
    ],
  },
];

const socialLinks = [
  { icon: Twitter, href: "#" },
  { icon: Instagram, href: "#" },
  { icon: Linkedin, href: "#" },
];

export function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 pt-24 pb-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row justify-between gap-16 lg:gap-8">
          
          {/* BRAND & NEWSLETTER */}
          <div className="lg:max-w-sm space-y-8">
            <Link href="/" className="flex items-center gap-3 group">
              {/* LOGO PNG */}
              <div className="relative w-10 h-10 transition-transform duration-300 group-hover:scale-110">
                <Image 
                  src="/images/logo.png" 
                  alt="MyRoster Logo" 
                  fill
                  className="object-contain"
                />
              </div>
              <span className="text-2xl font-[900] tracking-tighter text-black uppercase">
                MyRoster
              </span>
            </Link>
            <p className="text-gray-500 font-medium leading-relaxed">
              The professional ecosystem connecting elite athletes with world-class scouts and opportunities.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, i) => (
                <Link
                  key={i}
                  href={social.href}
                  className="w-12 h-12 rounded-full border border-gray-100 flex items-center justify-center text-black hover:bg-black hover:text-white transition-all duration-300"
                >
                  <social.icon size={18} />
                </Link>
              ))}
            </div>
          </div>

          {/* LINKS GRID */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-12 lg:gap-24">
            {footerLinks.map((section) => (
              <div key={section.title}>
                <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-8">
                  {section.title}
                </h3>
                <ul className="space-y-4">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm font-bold text-black hover:text-gray-400 transition-colors uppercase tracking-tight"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="mt-24 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
            &copy; {new Date().getFullYear()} MyRoster Studio. All rights reserved.
          </p>
          <div className="flex gap-8">
            <Link href="#" className="text-[10px] font-black text-gray-400 uppercase tracking-widest hover:text-black">Terms</Link>
            <Link href="#" className="text-[10px] font-black text-gray-400 uppercase tracking-widest hover:text-black">Privacy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}