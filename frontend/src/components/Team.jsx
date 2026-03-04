import React from 'react';
import { Linkedin, Github, Twitter } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { teamData } from '../mock/data';

export const Team = () => {
  return (
    <section id="team" className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block bg-cyan-100 text-cyan-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            Our Team
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Meet the <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-blue-600">Experts</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Talented professionals dedicated to bringing your vision to life
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamData.map((member, index) => (
            <Card 
              key={member.id}
              className="group overflow-hidden border-2 border-slate-200 hover:border-cyan-300 hover:shadow-xl transition-all duration-300 bg-white"
            >
              {/* Member Image */}
              <div className="relative h-72 overflow-hidden">
                <img 
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-0 group-hover:opacity-80 transition-opacity duration-300"></div>
                
                {/* Social Links - Show on Hover */}
                <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
                  <a 
                    href={member.social.linkedin}
                    className="bg-white/90 hover:bg-cyan-500 p-2 rounded-full transition-colors duration-300 group/icon"
                  >
                    <Linkedin className="w-5 h-5 text-slate-700 group-hover/icon:text-white transition-colors duration-300" />
                  </a>
                  <a 
                    href={member.social.github}
                    className="bg-white/90 hover:bg-cyan-500 p-2 rounded-full transition-colors duration-300 group/icon"
                  >
                    <Github className="w-5 h-5 text-slate-700 group-hover/icon:text-white transition-colors duration-300" />
                  </a>
                  <a 
                    href={member.social.twitter}
                    className="bg-white/90 hover:bg-cyan-500 p-2 rounded-full transition-colors duration-300 group/icon"
                  >
                    <Twitter className="w-5 h-5 text-slate-700 group-hover/icon:text-white transition-colors duration-300" />
                  </a>
                </div>
              </div>

              <CardContent className="p-6 text-center">
                <h3 className="text-xl font-bold text-slate-900 mb-1 group-hover:text-cyan-600 transition-colors duration-300">
                  {member.name}
                </h3>
                <p className="text-cyan-600 font-semibold text-sm mb-3">
                  {member.position}
                </p>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {member.bio}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
