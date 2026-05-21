import { useState } from "react";
import { MapPin, Phone, Landmark, Clock, CreditCard, ChevronDown, Check, Copy, HelpCircle } from "lucide-react";
import { FAQs, gymInfo } from "../data";

export default function InfoAndFAQ() {
  const [openFaq, setOpenFaq] = useState<string | null>("faq-1");
  const [copied, setCopied] = useState(false);

  const toggleFaq = (id: string) => {
    setOpenFaq(prev => prev === id ? null : id);
  };

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(gymInfo.address);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const paymentModes = ["Rupay Cards", "Visa/MasterCard", "Google Pay/GPay UPI", "PhonePe", "Paytm UPI", "Hard Cash"];

  return (
    <section id="connect" className="relative bg-zinc-950 py-20 border-t border-zinc-900">
      <div className="absolute inset-0 bg-dark-grid opacity-15 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section header */}
        <div className="text-center mb-16 space-y-3">
          <span className="font-mono text-xs uppercase tracking-widest text-lime-400 font-bold bg-lime-950/20 px-3 py-1 rounded inline-block border border-lime-900/30">
            CONNECT & LOCATE
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-black tracking-tight text-white uppercase italic">
            VISIT OUR TEMPLE <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime-400 to-emerald-500">IN BENGALURU</span>
          </h2>
          <p className="text-sm text-zinc-400 max-w-xl mx-auto">
            Stop guessing coordinates. We are positioned directly on Begur Road above Andhra Bank, providing standard lockers and quick transit access.
          </p>
        </div>

        {/* Info & Map display split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch mb-20">
          
          {/* Column 1: Contact card details */}
          <div className="space-y-6 flex flex-col justify-between bg-black border border-zinc-900 rounded-3xl p-6 md:p-8">
            
            <div className="space-y-6">
              <h3 className="font-display font-bold text-xl text-white uppercase tracking-wider mb-2 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-lime-400" /> LOCATION METRICS
              </h3>

              {/* Address details */}
              <div className="p-4 bg-zinc-950 border border-zinc-900 rounded-2xl space-y-3 relative overflow-hidden group">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-lime-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-display font-bold text-xs text-zinc-400 uppercase">GYM LOCATION ADDRESS</h4>
                    <p className="text-xs text-zinc-200 font-sans mt-0.5 leading-relaxed">
                      {gymInfo.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-3 border-t border-zinc-900">
                  <button
                    onClick={handleCopyAddress}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-zinc-900 hover:bg-zinc-850 hover:text-white rounded-lg border border-zinc-800 text-[10px] font-mono text-zinc-400 cursor-pointer w-full justify-center transition"
                    id="connect-address-copy"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-lime-400" /> COPIED ADDRESS
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-zinc-400" /> COPY FULL ADDRESS
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Landmark info indicator */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                <div className="p-4 bg-zinc-950 border border-zinc-900 rounded-2xl flex items-center gap-3">
                  <div className="p-2 bg-lime-400/10 rounded-xl text-lime-400">
                    <Landmark className="w-4 h-4 text-lime-400" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-[10px] text-zinc-500 uppercase leading-none">NEAREST LANDMARK</h4>
                    <p className="font-sans text-xs text-zinc-200 mt-1 font-semibold">{gymInfo.landmark}</p>
                  </div>
                </div>

                <div className="p-4 bg-zinc-950 border border-zinc-900 rounded-2xl flex items-center gap-3">
                  <div className="p-2 bg-lime-400/10 rounded-xl text-lime-400">
                    <Phone className="w-4 h-4 text-lime-400" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-[10px] text-zinc-500 uppercase leading-none">HOTLINE HELP</h4>
                    <p className="font-sans text-xs text-zinc-200 mt-1 font-semibold">{gymInfo.phoneNumber}</p>
                  </div>
                </div>

              </div>

              {/* Operational timers summary */}
              <div className="p-4 bg-zinc-950 border border-zinc-900 rounded-2xl space-y-3">
                <div className="flex items-center gap-2 mb-2 font-display font-bold text-xs text-zinc-400 uppercase tracking-wider">
                  <Clock className="w-4 h-4 text-lime-400" /> ACTIVE HOURS SHEET
                </div>
                <div className="space-y-1.5 font-mono text-xs">
                  <div className="flex justify-between text-zinc-300">
                    <span>Monday - Saturday:</span>
                    <span className="text-white font-bold">5:30 AM - 10:00 PM</span>
                  </div>
                  <div className="flex justify-between text-zinc-300">
                    <span>Sunday (Cardio Session):</span>
                    <span className="text-lime-400 font-bold">7:00 AM - 10:00 AM</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Direct Gateway listings info */}
            <div className="pt-6 border-t border-zinc-900">
              <div className="flex items-center gap-2 text-xs font-display font-bold text-zinc-400 uppercase tracking-widest mb-3">
                <CreditCard className="w-4 h-4 text-lime-400" /> GATEWAYS ACCEPTED
              </div>
              <div className="flex flex-wrap gap-1.5 font-mono text-[9px]">
                {paymentModes.map((mode, i) => (
                  <span key={i} className="px-2.5 py-1 bg-zinc-950 text-zinc-400 border border-zinc-900 rounded-md">
                    {mode}
                  </span>
                ))}
              </div>
            </div>

          </div>

          {/* Column 2: Google Maps interactive iframe embed */}
          <div className="h-full min-h-[350px] rounded-3xl overflow-hidden border border-zinc-900 bg-zinc-950 group relative">
            <iframe
              src={gymInfo.mapEmbedUrl}
              className="w-full h-full border-none outline-none grayscale invert contrast-125 brightness-90 filter"
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="You Against You Fitness Center Google Maps frame"
              id="google-maps"
            ></iframe>
            {/* Ambient accent frame label */}
            <div className="absolute top-4 left-4 p-2 bg-black/80 border border-zinc-800 rounded-xl pointer-events-none">
              <span className="font-mono text-[9px] text-lime-400 font-bold uppercase tracking-wider">
                Google Maps Live Feed
              </span>
            </div>
          </div>

        </div>

        {/* FAQs Accordion Grid */}
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="text-center mb-10">
            <h3 className="font-display font-black text-2xl text-white uppercase italic tracking-wider flex items-center justify-center gap-2">
              <HelpCircle className="w-5 h-5 text-lime-400" /> FREQUENTLY ASKED QUESTIONS
            </h3>
            <p className="text-zinc-500 text-xs mt-1">Get immediate clarity on schedules, trials, payments, and training safety guidelines.</p>
          </div>

          <div className="space-y-3" id="faq-accordion-group">
            {FAQs.map((faq) => {
              const isOpen = openFaq === faq.id;
              return (
                <div
                  key={faq.id}
                  className="bg-black border border-zinc-900 hover:border-zinc-800 rounded-2xl overflow-hidden transition-all duration-300"
                  id={`faq-${faq.id}`}
                >
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left cursor-pointer text-zinc-200 hover:text-lime-400 transition"
                  >
                    <div className="space-y-1">
                      <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest block">
                        {faq.category}
                      </span>
                      <span className="font-display font-bold text-sm sm:text-base leading-tight uppercase font-bold">
                        {faq.question}
                      </span>
                    </div>
                    <ChevronDown className={`w-5 h-5 text-zinc-500 shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 border-t border-zinc-950 font-sans text-xs sm:text-sm text-zinc-400 leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
