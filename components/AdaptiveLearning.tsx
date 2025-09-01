'use client';

import { useState, useEffect } from 'react';

interface AdaptiveLearningProps {
  userLevel: number;
  setUserLevel: (level: number) => void;
  learningPath: string;
  setLearningPath: (path: string) => void;
}

export default function AdaptiveLearning({ 
  userLevel, 
  setUserLevel, 
  learningPath,
  setLearningPath 
}: AdaptiveLearningProps) {
  const [currentLesson, setCurrentLesson] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [aiHint, setAiHint] = useState('');

  const learningPaths = {
    socratic: {
      name: 'Socratic Method',
      icon: '🏺',
      description: 'Learn through questioning and dialogue',
      color: 'from-blue-500 to-cyan-500'
    },
    aristotelian: {
      name: 'Aristotelian Logic',
      icon: '📜',
      description: 'Master syllogisms and formal reasoning',
      color: 'from-purple-500 to-pink-500'
    },
    symbolic: {
      name: 'Symbolic Logic',
      icon: '∧',
      description: 'Modern mathematical logic and proofs',
      color: 'from-green-500 to-emerald-500'
    }
  };

  const lessons = [
    {
      id: 1,
      type: 'syllogism',
      difficulty: userLevel,
      question: 'Complete the syllogism:\nAll philosophers are thinkers.\nSocrates is a philosopher.\nTherefore...',
      options: [
        'Socrates is wise',
        'Socrates is a thinker',
        'Socrates is Greek',
        'All thinkers are philosophers'
      ],
      correct: 1,
      explanation: 'This follows the pattern of modus ponens: If A then B, A, therefore B.',
      greekTerm: 'συλλογισμός (syllogismos)'
    },
    {
      id: 2,
      type: 'proposition',
      difficulty: userLevel,
      question: 'Which logical operator represents "AND" in symbolic logic?',
      options: ['∨', '∧', '¬', '→'],
      correct: 1,
      explanation: 'The symbol ∧ represents conjunction (AND) in propositional logic.',
      greekTerm: 'σύνδεσμος (syndesmos)'
    },
    {
      id: 3,
      type: 'fallacy',
      difficulty: userLevel,
      question: 'Identify the logical fallacy:\n"Everyone is buying this product, so it must be good."',
      options: [
        'Ad hominem',
        'Bandwagon fallacy',
        'Straw man',
        'False dilemma'
      ],
      correct: 1,
      explanation: 'This is a bandwagon fallacy (argumentum ad populum) - assuming something is true because many believe it.',
      greekTerm: 'παραλογισμός (paralogismos)'
    }
  ];

  const currentLessonData = lessons[currentLesson];

  const handleAnswer = (index: number) => {
    setSelectedAnswer(index);
    setShowFeedback(true);
    
    if (index === currentLessonData.correct) {
      setScore(score + 10 * userLevel);
      setStreak(streak + 1);
      
      // AI adapts difficulty
      if (streak >= 3) {
        setUserLevel(Math.min(userLevel + 1, 10));
        setAiHint('🎯 Excellent progress! Increasing difficulty...');
      }
    } else {
      setStreak(0);
      if (score > 0) setScore(score - 5);
      
      // AI provides personalized hint
      setAiHint('💡 Think about the logical structure of the argument...');
    }
  };

  const nextLesson = () => {
    if (currentLesson < lessons.length - 1) {
      setCurrentLesson(currentLesson + 1);
      setSelectedAnswer(null);
      setShowFeedback(false);
      setAiHint('');
    }
  };

  return (
    <div className="min-h-screen px-6 py-12">
      <div className="max-w-7xl mx-auto">
        {/* Learning Path Selector */}
        <div className="mb-8">
          <h2 className="text-2xl font-light mb-4">Choose Your Path</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {Object.entries(learningPaths).map(([key, path]) => (
              <button
                key={key}
                onClick={() => setLearningPath(key)}
                className={`relative group p-6 rounded-2xl border transition-all ${
                  learningPath === key 
                    ? 'border-white/30 bg-white/10' 
                    : 'border-white/10 hover:border-white/20 bg-white/5'
                }`}
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${path.color} opacity-20 rounded-2xl group-hover:opacity-30 transition`} />
                <div className="relative">
                  <div className="text-3xl mb-2">{path.icon}</div>
                  <h3 className="text-xl font-semibold mb-2">{path.name}</h3>
                  <p className="text-sm text-gray-400">{path.description}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-8 bg-white/5 rounded-full p-1">
          <div className="flex justify-between items-center px-4 py-2">
            <span className="text-sm">Level {userLevel}</span>
            <span className="text-sm">Score: {score}</span>
            <span className="text-sm">🔥 Streak: {streak}</span>
          </div>
          <div className="bg-white/10 rounded-full h-2 mt-2">
            <div 
              className="bg-gradient-to-r from-cyan-500 to-purple-600 h-2 rounded-full transition-all"
              style={{ width: `${((currentLesson + 1) / lessons.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Lesson Card */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-cyan-500/10 rounded-3xl blur-2xl" />
          <div className="relative bg-black/50 backdrop-blur-md rounded-3xl border border-white/10 p-8">
            <div className="mb-6">
              <span className="text-sm text-purple-400">
                {currentLessonData.greekTerm}
              </span>
              <h3 className="text-2xl font-semibold mt-2 mb-4">
                Lesson {currentLesson + 1}: {currentLessonData.type.charAt(0).toUpperCase() + currentLessonData.type.slice(1)}
              </h3>
              <p className="text-lg text-gray-300 whitespace-pre-line">
                {currentLessonData.question}
              </p>
            </div>

            {/* Answer Options */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              {currentLessonData.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => !showFeedback && handleAnswer(index)}
                  disabled={showFeedback}
                  className={`p-4 rounded-xl border transition-all ${
                    showFeedback && index === currentLessonData.correct
                      ? 'bg-green-500/20 border-green-500'
                      : showFeedback && index === selectedAnswer && index !== currentLessonData.correct
                      ? 'bg-red-500/20 border-red-500'
                      : selectedAnswer === index
                      ? 'bg-white/10 border-white/30'
                      : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20'
                  } ${showFeedback ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                >
                  <span className="text-lg">{option}</span>
                </button>
              ))}
            </div>

            {/* Feedback Section */}
            {showFeedback && (
              <div className="bg-white/5 rounded-xl p-6 mb-6">
                <div className={`text-lg font-semibold mb-2 ${
                  selectedAnswer === currentLessonData.correct ? 'text-green-400' : 'text-red-400'
                }`}>
                  {selectedAnswer === currentLessonData.correct ? '✅ Correct!' : '❌ Not quite...'}
                </div>
                <p className="text-gray-300 mb-3">{currentLessonData.explanation}</p>
                {aiHint && (
                  <div className="bg-purple-500/10 rounded-lg p-3 border border-purple-500/30">
                    <p className="text-sm text-purple-300">{aiHint}</p>
                  </div>
                )}
              </div>
            )}

            {/* Next Button */}
            {showFeedback && currentLesson < lessons.length - 1 && (
              <button
                onClick={nextLesson}
                className="w-full py-3 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-xl font-semibold hover:opacity-90 transition"
              >
                Next Lesson →
              </button>
            )}

            {/* Completion Message */}
            {showFeedback && currentLesson === lessons.length - 1 && (
              <div className="text-center py-6">
                <h3 className="text-2xl font-semibold mb-2">🎉 Module Complete!</h3>
                <p className="text-gray-400">Final Score: {score} points</p>
              </div>
            )}
          </div>
        </div>

        {/* AI Learning Insights */}
        <div className="mt-8 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-2xl p-6 border border-purple-500/20">
          <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
            <span>🤖</span> AI Learning Analysis
          </h3>
          <div className="grid grid-cols-3 gap-4 text-sm">
            <div>
              <p className="text-gray-400">Comprehension</p>
              <div className="mt-1 bg-white/10 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '75%' }} />
              </div>
            </div>
            <div>
              <p className="text-gray-400">Speed</p>
              <div className="mt-1 bg-white/10 rounded-full h-2">
                <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '60%' }} />
              </div>
            </div>
            <div>
              <p className="text-gray-400">Retention</p>
              <div className="mt-1 bg-white/10 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: '85%' }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}