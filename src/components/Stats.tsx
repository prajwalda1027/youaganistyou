import { Award, Users, Shield, Zap } from "lucide-react";
import { gymInfo } from "../data";

export default function Stats() {
  const statCards = [
    {
      id: "stat-est",
      metric: "10+",
      label: "Years of High Impact",
      sub: "Established in 2016",
      desc: "Begur Road's trusted temple for complete athletic growth.",
      icon: <Award className="w-5 h-5 text-lime-400" />
    },
    {
      id: "stat-rate",
      metric: "4.7★",
      label: "User Rating Score",
      sub: `${gymInfo.reviewsCount}+ Verified Reviews`,
      desc: "Outstanding ratings by corporate workers, boxers, and lifestyle athletes.",
      icon: <Users className="w-5 h-5 text-lime-400" />
    },
    {
      id: "stat-disp",
      metric: "11+",
      label: "Fitness Options",
      sub: "All Under One Roof",
      desc: "From CrossFit, HIIT & MMA to restorative Vinyasa flows and Yoga.",
      icon: <Zap className="w-5 h-5 text-lime-400" />
    },
    {
      id: "stat-amen",
      metric: "Premium",
      label: "Elite Facilities",
      sub: "Showers, Lockers, Charging",
      desc: "Clean changing rooms, power backup, high-precision cardio arrays.",
      icon: <Shield className="w-5 h-5 text-lime-400" />
    }
  ];

  return (
    <section className="relative bg-zinc-950 py-16 border-t border-zinc-900/60 overflow-hidden">
      <div className="absolute inset-0 bg-dark-grid opacity-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 animate-fade-in">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {statCards.map((card) => (
            <div
              key={card.id}
              className="p-6 bg-black/40 hover:bg-zinc-900/50 border border-zinc-900 hover:border-zinc-800 rounded-2xl transition-all duration-300 relative group overflow-hidden"
              id={card.id}
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-lime-400/5 via-transparent to-transparent pointer-events-none group-hover:scale-125 duration-300"></div>
              
              <div className="flex items-center justify-between mb-4">
                <span className="font-display font-black text-3xl text-white group-hover:text-lime-400 duration-200">
                  {card.metric}
                </span>
                <div className="p-2bg-zinc-900/60 rounded-xl group-hover:bg-lime-400/10 transition">
                  {card.icon}
                </div>
              </div>

              <h4 className="font-display font-bold text-sm text-zinc-200 tracking-wide uppercase">
                {card.label}
              </h4>
              <p className="font-mono text-xs text-lime-400 mt-0.5 font-medium tracking-tight">
                {card.sub}
              </p>
              <p className="font-sans text-xs text-zinc-500 mt-2 leading-relaxed">
                {card.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
