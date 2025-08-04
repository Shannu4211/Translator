import React from 'react';
import { motion } from 'framer-motion';
import { RefreshCcw } from 'lucide-react';

interface SwapButtonProps {
  onSwap: () => void;
}

const SwapButton: React.FC<SwapButtonProps> = ({ onSwap }) => {
  return (
    <motion.button
      onClick={onSwap}
      className="p-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full shadow-lg hover:shadow-xl transition-shadow duration-300"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      initial={{ rotate: 0 }}
      whileHover={{ rotate: 180 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <RefreshCcw className="w-6 h-6 text-white" />
    </motion.button>
  );
};

export default SwapButton;