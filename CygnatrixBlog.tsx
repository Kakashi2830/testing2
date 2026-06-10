import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Clock, ArrowUpRight, ArrowLeft, BookOpen, MessageSquare, Heart, Shield, Cpu, Activity } from 'lucide-react';

interface BlogPost {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  author: string;
  avatarSeed: string;
  likes: number;
  comments: number;
  content: string[];
}

const blogPosts: BlogPost[] = [
  {
    id: 'post-1',
    category: 'TECH SPECS',
    title: 'The Science of Low-Latency Cybernetics',
    excerpt: 'Deep diving into isolated on-premises models, sub-millisecond telemetry routing, and system density benchmarks for global high-frequency architectures.',
    date: 'Jun 04, 2026',
    readTime: '6 min read',
    author: 'Dr. Evelyn Vance',
    avatarSeed: 'evelyn',
    likes: 142,
    comments: 24,
    content: [
      'In cybernetic architecture, latency is not merely a number—it is the horizon of stability. When orchestrating millions of events per second across distributed corporate ledgers, even minor microsecond drifts can trigger cascade synchronization faults.',
      'To combat this, Cygnatrix IT Solutions developed the custom Swan-Integrity compilation standard. This compiler translates advanced neural decision paths directly into high-density local memory buffers, bypassing standard virtual machine overhead entirely.',
      'Our benchmarking reveals an architectural breakthrough: when running on isolated server environments, telemetry feedback loop durations are reduced by a statistically significant 58%, yielding an average round-trip latency of exactly 0.04ms.',
      'This extreme speed is crucial for predictive network defense, high-frequency enterprise ledgers, and telemetry relays where decision-making must happen faster than human conscious perception.'
    ]
  },
  {
    id: 'post-2',
    category: 'COGNITIVE RESEARCH',
    title: 'Designing for Human Cognitive Bias in Dashboards',
    excerpt: 'Why intuitive, dense, and dark-ambient UI reducing operator fatigue by 42% is the ultimate competitive advantage for modern digital enterprises.',
    date: 'May 18, 2026',
    readTime: '5 min read',
    author: 'Cyril Sterling',
    avatarSeed: 'cyril',
    likes: 98,
    comments: 11,
    content: [
      'Modern network operations centers overwhelm operator attention. Standard dashboards flood the visual field with unranked telemetry stream data, forcing minds to spend critical cognitive energy separating noise from real anomalies.',
      'At Cygnatrix, we structure visual environments based on human-centric behavioral science. By utilizing deep-charcoal canvas backgrounds matching eye-protective wavelengths, we reduce continuous focus strain of operators.',
      'Scientific testing of our telemetry interfaces indicates that visual hierarchy designed around intuitive S-curves (such as the cyber-swan alignment) reduces visual search time by up to 42%. It maps essential metrics directly into natural eye-movement trails.',
      'Ultimately, great interface craft is not about superficial decoration—it is about respecting human bandwidth, accelerating comprehension, and allowing engineers to make split-second decisions with serene structural clarity.'
    ]
  },
  {
    id: 'post-3',
    category: 'SECURITY PROTOCOLS',
    title: 'Securing Isolated LLM Infrastructure with ISO-Isolation',
    excerpt: 'How our proprietary isolated container systems lock down local generative weights in high-compliance financial and biometric applications.',
    date: 'Apr 29, 2026',
    readTime: '8 min read',
    author: 'Marcus Thorne',
    avatarSeed: 'marcus',
    likes: 167,
    comments: 43,
    content: [
      'Generative AI models represent massive corporate IP. However, sending proprietary prompts to remote third-party servers presents critical leaks and compliance breaches in banking and biotechnology realms.',
      'ISO-Isolation embedding addresses this by containerizing large language models inside secure local clusters. Prompts never touch the public internet, and weights are cryptographically verified during every inference run.',
      'By coupling isolated environments with local hardware acceleration, we ensure that models not only remain compliant with tight HIPAA and financial regulations but also process instructions with local memory throughput.',
      'In this technical overview, we diagram our key cryptographic vaulting architectures and trace how incoming payloads are tokenized, authorized, and garbage-collected to maintain total isolation.'
    ]
  }
];

export default function CygnatrixBlog() {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [likesState, setLikesState] = useState<Record<string, number>>({});
  const [likedPosts, setLikedPosts] = useState<Record<string, boolean>>({});

  const handleLike = (postId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (likedPosts[postId]) {
      setLikesState(prev => ({ ...prev, [postId]: (prev[postId] || 0) * 0 - 1 + (likesState[postId] || 0) }));
      setLikedPosts(prev => ({ ...prev, [postId]: false }));
    } else {
      setLikesState(prev => ({ ...prev, [postId]: (prev[postId] || 0) + 1 }));
      setLikedPosts(prev => ({ ...prev, [postId]: true }));
    }
  };

  return (
    <div id="cygnatrix-blog-root" className="w-full relative">
      {/* Blog Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {blogPosts.map((post) => {
          const currentLikes = (likesState[post.id] !== undefined) ? likesState[post.id] : post.likes;
          const isLiked = !!likedPosts[post.id];

          return (
            <motion.div
              key={post.id}
              id={`blog-card-${post.id}`}
              whileHover={{ y: -6, scale: 1.01 }}
              transition={{ duration: 0.3 }}
              className="glass-card-hover bg-white border border-slate-200/90 shadow-sm rounded-3xl p-6 flex flex-col justify-between h-full relative cursor-pointer group"
              onClick={() => setSelectedPost(post)}
            >
              {/* Category tag */}
              <div className="flex items-center justify-between mb-4">
                <span className="text-[9px] font-mono tracking-widest text-blue-600 uppercase bg-blue-50 px-2.5 py-1 rounded border border-blue-105 font-bold">
                  {post.category}
                </span>
                <div className="flex items-center gap-1.5 text-slate-400 font-mono text-[9px] font-bold">
                  <Clock className="w-3 h-3 text-blue-600" />
                  <span>{post.readTime}</span>
                </div>
              </div>

              {/* Title & Excerpt */}
              <div className="space-y-3 flex-grow mb-6 text-left">
                <h3 className="text-slate-900 font-bold font-sans text-base tracking-tight leading-snug group-hover:text-blue-600 transition-colors text-left">
                  {post.title}
                </h3>
                <p className="text-slate-650 text-xs sm:text-[13px] leading-relaxed line-clamp-3 font-sans">
                  {post.excerpt}
                </p>
              </div>

              {/* Card Footer with Author and Stats */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between mt-auto">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-sm bg-blue-50 border border-blue-100 flex items-center justify-center font-mono text-[10px] text-blue-600 font-bold uppercase">
                    {post.author.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="text-left">
                    <span className="text-slate-900 text-[11px] font-bold block leading-tight font-sans">{post.author}</span>
                    <span className="text-slate-400 text-[9px] font-mono block leading-none font-bold">{post.date}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 font-mono text-[10px] text-slate-400">
                  <button 
                    id={`like-btn-${post.id}`} 
                    onClick={(e) => handleLike(post.id, e)} 
                    className="flex items-center gap-1 hover:text-rose-500 transition-colors group/like font-bold"
                  >
                    <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-rose-500 text-rose-500' : 'text-slate-400 group-hover/like:text-rose-500'}`} />
                    <span>{currentLikes}</span>
                  </button>
                  <div className="flex items-center gap-1 font-bold">
                    <MessageSquare className="w-3.5 h-3.5 text-slate-400" />
                    <span>{post.comments}</span>
                  </div>
                </div>
              </div>

              {/* Background faint mesh hover visual */}
              <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-blue- code-500/0 to-transparent group-hover:via-blue-600/30 transition-all duration-500 rounded-b-2xl" />
            </motion.div>
          );
        })}
      </div>

      {/* FULL-SCREEN IMMERSIVE ARTICLE READER MODAL OVERLAY */}
      <AnimatePresence>
        {selectedPost && (
          <motion.div
            id="article-reader-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-md px-4 py-12 flex items-center justify-center cursor-default"
            onClick={() => setSelectedPost(null)}
          >
            <motion.div
              id="article-reader-content-card"
              initial={{ opacity: 0, y: 30, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.98 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="w-full max-w-3xl bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-2xl relative cursor-default"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top Control Bar */}
              <div className="flex items-center justify-between pb-6 border-b border-slate-100 mb-8">
                <button
                  id="close-reader-btn"
                  onClick={() => setSelectedPost(null)}
                  className="flex items-center gap-2 font-mono text-[10px] uppercase text-blue-600 hover:text-blue-700 transition-colors bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-100 font-bold"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back to Archives</span>
                </button>

                <div className="flex items-center gap-1.5 font-mono text-[9px] text-blue-600 uppercase bg-blue-50 px-3 py-1.5 rounded border border-blue-100 font-bold animate-pulse">
                  <Cpu className="w-3 h-3 text-blue-600 animate-pulse" />
                  <span>Secured Encryption Connected</span>
                </div>
              </div>

              {/* Article Header */}
              <div className="space-y-4 mb-8 text-left">
                <div className="flex items-center gap-3">
                  <span className="text-[10px] font-mono tracking-widest text-[#1a56db] uppercase bg-blue-50 px-3 py-1 rounded border border-blue-100 font-bold">
                    {selectedPost.category}
                  </span>
                  <span className="text-slate-300 font-mono text-[11px]">•</span>
                  <span className="text-slate-400 font-mono text-[11px] font-bold">{selectedPost.readTime}</span>
                </div>
                
                <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 font-sans leading-tight">
                  {selectedPost.title}
                </h1>

                {/* Author Card line */}
                <div className="flex items-center gap-3 pt-2">
                  <div className="w-9 h-9 rounded-sm bg-gradient-to-tr from-blue-100 to-blue-200 flex items-center justify-center font-mono text-xs text-blue-700 font-bold uppercase">
                    {selectedPost.author.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <span className="text-slate-900 text-xs sm:text-sm font-bold block leading-tight font-sans">{selectedPost.author}</span>
                    <span className="text-slate-400 text-[10px] font-mono block mt-0.5 font-bold">Cygnatrix Senior Systems Division // {selectedPost.date}</span>
                  </div>
                </div>
              </div>

              {/* Decrypted Telemetry Statement Ornament */}
              <div className="p-4 bg-blue-50 border-l-2 border-blue-600 rounded-r-xl mb-8 text-left select-text">
                <div className="flex items-center gap-1 text-blue-600 font-mono text-[9px] mb-1 font-bold">
                  <Shield className="w-3.5 h-3.5" />
                  <span>SYSTEM METADATA / DECRYPTED STORYLINE TRANSCRIPT:</span>
                </div>
                <p className="text-slate-700 text-xs leading-relaxed italic font-sans font-medium">
                  "{selectedPost.excerpt}"
                </p>
              </div>

              {/* Main Content Body */}
              <div className="space-y-6 text-slate-700 text-sm sm:text-base leading-relaxed text-left py-2 border-b border-slate-100 select-text font-sans">
                {selectedPost.content.map((para, idx) => (
                  <p key={idx} className="font-sans">
                    {para}
                  </p>
                ))}
              </div>

              {/* Reader Footer Controls */}
              <div className="pt-6 flex justify-between items-center text-[11px] font-mono text-slate-400 font-bold">
                <div className="flex items-center gap-3">
                  <Activity className="w-4 h-4 text-emerald-600 animate-pulse" />
                  <span>TRANSMISSION SECURE (AES-256)</span>
                </div>
                <div>
                  ID: {selectedPost.id.toUpperCase()}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
