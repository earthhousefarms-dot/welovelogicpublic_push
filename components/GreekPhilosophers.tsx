'use client';

import { useState } from 'react';

export default function GreekPhilosophers() {
  const [selectedPhilosopher, setSelectedPhilosopher] = useState<string | null>(null);

  const philosophers = [
    {
      id: 'aristotle',
      name: 'Aristotle',
      greek: 'Ἀριστοτέλης',
      period: '384–322 BCE',
      title: 'The Father of Logic',
      contribution: 'Created formal logic and syllogistic reasoning',
      quote: 'Excellence is never an accident. It is always the result of high intention, sincere effort, and intelligent execution.',
      concepts: ['Syllogisms', 'Categories', 'Non-contradiction', 'Excluded Middle'],
      color: 'from-purple-500 to-indigo-600'
    },
    {
      id: 'plato',
      name: 'Plato',
      greek: 'Πλάτων',
      period: '428–348 BCE',
      title: 'The Idealist',
      contribution: 'Developed the theory of Forms and dialectical reasoning',
      quote: 'The beginning is the most important part of the work.',
      concepts: ['Theory of Forms', 'Dialectics', 'Divided Line', 'Allegory of the Cave'],
      color: 'from-blue-500 to-cyan-600'
    },
    {
      id: 'socrates',
      name: 'Socrates',
      greek: 'Σωκράτης',
      period: '470–399 BCE',
      title: 'The Questioner',
      contribution: 'Pioneered the Socratic method of inquiry',
      quote: 'The only true wisdom is in knowing you know nothing.',
      concepts: ['Socratic Method', 'Ethical Intellectualism', 'Moral Philosophy', 'Elenchus'],
      color: 'from-green-500 to-teal-600'
    },
    {
      id: 'pythagoras',
      name: 'Pythagoras',
      greek: 'Πυθαγόρας',
      period: '570–495 BCE',
      title: 'The Mathematician',
      contribution: 'Connected mathematics, logic, and philosophy',
      quote: 'Number is the ruler of forms and ideas, and the cause of gods and demons.',
      concepts: ['Mathematical Logic', 'Harmony of Spheres', 'Pythagorean Theorem', 'Numerical Philosophy'],
      color: 'from-orange-500 to-red-600'
    }
  ];

  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent">
              Masters of Logic
            </span>
          </h2>
          <p className="text-xl text-gray-400">
            Learn from the founding fathers of logical thinking
          </p>
        </div>

        {/* Philosophers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {philosophers.map((philosopher) => (
            <div
              key={philosopher.id}
              onClick={() => setSelectedPhilosopher(philosopher.id)}
              className="group relative cursor-pointer"
            >
              {/* Glow Effect */}
              <div className={`absolute inset-0 bg-gradient-to-r ${philosopher.color} opacity-0 group-hover:opacity-20 rounded-2xl blur-xl transition-opacity`} />
              
              {/* Card */}
              <div className="relative bg-black/50 backdrop-blur-md rounded-2xl border border-white/10 p-6 hover:border-white/20 transition-all hover:transform hover:-translate-y-1">
                {/* Avatar */}
                <div className={`w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-r ${philosopher.color} flex items-center justify-center`}>
                  <span className="text-3xl font-bold text-white">
                    {philosopher.name[0]}
                  </span>
                </div>
                
                {/* Info */}
                <h3 className="text-xl font-semibold text-center mb-1">
                  {philosopher.name}
                </h3>
                <p className="text-sm text-purple-400 text-center mb-2">
                  {philosopher.greek}
                </p>
                <p className="text-xs text-gray-500 text-center mb-3">
                  {philosopher.period}
                </p>
                <p className="text-sm text-gray-400 text-center">
                  {philosopher.title}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Selected Philosopher Detail */}
        {selectedPhilosopher && (
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-cyan-500/10 rounded-3xl blur-2xl" />
            <div className="relative bg-black/60 backdrop-blur-md rounded-3xl border border-white/10 p-8">
              {(() => {
                const philosopher = philosophers.find(p => p.id === selectedPhilosopher)!;
                return (
                  <>
                    <div className="flex justify-between items-start mb-6">
                      <div>
                        <h3 className="text-3xl font-bold mb-2">{philosopher.name}</h3>
                        <p className="text-xl text-purple-400">{philosopher.greek}</p>
                        <p className="text-gray-400">{philosopher.period}</p>
                      </div>
                      <button
                        onClick={() => setSelectedPhilosopher(null)}
                        className="text-gray-400 hover:text-white transition"
                      >
                        ✕
                      </button>
                    </div>

                    {/* Quote */}
                    <blockquote className="text-xl italic text-gray-300 mb-6 pl-4 border-l-2 border-purple-500">
                      &ldquo;{philosopher.quote}&rdquo;
                    </blockquote>

                    {/* Contribution */}
                    <div className="mb-6">
                      <h4 className="text-lg font-semibold mb-2">Major Contribution</h4>
                      <p className="text-gray-400">{philosopher.contribution}</p>
                    </div>

                    {/* Key Concepts */}
                    <div>
                      <h4 className="text-lg font-semibold mb-3">Key Concepts</h4>
                      <div className="flex flex-wrap gap-3">
                        {philosopher.concepts.map((concept) => (
                          <span
                            key={concept}
                            className="px-4 py-2 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 rounded-xl border border-purple-500/30"
                          >
                            {concept}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Interactive Learning Path */}
                    <div className="mt-8 p-6 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-2xl border border-purple-500/20">
                      <h4 className="text-lg font-semibold mb-3">
                        Study {philosopher.name}&apos;s Methods
                      </h4>
                      <div className="flex gap-4">
                        <button className="px-6 py-2 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition">
                          Interactive Lessons
                        </button>
                        <button className="px-6 py-2 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-xl hover:opacity-90 transition">
                          Practice Exercises
                        </button>
                      </div>
                    </div>
                  </>
                );
              })()}
            </div>
          </div>
        )}

        {/* Timeline */}
        <div className="mt-12">
          <h3 className="text-2xl font-semibold mb-6 text-center">Historical Timeline</h3>
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-purple-500 to-cyan-500" />
            
            {/* Timeline Events */}
            <div className="space-y-8">
              {philosophers.sort((a, b) => {
                const aYear = parseInt(a.period.split('–')[0]);
                const bYear = parseInt(b.period.split('–')[0]);
                return bYear - aYear;
              }).map((philosopher, index) => (
                <div key={philosopher.id} className={`flex items-center ${index % 2 === 0 ? 'flex-row-reverse' : ''}`}>
                  <div className="flex-1" />
                  <div className="w-4 h-4 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full z-10" />
                  <div className="flex-1">
                    <div className={`mx-8 p-4 bg-black/50 rounded-xl border border-white/10 ${index % 2 === 0 ? 'text-right' : ''}`}>
                      <h4 className="font-semibold">{philosopher.name}</h4>
                      <p className="text-sm text-gray-400">{philosopher.period}</p>
                      <p className="text-xs text-purple-400">{philosopher.title}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}