import React from 'react';
import { motion } from 'framer-motion';
import { Copy, Check } from 'lucide-react';

interface TranslationCardProps {
  title: string;
  text: string;
  onTextChange: (text: string) => void;
  placeholder: string;
  isReadOnly?: boolean;
  showCopyButton?: boolean;
  onCopy?: () => void;
  isCopied?: boolean;
}

const TranslationCard: React.FC<TranslationCardProps> = ({
  title,
  text,
  onTextChange,
  placeholder,
  isReadOnly = false,
  showCopyButton = false,
  onCopy,
  isCopied = false
}) => {
  return (
    <motion.div
      className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-6 h-full"
      whileHover={{ scale: 1.01 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-white">{title}</h3>
        {showCopyButton && text && (
          <motion.button
            onClick={onCopy}
            className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors duration-200"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <motion.div
              initial={false}
              animate={isCopied ? { scale: [1, 1.2, 1] } : {}}
              transition={{ duration: 0.3 }}
            >
              {isCopied ? (
                <Check className="w-5 h-5 text-green-400" />
              ) : (
                <Copy className="w-5 h-5 text-white/70" />
              )}
            </motion.div>
          </motion.button>
        )}
      </div>
      
      <textarea
        value={text}
        onChange={(e) => onTextChange(e.target.value)}
        placeholder={placeholder}
        readOnly={isReadOnly}
        className="w-full h-32 bg-transparent text-white placeholder-white/50 resize-none focus:outline-none text-lg leading-relaxed"
      />
    </motion.div>
  );
};

export default TranslationCard;