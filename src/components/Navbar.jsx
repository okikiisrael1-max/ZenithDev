import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import 'bootstrap-icons/font/bootstrap-icons.css'
import logo from '../assets/logo.png'

const Navbar = () => {
  const [openMenu, setOpenMenu] = useState(false)

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About', href: '#about' },
    { name: 'Service', href: '#service' },
    { name: 'Project', href: '#project' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <>
      {/* Navbar */}
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="
          fixed left-1/2 top-3 z-60 w-[calc(100%-1.5rem)] max-w-7xl -translate-x-1/2 rounded-2xl border border-white/10 bg-slate-950/75 shadow-2xl shadow-black/20 backdrop-blur-2xl
        "
      >
        <div className="flex items-center justify-between px-4 py-2.5 sm:px-6">
          
          {/* Logo */}
          <div className="flex h-10 items-center gap-2 overflow-hidden">
          <img src={logo} alt="Onakomaya Israel logo" className="h-16 w-auto" />
          </div>

          {/* Desktop Menu */}
          <ul className="hidden items-center gap-7 text-sm text-gray-400 sm:flex">
            {navLinks.map((link, i) => (
              <li key={i} className="group relative">
                <a href={link.href} className="transition hover:text-cyan-300">
                  {link.name}
                </a>
                {/* Neon underline */}
                <span className="
                  absolute -bottom-1 left-0 w-0 h-0.5
                  bg-linear-to-r from-purple-500 to-blue-500
                  transition-all duration-300
                  group-hover:w-full
                " />
              </li>
            ))}
          </ul>

          {/* Desktop Button */}
          <a href="http://wa.me/09162629299" target='_blank' className="hidden sm:block">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="
                h-10 w-32 rounded-xl text-sm font-semibold text-slate-950
                bg-gradient-to-r from-cyan-300 to-blue-400
                shadow-[0_0_25px_rgba(139,92,246,0.5)]
                hover:shadow-[0_0_40px_rgba(139,92,246,0.8)]
                transition
              "
            >
              Let’s talk
            </motion.button>
          </a>

          {/* Mobile Toggle */}
          <button
            onClick={() => setOpenMenu(!openMenu)}
            aria-label="Open navigation"
            className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xl text-white sm:hidden"
          >
            <i className="bi bi-list"></i>
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {openMenu && (
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            transition={{ duration: 0.4 }}
            className="
              fixed inset-0 z-50
              bg-black/90 backdrop-blur-xl
              flex flex-col gap-6 p-6 pt-16
            "
          >
            <button
              onClick={() => setOpenMenu(false)}
              className="absolute top-4 right-4 text-2xl text-white"
            >
              <i className="bi bi-x-lg"></i>
            </button>

            {navLinks.map((link, i) => (
              <motion.a
                key={i}
                href={link.href}
                onClick={() => setOpenMenu(false)}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                className="
                  text-lg font-medium text-gray-300
                  hover:text-white
                  border-b border-white/10 pb-3
                "
              >
                {link.name}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navbar
