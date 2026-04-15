'use client';
import React from 'react';
import { useSession, signIn } from "next-auth/react";
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { motion } from "framer-motion";

const Page = () => {
  const { data: session } = useSession();
  const router = useRouter();

  // Redirect logged-in users to dashboard
  useEffect(() => {
    if (session) {
      router.push('/dashboard');
    }
  }, [session, router]);

  // Framer Motion variants
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 120, damping: 20 } },
  };

  return (
    <div className='text-white py-14 text-center container mx-auto min-h-[50vh]'>
      <motion.h1
      className='font-bold text-3xl text-center my-6'
      initial={{ scale: 0.8, opacity: 0, y: -20 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      transition={{
        type: 'spring',
        stiffness: 260,
        damping: 20,
        duration: 0.6
      }}
    >
      Login/Signup to Get your fans to support you
    </motion.h1>

      {/* Social Buttons */}
      <motion.div
        className="social-login-button flex justify-center items-center flex-col my-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="px-6 sm:px-0 max-w-sm space-y-3">
          {/* Google */}
          <motion.button
            variants={itemVariants}
            type="button"
            className="text-white w-full bg-[#4285F4] hover:bg-[#4285F4]/90 focus:ring-4 
            focus:outline-none focus:ring-[#4285F4]/50 font-medium rounded-lg text-sm 
            px-5 py-2.5 text-center inline-flex items-center left cursor-pointer"
          >
            <svg className="mr-2 -ml-1 w-4 h-4" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512">
              <path fill="currentColor" d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 123 24.5 166.3 64.9l-67.5 64.9C258.5 52.6 94.3 116.6 94.3 256c0 86.5 69.1 156.6 153.7 156.6 98.2 0 135-70.4 140.8-106.9H248v-85.3h236.1c2.3 12.7 3.9 24.9 3.9 41.4z" />
            </svg>
            Sign up with Google
          </motion.button>

          {/* LinkedIn */}
          <motion.button
            variants={itemVariants}
            type="button"
            className="text-white w-full bg-[#4285F4] hover:bg-[#4285F4]/90 focus:ring-4 
            focus:outline-none focus:ring-[#0077B5]/50 font-medium rounded-lg text-sm 
            px-5 py-2.5 text-center inline-flex items-center left cursor-pointer"
          >
            <svg className="mr-2 -ml-1 w-4 h-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512">
              <path fill="currentColor" d="M100.28 448H7.4V148.9h92.88zm-46.44-340a53.67 53.67 0 1 1 53.67-53.67 53.66 53.66 0 0 1-53.66 53.66zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.3 0-55.7 37.7-55.7 76.7V448h-92.78V148.9h89.08v40.8h1.3a97.71 97.71 0 0 1 87.9-48.3c94 0 111.2 61.9 111.2 142.3z" />
            </svg>
            Sign up with LinkedIn
          </motion.button>

          {/* Twitter / X */}
          <motion.button
            variants={itemVariants}
            type="button"
            className="text-white w-full bg-[#4285F4] hover:bg-[#4285F4]/90 focus:ring-4 
            focus:outline-none focus:ring-[#1DA1F2]/50 font-medium rounded-lg text-sm 
            px-5 py-2.5 text-center inline-flex items-center left cursor-pointer"
          >
            <svg className="mr-2 -ml-1 w-4 h-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.244 2H21.5l-7.14 8.2L22 22h-7.26l-5.21-6.8L3.9 22H.64l7.56-8.7L2 2h7.28l4.66 6.06L18.24 2zm-2.43 17.31h2.43L8.53 4.59H6.03l9.79 14.72z" />
            </svg>
            Sign up with X (Twitter)
          </motion.button>

          {/* Facebook */}
          <motion.button
            variants={itemVariants}
            type="button"
            className="text-white w-full bg-[#4285F4] hover:bg-[#4285F4]/90 focus:ring-4 
            focus:outline-none focus:ring-[#1877F2]/50 font-medium rounded-lg text-sm 
            px-5 py-2.5 text-center inline-flex items-center left cursor-pointer"
          >
            <svg className="mr-2 -ml-1 w-4 h-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512">
              <path fill="currentColor" d="M279.14 288l14.22-92.66h-88.91V127.4c0-25.35 12.42-50.06 52.24-50.06H295V6.26S277.43 0 256.36 0c-73.22 0-121.14 44.38-121.14 124.72V195.3H73.33V288h61.89v224h100.17V288z" />
            </svg>
            Sign up with Facebook
          </motion.button>

          {/* GitHub */}
          <motion.button
            variants={itemVariants}
            type="button"
            onClick={() => signIn('github')}
            className="text-white w-full bg-[#4285F4] hover:bg-[#4285F4]/90 focus:ring-4 
            focus:outline-none focus:ring-[#1877F2]/50 font-medium rounded-lg text-sm 
            px-5 py-2.5 text-center inline-flex items-center left cursor-pointer"
          >
            <svg className="mr-2 -ml-1 w-4 h-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 .5A12 12 0 0 0 8.21 23.92c.6.1.82-.26.82-.58v-2.02c-3.34.73-4.04-1.61-4.04-1.61A3.17 3.17 0 0 0 3.9 17.7c-1.09-.74.08-.73.08-.73a2.52 2.52 0 0 1 1.84 1.24 2.56 2.56 0 0 0 3.5 1 2.57 2.57 0 0 1 .76-1.61c-2.66-.3-5.47-1.34-5.47-5.95a4.66 4.66 0 0 1 1.24-3.24 4.34 4.34 0 0 1 .12-3.19s1-.32 3.3 1.24a11.38 11.38 0 0 1 6 0c2.31-1.56 3.3-1.24 3.3-1.24a4.34 4.34 0 0 1 .12 3.19 4.66 4.66 0 0 1 1.24 3.24c0 4.62-2.82 5.64-5.5 5.93a2.88 2.88 0 0 1 .82 2.24v3.32c0 .33.22.7.82.58A12 12 0 0 0 12 .5Z" />
            </svg>
            Sign up with GitHub
          </motion.button>

        </div>
      </motion.div>
    </div>
  );
};

export default Page;
