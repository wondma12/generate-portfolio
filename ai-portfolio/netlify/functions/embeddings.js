// Netlify Edge Function: Embeddings Generator
export default async (req, context) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };

  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers });
  }

  try {
    const { text } = await req.json();

    if (!text) {
      return new Response(
        JSON.stringify({ error: 'Missing text for embedding' }),
        { status: 400, headers }
      );
    }

    // For now, return a mock embedding
    // In production, you'd call OpenRouter's embedding endpoint
    const mockEmbedding = new Array(768).fill(0).map(() => Math.random() * 2 - 1);

    return new Response(
      JSON.stringify({ embedding: mockEmbedding }),
      { status: 200, headers }
    );
  } catch (error) {
    console.error('Embeddings function error:', error);
    return new Response(
      JSON.stringify({ error: 'Failed to generate embedding' }),
      { status: 500, headers }
    );
  }
};

export const config = {
  path: '/.netlify/functions/embeddings',
  edge: true,
};