'use client';

import Link from 'next/link';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Mail, DollarSign, Code, Info } from 'lucide-react';
import ThemeToggle from './ui/ThemeToggle';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const menuVariants = {
    closed: {
      opacity: 0,
      height: 0,
      transition: {
        duration: 0.3,
      },
    },
    open: {
      opacity: 1,
      height: 'auto',
      transition: {
        duration: 0.3,
      },
    },
  };

  const linkVariants = {
    hover: {
      scale: 1.05,
      transition: { duration: 0.2 },
    },
    tap: {
      scale: 0.95,
    },
  };

  return (
    <header className="bg-background border-b border-border sticky top-0 z-50 backdrop-blur-md bg-opacity-90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center group">
            <motion.div
              className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent"
              style={{ fontFamily: 'Poppins, sans-serif' }}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              Hunter
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <motion.div variants={linkVariants} whileHover="hover" whileTap="tap">
              <Link
                href="/email-finder"
                className="text-foreground hover:text-primary transition-colors flex items-center gap-2"
              >
                <Mail className="w-4 h-4" />
                Email Finder
              </Link>
            </motion.div>

            <motion.div variants={linkVariants} whileHover="hover" whileTap="tap">
              <Link
                href="/pricing"
                className="text-foreground hover:text-primary transition-colors flex items-center gap-2"
              >
                <DollarSign className="w-4 h-4" />
                Pricing
              </Link>
            </motion.div>

            <motion.div variants={linkVariants} whileHover="hover" whileTap="tap">
              <Link
                href="/api-docs"
                className="text-foreground hover:text-primary transition-colors flex items-center gap-2"
              >
                <Code className="w-4 h-4" />
                API
              </Link>
            </motion.div>

            <motion.div variants={linkVariants} whileHover="hover" whileTap="tap">
              <Link
                href="/about"
                className="text-foreground hover:text-primary transition-colors flex items-center gap-2"
              >
                <Info className="w-4 h-4" />
                About
              </Link>
            </motion.div>
          </nav>

          {/* CTA & Theme Toggle */}
          <div className="hidden md:flex items-center space-x-4">
            <ThemeToggle />
            
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                href="/login"
                className="text-foreground hover:text-primary transition-colors font-medium"
              >
                Log in
              </Link>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                href="/signup"
                className="bg-gradient-primary text-white px-6 py-2 rounded-lg hover:opacity-90 transition-opacity font-medium shadow-custom-md"
              >
                Sign up
              </Link>
            </motion.div>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center gap-3">
            <ThemeToggle />
            <motion.button
              className="p-2 text-foreground"
              onClick={() => setIsOpen(!isOpen)}
              whileTap={{ scale: 0.95 }}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </motion.button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              className="md:hidden overflow-hidden"
              variants={menuVariants}
              initial="closed"
              animate="open"
              exit="closed"
            >
              <nav className="flex flex-col space-y-4 py-4 border-t border-border">
                <Link
                  href="/email-finder"
                  className="text-foreground hover:text-primary transition-colors flex items-center gap-2"
                  onClick={() => setIsOpen(false)}
                >
                  <Mail className="w-4 h-4" />
                  Email Finder
                </Link>
                <Link
                  href="/pricing"
                  className="text-foreground hover:text-primary transition-colors flex items-center gap-2"
                  onClick={() => setIsOpen(false)}
                >
                  <DollarSign className="w-4 h-4" />
                  Pricing
                </Link>
                <Link
                  href="/api-docs"
                  className="text-foreground hover:text-primary transition-colors flex items-center gap-2"
                  onClick={() => setIsOpen(false)}
                >
                  <Code className="w-4 h-4" />
                  API
                </Link>
                <Link
                  href="/about"
                  className="text-foreground hover:text-primary transition-colors flex items-center gap-2"
                  onClick={() => setIsOpen(false)}
                >
                  <Info className="w-4 h-4" />
                  About
                </Link>
                <Link
                  href="/login"
                  className="text-foreground hover:text-primary transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  Log in
                </Link>
                <Link
                  href="/signup"
                  className="bg-gradient-primary text-white px-6 py-2 rounded-lg text-center shadow-custom-md"
                  onClick={() => setIsOpen(false)}
                >
                  Sign up
                </Link>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
