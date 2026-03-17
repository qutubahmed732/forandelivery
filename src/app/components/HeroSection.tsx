"use client";

import { motion } from "framer-motion";

export default function HeroSection() {
  
  return (
    <main className="min-h-screen w-full fixed -z-10">
      <motion.div className="py-15 mx-5 text-white" initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1 }}>
        <div className="text-white w-full md:w-[40%] flex flex-col items-start gap-5">
          <p className={`text-red-700 uppercase tracking-widest text-[14px] [word-spacing:5px]`}>pakistan's first 24/7 super app</p>
          <h1 className={`text-5xl md:text-7xl font-bold leading-18`}>
            Pakistan Never Sleeps.
            <br />
            <span>Neither Do We.</span>
          </h1>
          <p className="text-xl">Midnight cravings. Early morning milk. Emergency essentials. Welcome to the ecosystem that stays awake with you.</p>

          <div className="flex items-center gap-3 *:font-semibold *:rounded-xl *:py-3 *:px-5 *:text-white *:cursor-pointer">
            <button className="bg-[#ff002c] hover:bg-red-700 transition-colors duration-300">Download App</button>
            <button className="border border-white/40 hover:bg-red-50 hover:text-black transition-colors duration-300">Explore Ecosystem</button>
          </div>
        </div>
      </motion.div>
    </main>
  )
}

