/* eslint-disable no-unused-vars */
import React from 'react';
import { motion } from 'framer-motion';
import micro from '../assets/images/micro.jpg';

export default function Product() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
    hover: {
      y: -10,
      scale: 1.03,
      transition: {
        duration: 0.3,
        ease: 'easeOut',
      },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: 'easeOut',
      },
    },
    hover: {
      scale: 1.05,
      transition: {
        duration: 0.3,
        ease: 'easeOut',
      },
    },
  };

  const buttonVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        delay: 0.3,
      },
    },
    hover: {
      scale: 1.05,
      backgroundColor: '#134247',
      transition: {
        duration: 0.2,
      },
    },
    tap: {
      scale: 0.95,
      transition: {
        duration: 0.1,
      },
    },
  };

  const products = [
    { name: 'Compound Microscope', image: micro },
    { name: 'Compound Microscope', image: micro },
    { name: 'Compound Microscope', image: micro },
  ];

  return (
    <motion.div
      className="flex flex-col gap-10 py-10 justify-center items-center mt-10 md:mt-20"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <motion.h3
          className="text-3xl md:text-4xl font-semibold"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          Our Products
        </motion.h3>
        <motion.h4
          className="text-[#404040] text-sm font-medium mt-1 px-2 md:px-56"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          Browse our collection of lab equipment, STEM kits, and supplies
          available for purchase, quality tools to support your science and
          education needs
        </motion.h4>
      </motion.div>

      <motion.div
        className="grid grid-cols-1 gap-10 lg:grid-cols-3 w-full px-4 md:px-40 md:grid-cols-2"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {products.map((product, index) => (
          <motion.div
            key={index}
            className="rounded-2xl w-full"
            variants={cardVariants}
            whileHover="hover"
          >
            <motion.div
              className="h-[200px] w-full"
              variants={imageVariants}
              whileHover="hover"
            >
              <motion.img
                src={product.image}
                alt={product.name}
                className="rounded-2xl h-full w-full object-contain"
                whileHover={{ scale: 0.9 }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>

            <motion.div
              className="px-2 flex justify-center items-center flex-col gap-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 + index * 0.2 }}
            >
              <motion.h3
                className="text-base font-semibold"
                whileHover={{ color: '#07363B' }}
                transition={{ duration: 0.2 }}
              >
                {product.name}
              </motion.h3>
              <motion.button
                className="bg-[#07363B] w-[200px] md:w-[150px] px-4 rounded-full cursor-pointer py-2 text-base  text-[#e4e4e4] font-medium"
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
              >
                Shop Now
              </motion.button>
            </motion.div>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}
