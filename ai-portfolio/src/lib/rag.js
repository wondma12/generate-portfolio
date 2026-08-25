import { supabase, searchVectors } from './supabase';
import { generateChatCompletion, generateEmbedding } from './openrouter';

// Personal context for RAG
const personalContext = {
  name: 'John Doe',
  skills: ['React', 'Node.js', 'Python', 'AI/ML'],
  experience: [
    'Senior Developer at Tech Corp',
    'Full Stack Developer at Startup Inc'
  ],
  interests: ['AI', 'Open Source', 'DevOps']
};

export const getRAGResponse = async (query) => {
  try {
    // Step 1: Generate embedding for the query
    const embeddingResult = await generateEmbedding(query);
    const embedding = embeddingResult.embedding;
    
    // Step 2: Retrieve relevant context from Supabase vector DB
    let context = [];
    if (embedding) {
      context = await searchVectors(embedding);
    }
    
    // Step 3: If no context from vector DB, use personal context
    const contextText = context.length > 0 
      ? context.map(c => c.content).join('\n\n')
      : JSON.stringify(personalContext, null, 2);
    
    // Step 4: Construct prompt with context
    const messages = [
      {
        role: 'system',
        content: `You are a helpful AI assistant representing a developer. 
        Use the following personal context to answer questions accurately about the developer.
        If you don't know the answer, say so politely.
        
        Personal Context:
        ${contextText}
        
        Guidelines:
        - Be conversational and friendly
        - Mention specific skills and projects when relevant
        - Keep responses concise (under 200 words)
        - Use markdown formatting when helpful`
      },
      { role: 'user', content: query }
    ];
    
    // Step 5: Generate response
    const response = await generateChatCompletion(messages);
    const data = await response.json();
    
    return data.choices[0].message.content;
  } catch (error) {
    console.error('RAG error:', error);
    return "I'm having trouble connecting to my knowledge base. Please try again later!";
  }
};

// Function to initialize knowledge base
export const initializeKnowledgeBase = async (documents) => {
  for (const doc of documents) {
    try {
      const embedding = await generateEmbedding(doc.content);
      if (embedding.embedding) {
        await supabase
          .from('documents')
          .insert({
            content: doc.content,
            embedding: embedding.embedding,
            metadata: doc.metadata || {}
          });
      }
    } catch (error) {
      console.error('Failed to index document:', error);
    }
  }
};