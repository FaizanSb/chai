'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'

const page = () => {
    return (
        <div className="min-h-screen flex items-center justify-center p-6">
            <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    className="space-y-6"
                >
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.7 }}
                        className="text-5xl md:text-6xl font-bold text-white"
                    >
                        Welcome to Chai
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.6 }}
                        className="text-xl text-amber-100 leading-relaxed"
                    >
                        Discover a world of premium experiences. Start your journey with us today and explore everything we have to offer.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6, duration: 0.5 }}
                        className="space-y-3 flex gap-4"
                    >
                        <Link href="/">
                            <button
                                type="button"
                                className="text-white bg-gradient-to-r from-purple-500 to-pink-500 hover:bg-gradient-to-l focus:ring-4 focus:outline-none focus:ring-purple-200 dark:focus:ring-purple-800 font-medium text-sm sm:text-base px-4 py-2.5 rounded cursor-pointer"
                            >
                              Go Home  
                            </button>
                        </Link>

                        <Link href="/login">
                            <button
                                type="button"
                                className="text-white bg-gradient-to-r from-purple-500 to-pink-500 hover:bg-gradient-to-l focus:ring-4 focus:outline-none focus:ring-purple-200 dark:focus:ring-purple-800 font-medium text-sm sm:text-base px-4 py-2.5 rounded cursor-pointer"
                            >
                                Get Started
                            </button>
                        </Link>
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.9 }}
                        className="text-amber-200 text-sm"
                    >
                        Join thousands of satisfied users worldwide
                    </motion.p>
                </motion.div>

                {/* Image Section */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    className="flex justify-center"
                >
                    <div className="bg-gradient-to-br from-amber-700 to-amber-900 rounded-2xl p-8 w-full aspect-square flex items-center justify-center">
                        <img
                            src="/images/Chai.jpeg"
                            alt="Chai"
                            className="w-full h-full object-cover rounded-lg"
                        />
                    </div>
                </motion.div>

            </div>
        </div>
    )
}

export default page
