'use client'

import React from 'react'
import { motion } from 'framer-motion'
import Link from "next/link";

const page = () => {
  return (
    <div className="min-h-screen bg-linear-to-b text-white p-8">
      <div className="max-w-4xl mx-auto">

        {/* Page Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-5xl font-bold mb-8 text-amber-400"
        >
          About Get Me A Chai
        </motion.h1>

        {/* Mission */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mb-8"
        >
          <h2 className="text-3xl font-semibold mb-4">Our Mission</h2>
          <p className="text-lg leading-relaxed">
            Get Me A Chai is a platform that connects creators with their supporters. We believe in making it easy for your audience to support your work through a simple, meaningful gesture.
          </p>
        </motion.section>

        {/* How it Works */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mb-8"
        >
          <h2 className="text-3xl font-semibold mb-4">How It Works</h2>
          <ul className="text-lg space-y-3">
            <li>✓ Create your unique profile</li>
            <li>✓ Share your page with your community</li>
            <li>✓ Receive support from fans and followers</li>
            <li>✓ Build sustainable income doing what you love</li>
          </ul>
        </motion.section>

        {/* Why Choose Us */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mb-8"
        >
          <h2 className="text-3xl font-semibold mb-4">Why Choose Us?</h2>
          <p className="text-lg leading-relaxed">
            Simple, secure, and supportive. No complicated setups or hidden fees. Just a straightforward way for your supporters to say thank you.
          </p>
        </motion.section>

        {/* Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <Link href={'/'}>

           <button className="text-white bg-gradient-to-r from-purple-500 to-pink-500 hover:bg-gradient-to-l focus:ring-4 focus:outline-none focus:ring-purple-200 dark:focus:ring-purple-800 font-medium text-sm sm:text-base px-4 py-2.5 rounded cursor-pointer">
              Go Home
            </button>
          </Link>
        </motion.div>

      </div>
    </div>
  )
}

export default page
