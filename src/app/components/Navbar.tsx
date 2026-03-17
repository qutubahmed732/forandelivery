"use client";
import Link from "next/link";
import Image from "next/image";
import logo from "./favicon.png";

import { motion } from "framer-motion"

export default function Navbar() {

  return (
    <motion.header initial={{opacity: 0 , y: -10}} animate={{opacity:1, y: 0}} transition={{duration: 1}} className="sticky top-5 z-10 flex items-center justify-between outline outline-white/30 my-3 md:my-5 mx-3 md:mx-5 py-3 px-3 md:px-5 rounded-xl">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 md:w-12 md:h-12 overflow-hidden rounded-lg md:rounded-xl">
          <Image className="w-full h-full object-cover" width={100} height={20} src={logo} alt="Company Logo" />
        </div>
        <span className="text-white font-bold md:text-2xl">Foran</span>
      </div>

      <ul className="flex items-center gap-5 text-sm md:text-lg">
        <li><Link href="">Delivery</Link></li>
        <li><Link href="">Dukan</Link></li>
        <li><Link href="">Rider</Link></li>
      </ul>
    </motion.header>
  )
}