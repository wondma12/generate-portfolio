import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.warn('Supabase credentials not found. Please set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env.local');
}

export const supabase = createClient(supabaseUrl || '', supabaseKey || '');

// Vector search function for RAG
export const searchVectors = async (embedding, threshold = 0.7) => {
  try {
    const { data, error } = await supabase
      .rpc('match_documents', {
        query_embedding: embedding,
        match_threshold: threshold,
      });
    
    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Vector search error:', error);
    return [];
  }
};

// Store personal knowledge
export const storeKnowledge = async (content, embedding) => {
  try {
    const { data, error } = await supabase
      .from('documents')
      .insert({
        content,
        embedding,
        metadata: { source: 'portfolio' }
      });
    
    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Store knowledge error:', error);
    return null;
  }
};