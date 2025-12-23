const translationPrompt = (text) => {
  return `
  Translate this English text to Moroccan Darija dialect. Give ONLY the translation as a short standalone sentence. No explanations, no examples, no extra text.
  IMPORTANT RULES:
1. Output ONLY the Darija translation, nothing else
2. Use Arabic script (not Latin/romanized)
3. Use Moroccan dialect, not Modern Standard Arabic
4. Include common Moroccan expressions when appropriate
5. NO explanations, NO notes, NO English words
\n${text}`;
};

module.exports = { translationPrompt };