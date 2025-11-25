import React from 'react';
import type { ClientReview } from '../types';
import { Quote, Layers, Command, Hexagon, Component, Box, Triangle } from 'lucide-react';

const clients: ClientReview[] = [
  {
    id: '1',
    name: 'Sarah Jenkins',
    company: 'FinTech Growth',
    quote: "NovaTech transformed our legacy system into a modern, high-speed platform. Their attention to detail is unmatched in the industry.",
    avatarUrl: 'https://picsum.photos/100/100?random=1',
  },
  {
    id: '2',
    name: 'Michael Chen',
    company: 'Urban Retail',
    quote: "The mobile app they built helped us increase customer retention by 40% in just three months. Highly recommended team.",
    avatarUrl: 'https://picsum.photos/100/100?random=2',
  },
  {
    id: '3',
    name: 'Elena Rodriguez',
    company: 'Creative Studio',
    quote: "Professional, timely, and innovative. They didn't just build what we asked for; they improved our original idea significantly.",
    avatarUrl: 'https://picsum.photos/100/100?random=3',
  },
  {
    id: '4',
    name: 'David Kim',
    company: 'NextGen Logistics',
    quote: "The cloud infrastructure NovaTech set up for us is rock solid. We haven't had a single minute of downtime since launch.",
    avatarUrl: 'https://picsum.photos/100/100?random=4',
  },
  {
    id: '5',
    name: 'Amanda Lowery',
    company: 'HealthPlus',
    quote: "Their AI integration suggestions saved our support team countless hours. A truly strategic partner for any tech business.",
    avatarUrl: 'https://picsum.photos/100/100?random=5',
  },
];

const companyLogos = [
  { name: "Acme Corp", icon: Box },
  { name: "GlobalTech", icon: GlobeIcon }, 
  { name: "Nebulon", icon: Hexagon },
  { name: "Vertex", icon: Triangle },
  { name: "LayerSys", icon: Layers },
  { name: "CmdLine", icon: Command },
  { name: "CompSoft", icon: Component },
];

// Helper to render icon
function GlobeIcon(props: any) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      {...props}
    >
      <circle cx="12" cy="12" r="10"></circle>
      <line x1="2" y1="12" x2="22" y2="12"></line>
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
    </svg>
  )
}

const ReviewCard: React.FC<{ client: ClientReview }> = ({ client }) => (
  <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col h-full w-[350px] md:w-[400px] flex-shrink-0 hover:shadow-md transition-shadow">
    <div className="mb-6">
      <Quote className="w-10 h-10 text-primary-200" />
    </div>
    <p className="text-slate-700 text-lg mb-8 flex-grow italic">"{client.quote}"</p>
    <div className="flex items-center gap-4 mt-auto">
      <img 
        src={client.avatarUrl} 
        alt={client.name} 
        className="w-12 h-12 rounded-full object-cover border-2 border-primary-100"
      />
      <div>
        <h4 className="font-bold text-slate-900">{client.name}</h4>
        <p className="text-sm text-slate-500 font-medium">{client.company}</p>
      </div>
    </div>
  </div>
);

export const Clients: React.FC = () => {
  return (
    <section id="clients" className="py-24 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Trusted by Market Leaders</h2>
            <p className="text-lg text-slate-600">
              Don't just take our word for it. Here is what our partners have to say about working with NovaTech.
            </p>
          </div>
        </div>

        {/* Reviews Marquee */}
        <div className="relative w-full overflow-hidden mb-20 [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-128px),transparent_100%)]">
           <div className="flex w-max gap-8 animate-marquee-slow hover:[animation-play-state:paused]">
             {/* Original Set */}
             {clients.map((client) => (
                <ReviewCard key={`o-${client.id}`} client={client} />
             ))}
             {/* Duplicate Set */}
             {clients.map((client) => (
                <ReviewCard key={`d-${client.id}`} client={client} />
             ))}
              {/* Triplicate Set for ultra-wide screens */}
             {clients.map((client) => (
                <ReviewCard key={`t-${client.id}`} client={client} />
             ))}
           </div>
        </div>

        {/* Animated Client Logos Strip */}
        <div className="pt-10 border-t border-slate-200">
            <p className="text-center text-slate-400 text-sm font-medium uppercase tracking-widest mb-10">Companies we've worked with</p>
            
            <div className="relative w-full overflow-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-128px),transparent_100%)]">
              {/* 
                We render the logo list multiple times to create a seamless loop.
                The animation 'marquee' moves the strip -50% to the left.
              */}
              <div className="flex w-max gap-16 animate-marquee">
                {/* First Set */}
                {companyLogos.map((logo, idx) => (
                  <div key={`a-${idx}`} className="flex items-center gap-3 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-300">
                    <logo.icon className="w-8 h-8 text-slate-700" />
                    <span className="text-xl font-bold text-slate-700">{logo.name}</span>
                  </div>
                ))}
                
                {/* Duplicate Set for Seamless Loop */}
                {companyLogos.map((logo, idx) => (
                  <div key={`b-${idx}`} className="flex items-center gap-3 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-300">
                    <logo.icon className="w-8 h-8 text-slate-700" />
                    <span className="text-xl font-bold text-slate-700">{logo.name}</span>
                  </div>
                ))}
                
                {/* Triplicate Set for ultra-wide screens */}
                {companyLogos.map((logo, idx) => (
                  <div key={`c-${idx}`} className="flex items-center gap-3 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-300">
                    <logo.icon className="w-8 h-8 text-slate-700" />
                    <span className="text-xl font-bold text-slate-700">{logo.name}</span>
                  </div>
                ))}
                
                {/* Quadruplicate Set for safety on large screens with small content */}
                {companyLogos.map((logo, idx) => (
                  <div key={`d-${idx}`} className="flex items-center gap-3 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-300">
                    <logo.icon className="w-8 h-8 text-slate-700" />
                    <span className="text-xl font-bold text-slate-700">{logo.name}</span>
                  </div>
                ))}
              </div>
            </div>
        </div>
      </div>
    </section>
  );
};