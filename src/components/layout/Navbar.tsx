"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-6 py-4 backdrop-blur-md bg-secondary/80 border-b border-primary/20">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-md">
          <img 
            src="/logo.png" 
            alt="Zivio Logo" 
            className="w-8 h-8 rounded-lg object-cover shadow-md shadow-primary/20"
            onError={(e) => {
              // Fallback if logo.png doesn't exist yet
              (e.currentTarget as HTMLImageElement).style.display = 'none';
              const fallback = e.currentTarget.nextElementSibling as HTMLElement;
              if (fallback) fallback.style.display = 'flex';
            }}
          />
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary to-accent hidden items-center justify-center">
            <span className="text-secondary font-heading font-bold text-lg leading-none">Z</span>
          </div>
          <img src="/zivio-logo.png" alt="Zivio" className="h-6 object-contain ml-2" />
        </Link>
        
        <nav className="flex items-center gap-6">
          <Link href="/auth?mode=login" className="text-sm font-medium hover:text-accent transition-colors outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm px-1">
            Sign In
          </Link>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link 
              href="/auth?mode=signup" 
              className="px-5 py-2.5 rounded-full bg-primary text-white font-medium text-sm hover:bg-primary/90 transition-colors border border-primary/50 shadow-lg shadow-primary/20 outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-secondary"
            >
              Start Playing
            </Link>
          </motion.div>
        </nav>
      </div>
    </header>
  );
}
