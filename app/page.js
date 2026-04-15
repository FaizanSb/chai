'use client'

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Home() {

  // Common motion variant for sections
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="parent min-h-screen">

      {/* Header Section */}
      <motion.div
        className="text-white mt-20 px-4"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
        variants={fadeUp}
      >
        <h1 className="font-bold text-center text-3xl sm:text-4xl md:text-5xl flex flex-wrap items-center justify-center gap-3">
          Buy Me a Chai
          <img
            src="/images/wired-outline-571-black-tea-hover-pinch.gif"
            alt="cup of chai"
            width={50}
            className="inline-block align-middle w-10 sm:w-12 md:w-14"
          />
        </h1>

        <p className="text-base sm:text-lg text-center max-w-xl mx-auto mt-3 px-2">
          A crowdfunding platform for creators. Get funded by your community. Start Now
        </p>

        <div className="flex flex-wrap gap-3 justify-center mt-4 px-2">
          <Link href="/about">
            <button className="text-white bg-gradient-to-r from-purple-500 to-pink-500 hover:bg-gradient-to-l focus:ring-4 focus:outline-none focus:ring-purple-200 dark:focus:ring-purple-800 font-medium text-sm sm:text-base px-4 py-2.5 rounded cursor-pointer">
              About Us
            </button>
          </Link>
          <Link href="/start">
            <button className="text-white bg-gradient-to-r from-purple-500 to-pink-500 hover:bg-gradient-to-l focus:ring-4 focus:outline-none focus:ring-purple-200 dark:focus:ring-purple-800 font-medium text-sm sm:text-base px-4 py-2.5 rounded cursor-pointer">
              Start Here
            </button>
          </Link>
        </div>

        <div className="line bg-gray-600 h-0.5 my-6"></div>
      </motion.div>

      {/* Middle Section */}
      <motion.div
        className="middle text-white my-5 container mx-auto px-4"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
        variants={fadeUp}
      >
        <h3 className="font-bold text-2xl sm:text-3xl text-center mb-3">
          Your Fans Can Buy You a Chai
        </h3>

        <div className="flex flex-wrap items-center justify-center sm:justify-around gap-5 mt-4">

          {/* Card 1 */}
          <motion.div
            className="bg-gray-700 p-3 w-32 h-32 sm:w-36 sm:h-36 rounded-2xl flex flex-col items-center text-center shadow-lg hover:scale-105 transition"
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 20 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <img src="/images/man.gif" alt="man" className="w-16 h-16 sm:w-20 sm:h-20" />
            <p className="mt-1 text-sm font-semibold">Fund Yourself</p>
            <p className="text-[10px] text-gray-300">Your fans are available</p>
          </motion.div>

          {/* Card 2 */}
          <motion.div
            className="bg-gray-700 p-3 w-32 h-32 sm:w-36 sm:h-36 rounded-2xl flex flex-col items-center text-center shadow-lg hover:scale-105 transition"
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 20 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <img src="/images/coin.gif" alt="coin" className="w-16 h-16 sm:w-20 sm:h-20" />
            <p className="mt-1 text-sm font-semibold">Fund Yourself</p>
            <p className="text-[10px] text-gray-300">Your fans are available</p>
          </motion.div>

          {/* Card 3 */}
          <motion.div
            className="bg-gray-700 p-3 w-32 h-32 sm:w-36 sm:h-36 rounded-2xl flex flex-col items-center text-center shadow-lg hover:scale-105 transition"
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 20 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <img src="/images/group.gif" alt="group" className="w-16 h-16 sm:w-20 sm:h-20" />
            <p className="mt-1 text-sm font-semibold">Fund Yourself</p>
            <p className="text-[10px] text-gray-300">Your fans are available</p>
          </motion.div>

        </div>
      </motion.div>

      <div className="line bg-gray-600 h-0.5 my-6"></div>

      {/* Support Section */}
      <motion.div
        className="support text-white my-5 container mx-auto px-4"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
        variants={fadeUp}
      >
        <h3 className="font-bold text-2xl sm:text-3xl text-center mb-3">
          Learn More About Us
        </h3>

        <div className="flex justify-center mt-4">
          <div className="w-full max-w-2xl aspect-video">
            <iframe
              className="w-full h-full rounded-xl"
              src="/images/Buy Me a Chai! - Profile 1 - Microsoft​ Edge 2025-12-22 20-17-53.mp4"
              title="YouTube video player"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </motion.div>

    </div>
  );
}
