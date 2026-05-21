import { useState, useEffect } from "react";
import { Dumbbell, Menu, X, Instagram, Clock, Phone } from "lucide-react";
import { gymInfo } from "../data";

interface HeaderProps {
  onScrollToSection: (sectionId: string) => void;
  activeSection: string;
}

export default function Header({ onScrollToSection, activeSection }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [gymStatus, setGymStatus] = useState({ open: true, text: "Open Now", color: "text-lime-400 bg-lime-950/30 border-lime-900/50" });

  useEffect(() => {
    function computeStatus() {
      const now = new Date();
      // Translate to IST (UTC + 5.30)
      const utc = now.getTime() + now.getTimezoneOffset() * 60000;
      const ist = new Date(utc + 3600000 * 5.5);
      
      const day = ist.getDay(); // 0: Sun, 1: Mon, ..., 6: Sat
      const hour = ist.getHours() + ist.getMinutes() / 60;

      if (day === 0) {
        // Sunday: 7:00 am - 10:00 am
        if (hour >= 7 && hour < 10) {
          setGymStatus({
            open: true,
            text: "Open: Cardio & Recovery (7AM - 10AM)",
            color: "text-lime-400 bg-lime-950/30 border-lime-800/40"
          });
        } else {
          setGymStatus({
            open: false,
            text: "Closed (Opens Sun 7AM - 10AM)",
            color: "text-zinc-400 bg-zinc-950/30 border-zinc-800/40"
          });
        }
      } else {
        // Monday-Saturday: 5:30 am - 10:00 pm
        if (hour >= 5.5 && hour < 22) {
          setGymStatus({
            open: true,
            text: "Open: Strength & MMA (5:30AM - 10PM)",
            color: "text-lime-400 bg-lime-950/30 border-lime-800/40"
          });
        } else {
          setGymStatus({
            open: false,
            text: `Closed (Opens Mon-Sat 5:30AM)`,
            color: "text-zinc-400 bg-zinc-950/30 border-zinc-800/40"
          });
        }
      }
    }

    computeStatus();
    const interval = setInterval(computeStatus, 60000);
    return () => clearInterval(interval);
  }, []);

  const navItems = [
    { label: "Overview", id: "hero" },
    { label: "Programs", id: "programs" },
    { label: "Transformations", id: "transformations" },
    { label: "Tips & Blog", id: "blog" },
    { label: "Our Space", id: "gallery" },
    { label: "Connect", id: "connect" }
  ];

  const handleLinkClick = (id: string) => {
    onScrollToSection(id);
    setIsOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 transition-all duration-300 bg-black/85 backdrop-blur-md border-b border-zinc-900">
      {/* Dynamic Status Bar */}
      <div className="w-full bg-zinc-950 text-xs py-2 px-4 border-b border-zinc-900 flex flex-wrap items-center justify-between gap-2 max-w-7xl mx-auto md:px-8">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${gymStatus.open ? "bg-lime-400" : "bg-zinc-500"}`}></span>
            <span className={`relative inline-flex rounded-full h-2 w-2 ${gymStatus.open ? "bg-lime-400" : "bg-zinc-500"}`}></span>
          </span>
          <span className="font-mono text-zinc-300 font-medium tracking-tight">
            {gymStatus.text}
          </span>
        </div>
        <div className="flex items-center gap-4 text-zinc-400 font-mono text-[11px]">
          <span className="flex items-center gap-1">
            <Clock className="w-3 w-3 text-lime-400" /> Mon-Sat: 5:30 AM - 10:00 PM
          </span>
          <span className="hidden sm:inline-flex items-center gap-1">
            <Phone className="w-3 w-3 text-lime-400" /> {gymInfo.phoneNumber}
          </span>
        </div>
      </div>

      {/* Main navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center cursor-pointer" onClick={() => handleLinkClick("hero")} id="brand-logo">
            <div className="w-10 h-10 bg-lime-400 flex items-center justify-center rounded-sm rotate-45 text-black">
              <span className="font-black text-xl -rotate-45 leading-none select-none">Y</span>
            </div>
            <div className="ml-3">
              <span className="font-display text-lg font-black tracking-tighter uppercase block text-white leading-none">
                YOU AGAINST YOU
              </span>
              <span className="font-mono text-[10px] text-lime-400 font-bold tracking-[0.2em] uppercase mt-1 block">
                FITNESS CENTER
              </span>
            </div>
          </div>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleLinkClick(item.id)}
                className={`px-4 py-2 text-sm font-medium transition-all duration-200 border-b-2 hover:text-white cursor-pointer ${
                  activeSection === item.id
                    ? "border-lime-400 text-lime-400 font-semibold"
                    : "border-transparent text-zinc-400"
                }`}
                id={`nav-${item.id}`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Connect CTA Button (WhatsApp Direct) */}
          <div className="hidden md:flex items-center gap-4">
            <a 
              href={`https://instagram.com/youagainstyou_bengaluru`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-lime-400 transition"
              title="Instagram"
            >
              <Instagram className="w-5 h-5 hover:scale-110 duration-200" />
            </a>
            <button
              onClick={() => handleLinkClick("booking-section")}
              className="bg-lime-400 hover:bg-lime-300 font-display text-black px-4 py-2 rounded-md text-xs font-bold uppercase tracking-wider transition-all duration-300 glow-box-lime cursor-pointer shadow-indigo-500/20"
              id="cta-trial-nav"
            >
              Book Free Trial
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-zinc-400 hover:text-white hover:bg-zinc-900 focus:outline-none"
              id="mobile-menu-btn"
            >
              {isOpen ? <X className="h-6 h-6" /> : <Menu className="h-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu panel */}
      {isOpen && (
        <div className="md:hidden bg-zinc-950 border-t border-zinc-900 px-2 pt-2 pb-6 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleLinkClick(item.id)}
              className={`block w-full text-left px-4 py-3 rounded-md text-base font-semibold border-l-4 cursor-pointer ${
                activeSection === item.id
                  ? "border-lime-400 text-lime-400 bg-zinc-900"
                  : "border-transparent text-zinc-300 hover:bg-zinc-900"
              }`}
              id={`mobile-nav-${item.id}`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-4 px-4 flex items-center gap-4">
            <button
              onClick={() => handleLinkClick("booking-section")}
              className="w-full bg-lime-400 text-black text-center py-3 rounded-md text-sm font-bold uppercase tracking-wider glow-box-lime"
              id="mobile-cta-trial"
            >
              Book Free Trial Session
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
