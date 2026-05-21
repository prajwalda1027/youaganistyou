import { useState } from "react";
import { BookOpen, Search, Clock, Calendar, User, ArrowRight, X, Sparkles, Send } from "lucide-react";
import { BlogPost } from "../types";
import { blogPosts } from "../data";

interface BlogProps {
  onScrollToSection: (sectionId: string) => void;
}

export default function Blog({ onScrollToSection }: BlogProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  // Derive unique categories from existing blog posts
  const categories = ["ALL", ...Array.from(new Set(blogPosts.map((post) => post.category)))];

  // Filter blog posts based on category & search term
  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory = selectedCategory === "ALL" || post.category === selectedCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const handleOpenPost = (post: BlogPost) => {
    setActivePost(post);
    document.body.style.overflow = "hidden"; // Lock scroll
  };

  const handleClosePost = () => {
    setActivePost(null);
    document.body.style.overflow = "unset"; // Unlock scroll
  };

  return (
    <section id="blog" className="relative bg-black py-20 border-t border-zinc-900">
      <div className="absolute inset-0 bg-dark-grid opacity-20 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3">
            <span className="font-mono text-xs uppercase tracking-widest text-lime-400 font-bold bg-lime-950/20 px-3 py-1 rounded inline-block border border-lime-900/30">
              ATHLETE'S JOURNAL
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-black tracking-tight text-white uppercase italic">
              FITNESS TIPS & <span className="text-transparent bg-clip-text bg-gradient-to-r from-lime-400 to-emerald-500">KNOWLEDGE</span> BLOG
            </h2>
            <p className="text-sm text-zinc-400 max-w-xl">
              Scientific muscle mechanics, cardio tips, and calorie coaching engineered directly by You Against You certified professionals.
            </p>
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <input
              type="text"
              placeholder="Search athletic tips & tags..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-zinc-950/80 border border-zinc-900 focus:border-lime-400 focus:outline-none rounded-xl text-xs text-zinc-200 transition font-sans placeholder-zinc-600"
              id="blog-search-input"
            />
          </div>
        </div>

        {/* Categories Tab Pill Selector */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 rounded-full font-mono text-xs uppercase tracking-wider font-bold transition duration-300 border cursor-pointer ${
                selectedCategory === cat
                  ? "bg-lime-400 text-black border-lime-400"
                  : "bg-zinc-950 border-zinc-900 text-zinc-400 hover:text-white"
              }`}
              id={`blog-category-${cat}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Blog Posts Grid */}
        {filteredPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredPosts.map((post) => (
              <div
                key={post.id}
                onClick={() => handleOpenPost(post)}
                className="group flex flex-col md:flex-row bg-zinc-950/40 border border-zinc-900/80 hover:border-zinc-800 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
                id={`blog-card-${post.id}`}
              >
                {/* Post Image Container */}
                <div className="md:w-2/5 aspect-[4/3] md:aspect-auto relative overflow-hidden bg-zinc-900">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent md:hidden"></div>
                  {/* Category Pill Tag */}
                  <span className="absolute top-4 left-4 px-2.5 py-1 bg-black/80 backdrop-blur-md rounded-md font-mono text-[9px] text-lime-400 font-bold tracking-wider uppercase border border-zinc-800">
                    {post.category}
                  </span>
                </div>

                {/* Post Text content info */}
                <div className="flex-1 p-6 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    {/* Date/Read time parameters */}
                    <div className="flex items-center gap-3 text-[10px] font-mono text-zinc-500">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-lime-400" /> {post.date}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-lime-400" /> {post.readTime}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-lg text-white group-hover:text-lime-400 transition-colors leading-tight uppercase font-black">
                      {post.title}
                    </h3>

                    <p className="font-sans text-xs text-zinc-400 leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>

                  {/* Tags and Action */}
                  <div className="flex items-center justify-between pt-4 border-t border-zinc-900/60 font-mono text-[9px]">
                    <div className="flex flex-wrap gap-1">
                      {post.tags.slice(0, 2).map((tg) => (
                        <span key={tg} className="px-2 py-0.5 bg-zinc-900 text-zinc-500 rounded border border-zinc-900">
                          #{tg}
                        </span>
                      ))}
                    </div>
                    <span className="flex items-center gap-1 text-lime-400 font-black uppercase text-[10px] group-hover:translate-x-1 transition-transform">
                      Read Tip <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>

              </div>
            ))}
          </div>
        ) : (
          <div className="p-12 text-center bg-zinc-950/30 border border-zinc-900/50 rounded-2xl">
            <BookOpen className="w-8 h-8 text-zinc-600 mx-auto mb-4" />
            <h3 className="text-zinc-400 font-display font-medium text-lg">No fitness tips found</h3>
            <p className="text-zinc-600 text-xs mt-1">Try modifying your categories or search terms</p>
          </div>
        )}

      </div>

      {/* IMMERSIVE READING MODAL OVERLAY */}
      {activePost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl transition-all duration-300">
          <div className="relative w-full max-w-3xl max-h-[85vh] bg-zinc-950 border border-zinc-900 rounded-3xl overflow-y-auto" id="blog-reader-modal">
            
            {/* Close Button top-right */}
            <button
              onClick={handleClosePost}
              className="sticky top-4 float-right z-30 mr-4 p-2 bg-black/80 hover:bg-zinc-900 rounded-full border border-zinc-800 text-zinc-400 hover:text-white transition duration-200"
              title="Close article reader"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Visual Hero Header split */}
            <div className="h-64 sm:h-80 w-full relative bg-zinc-900 mb-6">
              <img
                src={activePost.image}
                alt={activePost.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/30 to-black/30"></div>
              
              <div className="absolute bottom-6 left-6 right-6 space-y-2">
                <span className="px-3 py-1 bg-lime-400 text-black rounded-md font-mono text-[10px] font-bold tracking-wider uppercase border border-lime-300/20 inline-block">
                  {activePost.category}
                </span>

                <h1 className="text-xl sm:text-3xl font-display font-black text-white uppercase italic leading-none tracking-tight">
                  {activePost.title}
                </h1>
              </div>
            </div>

            {/* Modal Reading Body */}
            <div className="px-6 pb-10 space-y-6">
              {/* Meta tags inline bar */}
              <div className="flex flex-wrap items-center gap-6 font-mono text-xs text-zinc-400 border-b border-zinc-900 pb-4">
                <span className="flex items-center gap-1.5">
                  <User className="w-4 h-4 text-lime-400" /> By {activePost.author}
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-lime-400" /> {activePost.date}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-lime-400" /> {activePost.readTime}
                </span>
              </div>

              {/* Parsed paragraphs content */}
              <div className="text-zinc-300 font-sans text-sm sm:text-base space-y-5 leading-relaxed">
                {activePost.content.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              {/* Tags listed footer */}
              <div className="flex flex-wrap items-center gap-2 pt-6 border-t border-zinc-900">
                <span className="font-mono text-xs text-zinc-500 mr-2 uppercase font-semibold">Filed categories:</span>
                {activePost.tags.map((tg) => (
                  <span key={tg} className="px-3 py-1 bg-zinc-900 text-zinc-300 rounded-full text-xs font-mono border border-zinc-800">
                    #{tg}
                  </span>
                ))}
              </div>

              {/* Custom conversions banner */}
              <div className="p-6 bg-gradient-to-br from-zinc-900 to-black border border-zinc-800 hover:border-lime-400/30 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 mt-8">
                <div className="text-center sm:text-left space-y-1">
                  <div className="flex items-center gap-1 justify-center sm:justify-start font-mono text-[10px] text-lime-400 font-bold uppercase">
                    <Sparkles className="w-3.5 h-3.5 text-lime-400 fill-lime-400" /> Knowledge is potential, training is actual power
                  </div>
                  <h4 className="font-display font-bold text-sm text-white uppercase">Practice this under professional support</h4>
                  <p className="text-zinc-400 text-xs font-sans">Book a free trial workout slot in our Begur Rd gym today via WhatsApp.</p>
                </div>
                <button
                  onClick={() => {
                    handleClosePost();
                    onScrollToSection("booking-section");
                  }}
                  className="px-5 py-3 bg-lime-400 hover:bg-lime-300 text-black font-display font-black text-xs uppercase tracking-wider rounded-lg transition-transform hover:scale-105 cursor-pointer flex items-center gap-1.5 shrink-0"
                >
                  <Send className="w-3.5 h-3.5 fill-black" /> Get Trial Slot
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

    </section>
  );
}
