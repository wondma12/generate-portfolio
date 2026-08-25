import React, { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';

export const Workflows = () => {
  const [workflows, setWorkflows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWorkflows = async () => {
      try {
        const { data, error } = await supabase
          .from('workflows')
          .select('*')
          .order('created_at', { ascending: false });
        
        if (error) throw error;
        setWorkflows(data || []);
      } catch (error) {
        console.error('Error fetching workflows:', error);
        // Fallback data
        setWorkflows([
          { name: 'Daily Newsletter', description: 'Aggregates news and sends email', status: 'Active' },
          { name: 'GitHub Backup', description: 'Backs up all repositories daily', status: 'Active' },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchWorkflows();
  }, []);

  if (loading) {
    return (
      <section id="workflows" className="py-20">
        <h2 className="text-3xl font-bold mb-12 text-center">n8n Workflows</h2>
        <div className="max-w-3xl mx-auto text-center">Loading workflows...</div>
      </section>
    );
  }

  return (
    <section id="workflows" className="py-20">
      <h2 className="text-3xl font-bold mb-12 text-center">n8n Workflows</h2>
      <div className="max-w-3xl mx-auto space-y-4">
        {workflows.map((workflow, index) => (
          <div key={index} className="glass-card p-4 flex justify-between items-center hover:scale-[1.01] transition-transform">
            <div>
              <h3 className="font-bold">{workflow.name}</h3>
              <p className="text-sm text-base-content/60">{workflow.description}</p>
            </div>
            <span className={`px-3 py-1 rounded-full text-sm ${workflow.status === 'Active' ? 'bg-green-500/20 text-green-500' : 'bg-yellow-500/20 text-yellow-500'}`}>
              {workflow.status || 'Unknown'}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};