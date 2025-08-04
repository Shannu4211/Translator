// Mock translation service - In a real app, you'd use Google Translate API, Azure Translator, etc.
const translations: Record<string, Record<string, string>> = {
  'en-ta': {
    'hello': 'வணக்கம்',
    'how are you': 'நீங்கள் எப்படி இருக்கிறீர்கள்',
    'good morning': 'காலை வணக்கம்',
    'thank you': 'நன்றி',
    'welcome': 'வரவேற்கிறேன்',
    'goodbye': 'பிரியாவிடை',
    'yes': 'ஆம்',
    'no': 'இல்லை',
    'please': 'தயவு செய்து',
    'sorry': 'மன்னிக்கவும்',
    'i love you': 'நான் உன்னை காதலிக்கிறேன்',
    'what is your name': 'உங்கள் பெயர் என்ன',
    'nice to meet you': 'உங்களை சந்தித்ததில் மகிழ்ச்சி'
  },
  'en-es': {
    'hello': 'hola',
    'how are you': '¿cómo estás?',
    'good morning': 'buenos días',
    'thank you': 'gracias',
    'welcome': 'bienvenido',
    'goodbye': 'adiós',
    'yes': 'sí',
    'no': 'no',
    'please': 'por favor',
    'sorry': 'lo siento',
    'i love you': 'te amo',
    'what is your name': '¿cuál es tu nombre?',
    'nice to meet you': 'mucho gusto'
  },
  'en-fr': {
    'hello': 'bonjour',
    'how are you': 'comment allez-vous',
    'good morning': 'bonjour',
    'thank you': 'merci',
    'welcome': 'bienvenue',
    'goodbye': 'au revoir',
    'yes': 'oui',
    'no': 'non',
    'please': 's\'il vous plaît',
    'sorry': 'désolé',
    'i love you': 'je t\'aime',
    'what is your name': 'quel est votre nom',
    'nice to meet you': 'ravi de vous rencontrer'
  },
  'en-hi': {
    'hello': 'नमस्ते',
    'how are you': 'आप कैसे हैं',
    'good morning': 'सुप्रभात',
    'thank you': 'धन्यवाद',
    'welcome': 'स्वागत है',
    'goodbye': 'अलविदा',
    'yes': 'हाँ',
    'no': 'नहीं',
    'please': 'कृपया',
    'sorry': 'माफ़ करें',
    'i love you': 'मैं तुमसे प्यार करता हूँ',
    'what is your name': 'आपका नाम क्या है',
    'nice to meet you': 'आपसे मिलकर खुशी हुई'
  },
  'en-te': {
    'hello': 'హలో',
    'how are you': 'మీరు ఎలా ఉన్నారు',
    'good morning': 'శుభోదయం',
    'thank you': 'ధన్యవాదాలు',
    'welcome': 'స్వాగతం',
    'goodbye': 'వీడ్కోలు',
    'yes': 'అవును',
    'no': 'లేదు',
    'please': 'దయచేసి',
    'sorry': 'క్షమించండి',
    'i love you': 'నేను నిన్ను ప్రేమిస్తున్నాను',
    'what is your name': 'మీ పేరు ఏమిటి',
    'nice to meet you': 'మిమ్మల్ని కలవడం ఆనందంగా ఉంది'
  },
  'en-mr': {
    'hello': 'नमस्कार',
    'how are you': 'तुम्ही कसे आहात',
    'good morning': 'शुभ सकाळ',
    'thank you': 'धन्यवाद',
    'welcome': 'स्वागत आहे',
    'goodbye': 'निरोप',
    'yes': 'होय',
    'no': 'नाही',
    'please': 'कृपया',
    'sorry': 'माफ करा',
    'i love you': 'मी तुझ्यावर प्रेम करतो',
    'what is your name': 'तुमचे नाव काय आहे',
    'nice to meet you': 'तुम्हाला भेटून आनंद झाला'
  },
  'en-gu': {
    'hello': 'નમસ્તે',
    'how are you': 'તમે કેમ છો',
    'good morning': 'સુપ્રભાત',
    'thank you': 'આભાર',
    'welcome': 'સ્વાગત છે',
    'goodbye': 'અલવિદા',
    'yes': 'હા',
    'no': 'ના',
    'please': 'કૃપા કરીને',
    'sorry': 'માફ કરશો',
    'i love you': 'હું તને પ્રેમ કરું છું',
    'what is your name': 'તમારું નામ શું છે',
    'nice to meet you': 'તમને મળીને આનંદ થયો'
  }
};

// Create reverse mappings
Object.keys(translations).forEach(key => {
  const [from, to] = key.split('-');
  const reverseKey = `${to}-${from}`;
  if (!translations[reverseKey]) {
    translations[reverseKey] = {};
    Object.entries(translations[key]).forEach(([english, translated]) => {
      translations[reverseKey][translated] = english;
    });
  }
});

export const translateText = async (text: string, fromLang: string, toLang: string): Promise<string> => {
  if (!text.trim()) return '';
  
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  const key = `${fromLang}-${toLang}`;
  const dictionary = translations[key];
  
  if (dictionary) {
    const lowerText = text.toLowerCase().trim();
    if (dictionary[lowerText]) {
      return dictionary[lowerText];
    }
    
    // Try to find partial matches
    for (const [key, value] of Object.entries(dictionary)) {
      if (lowerText.includes(key)) {
        return value;
      }
    }
  }
  
  // Fallback: return a simulated translation
  return `[${toLang.toUpperCase()}] ${text}`;
};