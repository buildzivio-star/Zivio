"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Gamepad2, Brain, TrendingUp, ShieldCheck } from "lucide-react";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

export default function LandingPage() {
  return (
    <main className="flex-1 pt-24 overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center px-6">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/30 rounded-full blur-[128px]" />
          <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[128px]" />
        </div>
        
        <div className="max-w-4xl mx-auto text-center z-10">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="inline-block mb-6 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md"
          >
            <span className="text-sm font-medium text-accent">Introducing the MVP Phase 1</span>
          </motion.div>
          
          <motion.h1 
            {...fadeIn}
            className="font-heading text-5xl md:text-7xl font-bold tracking-tight mb-8"
          >
            The Financial <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-gold">
              Life Simulator.
            </span>
          </motion.h1>
          
          <motion.p 
            {...fadeIn}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-2xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed"
          >
            Play through life's biggest financial decisions before they happen in real life. Learn, decide, and experience consequences.
          </motion.p>
          
          <motion.div 
            {...fadeIn}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link 
              href="/auth?mode=signup"
              className="group relative inline-flex items-center justify-center px-8 py-4 text-base font-bold text-secondary bg-accent rounded-full overflow-hidden transition-transform hover:scale-105 active:scale-95"
            >
              <span className="relative z-10 flex items-center gap-2">
                Start Playing <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Problem & Solution Section */}
      <section className="py-24 px-6 bg-secondary relative z-10">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial="initial" whileInView="animate" viewport={{ once: true }} variants={fadeIn}
            className="bg-white/5 border border-white/10 p-8 rounded-3xl"
          >
            <div className="w-12 h-12 bg-red-500/20 text-red-400 rounded-xl flex items-center justify-center mb-6">
              <Brain size={24} />
            </div>
            <h2 className="text-3xl font-heading font-bold mb-4">The Problem</h2>
            <p className="text-gray-400 leading-relaxed">
              Traditional financial education is boring. Watching lectures or reading blogs doesn't prepare you for the emotional weight of real-life money decisions. By the time you make a mistake, it's already too late.
            </p>
          </motion.div>
          
          <motion.div 
            initial="initial" whileInView="animate" viewport={{ once: true }} variants={fadeIn}
            className="bg-primary/20 border border-primary/40 p-8 rounded-3xl"
          >
            <div className="w-12 h-12 bg-accent/20 text-accent rounded-xl flex items-center justify-center mb-6">
              <Gamepad2 size={24} />
            </div>
            <h2 className="text-3xl font-heading font-bold mb-4">The Solution</h2>
            <p className="text-gray-400 leading-relaxed">
              We turned personal finance into a choice-driven game. You don't study finance; you play it. Make choices, see the immediate consequences, and build better habits in a safe, simulated environment.
            </p>
          </motion.div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">How it Works</h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">Learn through experience in three simple steps.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-primary via-accent to-primary -z-10 transform -translate-y-1/2 opacity-20" />
            
            {[
              { title: "Learn the Situation", desc: "You get your first salary or face an unexpected medical bill.", icon: <Brain size={32} /> },
              { title: "Make a Choice", desc: "Decide whether to spend, save, or invest based on limited options.", icon: <Gamepad2 size={32} /> },
              { title: "See Consequences", desc: "Fast forward time to see how your choice affected your future wealth.", icon: <TrendingUp size={32} /> }
            ].map((step, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="bg-secondary border border-white/5 p-8 rounded-3xl text-center shadow-xl shadow-black/50"
              >
                <div className="w-16 h-16 mx-auto bg-primary text-white rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-primary/30">
                  {step.icon}
                </div>
                <h3 className="text-2xl font-bold font-heading mb-4">{step.title}</h3>
                <p className="text-gray-400">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Zivio & App Preview */}
      <section className="py-24 px-6 bg-gradient-to-b from-secondary to-primary/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1">
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">Why Zivio?</h2>
            <ul className="space-y-6">
              {[
                "Practice your financial future before you live it.",
                "Zero risk. 100% learning.",
                "Interactive storytelling instead of dry lectures.",
                "Built for Gen Z, fresh graduates, and young professionals."
              ].map((item, i) => (
                <motion.li 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className="mt-1 w-6 h-6 rounded-full bg-accent/20 text-accent flex items-center justify-center shrink-0">
                    <ShieldCheck size={14} />
                  </div>
                  <span className="text-lg text-gray-300">{item}</span>
                </motion.li>
              ))}
            </ul>
          </div>
          
          <div className="flex-1 relative">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative rounded-[2.5rem] border-[8px] border-white/10 bg-secondary overflow-hidden aspect-[9/19] max-w-sm mx-auto shadow-2xl shadow-primary/50"
            >
              {/* App Mockup */}
              <div className="p-6 h-full flex flex-col">
                <div className="mt-8 flex-1 flex flex-col justify-center gap-4">
                  <div className="bg-primary/30 p-4 rounded-2xl animate-pulse">
                    <div className="h-4 w-24 bg-white/20 rounded mb-2"></div>
                    <div className="h-6 w-48 bg-white/40 rounded"></div>
                  </div>
                  <div className="grid gap-3 mt-4">
                    <div className="h-14 w-full bg-white/5 rounded-xl border border-white/10"></div>
                    <div className="h-14 w-full bg-white/5 rounded-xl border border-white/10"></div>
                    <div className="h-14 w-full bg-accent text-secondary flex items-center justify-center rounded-xl font-bold">Invest 10%</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 px-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/20" />
        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-heading font-bold mb-8">Ready to play your financial future?</h2>
          <p className="text-xl text-gray-400 mb-10">Join the waitlist and be the first to experience the Financial Life Simulator.</p>
          <Link 
            href="/auth?mode=signup"
            className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-secondary bg-gold rounded-full hover:scale-105 transition-transform"
          >
            Get Started Now
          </Link>
        </div>
      </section>
    </main>
  );
}
