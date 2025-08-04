import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

interface Language {
  code: string;
  name: string;
  flag: string;
}

interface LanguageSelectorProps {
  selectedLanguage: Language;
  languages: Language[];
  onLanguageSelect: (language: Language) => void;
  isOpen: boolean;
  onToggle: () => void;
  position: 'left' | 'right';
}

const LanguageSelector: React.FC<LanguageSelectorProps> = ({
  selectedLanguage,
  languages,
  onLanguageSelect,
  isOpen,
  onToggle,
  position
}) => {
  return (
    <div className="relative">
      <motion.button
        onClick={onToggle}
        className="flex items-center gap-3 px-4 py-3 bg-white/10 backdrop-blur-md rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-300 min-w-[160px]"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <span className="text-2xl">{selectedLanguage.flag}</span>
        <span className="font-medium text-white flex-1 text-left">{selectedLanguage.name}</span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown className="w-5 h-5 text-white/70" />
        </motion.div>
      </motion.button>

      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ 
          opacity: isOpen ? 1 : 0, 
          y: isOpen ? 0 : -10,
          pointerEvents: isOpen ? 'auto' : 'none'
        }}
        transition={{ duration: 0.2 }}
        className={`absolute top-full mt-2 bg-white/95 backdrop-blur-md rounded-xl border border-white/20 shadow-2xl overflow-hidden z-50 min-w-[200px] ${
          position === 'right' ? 'right-0' : 'left-0'
        }`}
      >
        {languages.map((language, index) => (
          <motion.button
            key={language.code}
            onClick={() => {
              onLanguageSelect(language);
              onToggle();
            }}
            className="w-full flex items-center gap-3 px-4 py-3 hover:bg-blue-50 transition-colors duration-200 text-left"
            initial={{ opacity: 0, x: position === 'right' ? 20 : -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ backgroundColor: 'rgba(59, 130, 246, 0.1)' }}
          >
            <span className="text-2xl">{language.flag}</span>
            <span className="font-medium text-gray-800">{language.name}</span>
          </motion.button>
        ))}
      </motion.div>
    </div>
  );
};

export default LanguageSelector;