'use client';

import { motion } from 'framer-motion';

export default function WhatsAppButton() {
  const phoneNumber = '+212615076815';
  const message = encodeURIComponent('Hello! I\'m interested in learning more about your language programs. Could you help me get started?');

  return (
    <motion.a
      href={`https://wa.me/${phoneNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-8 left-8 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-colors z-50 flex items-center gap-2"
    >
      <span className="text-3xl">💬</span>
    </motion.a>
  );
}
