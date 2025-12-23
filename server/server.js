//Version avec lightLLM model : llama3.2:latest

import express from 'express';
import cors from 'cors';
import { translationPrompt } from './prompts.js';

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Configuration for Local LLM (Ollama)
const LOCAL_LLM_URL = 'http://localhost:11434/api/generate'; // Ollama's default endpoint
const MODEL_NAME = 'llama3.2';

// Main translation route using LOCAL LLM
app.post('/translate', async (req, res) => {
  try {
    const { text } = req.body;

    if (!text || text.trim().length === 0) {
      return res.status(400).json({
        error: 'Le texte à traduire est requis',
        status: 'error'
      });
    }

    const prompt = translationPrompt(text);

    // Call the LOCAL LLM (Ollama) using fetch
    const response = await fetch(LOCAL_LLM_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: MODEL_NAME,
        prompt: prompt,
        stream: false, // We want a single response
        options: {
  temperature: 0.0,  // ZERO for consistent results
  num_predict: 50,   // Shorter response
  seed: 123,         // Fixed seed for reproducibility
  stop: ["\n", ".", "This is"]  // Stop at newlines or explanations
}
      })
    });

    // Handle errors from the local LLM server
    if (!response.ok) {
      const errorText = await response.text();
      console.error('Local LLM API error:', errorText);
      return res.status(response.status).json({
        error: `Erreur du modèle local (${response.status})`,
        details: `Assurez-vous que le serveur (ex: Ollama) est en cours d'exécution sur le port 11434.`,
        status: "error"
      });
    }

    const data = await response.json();

    // Extract the response from the local LLM
    const translatedText = data?.response?.trim() || "No translation returned";

    res.json({
      originalText: text,
      translatedText,
      status: "success",
      timestamp: new Date().toISOString(),
      model: MODEL_NAME // Optional: send back which model was used
    });

  } catch (error) {
    console.error("Erreur de traduction avec le modèle local:", error);
    // Provide a more helpful error message
    let errorMessage = "Erreur interne du serveur";
    if (error.code === 'ECONNREFUSED') {
      errorMessage = "Impossible de se connecter au modèle local. Veuillez démarrer Ollama.";
    }

    res.status(500).json({
      error: errorMessage,
      details: error.message,
      status: "error"
    });
  }
});

// Optional: A new endpoint to check the status of the local LLM
app.get('/health', async (req, res) => {
  try {
    const response = await fetch('http://localhost:11434/api/tags'); // Ollama's tags endpoint
    if (response.ok) {
      res.json({ status: 'healthy', message: 'Le modèle local est en cours d\'exécution.' });
    } else {
      res.status(503).json({ status: 'unavailable', message: 'Le modèle local ne répond pas.' });
    }
  } catch (error) {
    res.status(503).json({ status: 'error', message: 'Le serveur de modèle local est injoignable.' });
  }
});

app.listen(PORT, () => {
  console.log(`Serveur Node.js démarré sur http://localhost:${PORT}`);
  console.log(`Modèle local configuré : ${MODEL_NAME}`);
  console.log(`Points de terminaison disponibles:`);
  console.log(` POST /translate  - Traduction utilisant le modèle local`);
  console.log(` GET  /health     - Vérifie l'état du modèle local`);
});

//version 1 avec 

// import express from 'express';
// import cors from 'cors';
// import { translationPrompt } from './prompts.js'; 

// const app = express();
// const PORT = 3001;

// // Middleware
// app.use(cors());
// app.use(express.json());

// const GEMINI_API_KEY = "AIzaSyAI_LSSY_pKcAPGmYumh97EXyDSThw23lE";
// const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`;

// // Main translation route
// app.post('/translate', async (req, res) => {
//   try {
//     const { text } = req.body;

//     if (!text || text.trim().length === 0) {
//       return res.status(400).json({
//         error: 'Le texte à traduire est requis',
//         status: 'error'
//       });
//     }

//     const prompt = translationPrompt(text);
//     // Call Gemini using fetch
//     const response = await fetch(GEMINI_URL, {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json"
//       },
//       body: JSON.stringify({
//         contents: [
//           {
//             parts: [{ text: prompt }]
//           }
//         ]
//       })
//     });

//     // Handle network-level error
//     if (!response.ok) {
//       const errorText = await response.text();
//       console.error('Gemini API error:', errorText);

//       return res.status(response.status).json({
//         error: `Erreur API Gemini (${response.status})`,
//         details: errorText,
//         status: "error"
//       });
//     }

//     const data = await response.json();

//     const translatedText =
//       data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || "No translation returned";

//     res.json({
//       originalText: text,
//       translatedText,
//       status: "success",
//       timestamp: new Date().toISOString()
//     });

//   } catch (error) {
//     console.error("Erreur de traduction:", error);

//     res.status(500).json({
//       error: "Erreur interne du serveur",
//       details: error.message,
//       status: "error"
//     });
//   }
// });

// app.listen(PORT, () => {
//   console.log(` Serveur Node.js démarré sur http://localhost:${PORT}`);
//   console.log(` API Gemini configurée`);
//   console.log(` Endpoints disponibles:`);
//   console.log(`   POST /translate - Traduction anglais → darija`);
//   console.log(`   GET  /health - Statut du service`);
//   console.log(`   GET  /test-gemini - Test de connexion Gemini`);
// });


