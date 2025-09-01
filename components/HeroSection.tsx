'use client';

import { useState, useEffect } from 'react';

interface HeroSectionProps {
  onStart: () => void;
}

export default function HeroSection({ onStart }: HeroSectionProps) {
  const [textIndex, setTextIndex] = useState(0);
  const philosopherQuotes = [
    { author: 'Aristotle', quote: 'Logic is the beginning of wisdom, not the end.', greek: 'Λογική' },
    { author: 'Socrates', quote: 'The unexamined life is not worth living.', greek: 'Σωκράτης' },
    { author: 'Plato', quote: 'Thinking is the talking of the soul with itself.', greek: 'Πλάτων' },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % philosopherQuotes.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto text-center">
        {/* Main Title with Glitch Effect */}
        <div className="relative mb-8">
          <h1 className="text-7xl md:text-9xl font-bold tracking-tight">
            <span className="bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent animate-gradient">
              WeLoveLogic
            </span>
          </h1>
          <div className="absolute inset-0 text-7xl md:text-9xl font-bold tracking-tight opacity-30 animate-glitch">
            <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-400 bg-clip-text text-transparent">
              WeLoveLogic
            </span>
          </div>
        </div>

        {/* Greek Subtitle */}
        <div className="mb-8">
          <p className="text-2xl md:text-3xl text-gray-300 font-light">
            Master the Art of <span className="text-purple-400">Λόγος</span>
          </p>
          <p className="text-lg text-gray-500 mt-2">
            Where Ancient Philosophy Meets Modern AI
          </p>
        </div>

        {/* Rotating Quotes */}
        <div className="mb-12 h-32 flex items-center justify-center">
          <div className="transition-all duration-1000 ease-in-out">
            <blockquote className="text-xl md:text-2xl text-gray-400 italic">
              &ldquo;{philosopherQuotes[textIndex].quote}&rdquo;
            </blockquote>
            <p className="text-lg text-purple-400 mt-2">
              — {philosopherQuotes[textIndex].author} ({philosopherQuotes[textIndex].greek})
            </p>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={onStart}
            className="group relative px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-xl text-lg font-semibold transition-all hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/25"
          >
            <span className="relative z-10">Begin Your Journey</span>
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-cyan-500 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>
          
          <button className="px-8 py-4 bg-white/5 backdrop-blur-md border border-white/20 rounded-xl text-lg font-semibold hover:bg-white/10 transition-all hover:scale-105">
            Explore Philosophy
          </button>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20">
          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition" />
            <div className="relative bg-black/50 backdrop-blur-md p-6 rounded-2xl border border-white/10 hover:border-white/20 transition">
              <div className="text-3xl mb-4">🧠</div>
              <h3 className="text-xl font-semibold mb-2">AI-Powered Learning</h3>
              <p className="text-gray-400">Adaptive algorithms that evolve with your understanding</p>
            </div>
          </div>
          
          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition" />
            <div className="relative bg-black/50 backdrop-blur-md p-6 rounded-2xl border border-white/10 hover:border-white/20 transition">
              <div className="text-3xl mb-4">🏛️</div>
              <h3 className="text-xl font-semibold mb-2">Classical Foundation</h3>
              <p className="text-gray-400">Learn from Aristotle, Plato, and the great thinkers</p>
            </div>
          </div>
          
          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-r from-pink-500/20 to-orange-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition" />
            <div className="relative bg-black/50 backdrop-blur-md p-6 rounded-2xl border border-white/10 hover:border-white/20 transition">
              <div className="text-3xl mb-4">🚀</div>
              <h3 className="text-xl font-semibold mb-2">Modern Application</h3>
              <p className="text-gray-400">Apply logic to coding, mathematics, and real-world problems</p>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        @keyframes glitch {
          0%, 100% { transform: translate(0); }
          20% { transform: translate(-1px, 1px); }
          40% { transform: translate(1px, -1px); }
          60% { transform: translate(-1px, -1px); }
          80% { transform: translate(1px, 1px); }
        }
        
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }
        
        .animate-glitch {
          animation: glitch 2s ease-in-out infinite;
        }
        
        .delay-1000 {
          animation-delay: 1s;
        }
      `}</style>
    </section>
  );
}