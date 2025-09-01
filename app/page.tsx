'use client';

import { useState, useEffect } from 'react';
import HeroSection from '@/components/HeroSection';
import AdaptiveLearning from '@/components/AdaptiveLearning';
import LogicPlayground from '@/components/LogicPlayground';
import GreekPhilosophers from '@/components/GreekPhilosophers';

export default function Home() {
  const [activeView, setActiveView] = useState('home');
  const [userLevel, setUserLevel] = useState(1);
  const [learningPath, setLearningPath] = useState('socratic');
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <main className="min-h-screen bg-black text-white overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-blue-900/20" />
        
        {/* Dynamic Gradient that follows mouse */}
        <div 
          className="absolute w-[800px] h-[800px] rounded-full opacity-20 pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(139,92,246,0.3) 0%, transparent 70%)',
            left: mousePos.x - 400,
            top: mousePos.y - 400,
            transform: 'translate(0, 0)',
            transition: 'all 0.3s ease-out'
          }}
        />
        
        {/* Greek Pattern Overlay */}
        <svg className="absolute inset-0 w-full h-full opacity-5">
          <pattern id="greek-pattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
            <path d="M0,50 L25,25 L50,50 L75,25 L100,50" stroke="white" strokeWidth="0.5" fill="none" />
            <circle cx="50" cy="50" r="20" stroke="white" strokeWidth="0.5" fill="none" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#greek-pattern)" />
        </svg>
        
        {/* Floating Particles */}
        <div className="particles">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-blue-400/30 rounded-full animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 10}s`,
                animationDuration: `${15 + Math.random() * 20}s`
              }}
            />
          ))}
        </div>
      </div>

      {/* Navigation */}
      <nav className="relative z-50 flex justify-between items-center p-6 border-b border-white/10 backdrop-blur-md bg-black/30">
        <div className="flex items-center gap-3">
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-purple-600 blur-lg opacity-50 group-hover:opacity-75 transition" />
            <div className="relative bg-black/50 p-3 rounded-xl border border-white/20">
              <span className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent">
                λόγος
              </span>
            </div>
          </div>
          <div>
            <h1 className="text-xl font-light tracking-wider">WeLoveLogic</h1>
            <p className="text-xs text-gray-400">Ancient Wisdom • Modern Mastery</p>
          </div>
        </div>
        
        <div className="flex items-center gap-6">
          <button 
            onClick={() => setActiveView('home')}
            className={`px-4 py-2 rounded-lg transition ${
              activeView === 'home' 
                ? 'bg-white/10 border border-white/20' 
                : 'hover:bg-white/5'
            }`}
          >
            Home
          </button>
          <button 
            onClick={() => setActiveView('learn')}
            className={`px-4 py-2 rounded-lg transition ${
              activeView === 'learn'
                ? 'bg-gradient-to-r from-cyan-500 to-purple-600'
                : 'bg-white/5 hover:bg-white/10 border border-white/10'
            }`}
          >
            Start Learning
          </button>
          <button 
            onClick={() => setActiveView('playground')}
            className={`px-4 py-2 rounded-lg transition ${
              activeView === 'playground'
                ? 'bg-gradient-to-r from-cyan-500 to-purple-600'
                : 'bg-white/5 hover:bg-white/10 border border-white/10'
            }`}
          >
            Logic Playground
          </button>
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-blue-500 blur-md opacity-50 group-hover:opacity-75 transition" />
            <div className="relative w-10 h-10 rounded-full bg-gradient-to-r from-green-400 to-blue-500 flex items-center justify-center">
              <span className="text-xs font-bold">L{userLevel}</span>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="relative z-10">
        {activeView === 'home' && (
          <>
            <HeroSection onStart={() => setActiveView('learn')} />
            <GreekPhilosophers />
          </>
        )}
        
        {activeView === 'learn' && (
          <AdaptiveLearning 
            userLevel={userLevel}
            setUserLevel={setUserLevel}
            learningPath={learningPath}
            setLearningPath={setLearningPath}
          />
        )}
        
        {activeView === 'playground' && (
          <LogicPlayground userLevel={userLevel} />
        )}
      </div>

      {/* Floating AI Assistant - Athena */}
      <div className="fixed bottom-6 right-6 z-50">
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 blur-xl opacity-50 animate-pulse" />
          <button className="relative bg-black/80 backdrop-blur-md p-4 rounded-2xl border border-white/20 hover:border-white/40 transition-all hover:scale-105">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center animate-pulse">
                <span className="text-xl">🦉</span>
              </div>
              <div className="text-left">
                <p className="text-sm font-semibold">Athena AI</p>
                <p className="text-xs text-gray-400">Your Logic Guide</p>
              </div>
            </div>
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) translateX(0); }
          25% { transform: translateY(-20px) translateX(10px); }
          50% { transform: translateY(10px) translateX(-10px); }
          75% { transform: translateY(-10px) translateX(20px); }
        }
        
        .animate-float {
          animation: float linear infinite;
        }
      `}</style>
    </main>
  );
}