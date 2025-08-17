/* eslint-disable no-unused-vars */
import React from 'react';
import { motion } from 'framer-motion';
import StartIcons, {
  BigTestTubeIcon,
  FlaskIcon,
  LabIcon,
  SolarPanelIcon,
  StarsIcon,
  TestTube,
} from '../assets/icons';
import hero from '../assets/images/new.jpg';
import newHero from '../assets/images/newIm.jpg';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  const iconVariants = {
    hidden: { opacity: 0, scale: 0 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
    hover: {
      scale: 1.1,
      rotate: 5,
      transition: { duration: 0.2 },
    },
  };

  const floatingVariants = {
    animate: {
      y: [-10, 10, -10],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    },
  };

  return (
    <motion.div
      className="flex flex-col justify-center items-center mt-32"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.h1
        className="text-3xl md:text-5xl font-semibold text-[#1A1A1A] px-3 md:px-20 text-center leading-9 md:leading-16 font-popins uppercase"
        variants={itemVariants}
      >
        Redefining The Future Of Laboratory Excellence{' '}
        <motion.span
          className="text-[#07363B]"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          Across Nigeria
        </motion.span>
      </motion.h1>

      <motion.p
        className="font-medium font-popins mt-2 text-[#404040] text-center px-3 md:px-20 text-[16px]"
        variants={itemVariants}
      >
        Premium Lab & Medical Equipment for Schools, Hospitals & Research
        Centers
      </motion.p>

      <motion.div
        className="mt-5 md:mt-12 flex items-center gap-4"
        variants={itemVariants}
      >
        <motion.button
          className="bg-[#07363B] px-8 rounded-full cursor-pointer py-2 text-[#e4e4e4] font-medium"
          whileHover={{
            scale: 1.05,
            backgroundColor: '#134247',
            transition: { duration: 0.2 },
          }}
          whileTap={{ scale: 0.95 }}
        >
          Shop Now
        </motion.button>
        <motion.button
          className="border-1 border-gray-400 px-7 rounded-full cursor-pointer py-2 font-medium text-[#07363B] hover:bg-[#07363B] hover:text-white"
          whileHover={{
            scale: 1.05,
            backgroundColor: '#07363B',
            color: 'white',
            transition: { duration: 0.2 },
          }}
          whileTap={{ scale: 0.95 }}
        >
          Contact Us
        </motion.button>
      </motion.div>

      <motion.div
        className="hidden md:flex justify-between w-full -mt-20 px-2 md:px-4 lg:px-32"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.8 }}
      >
        <motion.div
          className="flex justify-between items-center gap-2 md:gap-10"
          variants={floatingVariants}
          animate="animate"
        >
          <motion.div
            className="border-[1.2px] border-[#07363B] w-[50px] h-[50px] rounded-full flex items-center justify-center"
            variants={iconVariants}
            whileHover="hover"
          >
            <TestTube />
          </motion.div>
          <div className="flex flex-col gap-10">
            <motion.div
              className="bg-[#07363B] w-[50px] h-[50px] rounded-full flex items-center justify-center"
              variants={iconVariants}
              whileHover="hover"
            >
              <StartIcons />
            </motion.div>
            <motion.div
              className="bg-[#e4ffc4] w-[50px] h-[50px] rounded-full flex items-center justify-center"
              variants={iconVariants}
              whileHover="hover"
            >
              <BigTestTubeIcon />
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          className="flex justify-between items-center gap-2 md:gap-10"
          variants={floatingVariants}
          animate="animate"
        >
          <div className="flex flex-col gap-10">
            <motion.div
              className="bg-[#07363B] w-[50px] h-[50px] rounded-full flex items-center justify-center"
              variants={iconVariants}
              whileHover="hover"
            >
              <LabIcon />
            </motion.div>
            <motion.div
              className="bg-[#e4ffc4] w-[50px] h-[50px] rounded-full flex items-center justify-center"
              variants={iconVariants}
              whileHover="hover"
            >
              <FlaskIcon />
            </motion.div>
          </div>
          <motion.div
            className="border-[1.2px] border-[#07363B] w-[50px] h-[50px] rounded-full flex items-center justify-center"
            variants={iconVariants}
            whileHover="hover"
          >
            <SolarPanelIcon currentColor={'#07363B'} />
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.div
        className="flex flex-col items-center mt-5 md:-mt-10"
        variants={itemVariants}
      >
        <motion.div
          className="flex gap-2"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 1.2 }}
        >
          {[...Array(5)].map((_, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 1.4 + index * 0.1 }}
              whileHover={{ scale: 1.2, rotate: 10 }}
            >
              <StarsIcon />
            </motion.div>
          ))}
          <motion.h3
            className="font-popins font-bold text-[#1A1A1A]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.8 }}
          >
            5.0
          </motion.h3>
        </motion.div>
        <motion.h3
          className="text-[#404040] font-medium"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 2.0 }}
        >
          from 80+ reviews
        </motion.h3>
      </motion.div>

      <motion.div
        className="flex flex-wrap px-4 gap-6 items-end"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.0 }}
      >
        <motion.div
          className="mt-10 rounded-2xl h-[300px] w-full lg:w-[300px]"
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.2 }}
        >
          <img
            src={hero}
            alt="new"
            className="h-full w-full object-cover rounded-2xl"
          />
        </motion.div>

        <motion.div
          className="bg-[#07363B] flex-col items-center h-[250px] w-full lg:w-[200px] rounded-2xl flex text-center justify-center text-white"
          whileHover={{ scale: 1.05, backgroundColor: '#134247' }}
          transition={{ duration: 0.2 }}
        >
          <motion.h3
            className="text-2xl font-medium"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 1.5 }}
          >
            100+
          </motion.h3>
          <motion.h4
            className="text-[#e4e4e4]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.7 }}
          >
            Our Esteemed Clients Nationwide, Nigeria
          </motion.h4>
        </motion.div>

        <motion.div
          className="bg-[#e4ffc4] flex-col items-center h-[250px] w-full lg:w-[200px] rounded-2xl flex text-center justify-center"
          whileHover={{ scale: 1.05, backgroundColor: '#d4ffa4' }}
          transition={{ duration: 0.2 }}
        >
          <motion.h3
            className="text-2xl font-medium"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 1.6 }}
          >
            2+
          </motion.h3>
          <motion.h4
            className="px-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.8 }}
          >
            Years of Dedicated Service
          </motion.h4>
        </motion.div>

        <motion.div
          className="rounded-2xl h-[300px] w-full lg:w-[300px]"
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.2 }}
        >
          <img
            src={newHero}
            alt="new"
            className="h-full w-full object-cover rounded-2xl"
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
