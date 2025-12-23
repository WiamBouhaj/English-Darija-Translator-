import React, { useState } from 'react';
import TranslationAPI from './services/translationAPI';
import TranslationForm from './components/TranslationForm';
import TranslationResult from './components/TranslationResult';
import './styles/App.css';


function App() {
  const [translationResult, setTranslationResult] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleTranslate = async (text) => {
    setLoading(true);
    setError(null);

    try {
      const result = await TranslationAPI.translateText(text);
      setTranslationResult(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1>🌍 English - Moroccan Darija Translator</h1>
        </div>
      </header>

      <main className="app-main">
        <div className="container">
          <div className="left-panel">
            <TranslationForm onTranslate={handleTranslate} loading={loading} />
            
           
          </div>
          
          <div className="right-panel">
            <TranslationResult result={translationResult} error={error} />
          </div>
        </div>
      </main>

      <footer className="app-footer">
        <p>
          <strong>Darija Translator </strong> • Powered by Gemini AI • 
        </p>
      </footer>
    </div>
  );
}

export default App;