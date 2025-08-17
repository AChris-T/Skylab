/* eslint-disable no-unused-vars */
'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDownIcon, ArrowUpIcon } from '../assets/icons';

const faqs = [
  {
    question: 'Can I Buy in Bulk?',
    answer:
      ' Absolutely! We welcome bulk orders. Kindly reach out to us at +234 816 604 1582 or send an email to skyelabequipment@gmail.com for personalized support and pricing',
  },
  {
    question: 'How Can I Track My Order? ',
    answer:
      ' You can easily track your order by clicking the link below and chatting directly with our customer support team: Track via WhatsApp https://wa.me/2348166041582 ',
  },
  {
    question: 'Can we order in bulk?',
    answer:
      'Absolutely. We support bulk procurement for institutions and government bodies with special pricing.',
  },
];

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggle = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="bg-[#07363B] font-popins w-full px-4 lg:px-44  mx-auto  py-12">
      <h2 className="text-3xl text-white font-bold text-center mb-8">
        Frequently Asked Questions
      </h2>
      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="border-b border-gray-300 rounded-md p-4 cursor-pointer bg-[#134247] shadow"
            onClick={() => toggle(index)}
          >
            <div className="flex justify-between items-center">
              <h3 className="text-lg text-white font-medium">{faq.question}</h3>
              {activeIndex === index ? <ArrowUpIcon /> : <ArrowDownIcon />}
            </div>

            <AnimatePresence initial={false}>
              {activeIndex === index && (
                <motion.div
                  key="content"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="mt-3 text-sm text-white">{faq.answer}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
}
