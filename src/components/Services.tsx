import React from 'react';
import { Smartphone, Code, Cloud, Brain } from 'lucide-react';
import type{ ServiceItem } from '../types';

const servicesData: ServiceItem[] = [
  {
    id: '1',
    title: 'Custom Web Development',
    description: 'Scalable, high-performance web applications built with React, Next.js, and modern tools designed to grow with your business.',
    iconName: 'code',
  },
  {
    id: '2',
    title: 'Mobile App Solutions',
    description: 'Native and cross-platform mobile applications for iOS and Android that provide seamless user experiences on the go.',
    iconName: 'smartphone',
  },
  {
    id: '3',
    title: 'Cloud Infrastructure',
    description: 'Secure, reliable cloud architecture setup and management on AWS, Google Cloud, or Azure to ensure 99.9% uptime.',
    iconName: 'cloud',
  },
  {
    id: '4',
    title: 'AI & Machine Learning',
    description: 'Leverage the power of Gemini and other LLMs to automate workflows, analyze data, and build intelligent features.',
    iconName: 'brain',
  },
];

const IconMap = {
  code: Code,
  smartphone: Smartphone,
  cloud: Cloud,
  brain: Brain,
};

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-primary-600 font-semibold tracking-wide uppercase text-sm mb-2">Our Expertise</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900">Comprehensive Tech Solutions</h3>
          <p className="mt-4 text-xl text-slate-600 max-w-2xl mx-auto">
            We partner with you to deliver cutting-edge software tailored to your specific industry needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {servicesData.map((service) => {
            const Icon = IconMap[service.iconName];
            return (
              <div 
                key={service.id}
                className="group relative p-8 bg-slate-50 rounded-2xl border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Icon className="w-24 h-24 text-primary-600 rotate-12" />
                </div>
                
                <div className="w-14 h-14 rounded-xl bg-primary-100 flex items-center justify-center mb-6 group-hover:bg-primary-600 transition-colors duration-300">
                  <Icon className="w-7 h-7 text-primary-600 group-hover:text-white transition-colors duration-300" />
                </div>
                
                <h4 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h4>
                <p className="text-slate-600 leading-relaxed text-sm">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
