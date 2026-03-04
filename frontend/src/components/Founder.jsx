import React from 'react';
import { Linkedin, Github, Twitter, CheckCircle2 } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { founderData } from '../mock/data';

export const Founder = () => {
  return (
    <section id="founder" className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block bg-cyan-100 text-cyan-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            Leadership
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Know the <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-blue-600">Founder</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Meet the visionary behind Ibuz's success
          </p>
        </div>

        {/* Founder Card */}
        <div className="max-w-5xl mx-auto">
          <Card className="border-2 border-slate-200 hover:border-cyan-300 hover:shadow-2xl transition-all duration-300 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Founder Image */}
              <div className="relative h-96 lg:h-auto overflow-hidden">
                <img 
                  src={founderData.image}
                  alt={founderData.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
              </div>

              {/* Founder Info */}
              <CardContent className="p-8 lg:p-12 flex flex-col justify-center">
                <div className="mb-6">
                  <h3 className="text-4xl font-bold text-slate-900 mb-2">
                    {founderData.name}
                  </h3>
                  <p className="text-xl text-cyan-600 font-semibold mb-4">
                    {founderData.title}
                  </p>
                  <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mb-6"></div>
                </div>

                <p className="text-slate-700 text-lg leading-relaxed mb-8">
                  {founderData.bio}
                </p>

                {/* Expertise */}
                <div className="mb-8">
                  <h4 className="text-lg font-bold text-slate-900 mb-4">Core Expertise</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {founderData.expertise.map((skill, idx) => (
                      <div key={idx} className="flex items-center">
                        <CheckCircle2 className="w-5 h-5 text-cyan-500 mr-2 flex-shrink-0" />
                        <span className="text-slate-700">{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Social Links */}
                <div className="flex gap-4">
                  <a 
                    href={founderData.social.linkedin}
                    className="bg-slate-100 hover:bg-cyan-500 p-3 rounded-lg transition-colors duration-300 group"
                  >
                    <Linkedin className="w-6 h-6 text-slate-700 group-hover:text-white transition-colors duration-300" />
                  </a>
                  <a 
                    href={founderData.social.github}
                    className="bg-slate-100 hover:bg-cyan-500 p-3 rounded-lg transition-colors duration-300 group"
                  >
                    <Github className="w-6 h-6 text-slate-700 group-hover:text-white transition-colors duration-300" />
                  </a>
                  <a 
                    href={founderData.social.twitter}
                    className="bg-slate-100 hover:bg-cyan-500 p-3 rounded-lg transition-colors duration-300 group"
                  >
                    <Twitter className="w-6 h-6 text-slate-700 group-hover:text-white transition-colors duration-300" />
                  </a>
                </div>
              </CardContent>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};
