
import { motion } from 'framer-motion'
import { ArrowRight, Download } from 'lucide-react'

import profileImg from '../assets/aman.png'

export default function Hero({ showToast }) {
  const fadeUp = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' }
    }
  }

  return (
    <header
      id="top"
      className="hero-gradient min-h-screen w-11/12 max-w-4xl mx-auto text-center flex flex-col items-center justify-center gap-4 pt-24 pb-12"
    >
      {/* Profile Avatar */}
      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        className="relative mb-2"
      >
        <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-full p-1 bg-gradient-to-tr from-fuchsia-500 via-rose-400 to-amber-400 shadow-lg">
          <img
            src={profileImg}
            alt="Aman Ali"
            className="w-full h-full object-cover rounded-full border-4 border-white dark:border-darkTheme"
          />
        </div>

        <span
          className="absolute bottom-1 right-1 bg-emerald-500 w-4 h-4 rounded-full border-2 border-white dark:border-darkTheme"
          title="Available for opportunities"
        />
      </motion.div>

      {/* Greeting */}
      <motion.h3
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.2 }}
        className="flex items-center justify-center gap-2 text-xl md:text-2xl font-ovo text-gray-700 dark:text-gray-200"
      >
        Hi! I'm Aman Ali
        <span className="text-2xl animate-bounce">👋</span>
      </motion.h3>

      {/* Main Heading */}
      <motion.h1
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.4 }}
        className="text-3xl sm:text-6xl lg:text-[64px] font-ovo leading-tight tracking-tight text-gray-900 dark:text-white"
      >
        Fullstack Developer.
      </motion.h1>

      {/* Description */}
      <motion.p
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.6 }}
        className="max-w-2xl mx-auto font-ovo text-gray-600 dark:text-gray-300 text-base sm:text-lg leading-relaxed mt-1"
      >
        MERN stack developer from Bihar, currently pursuing BCA at
        Jaipur National University, Jaipur. I enjoy building responsive
        web interfaces and practical applications using JavaScript,
        React, and modern web technologies.
      </motion.p>

      {/* Buttons */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.8 }}
        className="flex flex-col sm:flex-row items-center gap-4 mt-5"
      >
        <a
          href="#contact"
          className="px-8 py-3.5 rounded-full bg-gradient-to-r from-fuchsia-600 to-orange-500 text-white font-medium flex items-center gap-2 shadow-md hover:opacity-95 hover:-translate-y-0.5 transition duration-300"
        >
          Contact Me
          <ArrowRight className="w-4 h-4" />
        </a>

        <a
          href="/AmanResume.pdf"
          download="Aman Resume.pdf"
          onClick={() => showToast('Resume downloading...')}
          className="px-8 py-3.5 rounded-full border border-gray-400 dark:border-white/40 bg-white dark:bg-white/5 text-gray-800 dark:text-white font-medium flex items-center gap-2 hover:bg-gray-50 dark:hover:bg-white/10 hover:-translate-y-0.5 transition duration-300 cursor-pointer"
        >
          My Resume
          <Download className="w-4 h-4" />
        </a>
      </motion.div>
    </header>
  )
}
