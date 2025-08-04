import { useState, useCallback } from 'react';
import { translateText } from '../utils/translator';
import { Language } from '../data/languages';

export const useTranslator = () => {
  const [isTranslating, setIsTranslating] = useState(false);
  const [translatedText, setTranslatedText] = useState('');

  const translate = useCallback(async (
    text: string, 
    fromLang: Language, 
    toLang: Language
  ) => {
    if (!text.trim()) {
      setTranslatedText('');
      return;
    }

    setIsTranslating(true);
    try {
      const result = await translateText(text, fromLang.code, toLang.code);
      setTranslatedText(result);
    } catch (error) {
      console.error('Translation error:', error);
      setTranslatedText('Translation error occurred');
    } finally {
      setIsTranslating(false);
    }
  }, []);

  return {
    translate,
    isTranslating,
    translatedText,
    setTranslatedText
  };
};