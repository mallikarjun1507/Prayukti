import React, { useState } from 'react';
import { Mail, MapPin, Phone, Sparkles, Send, Loader2 } from 'lucide-react';
import { generateProjectProposal } from '../services/gemini';
import { ProposalStatus } from '../types';

export const Contact: React.FC = () => {
  const [projectIdea, setProjectIdea] = useState('');
  const [proposal, setProposal] = useState('');
  const [status, setStatus] = useState<ProposalStatus>(ProposalStatus.IDLE);

  const handleGetProposal = async () => {
    if (!projectIdea.trim()) return;
    
    setStatus(ProposalStatus.LOADING);
    try {
      const result = await generateProjectProposal(projectIdea);
      setProposal(result);
      setStatus(ProposalStatus.SUCCESS);
    } catch (error) {
      console.error(error);
      setProposal("We are unable to generate an AI proposal at the moment. Please submit the form below directly.");
      setStatus(ProposalStatus.ERROR);
    }
  };

  return (
    <section id="contact" className="py-24 bg-white relative overflow-hidden">
        {/* Decorative Circle */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-primary-50 rounded-full blur-3xl opacity-50 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Left Column: Contact Info & AI Assistant */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Let's Build Something Great</h2>
            <p className="text-lg text-slate-600 mb-10">
              Ready to start your digital transformation? Contact us for a free consultation or use our AI assistant to get a quick preliminary proposal.
            </p>

            <div className="space-y-6 mb-12">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary-50 rounded-lg text-primary-600">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900">Email Us</h4>
                  <p className="text-slate-600">hello@novatechsolutions.com</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary-50 rounded-lg text-primary-600">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900">Call Us</h4>
                  <p className="text-slate-600">+1 (555) 123-4567</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary-50 rounded-lg text-primary-600">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900">Visit Us</h4>
                  <p className="text-slate-600">123 Innovation Dr, Tech Valley, CA</p>
                </div>
              </div>
            </div>
            
            {/* Gemini AI Integration */}
            <div className="bg-slate-900 rounded-2xl p-6 md:p-8 text-white shadow-xl ring-1 ring-white/10">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-5 h-5 text-yellow-400" />
                <h3 className="font-bold text-lg">AI Project Consultant</h3>
              </div>
              <p className="text-slate-300 text-sm mb-4">
                Not sure where to start? Describe your idea briefly, and our Gemini-powered AI will suggest a tech stack and approach.
              </p>
              
              <div className="space-y-3">
                <textarea
                  value={projectIdea}
                  onChange={(e) => setProjectIdea(e.target.value)}
                  placeholder="e.g., I want an app for walking dogs..."
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-sm focus:ring-2 focus:ring-primary-500 focus:outline-none text-white placeholder-slate-500 resize-none h-24"
                />
                
                {status === ProposalStatus.SUCCESS && (
                   <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-3 text-sm text-slate-200 animate-in fade-in slide-in-from-bottom-2">
                      <p className="italic">"{proposal}"</p>
                   </div>
                )}
                 {status === ProposalStatus.ERROR && (
                   <div className="bg-red-900/20 border border-red-800 rounded-lg p-3 text-sm text-red-200">
                      <p>{proposal}</p>
                   </div>
                )}

                <button
                  onClick={handleGetProposal}
                  disabled={status === ProposalStatus.LOADING || !projectIdea.trim()}
                  className="w-full bg-primary-600 hover:bg-primary-500 disabled:opacity-50 disabled:cursor-not-allowed text-white py-2.5 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
                >
                  {status === ProposalStatus.LOADING ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" /> Analyzing...
                    </>
                  ) : (
                    <>
                      Generate Suggestion <Sparkles className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </div>

          </div>

          {/* Right Column: Traditional Form */}
          <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-8">
            <h3 className="text-2xl font-bold text-slate-900 mb-6">Send a Message</h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-slate-700 mb-1">First Name</label>
                  <input type="text" id="firstName" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all" />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium text-slate-700 mb-1">Last Name</label>
                  <input type="text" id="lastName" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all" />
                </div>
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                <input type="email" id="email" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all" />
              </div>

              <div>
                <label htmlFor="service" className="block text-sm font-medium text-slate-700 mb-1">Service Interested In</label>
                <select id="service" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all bg-white">
                  <option>Web Development</option>
                  <option>Mobile App</option>
                  <option>Cloud Infrastructure</option>
                  <option>AI Solutions</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1">Project Details</label>
                <textarea id="message" rows={4} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all resize-none"></textarea>
              </div>

              <button type="submit" className="w-full bg-slate-900 hover:bg-slate-800 text-white py-3 rounded-lg font-bold transition-all flex items-center justify-center gap-2">
                Send Message <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
