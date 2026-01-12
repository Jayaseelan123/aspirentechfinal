import React from 'react';
import { Search, Lightbulb, Rocket, BarChart3 } from 'lucide-react';

const ProcessSection = () => {
  const steps = [
    {
      icon: Search,
      title: 'Discover & Analyze',
      description: 'We deep-dive into your business, market, and competitors to identify opportunities and create a winning strategy.',
      color: 'from-blue-500 to-cyan-400',
      iconColor: 'text-blue-500'
    },
    {
      icon: Lightbulb,
      title: 'Strategy & Planning',
      description: 'Our experts develop a comprehensive roadmap with clear milestones, timelines, and measurable objectives.',
      color: 'from-cyan-400 to-teal-400',
      iconColor: 'text-cyan-500'
    },
    {
      icon: Rocket,
      title: 'Execute & Launch',
      description: 'We implement campaigns, deploy automation systems, and launch your digital marketing initiatives.',
      color: 'from-teal-400 to-green-500',
      iconColor: 'text-teal-500'
    },
    {
      icon: BarChart3,
      title: 'Monitor & Optimize',
      description: 'Continuous monitoring, data analysis, and optimization to ensure maximum ROI and sustainable growth.',
      color: 'from-green-500 to-emerald-600',
      iconColor: 'text-emerald-500'
    }
  ];

  return (
    <section className="py-24 bg-secondary/20 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <span className="text-primary font-semibold tracking-wider text-sm uppercase mb-2 block">How We Work</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Our Proven <span className="text-gradient">Process</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            We follow a systematic, data-driven approach to deliver measurable results and sustainable growth for your business.
          </p>
        </div>

        <div className="relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden lg:block absolute top-12 left-0 w-full h-0.5 bg-gradient-to-r from-blue-200 via-teal-200 to-green-200 transform -translate-y-1/2 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative group">
                <div className="text-center relative z-10">
                  {/* Step Number Badge */}
                  <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-white px-3 py-1 rounded-full shadow-md border border-gray-100 z-20">
                    <span className={`font-bold text-transparent bg-clip-text bg-gradient-to-r ${step.color}`}>
                      0{index + 1}
                    </span>
                  </div>

                  {/* Icon Container */}
                  <div className={`w-24 h-24 mx-auto mb-8 rounded-2xl bg-gradient-to-br ${step.color} p-0.5 shadow-lg transform transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3`}>
                    <div className="w-full h-full bg-white rounded-2xl flex items-center justify-center">
                      <step.icon className={`w-10 h-10 ${step.iconColor}`} />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-full transform transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-xl">
                    <h3 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-primary transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed text-sm">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;