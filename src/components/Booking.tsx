import { useState, useEffect, FormEvent } from "react";
import { MessageSquare, CalendarCheck, ShieldAlert, Sparkles, Send, Check } from "lucide-react";
import { programs, gymInfo } from "../data";

interface BookingProps {
  preselectedProgramId?: string;
  onClearPreselected?: () => void;
}

export default function Booking({ preselectedProgramId, onClearPreselected }: BookingProps) {
  const [userName, setUserName] = useState("");
  const [selectedProgramId, setSelectedProgramId] = useState(programs[0].id);
  const [shift, setShift] = useState("Morning Shift (05:30 AM - 10:00 AM)");
  const [day, setDay] = useState("Monday");
  const [customGoal, setCustomGoal] = useState("");
  const [isCopied, setIsCopied] = useState(false);

  // Sync state if preselected program changes
  useEffect(() => {
    if (preselectedProgramId) {
      setSelectedProgramId(preselectedProgramId);
    }
  }, [preselectedProgramId]);

  const selectedProgram = programs.find((p) => p.id === selectedProgramId) || programs[0];

  const daysOfWeek = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday (Cardio Hour Only)"];
  const shifts = [
    "Morning Shift (05:30 AM - 10:00 AM)",
    "Evening Shift (04:00 PM - 10:00 PM)"
  ];

  // Compile final clean message text to send
  const compiledMessage = `Hi You Against You Fitness Center, 

My name is ${userName || "[Your Name]"} indices and I would like to book a free trial session in your Begur Road gym!

Here are my preferences:
• Workout Program: ${selectedProgram.name}
• Preferred Day: ${day}
• Preferred Shift: ${shift}
${customGoal ? `• Fitness Goals: ${customGoal}` : ""}

Please confirm my slot. Thank you!`;

  const handleWhatsappBooking = (e: FormEvent) => {
    e.preventDefault();
    if (!userName.trim()) {
      alert("Please enter your name to complete the booking.");
      return;
    }

    const encodedText = encodeURIComponent(compiledMessage);
    // WhatsApp URL using official phone number provided
    // Phone provided: 073377 33390. Cleaned format for India prefix: 917337733390
    const finalWhatsAppUrl = `https://api.whatsapp.com/send?phone=${gymInfo.whatsAppPhone}&text=${encodedText}`;
    
    // Redirect cleanly
    window.location.href = finalWhatsAppUrl;
  };

  const handleCopyMessage = () => {
    navigator.clipboard.writeText(compiledMessage);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 3000);
  };

  return (
    <section id="booking-section" className="relative bg-zinc-950 py-20 border-t border-zinc-900">
      <div className="absolute inset-0 bg-dark-grid opacity-15 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16 space-y-3">
          <span className="font-mono text-xs uppercase tracking-widest text-lime-400 font-bold bg-lime-950/20 px-3 py-1 rounded inline-block border border-lime-900/30">
            SECURE YOUR SESSION
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-black tracking-tight text-white uppercase italic">
            WHATSAPP <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime-400 to-emerald-500">BOOKING</span> CENTER
          </h2>
          <p className="text-sm text-zinc-400 max-w-xl mx-auto">
            Zero friction, zero delayed signups. Fill in your trial preferences below, click submit, and discuss your goals directly with our coaches over WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Column 1: Interactive Form Option */}
          <div className="lg:col-span-7 bg-black border border-zinc-900 rounded-3xl p-6 md:p-8 flex flex-col justify-between">
            <form onSubmit={handleWhatsappBooking} className="space-y-6">
              
              {/* Notification Banner about preselected item if exists */}
              {preselectedProgramId && (
                <div className="p-3 bg-lime-400/10 border border-lime-400/20 rounded-xl flex items-center justify-between text-xs text-lime-400">
                  <span>
                    Loaded workout: <strong>{selectedProgram.name}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={onClearPreselected}
                    className="underline hover:text-white font-mono font-bold text-[9px] cursor-pointer"
                  >
                    Reset
                  </button>
                </div>
              )}

              {/* Full name input */}
              <div className="space-y-2">
                <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 font-semibold">
                  1. Your Full Name <span className="text-lime-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ramesh Kumar"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  className="w-full px-4 py-3.5 bg-zinc-950 border border-zinc-900 focus:border-lime-400 focus:outline-none rounded-xl text-sm text-zinc-200 transition"
                  id="booking-name"
                />
              </div>

              {/* Grid selectors */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Program Selector */}
                <div className="space-y-2">
                  <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 font-semibold">
                    2. Choose Discipline
                  </label>
                  <select
                    value={selectedProgramId}
                    onChange={(e) => setSelectedProgramId(e.target.value)}
                    className="w-full px-4 py-3.5 bg-zinc-950 border border-zinc-900 focus:border-lime-400 focus:outline-none rounded-xl text-sm text-zinc-300 transition"
                    id="booking-program-select"
                  >
                    {programs.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Day selector */}
                <div className="space-y-2">
                  <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 font-semibold">
                    3. Target Day
                  </label>
                  <select
                    value={day}
                    onChange={(e) => setDay(e.target.value)}
                    className="w-full px-4 py-3.5 bg-zinc-950 border border-zinc-900 focus:border-lime-400 focus:outline-none rounded-xl text-sm text-zinc-300 transition"
                    id="booking-day-select"
                  >
                    {daysOfWeek.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>

              </div>

              {/* Shift preference */}
              <div className="space-y-2">
                <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 font-semibold">
                  4. Pick Shift Timings
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {shifts.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setShift(s)}
                      className={`px-4 py-3 rounded-xl border text-left text-xs font-semibold transition duration-200 cursor-pointer ${
                        shift === s
                          ? "bg-lime-400/5 text-lime-400 border-lime-400"
                          : "bg-zinc-950 border-zinc-900 text-zinc-400 hover:border-zinc-800"
                      }`}
                      id={`shift-${s.startsWith("Morning") ? "morning" : "evening"}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom Fitness goals text area */}
              <div className="space-y-2">
                <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 font-semibold">
                  5. Share Specific Fitness Goals (Optional)
                </label>
                <textarea
                  placeholder="e.g. Back posture correction, MMA striking, visceral weight loss..."
                  value={customGoal}
                  onChange={(e) => setCustomGoal(e.target.value)}
                  rows={3}
                  className="w-full px-4 py-3 bg-zinc-950 border border-zinc-900 focus:border-lime-400 focus:outline-none rounded-xl text-sm text-zinc-200 resize-none transition"
                  id="booking-goal-textarea"
                />
              </div>

              {/* Booking CTA submit button */}
              <button
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-lime-400 to-emerald-500 hover:from-lime-300 hover:to-emerald-400 text-black font-display font-black text-sm uppercase tracking-wider rounded-xl transition duration-300 glow-box-lime cursor-pointer flex items-center justify-center gap-2 shadow-lg"
                id="booking-whatsapp-btn-submit"
              >
                <MessageSquare className="w-5 h-5 fill-black stroke-none" />
                <span>Confirm & Send on WhatsApp</span>
              </button>

            </form>
          </div>

          {/* Column 2: Live Message Template Preview (Prereq for transparency) */}
          <div className="lg:col-span-5 bg-zinc-900/40 border border-zinc-900 rounded-3xl p-6 md:p-8 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-zinc-900 pb-4">
                <div className="flex items-center gap-2">
                  <CalendarCheck className="w-5 h-5 text-lime-400" />
                  <span className="font-display font-bold text-sm text-zinc-300 tracking-wider uppercase">Live Message Preview</span>
                </div>
                <button
                  onClick={handleCopyMessage}
                  className="px-2.5 py-1 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-[10px] font-mono text-zinc-400 hover:text-white rounded transition cursor-pointer flex items-center gap-1"
                  id="booking-message-copy"
                >
                  {isCopied ? (
                    <>
                      <Check className="w-3 h-3 text-lime-400" /> Copied
                    </>
                  ) : (
                    "Copy Text"
                  )}
                </button>
              </div>

              {/* Message Slate board */}
              <div className="p-4 bg-zinc-950 border border-zinc-900 rounded-2xl relative min-h-[220px]">
                <pre className="text-[12px] font-mono font-medium text-zinc-300 whitespace-pre-wrap leading-relaxed">
                  {compiledMessage}
                </pre>
                <div className="absolute top-3 right-3 text-[9px] font-mono px-1.5 py-0.5 bg-zinc-900/60 text-zinc-500 border border-zinc-900 rounded uppercase">
                  Preview State
                </div>
              </div>
            </div>

            {/* Verification highlights */}
            <div className="space-y-4 pt-6 border-t border-zinc-900/60 text-xs">
              <div className="flex gap-3 text-zinc-400">
                <ShieldAlert className="w-5 h-5 text-lime-400 shrink-0" />
                <p className="leading-relaxed">
                  Booking transfers directly to <strong>{gymInfo.phoneNumber}</strong>. No automated telemarketing bots or third-party data tracking.
                </p>
              </div>
              <div className="flex gap-3 text-zinc-400">
                <Sparkles className="w-5 h-5 text-lime-400 shrink-0" />
                <p className="leading-relaxed">
                  Include a friend! Share your booking confirmation and the free group workout pass extends to both of you immediately.
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
