// Netlify Edge Function: Chat Handler
import { generateChatCompletion } from '../../src/lib/openrouter.js';

export default async (req, context) => {
  // Enable CORS
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };

  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers });
  }

  try {
    const { messages, query } = await req.json();

    if (!messages || !query) {
      return new Response(
        JSON.stringify({ error: 'Missing messages or query' }),
        { status: 400, headers }
      );
    }

    // Call OpenRouter API
    const response = await generateChatCompletion(messages);
    const data = await response.json();

    if (data.choices && data.choices[0]) {
      return new Response(
        JSON.stringify({ response: data.choices[0].message.content }),
        { status: 200, headers }
      );
    } else {
      throw new Error('No response from AI');
    }
  } catch (error) {
    console.error('Chat function error:', error);
    return new Response(
      JSON.stringify({ error: 'Failed to process chat request' }),
      { status: 500, headers }
    );
  }
};

export const config = {
  path: '/.netlify/functions/chat',
  edge: true,
};