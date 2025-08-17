/* eslint-disable no-unused-vars */
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const mobileMenuVariants = {
    closed: {
      opacity: 0,
      height: 0,
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    },
    open: {
      opacity: 1,
      height: "auto",
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    }
  };

  const menuItemVariants = {
    closed: { opacity: 0, x: -20 },
    open: { opacity: 1, x: 0 }
  };

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="px-4 md:px-10 py-4 flex justify-between font-lora items-center font-bold">
        <motion.h3
          className="font-inter text-xl md:text-2xl"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          whileHover={{ scale: 1.05 }}
        >
          SkyeLab
        </motion.h3>

        {/* Desktop Menu */}
        <motion.div
          className="hidden md:flex gap-6 font-inter"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {['Home', 'About Us', 'Products', 'STEM', 'FAQ'].map((item, index) => (
            <motion.h2
              key={item}
              className="text-sm text-[#404040] cursor-pointer hover:text-[#07363B] transition-colors"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
              whileHover={{
                scale: 1.05,
                color: '#07363B',
                transition: { duration: 0.2 },
              }}
            >
              {item}
            </motion.h2>
          ))}
        </motion.div>

        {/* Desktop Contact Button */}
        <motion.button
          className="hidden md:block bg-[#07363B] px-6 py-2 rounded-full cursor-pointer text-sm text-white font-medium"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          whileHover={{
            scale: 1.05,
            backgroundColor: '#134247',
            transition: { duration: 0.2 },
          }}
          whileTap={{ scale: 0.95 }}
        >
          Contact us
        </motion.button>

        {/* Mobile Menu Button */}
        <motion.button
          className="md:hidden flex flex-col justify-center items-center w-8 h-8"
          onClick={toggleMobileMenu}
          whileTap={{ scale: 0.9 }}
        >
          <motion.span
            className="w-6 h-0.5 bg-[#07363B] mb-1"
            animate={{
              rotate: isMobileMenuOpen ? 45 : 0,
              y: isMobileMenuOpen ? 6 : 0,
            }}
            transition={{ duration: 0.3 }}
          />
          <motion.span
            className="w-6 h-0.5 bg-[#07363B] mb-1"
            animate={{
              opacity: isMobileMenuOpen ? 0 : 1,
            }}
            transition={{ duration: 0.3 }}
          />
          <motion.span
            className="w-6 h-0.5 bg-[#07363B]"
            animate={{
              rotate: isMobileMenuOpen ? -45 : 0,
              y: isMobileMenuOpen ? -6 : 0,
            }}
            transition={{ duration: 0.3 }}
          />
        </motion.button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="md:hidden bg-white border-t border-gray-100"
            variants={mobileMenuVariants}
            initial="closed"
            animate="open"
            exit="closed"
          >
            <div className="px-4 py-4 space-y-4">
              {['Home', 'About Us', 'Products', 'STEM', 'FAQ'].map((item, index) => (
                <motion.div
                  key={item}
                  variants={menuItemVariants}
                  initial="closed"
                  animate="open"
                  transition={{ delay: index * 0.1 }}
                >
                  <motion.h2
                    className="text-base text-[#404040] cursor-pointer py-2 hover:text-[#07363B] transition-colors"
                    whileHover={{ x: 10 }}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item}
                  </motion.h2>
                </motion.div>
              ))}
              <motion.div
                variants={menuItemVariants}
                initial="closed"
                animate="open"
                transition={{ delay: 0.5 }}
              >
                <motion.button
                  className="w-full bg-[#07363B] px-6 py-3 rounded-full cursor-pointer text-sm text-white font-medium mt-4"
                  whileHover={{
                    scale: 1.02,
                    backgroundColor: '#134247',
                    transition: { duration: 0.2 },
                  }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Contact us
                </motion.button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
