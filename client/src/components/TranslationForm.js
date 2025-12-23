import React, { useState } from 'react';
import '../styles/TranslationForm.css';

const TranslationForm = ({ onTranslate, loading }) => {
  const [text, setText] = useState('');
  const [isRecording, setIsRecording] = useState(false);

  // Reconnaissance vocale
  const startVoiceInput = () => {
    if ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      
      recognition.lang = 'en-US';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;
      
      recognition.start();
      setIsRecording(true);
      
      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setText(transcript);
        setIsRecording(false);
        
        // Traduit automatiquement
        setTimeout(() => onTranslate(transcript), 500);
      };
      
      recognition.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        setIsRecording(false);
      };
      
      recognition.onend = () => {
        setIsRecording(false);
      };
    } else {
      alert('Speech recognition not supported in this browser');
    }
  };

  // Text-to-speech
  const speakText = (textToSpeak) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      utterance.lang = 'ar'; // Arabic for Darija
      utterance.rate = 0.9;
      utterance.pitch = 1;
      
      speechSynthesis.speak(utterance);
    } else {
      alert('Text-to-speech not supported in this browser');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      onTranslate(text);
    }
  };

  const examples = [
    "Hello, how are you?",
    "What is your name?",
    "I want to eat dinner",
    "Where is the market?",
    "Thank you very much",
    "How much does this cost?",
    "I don't understand",
    "Can you help me?",
    "Good morning",
    "What time is it?"
  ];

  return (
    <div className="translation-form">
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="text">English Text:</label>
          
          {/* Boutons vocaux */}
          <div className="voice-controls">
            <button 
              type="button" 
              className={`voice-btn ${isRecording ? 'recording' : ''}`}
              onClick={startVoiceInput}
              disabled={loading || isRecording}
            >
              {isRecording ? '🎤 Recording...' : '🎤 Voice Input'}
            </button>
          </div>
          
          <textarea
            id="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter text or use voice input..."
            rows="4"
            disabled={loading}
          />
        </div>
        
        <button type="submit" disabled={loading || !text.trim()}>
          {loading ? (
            <>
              <span className="spinner"></span>
              Translating...
            </>
          ) : (
            ' Translate to Darija'
          )}
        </button>
      </form>

      <div className="examples">
        <h4>Quick Examples:</h4>
        <div className="example-buttons">
          {examples.map((example, index) => (
            <button
              key={index}
              type="button"
              className="example-btn"
              onClick={() => {
                setText(example);
                setTimeout(() => onTranslate(example), 100);
              }}
              disabled={loading}
            >
              {example}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TranslationForm;