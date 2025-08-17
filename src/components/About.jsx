/* eslint-disable no-unused-vars */
import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrouUp,
  BoxIcon,
  DeliveryIcon,
  GearCogIcon,
  SolarPanelIcon,
  ToolsIcon,
} from '../assets/icons';

export default function About() {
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
      scale: 1.02,
      transition: {
        duration: 0.3,
        ease: 'easeOut',
      },
    },
  };

  const iconVariants = {
    hidden: { opacity: 0, rotate: -180 },
    visible: {
      opacity: 1,
      rotate: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
    hover: {
      rotate: 360,
      scale: 1.1,
      transition: {
        duration: 0.5,
        ease: 'easeInOut',
      },
    },
  };

  const services = [
    {
      icon: <BoxIcon />,
      title: 'Laboratory Equipment & Supplies',
      description:
        'We supply premium lab equipment, certified reagents, and essential glassware to schools, hospitals, and research institutes.',
    },
    {
      icon: <ToolsIcon />,
      title: 'Laboratory Design & Setup',
      description:
        'We supply premium lab equipment, certified reagents, and essential glassware to schools, hospitals, and research institutes.',
    },
    {
      icon: <DeliveryIcon />,
      title: 'Procurement & Project Support',
      description:
        'We manage procurement, assist with proposals and tenders, and collaborate with schools, institutions, and government bodies.',
    },
    {
      icon: <SolarPanelIcon />,
      title: 'STEM Education & Kits',
      description:
        'We deliver hands-on STEM kits, curriculum-integrated learning, and tech training programs to empower students in coding, robotics, electronics, and engineering design',
    },
    {
      icon: <GearCogIcon />,
      title: 'Training & Equipment Management',
      description:
        'We provide expert-led training, equipment maintenance support, and professional installation services for lab technicians, educators, and institutional staff.',
    },
    {
      icon: <DeliveryIcon />,
      title: 'Nationwide Logistics & Delivery',
      description:
        'We ensure safe packaging, nationwide delivery through trusted partners, and bulk order fulfillment for institutions and government bodies.',
    },
  ];

  return (
    <motion.div
      className="bg-[#07363B] text-white flex flex-col gap-10 py-10 justify-center items-center mt-10 md:mt-20"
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
          className="text-xl md:text-4xl font-semibold"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          What We Do
        </motion.h3>
        <motion.h4
          className="text-[#cfcccc] font-medium mt-1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          Empowering Science Through Innovation
        </motion.h4>
      </motion.div>

      <motion.div
        className="grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2 w-full gap-3 px-3 lg:px-40"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {services.map((service, index) => (
          <motion.div
            key={index}
            className="bg-[#134247] w-full flex flex-col gap-14 rounded-2xl px-5 py-3"
            variants={cardVariants}
            whileHover="hover"
          >
            <motion.div
              className="flex justify-between items-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
            >
              <motion.div variants={iconVariants} whileHover="hover">
                {service.icon}
              </motion.div>
              <motion.div variants={iconVariants} whileHover="hover">
                <ArrouUp />
              </motion.div>
            </motion.div>

            <motion.div
              className="flex flex-col gap-1"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 1.0 + index * 0.1 }}
            >
              <motion.h3
                className="text-sm font-semibold font-inter"
                whileHover={{ color: '#e4ffc4' }}
                transition={{ duration: 0.2 }}
              >
                {service.title}
              </motion.h3>
              <motion.h3
                className="text-xs text-[#eae8e8] font-medium mb-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 1.2 + index * 0.1 }}
              >
                {service.description}
              </motion.h3>
            </motion.div>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}
