import React, { useState, useEffect } from 'react';
import { ArrowDown, Zap, BookOpen, Globe } from 'lucide-react';

const StorySection = () => {
  const [activeStep, setActiveStep] = useState(0);

  // Simple scroll listener to trigger animations (simulating a scroll-spy)
  // In a real app, you might use IntersectionObserver or Framer Motion
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      // Adjust these values based on where this section sits in your actual page
      if (scrollPosition > 400) setActiveStep(1);
      if (scrollPosition > 800) setActiveStep(2);
      if (scrollPosition > 1200) setActiveStep(3);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const steps = [
    {
      id: 1,
      year: "1991",
      title: "The Legacy of Literacy",
      content: "Kerala showed the world the power of universal education. We became the first fully literate state, setting a global benchmark for human development.",
      icon: <BookOpen className="w-8 h-8 text-emerald-600" />,
      color: "border-emerald-500 bg-emerald-50"
    },
    {
      id: 2,
      year: "2024",
      title: "The Digital Divide",
      content: "A new divide is forming. AI is reshaping the world, and without access, our students and workforce risk falling behind in the global economy.",
      icon: <Zap className="w-8 h-8 text-orange-600" />,
      color: "border-orange-500 bg-orange-50"
    },
    {
      id: 3,
      year: "2025",
      title: "The AI for Everyone Era",
      content: "We reclaim our leadership. By equipping KuttyMakers and Elders alike, we turn Kerala from a consumer of technology into a creator of the future.",
      icon: <Globe className="w-8 h-8 text-blue-600" />,
      color: "border-blue-500 bg-blue-50"
    }
  ];

  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Background Decorative Line */}
      <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-slate-200 -translate-x-1/2 hidden md:block" />

      <div className="max-w-4xl mx-auto px-4 relative">
        <div className="text-center mb-20 relative z-10">
          <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
            From Literacy to <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-blue-600">Super-Intelligence</span>
          </h2>
          <p className="text-lg text-slate-600">The next chapter of the Kerala Model begins now.</p>
        </div>

        <div className="space-y-24">
          {steps.map((step, index) => (
            <div 
              key={step.id}
              className={`flex flex-col md:flex-row items-center gap-8 md:gap-16 transition-all duration-1000 transform ${
                // Basic creative logic: Alternate left/right alignment
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              {/* Timeline Marker (Center) */}
              <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center justify-center w-12 h-12 rounded-full bg-white border-4 border-slate-200 z-10 shadow-sm">
                <div className={`w-4 h-4 rounded-full ${index % 2 === 0 ? 'bg-emerald-500' : 'bg-blue-500'}`} />
              </div>

              {/* Content Card */}
              <div className="w-full md:w-1/2 group">
                <div className={`p-8 rounded-2xl border-l-4 shadow-sm hover:shadow-xl transition-all duration-300 bg-white ${step.color}`}>
                  <div className="flex items-center gap-4 mb-4">
                    <span className="px-3 py-1 bg-slate-900 text-white text-xs font-bold rounded-full">
                      {step.year}
                    </span>
                    {step.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-slate-800 mb-3 group-hover:text-emerald-700 transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    {step.content}
                  </p>
                </div>
              </div>

              {/* Spacer for the other side on desktop */}
              <div className="w-full md:w-1/2 hidden md:block text-center opacity-20">
                <div className="text-9xl font-black text-slate-200 select-none">
                  {step.year}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 flex justify-center">
            <button className="animate-bounce p-4 rounded-full bg-white shadow-lg text-slate-400">
                <ArrowDown />
            </button>
        </div>
      </div>
    </section>
  );
};

export default StorySection;