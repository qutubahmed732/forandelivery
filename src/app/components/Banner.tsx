"use client";

import Image from "next/image";
import app from "./customer_app.png";
import { FaGooglePlay } from "react-icons/fa6";
import { BsApple } from "react-icons/bs";
import { motion } from "framer-motion"
export default function Banner() {

  return (
    <motion.div initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.3 }}
      transition={{ duration: 1.5 }} className="w-full mt-20">
      <div className="max-w-4xl mx-auto text-center space-y-4">

        <div className="image w-80 h-140 border-8 border-white/40 rounded-[40px] overflow-hidden mx-auto mb-10">
          <Image className="w-full h-full object-cover" src={app} alt="Banner" />
        </div>

        <h2 className="font-display text-[clamp(36px,5vw,64px)] font-extrabold tracking-tight mb-2" style={{ opacity: 1, transform: "none" }}>Foran Delivery</h2>
        <h3 className="font-display text-[clamp(24px,4vw,42px)] text-red-600 font-bold relative inline-block -mt-4 mb-4" style={{ opacity: 1, transform: "none" }}>Delivered in Minutes.</h3>

        <p className="font-mono uppercase tracking-[2px] text-gray-400 mb-8 font-semibold text-sm md:teext-xl" style={{ opacity: 1, transform: "none" }}>Pakistan’s First 24/7 Super App</p>

        <blockquote className="text-[clamp(20px,3vw,28px)] font-semibold leading-relaxed max-w-[24ch] mx-auto text-white mb-10 italic" style={{ opacity: 1, transform: "none" }}>“Built for the people. Powered by the people. Available for the people — 24/7.”</blockquote>

        <div className="flex items-center justify-center gap-3 *:text-white *:cursor-pointer">

          <button className="border border-white/20 flex items-center gap-4 bg-[#1e1e1e] text-white px-2 md:px-7 py-4 rounded-xl md:rounded-[20px] hover:bg-[#2e2e2e] transition-colors duration-300 w-fit">
            <div className="text-2xl">
              <FaGooglePlay />
            </div>
            <div className="flex flex-col items-start gap-1 leading-tight">
              <span className="text-[10px] tracking-wider opacity-70 uppercase">Get it on</span>
              <span className="text-sm md:text-2xl font-bold -mt-1 whitespace-nowrap">Google Play</span>
            </div>
          </button>

          <button className="border border-white/20 flex items-center gap-4 bg-[#1e1e1e] text-white px-2 md:px-7 py-4 rounded-xl md:rounded-[20px] hover:bg-[#2e2e2e] transition-colors duration-300 w-fit">
            <div className="text-2xl">
              <BsApple />
            </div>
            <div className="flex flex-col items-start gap-1 leading-tight">
              <span className="text-[10px] tracking-wider opacity-70 uppercase whitespace-nowrap">download on the</span>
              <span className="text-sm md:text-2xl font-bold -mt-1 whitespace-nowrap">app store</span>
            </div>
          </button>

        </div>
      </div>
    </motion.div>
  )
}