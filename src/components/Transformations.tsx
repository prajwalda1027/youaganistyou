import { useState } from "react";
import { Quote, Trophy, Sparkles, Scale, ArrowLeft, ArrowRight } from "lucide-react";
import { transformations } from "../data";

interface TransformationsProps {
  onScrollToSection: (sectionId: string) => void;
}

export default function Transformations({ onScrollToSection }: TransformationsProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextStory = () => {
    setActiveIndex((prev) => (prev + 1) % transformations.length);
  };

  const prevStory = () => {
    setActiveIndex((prev) => (prev - 1 + transformations.length) % transformations.length);
  };

  const active = transformations[activeIndex];

  return (
    <section id="transformations" className="relative bg-zinc-950 py-20 border-t border-zinc-900">
      <div className="absolute inset-0 bg-dark-grid opacity-15 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16 space-y-3">
          <span className="font-mono text-xs uppercase tracking-widest text-lime-400 font-bold bg-lime-950/20 px-3 py-1 rounded inline-block border border-lime-900/30">
            ATHLETIC SUCCESS ARCHIVE
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-black tracking-tight text-white uppercase italic">
            YOU <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime-400 to-emerald-500">AGAINST</span> YOU SUCCESS STORIES
          </h2>
          <p className="text-sm text-zinc-400 max-w-xl mx-auto">
            Actual local people, actual grit, actual biological proof. Real physical compositions altered through consistent execution in our Begur Road campus.
          </p>
        </div>

        {/* Dynamic Highlight Card (Cinematic Presentation) */}
        <div className="bg-black border border-zinc-900 rounded-3xl p-6 md:p-10 lg:p-12 shadow-2xl relative overflow-hidden" id="transformation-billboard">
          <div className="absolute top-0 right-0 w-80 h-80 bg-lime-400/5 blur-[120px] rounded-full pointer-events-none"></div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center">
            
            {/* Column 1: Dramatic Portrait (Using Generated Image) */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="relative w-full max-w-sm aspect-[3/4] rounded-2xl overflow-hidden border-2 border-zinc-900 group">
                <img
                  src={active.image}
                  alt={`${active.name} athletic development`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                  id={`transformation-avatar-${active.id}`}
                />
                
                {/* Visual Badges overlay */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-4">
                  <div className="px-3 py-1.5 bg-black/80 backdrop-blur-md rounded-lg border border-zinc-800 text-[10px] font-mono text-zinc-300">
                    DURATION: <span className="text-lime-400 font-bold">{active.duration}</span>
                  </div>
                  <div className="px-3 py-1.5 bg-lime-400 backdrop-blur-md rounded-lg text-[10px] font-mono text-black font-black uppercase">
                    PROVEN RESULT
                  </div>
                </div>
              </div>
            </div>

            {/* Column 2: Details & Bio Stats */}
            <div className="lg:col-span-7 space-y-6 flex flex-col justify-center">
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-900 pb-5">
                <div>
                  <h3 className="font-display font-black text-2xl md:text-3xl text-white uppercase tracking-tight">
                    {active.name}
                  </h3>
                  <p className="font-sans text-xs text-zinc-400">
                    Age: {active.age} • Program: <span className="text-lime-400 font-semibold">{active.programName}</span>
                  </p>
                </div>

                {/* Big Metric Badges */}
                <div className="flex items-center gap-3">
                  <div className="px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-xl flex items-center gap-2">
                    <Scale className="w-4 h-4 text-zinc-500" />
                    <div className="flex flex-col">
                      <span className="font-mono text-[9px] text-zinc-500 uppercase leading-none">BEFORE</span>
                      <span className="font-display font-bold text-sm text-zinc-400">{active.beforeWeight}</span>
                    </div>
                  </div>

                  <div className="px-4 py-2 bg-lime-400/10 border border-lime-400/20 rounded-xl flex items-center gap-2">
                    <Trophy className="w-4 h-4 text-lime-400" />
                    <div className="flex flex-col">
                      <span className="font-mono text-[9px] text-lime-400 uppercase leading-none">AFTER</span>
                      <span className="font-display font-black text-sm text-lime-400">{active.afterWeight}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Narrated description */}
              <div className="space-y-4">
                <span className="text-zinc-500 uppercase font-mono text-[10px] tracking-widest block font-bold">
                  TRANSFORMATION CHRONICLE
                </span>
                <p className="text-zinc-300 text-sm font-sans leading-relaxed">
                  {active.description}
                </p>
              </div>

              {/* User Quote */}
              <div className="p-4 bg-zinc-950 border border-zinc-900 rounded-xl relative">
                <Quote className="w-8 h-8 text-lime-400/10 absolute top-2 left-2" />
                <p className="text-zinc-200 text-xs italic font-semibold leading-relaxed relative z-10 pl-6 border-l-2 border-lime-400">
                  "{active.quote}"
                </p>
              </div>

              {/* Navigation Sliders */}
              <div className="flex items-center justify-between pt-4 border-t border-zinc-900/80">
                <div className="flex items-center gap-2">
                  {transformations.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveIndex(idx)}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        activeIndex === idx ? "w-8 bg-lime-400" : "w-1.5 bg-zinc-800 hover:bg-zinc-700"
                      }`}
                      title={`Go to transformation ${idx + 1}`}
                    />
                  ))}
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={prevStory}
                    className="p-2 bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white rounded-lg border border-zinc-800 hover:border-zinc-700 transition cursor-pointer"
                    title="Previous success story"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={nextStory}
                    className="p-2 bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white rounded-lg border border-zinc-800 hover:border-zinc-700 transition cursor-pointer"
                    title="Next success story"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

            </div>

          </div>
        </div>

        {/* Small motivational CTA bottom */}
        <div className="mt-12 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-5 bg-zinc-900/40 border border-zinc-900 rounded-2xl backdrop-blur-sm">
            <span className="flex items-center gap-1.5 font-mono text-xs text-lime-400 font-bold">
              <Sparkles className="w-4 h-4 text-lime-400 fill-lime-400" /> Are you ready to beat your yesterday?
            </span>
            <button
              onClick={() => onScrollToSection("booking-section")}
              className="px-5 py-2.5 bg-lime-400 hover:bg-lime-300 text-black font-display font-black text-xs uppercase tracking-wider rounded-md transition duration-300 cursor-pointer"
              id="cta-trans-booking"
            >
              Start My Transformation
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
