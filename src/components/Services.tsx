import { useState } from "react";
import { Zap, Dumbbell, UserCheck, Swords, ShieldAlert, Beef, Wind, Music, Bike, Sparkles, Scale, Flame, ArrowRight, Heart } from "lucide-react";
import { Program } from "../types";
import { programs } from "../data";

interface ServicesProps {
  onSelectProgram: (programId: string) => void;
}

export default function Services({ onSelectProgram }: ServicesProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");

  const categories = [
    { label: "ALL discplines", id: "ALL" },
    { label: "STRENGTH & CROSSFIT", id: "Strength" },
    { label: "HIIT & METABOLIC", id: "HIIT" },
    { label: "FIGHT CLUB (MMA)", id: "Combat & MMA" },
    { label: "STAMINA CARDIO", id: "Stamina & Cardio" },
    { label: "MIND & BALANCE", id: "Mind & Balance" }
  ];

  const filteredPrograms = selectedCategory === "ALL"
    ? programs
    : programs.filter(p => p.category === selectedCategory);

  const renderIcon = (iconName: string) => {
    const classProps = "w-6 h-6 text-lime-400";
    switch (iconName) {
      case "Zap": return <Zap className={classProps} />;
      case "dumbbell": return <Dumbbell className={classProps} />;
      case "UserCheck": return <UserCheck className={classProps} />;
      case "Swords": return <Swords className={classProps} />;
      case "ShieldAlert": return <ShieldAlert className={classProps} />;
      case "Beef": return <Beef className={classProps} />;
      case "Wind": return <Wind className={classProps} />;
      case "Music": return <Music className={classProps} />;
      case "Bike": return <Bike className={classProps} />;
      case "Sparkles": return <Sparkles className={classProps} />;
      case "Scale": return <Scale className={classProps} />;
      default: return <Dumbbell className={classProps} />;
    }
  };

  return (
    <section id="programs" className="relative bg-black py-20 border-t border-zinc-900">
      <div className="absolute inset-0 bg-dark-grid opacity-20 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3">
            <span className="font-mono text-xs uppercase tracking-widest text-lime-400 font-bold bg-lime-950/20 px-3 py-1 rounded inline-block border border-lime-900/30">
              PROGRAM PORTFOLIO
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-black tracking-tight text-white uppercase italic">
              CINEMATIC <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime-400 to-emerald-500">TRAINING</span> OPTIONS
            </h2>
            <p className="text-sm text-zinc-400 max-w-xl">
              Modelled with scientific rigor inside Begur Road. Pick a discipline curated to shatter metabolic bounds and cultivate extreme cellular adaptation.
            </p>
          </div>
        </div>

        {/* Categories Tab Bar */}
        <div className="flex flex-wrap gap-2 mb-10 overflow-x-auto pb-2 scrollbar-none border-b border-zinc-900">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2.5 rounded-t-lg font-mono text-xs uppercase tracking-wider font-bold transition-all duration-300 border-b-2 cursor-pointer whitespace-nowrap ${
                selectedCategory === cat.id
                  ? "bg-zinc-900/50 text-lime-400 border-lime-400"
                  : "text-zinc-500 border-transparent hover:text-zinc-300 hover:bg-zinc-950"
              }`}
              id={`filter-${cat.id}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPrograms.map((program) => (
            <div
              key={program.id}
              className="group flex flex-col justify-between p-6 bg-zinc-950 border border-zinc-900 hover:border-zinc-800 rounded-2xl transition-all duration-300 relative hover:-translate-y-1 overflow-hidden"
              id={`card-${program.id}`}
            >
              {/* Highlight gradient */}
              <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-lime-400 to-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              <div>
                {/* Card Header stats */}
                <div className="flex items-start justify-between mb-5">
                  <div className="p-3 bg-zinc-900 rounded-xl group-hover:bg-lime-400 group-hover:text-black transition-colors duration-300">
                    {renderIcon(program.icon)}
                  </div>
                  <div className="flex flex-col items-end font-mono text-[10px]">
                    <span className="text-zinc-500 uppercase">Est. Burn</span>
                    <span className="text-lime-400 font-bold flex items-center gap-0.5">
                      <Flame className="w-3 h-3 text-lime-400 fill-lime-400" />
                      {program.burnRate}
                    </span>
                  </div>
                </div>

                {/* Name */}
                <h3 className="font-display font-black text-xl text-white group-hover:text-lime-400 transition-colors duration-200 uppercase tracking-tight">
                  {program.name}
                </h3>

                {/* Sub features tags */}
                <div className="flex items-center gap-2 mt-2 mb-4 font-mono text-[9px]">
                  <span className="px-2 py-0.5 bg-zinc-900 border border-zinc-800 text-zinc-400 rounded">
                    INTENSITY: {program.intensity}
                  </span>
                  <span className="px-2 py-0.5 bg-zinc-900 border border-zinc-800 text-zinc-400 rounded">
                    DUR: {program.duration}
                  </span>
                </div>

                {/* Description */}
                <p className="text-zinc-400 text-xs font-sans leading-relaxed mb-6">
                  {program.description}
                </p>

                {/* Bullet benefits */}
                <ul className="space-y-2 mb-6 border-t border-zinc-900/80 pt-4">
                  {program.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-start gap-2 text-zinc-300 text-xs">
                      <span className="p-0.5 bg-lime-400/10 text-lime-400 rounded mt-0.5">
                        <Heart className="w-3 h-3 text-lime-400 fill-lime-400" />
                      </span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Booking Trigger */}
              <button
                onClick={() => onSelectProgram(program.id)}
                className="w-full flex items-center justify-between px-4 py-3 bg-zinc-900 hover:bg-lime-400 text-zinc-300 hover:text-black font-display font-bold uppercase text-xs tracking-wider rounded-lg border border-zinc-800 hover:border-lime-300 transition-all duration-300 cursor-pointer"
                id={`btn-reg-${program.id}`}
              >
                <span>Book This Program</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 duration-200" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
