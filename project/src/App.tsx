import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Languages, Loader } from 'lucide-react';
import LanguageSelector from './components/LanguageSelector';
import TranslationCard from './components/TranslationCard';
import SwapButton from './components/SwapButton';
import { languages, Language } from './data/languages';
import { useTranslator } from './hooks/useTranslator';

function App() {
  const [sourceLanguage, setSourceLanguage] = useState<Language>(languages[0]); // English
  const [targetLanguage, setTargetLanguage] = useState<Language>(languages[1]); // Tamil
  const [sourceText, setSourceText] = useState('');
  const [isSourceOpen, setIsSourceOpen] = useState(false);
  const [isTargetOpen, setIsTargetOpen] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  
  const { translate, isTranslating, translatedText, setTranslatedText } = useTranslator();

  useEffect(() => {
    if (sourceText.trim()) {
      const timeoutId = setTimeout(() => {
        translate(sourceText, sourceLanguage, targetLanguage);
      }, 500);
      return () => clearTimeout(timeoutId);
    } else {
      setTranslatedText('');
    }
  }, [sourceText, sourceLanguage, targetLanguage, translate, setTranslatedText]);

  const handleSwapLanguages = () => {
    setSourceLanguage(targetLanguage);
    setTargetLanguage(sourceLanguage);
    setSourceText(translatedText);
    setTranslatedText(sourceText);
  };

  const handleCopy = async () => {
    if (translatedText) {
      await navigator.clipboard.writeText(translatedText);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-20 left-20 w-72 h-72 bg-white/10 rounded-full blur-3xl"
          animate={{
            x: [0, 100, 0],
            y: [0, -100, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        />
        <motion.div
          className="absolute bottom-20 right-20 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl"
          animate={{
            x: [0, -150, 0],
            y: [0, 100, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <motion.div
            className="inline-flex items-center gap-3 mb-4"
            whileHover={{ scale: 1.05 }}
          >
            <Languages className="w-12 h-12 text-white" />
            <h1 className="text-5xl font-bold text-white">
              LinguaFlow
            </h1>
          </motion.div>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Break language barriers with our AI-powered translator. 
            Translate between 19+ languages instantly with beautiful animations.
          </p>
        </motion.div>

        {/* Main Translation Interface */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-6xl mx-auto"
        >
          {/* Language Selectors */}
          <div className="flex items-center justify-between mb-8 gap-4">
            <LanguageSelector
              selectedLanguage={sourceLanguage}
              languages={languages}
              onLanguageSelect={setSourceLanguage}
              isOpen={isSourceOpen}
              onToggle={() => setIsSourceOpen(!isSourceOpen)}
              position="left"
            />

            <SwapButton onSwap={handleSwapLanguages} />

            <LanguageSelector
              selectedLanguage={targetLanguage}
              languages={languages}
              onLanguageSelect={setTargetLanguage}
              isOpen={isTargetOpen}
              onToggle={() => setIsTargetOpen(!isTargetOpen)}
              position="right"
            />
          </div>

          {/* Translation Cards */}
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              layout
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <TranslationCard
                title={`${sourceLanguage.flag} ${sourceLanguage.name}`}
                text={sourceText}
                onTextChange={setSourceText}
                placeholder="Enter text to translate..."
              />
            </motion.div>

            <motion.div
              layout
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="relative"
            >
              <TranslationCard
                title={`${targetLanguage.flag} ${targetLanguage.name}`}
                text={translatedText}
                onTextChange={() => {}}
                placeholder="Translation will appear here..."
                isReadOnly
                showCopyButton
                onCopy={handleCopy}
                isCopied={isCopied}
              />
              
              <AnimatePresence>
                {isTranslating && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 flex items-center justify-center bg-black/20 backdrop-blur-sm rounded-2xl"
                  >
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    >
                      <Loader className="w-8 h-8 text-white" />
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Quick Phrases */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-12"
          >
            <h3 className="text-2xl font-semibold text-white mb-6 text-center">
              Quick Phrases
            </h3>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                'Hello', 'How are you?', 'Thank you', 'Good Morning', 
                'Welcome', 'Goodbye', 'I love you', 'What is your name?'
              ].map((phrase, index) => (
                <motion.button
                  key={phrase}
                  onClick={() => setSourceText(phrase)}
                  className="px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 text-white hover:bg-white/20 transition-all duration-300"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {phrase}
                </motion.button>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-16 text-white/60"
        >
          <p>© 2025 LinguaFlow. Breaking language barriers with style.</p>
        </motion.footer>
      </div>
    </div>
  );
}

export default App;