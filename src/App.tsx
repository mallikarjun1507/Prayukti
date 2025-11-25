'use client';
import './index.css'; // ✅ must import Tailwind CSS

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { generateProjectProposal } from './services/gemini';
import { Clients } from './components/Clients';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  const [projectDetails, setProjectDetails] = useState('');
  const [proposal, setProposal] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const result = await generateProjectProposal(projectDetails);
      setProposal(result);
    } catch (err) {
      console.error(err);
      setProposal('Failed to generate proposal.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-primary-200 selection:text-primary-900">
      <Navbar />
      <main>
        <Hero />

        {/* Services Section */}
        <section className="p-8 bg-white rounded shadow-md mb-8 max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold mb-4">Generate Project Proposal</h2>
          <textarea
            rows={4}
            className="w-full border rounded p-2 mb-4"
            placeholder="Enter project details..."
            value={projectDetails}
            onChange={(e) => setProjectDetails(e.target.value)}
          />
          <button
            className="px-4 py-2 bg-blue-600 text-white rounded"
            onClick={handleGenerate}
            disabled={loading}
          >
            {loading ? 'Generating...' : 'Generate Proposal'}
          </button>

          {proposal && (
            <div className="mt-4 p-4 bg-gray-100 rounded">
              <h3 className="font-semibold mb-2">Proposal:</h3>
              <p>{proposal}</p>
            </div>
          )}
        </section>

        <Clients />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;
