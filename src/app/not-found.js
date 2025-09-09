// src/app/NotFoundClient.js
"use client";

import { motion } from 'framer-motion';
import Link from 'next/link';
import Metadata from './components/Metadata';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-900 to-purple-900 text-white">
      <Metadata 
        title="Page Not Found - makame mawe"
        description="Oops! The page you're looking for doesn't exist. Let's get you back on track."
        keywords="404, not found, page not found, error, Meck Stones, portfolio"
      />
      <div className="container mx-auto px-4 py-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-6xl md:text-8xl font-bold mb-6">404</h1>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Page Not Found</h2>
          <p className="text-xl mb-10 max-w-2xl mx-auto">
            Oops! The page you&apos;re looking for Don&apos;t exist or has been moved.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
            <Link 
              href="/" 
              className="bg-white text-blue-900 font-bold py-3 px-8 rounded-full hover:bg-gray-100 transition duration-300 transform hover:scale-105 inline-block"
            >
              Go Home
            </Link>
            <Link 
              href="/contact" 
              className="bg-transparent border-2 border-white text-white font-bold py-3 px-8 rounded-full hover:bg-white hover:text-blue-900 transition duration-300 inline-block"
            >
              Contact Me
            </Link>
          </div>
          
          <div className="max-w-lg mx-auto">
            <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-64 mx-auto mb-8" />
            <p className="text-lg">
              While you&apos;re here, feel free to explore my portfolio or get in touch with me.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}