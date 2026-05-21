import { Dumbbell, Instagram, MapPin, Mail, ArrowUp } from "lucide-react";
import { gymInfo } from "../data";

interface FooterProps {
  onScrollToSection: (sectionId: string) => void;
}

export default function Footer({ onScrollToSection }: FooterProps) {
  
  const handleScrollTop = () => {
    onScrollToSection("hero");
  };

  return (
    <footer className="bg-black text-zinc-500 text-xs border-t border-zinc-900 py-12 relative overflow-hidden">
      <div className="absolute inset-0 bg-dark-grid opacity-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start border-b border-zinc-900 pb-10">
          
          {/* Column 1: Brand details */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2 cursor-pointer" onClick={handleScrollTop}>
              <div className="p-2.5 bg-gradient-to-br from-lime-400 to-emerald-600 rounded-lg text-black">
                <Dumbbell className="w-5 h-5 stroke-[2.5]" />
              </div>
              <div>
                <span className="font-display text-lg font-black tracking-tight uppercase text-white block">
                  YOU AGAINST YOU
                </span>
                <span className="font-mono text-[9px] text-lime-400 tracking-wider -mt-1 block">
                  STRENGTH & FIGHT CLUB
                </span>
              </div>
            </div>
            
            <p className="text-zinc-400 font-sans leading-relaxed max-w-sm">
              Established in 2016 in Begur Road, Hongasandra. We supply high-end functional fitness disciplines under scientific athletic coaching to change bodies and reshape human consistency.
            </p>

            {/* Social handles bar */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={gymInfo.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-zinc-950 border border-zinc-900 hover:border-lime-400 text-zinc-400 hover:text-white transition flex items-center justify-center"
                title="Follow You Against You Bengaluru on Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-display font-bold text-white uppercase tracking-wider text-sm">ARCHIVE DIRECTORY</h4>
            <div className="grid grid-cols-2 gap-2 font-mono text-[11px] text-zinc-400">
              <button onClick={() => onScrollToSection("hero")} className="hover:text-lime-400 font-semibold cursor-pointer text-left block">Overview</button>
              <button onClick={() => onScrollToSection("programs")} className="hover:text-lime-400 font-semibold cursor-pointer text-left block">Classes</button>
              <button onClick={() => onScrollToSection("transformations")} className="hover:text-lime-400 font-semibold cursor-pointer text-left block">Grit Archive</button>
              <button onClick={() => onScrollToSection("blog")} className="hover:text-lime-400 font-semibold cursor-pointer text-left block">Fitness Tips</button>
              <button onClick={() => onScrollToSection("gallery")} className="hover:text-lime-400 font-semibold cursor-pointer text-left block">Campus Tour</button>
              <button onClick={() => onScrollToSection("connect")} className="hover:text-lime-400 font-semibold cursor-pointer text-left block">Find Us</button>
            </div>
          </div>

          {/* Column 3: Timing summaries */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="font-display font-bold text-white uppercase tracking-wider text-sm">CONTACT & LOCALS</h4>
            <div className="space-y-2 font-sans text-zinc-400 leading-relaxed">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-lime-400 shrink-0 mt-0.5" />
                <span>Begur Rd, Hongasandra, Bengaluru, Karnataka 560114 (Above former Andhra Bank)</span>
              </p>
              <p className="font-mono text-zinc-400">
                Timings: Mon-Sat 5:30 AM - 10:00 PM <br />
                Sunday Cardio: 7:00 AM - 10:00 AM
              </p>
            </div>
          </div>

        </div>

        {/* Brand Copyright line */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[10px] text-zinc-600">
          <div>
            <span>© 2016-{new Date().getFullYear()} YOU AGAINST YOU FIT CLUB. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-6">
            <span>Powered by WhatsApp Secure Booking</span>
            <button
              onClick={handleScrollTop}
              className="p-1.5 bg-zinc-950 border border-zinc-900 rounded-lg text-zinc-500 hover:text-white hover:border-lime-400 transition flex items-center justify-center gap-1 cursor-pointer"
              title="Scroll back to top"
            >
              <span>TOP</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
