import React from 'react';
import { CheckCircle2, Users, Award, Heart } from 'lucide-react';
import { aboutData } from '../mock/data';

const iconMap = {
  CheckCircle2: CheckCircle2,
  Users: Users,
  Award: Award,
  Heart: Heart
};

export const About = () => {
  return (
    <section id="about" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content Side */}
          <div>
            <div className="inline-block bg-cyan-100 text-cyan-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
              About Us
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
              {aboutData.subtitle}
            </h2>
            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              {aboutData.description}
            </p>
            <div className="bg-gradient-to-r from-cyan-500 to-blue-500 p-6 rounded-2xl text-white mb-8">
              <p className="text-lg font-medium leading-relaxed">
                {aboutData.mission}
              </p>
            </div>

            {/* Why Choose Us */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Why Choose Ibuz?</h3>
              {[
                'Expert team with diverse technical skills',
                'Client-focused approach with transparent communication',
                'Proven track record of successful projects',
                'Commitment to quality and innovation'
              ].map((item, idx) => (
                <div key={idx} className="flex items-start">
                  <div className="bg-cyan-100 p-2 rounded-lg mr-4">
                    <CheckCircle2 className="w-5 h-5 text-cyan-600" />
                  </div>
                  <p className="text-slate-700 pt-1">{item}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Stats Side */}
          <div className="grid grid-cols-2 gap-6">
            {aboutData.stats.map((stat, index) => {
              const IconComponent = iconMap[stat.icon];
              return (
                <div 
                  key={index}
                  className="bg-white p-8 rounded-2xl shadow-lg border-2 border-slate-200 hover:border-cyan-300 hover:shadow-xl transition-all duration-300 text-center group"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-4xl font-bold text-slate-900 mb-2">
                    {stat.value}
                  </div>
                  <div className="text-slate-600 font-medium">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
