import { Star, ShieldAlert, Award, MapPin } from "lucide-react";

interface HeroProps {
  onScrollToSection: (sectionId: string) => void;
}

export default function Hero({ onScrollToSection }: HeroProps) {
  const gymHeroImage = "/src/assets/images/gym_hero_cinematic_1779358111155.png";

  return (
    <section id="hero" className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-black pt-24">
      {/* Background with custom high contrast overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={gymHeroImage}
          alt="You Against You gym cinematic equipment"
          className="w-full h-full object-cover object-center scale-105 filter brightness-[0.38] contrast-[1.1]"
          referrerPolicy="no-referrer"
          id="hero-img-bg"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/20 to-transparent"></div>
      </div>

      {/* Grid Pattern overlay for tech-athletic style */}
      <div className="absolute inset-0 bg-dark-grid opacity-30 pointer-events-none z-1"></div>

      {/* Hero content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 text-left w-full flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1 space-y-8 max-w-2xl">
          {/* Tagline Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-zinc-900/80 border border-zinc-800 rounded-full backdrop-blur-md">
            <span className="flex h-2 w-2 rounded-full bg-lime-400"></span>
            <span className="text-xs uppercase font-mono tracking-wider text-zinc-300 font-semibold gap-1">
              EST. 2016 • Begur Road, Bengaluru
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-black tracking-tighter text-white uppercase italic leading-none">
            YOU AGAINST <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime-400 to-emerald-500 glow-lime">
              YOURSELF.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-zinc-300 font-sans max-w-xl leading-relaxed">
            Stop waiting for tomorrow. Elite structural fitness is won on the battlefield of consistency. MMA, heavy Olympic lifting plates, and custom nutrition frameworks mapped out to construct your strongest form.
          </p>

          {/* Core CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
            <button
              onClick={() => onScrollToSection("booking-section")}
              className="px-8 py-4 bg-lime-400 hover:bg-lime-300 text-black font-display font-black uppercase tracking-wider text-sm rounded-md transition-all duration-300 glow-box-lime flex items-center justify-center gap-2 cursor-pointer scale-100 active:scale-95"
              id="hero-book-cta"
            >
              Book Free Trial Session
            </button>
            <button
              onClick={() => onScrollToSection("programs")}
              className="px-8 py-4 bg-zinc-950 hover:bg-zinc-900 text-zinc-200 border border-zinc-800 hover:border-zinc-700 font-display font-semibold uppercase tracking-wider text-sm rounded-md transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
              id="hero-explore"
            >
              Explore Workout Classes
            </button>
          </div>

          {/* Small Google Profile rating accent */}
          <div className="flex flex-wrap items-center gap-6 pt-6 border-t border-zinc-900/60 font-mono">
            <div className="flex items-center gap-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-lime-400 text-lime-400" />
                ))}
              </div>
              <span className="text-white text-sm font-bold">4.7 / 5</span>
              <span className="text-zinc-500 text-xs">(331 verified reviews)</span>
            </div>
            <div className="h-4 w-px bg-zinc-800 hidden sm:block"></div>
            <div className="flex items-center gap-2 text-zinc-400 text-xs">
              <MapPin className="w-4 h-4 text-lime-400" />
              <span>Above Andhra Bank, Begur Rd</span>
            </div>
          </div>
        </div>

        {/* Side Badge Visual Accent (Cult fit styled schedule cards stack) */}
        <div className="hidden lg:flex flex-col gap-4 w-[340px] bg-zinc-950/60 p-6 border border-zinc-900/80 rounded-2xl backdrop-blur-md">
          <div className="flex items-center justify-between border-b border-zinc-900 pb-3">
            <span className="font-display font-bold text-zinc-200 text-sm tracking-wider uppercase">Active Class Schedule</span>
            <span className="px-2 py-[2px] bg-lime-400/10 text-lime-400 font-mono text-[9px] rounded uppercase font-bold">LIVE STAGES</span>
          </div>

          <div className="space-y-3">
            {[
              { time: "05:30 AM - 06:30 AM", class: "CrossFit Core & Conditioning", level: "Intermediate", instructor: "Coach Kumar" },
              { time: "06:30 AM - 07:30 AM", class: "HIIT Workout Explosion", level: "All Levels", instructor: "Coach Divya" },
              { time: "05:00 PM - 06:00 PM", class: "Power Kickboxing & Pads", level: "Beginner Friendly", instructor: "Fighter Kumar" },
              { time: "06:30 PM - 07:30 PM", class: "Mixed Martial Arts (MMA)", level: "High Intensity", instructor: "Coach Raghav" }
            ].map((slot, index) => (
              <div key={index} className="p-3 bg-zinc-950/80 hover:bg-zinc-900 border border-zinc-900 hover:border-zinc-800 rounded-lg group transition duration-200">
                <div className="flex justify-between items-center gap-2">
                  <span className="font-mono text-[10px] text-lime-400">{slot.time}</span>
                  <span className="font-mono text-[8px] px-1.5 py-0.5 bg-zinc-800 text-zinc-400 rounded">{slot.level}</span>
                </div>
                <h4 className="font-display font-bold text-xs text-white group-hover:text-lime-400 transition mt-1">{slot.class}</h4>
                <p className="font-sans text-[10px] text-zinc-500 mt-0.5">Focus trainer: {slot.instructor}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Decorative gradient light glow bottom section */}
      <div className="absolute bottom-0 left-1/4 w-96 h-32 bg-lime-400/10 blur-[120px] rounded-full pointer-events-none"></div>
    </section>
  );
}
