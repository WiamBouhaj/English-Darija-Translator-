const API_BASE_URL = 'http://localhost:3001'; 

const TranslationAPI = {
  async translateText(text) {
    try {
      const response = await fetch(`${API_BASE_URL}/translate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || `Erreur HTTP ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      throw new Error(`Erreur de traduction: ${error.message}`);
    }
  }
};

export default TranslationAPI;