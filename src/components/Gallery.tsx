import { useState } from "react";
import { ZoomIn, X, Image as ImageIcon, Heart } from "lucide-react";
import { galleryImages } from "../data";

export default function Gallery() {
  const [lightboxImage, setLightboxImage] = useState<{ url: string; title: string, desc: string } | null>(null);

  return (
    <section id="gallery" className="relative bg-black py-20 border-t border-zinc-900">
      <div className="absolute inset-0 bg-dark-grid opacity-20 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16 space-y-3">
          <span className="font-mono text-xs uppercase tracking-widest text-lime-400 font-bold bg-lime-950/20 px-3 py-1 rounded inline-block border border-lime-900/30">
            CULT ATMOSPHERE
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-black tracking-tight text-white uppercase italic">
            YOU AGAINST YOU <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime-400 to-emerald-500">CAMPUS</span> TOUR
          </h2>
          <p className="text-sm text-zinc-400 max-w-xl mx-auto">
            Review the exact functional layout and training arenas engineered to optimize systemic biological outputs in Hongasandra, Begur Road.
          </p>
        </div>

        {/* Gallery grid of images */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" id="gallery-grid-tour">
          {galleryImages.map((img) => (
            <div
              key={img.id}
              onClick={() => setLightboxImage({ url: img.url, title: img.title, desc: img.description })}
              className="group relative aspect-square rounded-2xl overflow-hidden border border-zinc-900 hover:border-lime-400/40 cursor-pointer shadow-lg transition-transform duration-300 hover:-translate-y-1"
              id={`gallery-item-${img.id}`}
            >
              <img
                src={img.url}
                alt={img.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              
              {/* Glassmorphism description overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300"></div>
              
              <div className="absolute bottom-4 left-4 right-4 space-y-1 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <span className="flex items-center gap-1.5 font-mono text-[9px] text-lime-400 font-bold uppercase tracking-wider">
                  <ImageIcon className="w-3.5 h-3.5 text-lime-400" /> ACTIVE ZONE
                </span>
                <h4 className="font-display font-bold text-sm text-white uppercase tracking-tight leading-none">
                  {img.title}
                </h4>
                <p className="text-zinc-400 text-[10px] sm:text-[11px] font-sans leading-tight opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {img.description}
                </p>
              </div>

              {/* Light-box Zoom badge */}
              <div className="absolute top-4 right-4 p-2 bg-black/70 backdrop-blur-md rounded-xl border border-zinc-800 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <ZoomIn className="w-4 h-4 text-lime-400" />
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* LIGHT-BOX VIEWER MODAL */}
      {lightboxImage && (
        <div
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md p-4 cursor-pointer"
          id="gallery-lightbox"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl max-h-[85vh] w-full flex flex-col bg-zinc-950 border border-zinc-900 rounded-3xl overflow-hidden cursor-default"
          >
            {/* Close button top-right */}
            <button
              onClick={() => setLightboxImage(null)}
              className="absolute top-4 right-4 z-10 p-2 bg-black/80 hover:bg-zinc-900 rounded-full border border-zinc-800 text-zinc-400 hover:text-white transition cursor-pointer"
              title="Close image tour"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Display screen */}
            <div className="flex-1 overflow-hidden flex items-center justify-center bg-zinc-950 p-4 min-h-[300px]">
              <img
                src={lightboxImage.url}
                alt={lightboxImage.title}
                className="max-w-full max-h-[60vh] object-contain rounded-xl"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Showcase information base details */}
            <div className="p-6 bg-zinc-900 border-t border-zinc-800">
              <span className="font-mono text-xs text-lime-400 font-bold uppercase tracking-wider block mb-1">
                You Against You Fitness Center • Tour Frame
              </span>
              <h3 className="font-display font-black text-xl text-white uppercase tracking-tight">
                {lightboxImage.title}
              </h3>
              <p className="text-zinc-400 text-xs font-sans mt-1">
                {lightboxImage.desc}
              </p>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
