const OPENROUTER_API_KEY = import.meta.env.VITE_OPENROUTER_API_KEY;
const OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions';

export const generateChatCompletion = async (messages, stream = false) => {
  const response = await fetch(OPENROUTER_URL, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': window.location.origin,
      'X-Title': 'AI Portfolio',
    },
    body: JSON.stringify({
      model: 'mistralai/mistral-7b-instruct:free',
      messages,
      stream,
      temperature: 0.7,
      max_tokens: 500,
    }),
  });
  
  return response;
};

export const generateEmbedding = async (text) => {
  try {
    const response = await fetch('/.netlify/functions/embeddings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
    });
    
    return await response.json();
  } catch (error) {
    console.error('Embedding error:', error);
    return { embedding: null };
  }
};