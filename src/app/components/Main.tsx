"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import logo from "./favicon.png";
import { FaGooglePlay } from "react-icons/fa6";
import { BsApple } from "react-icons/bs";

import Banner from "./Banner";

export default function Main() {

  // 1. Scroll tracking setup
  const { scrollYProgress } = useScroll();

  // 2. Background color mapping:
  // Jab scroll start ho (0) toh color thoda light ho, 
  // aur jab scroll 0.5 (adha page) tak pahuche toh pure black ho jaye.
  const bgOpacity = useTransform(
    scrollYProgress,
    [0, 0.5],
    ["rgba(0, 0, 0, 0.8)", "rgba(0, 0, 0, 1)"]
  );

  return (
    <>
      <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }} className="relative z-10 px-5 md:px-10 py-10 md:py-30 mt-[90vh]" style={{ backgroundColor: bgOpacity }}>

        <motion.div initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{ duration: 1.5 }} className="py-5 md:py-15 mx-5 text-white ml-0 mr-auto md:w-1/2">
          <div className="text-white flex flex-col items-start gap-5">
            <div className="flex flex-col items-start gap-2">
              <div className="w-8 h-8 md:w-12 md:h-12 overflow-hidden rounded-lg md:rounded-xl">
                <Image className="w-full h-full object-cover" width={100} height={20} src={logo} alt="Company Logo" />
              </div>
              <span className="text-red-700 font-bold text-lg">Customer App</span>
            </div>
            <h1 className={`text-4xl md:text-7xl font-bold`}>
              Foran Delivery. Not
              <br />
              <span>&#10078;Kal&#10078;. Now.</span>
            </h1>
            <p className="md:text-xl">Order anything from stores around you&#10134;groceries, medicines,<br />household essentials, baby products&#10134;delivered under 60 minutes. <br />Anytime. Any day.</p>

            <ul className="list-disc list-inside marker:text-red-600 marker:text-2xl grid grid-cols-1 md:grid-cols-2 md:gap-5 *:text-[1rem]">
              <li>Under 60-minute delivery guarantee</li>
              <li>24/7 service, 365 days a year</li>
              <li>No minimum order value required</li>
              <li>Real-time live order tracking</li>
            </ul>

            <div className="flex items-center gap-3 *:text-white *:cursor-pointer">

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

        <motion.div initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{ duration: 1.5 }} className="py-5 md:py-15 mx-5 text-white ml-auto mr-0 md:w-1/2 text-right">
          <div className="text-white flex flex-col items-start gap-5 *:ml-auto *:mr-0">
            <div className="flex flex-col items-end gap-2 ml-auto mr-0">
              <div className="w-8 h-8 md:w-12 md:h-12 overflow-hidden rounded-lg md:rounded-xl">
                <Image className="w-full h-full object-cover" width={100} height={20} src={logo} alt="Company Logo" />
              </div>
              <span className="text-red-700 font-bold text-lg">Vendor App</span>
            </div>
            <h1 className={`text-4xl md:text-7xl font-bold`}>
              Turn Your Store Into
              <br />
              a 24/7 Digital
              <br />
              Business.
            </h1>
            <p className="md:text-xl">
              Customers near you are searching right now. We help local kiryana
              <br />
              stores and pharmacies reach them instantly and boost sales around
              <br />
              the block.
            </p>

            <ul dir="rtl" className="list-disc list-inside marker:text-red-600 marker:text-2xl grid grid-cols-1 md:grid-cols-2 md:gap-5 *:text-[1rem]">
              <li>Instant online visibility in your area</li>
              <li>Reach thousands of nearby customers</li>
              <li>Increase daily sales volume significantly</li>
              <li>Simple digital inventory managemant</li>
            </ul>

            <div className="flex items-center gap-3 *:text-white *:cursor-pointer">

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

        <motion.div initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{ duration: 1.5 }} className="py-5 md:py-15 mx-5 text-white ml-0 mr-auto md:w-1/2">
          <div className="text-white flex flex-col items-start gap-5">
            <div className="flex flex-col items-start gap-2">
              <div className="w-8 h-8 md:w-12 md:h-12 overflow-hidden rounded-lg md:rounded-xl">
                <Image className="w-full h-full object-cover" width={100} height={20} src={logo} alt="Company Logo" />
              </div>
              <span className="text-red-700 font-bold text-lg">Rider App</span>
            </div>
            <h1 className={`text-4xl md:text-7xl font-bold`}>
              Work When You
              <br />
              Want. Earn What You
              <br />
              Deserve.
            </h1>
            <p className="md:text-xl">
              Choose your hours, accept deliveries, and get paid. This isn't justify
              <br />
              delivery; it's building opportunity and being the engine that keeps
              <br />
              Pakistan moving.
            </p>

            <ul className="list-disc list-inside marker:text-red-600 marker:text-2xl grid grid-cols-1 md:grid-cols-2 md:gap-5 *:text-[1rem]">
              <li>Complete flexibility in working hours</li>
              <li>Instant earning withdrawal options</li>
              <li>Performance based bonuses and incentives</li>
              <li>Rider Insurance coverage included</li>
            </ul>

            <div className="flex items-center gap-3 *:text-white *:cursor-pointer">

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

        <Banner />
      </motion.main>
    </>
  )
}