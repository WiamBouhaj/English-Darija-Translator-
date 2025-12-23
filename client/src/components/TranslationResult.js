import React, { useState, useEffect } from 'react';
import '../styles/TranslationResult.css';

const TranslationResult = ({ result, error }) => {
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Text-to-speech pour la traduction
  const speakTranslation = () => {
    if (!result?.translatedText) return;
    
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(result.translatedText);
      utterance.lang = 'ar-MA'; // Moroccan Arabic
      utterance.rate = 0.8;
      utterance.pitch = 1;
      
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      
      // Arrête la parole en cours
      speechSynthesis.cancel();
      speechSynthesis.speak(utterance);
    } else {
      alert('Text-to-speech not supported in this browser');
    }
  };

  // Stop speech
  const stopSpeech = () => {
    speechSynthesis.cancel();
    setIsSpeaking(false);
  };

  // Copier dans le presse-papier
  const copyToClipboard = () => {
    if (result?.translatedText) {
      navigator.clipboard.writeText(result.translatedText)
        .then(() => {
          alert('Copied to clipboard!');
        })
        .catch(err => {
          console.error('Failed to copy:', err);
        });
    }
  };

  if (error) {
    return (
      <div className="result error">
        <div className="result-header">
          <span className="icon">❌</span>
          <h3>Translation Error</h3>
        </div>
        <p>{error}</p>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="result">
        <div className="result-header">
          <span className="icon">🌐</span>
          <h3>Translation Results</h3>
        </div>
        <div className="default-message">
          <p>👈 Enter text in English and click "Translate to Darija"</p>
          <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: '#718096' }}>
            Your translation will appear here
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="result success">
      <div className="result-header">
        <h3>Translation Results</h3>
      </div>
      <div className="result-content">
        <div className="result-item">
          <strong>Original (English):</strong>
          <div className="text-with-actions">
            <span>{result.originalText}</span>
            <button 
              className="speak-btn"
              onClick={() => {
                const utterance = new SpeechSynthesisUtterance(result.originalText);
                utterance.lang = 'en-US';
                speechSynthesis.speak(utterance);
              }}
              title="Read English text"
            >
              🔊
            </button>
          </div>
        </div>
        <div className="result-item">
          <strong>Translation (Darija):</strong>
          <div className="text-with-actions">
            <span className="translated-text">{result.translatedText}</span>
            <div className="action-buttons">
              <button 
                className={`speak-btn ${isSpeaking ? 'active' : ''}`}
                onClick={isSpeaking ? stopSpeech : speakTranslation}
                title={isSpeaking ? "Stop speaking" : "Read Darija text aloud"}
              >
                {isSpeaking ? '⏹️' : '🔊'}
              </button>
            
            </div>
          </div>
        </div>
      </div>
      
    </div>
  );
};

export default TranslationResult;