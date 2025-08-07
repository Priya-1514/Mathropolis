import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, XCircle, Lightbulb, Calculator } from 'lucide-react';
import { useGame } from '../hooks/useGame';

export default function MathProblemModal() {
  const { currentProblem, solveProblem, clearProblem } = useGame();
  const [answer, setAnswer] = useState('');
  const [showResult, setShowResult] = useState<'correct' | 'incorrect' | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [attempts, setAttempts] = useState(0);

  if (!currentProblem) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const isCorrect = solveProblem(answer);
    setShowResult(isCorrect ? 'correct' : 'incorrect');
    setShowExplanation(true);
    setAttempts(prev => prev + 1);
  };

  const handleClose = () => {
    setAnswer('');
    setShowResult(null);
    setShowExplanation(false);
    setAttempts(0);
    clearProblem();
  };

  const getDomainColor = (domain: string) => {
    switch (domain) {
      case 'geometry':
        return 'from-yellow-400 to-orange-500';
      case 'algebra':
        return 'from-blue-400 to-indigo-500';
      case 'calculus':
        return 'from-purple-400 to-pink-500';
      default:
        return 'from-gray-400 to-gray-500';
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        >
          {/* Header */}
          <div className={`bg-gradient-to-r ${getDomainColor(currentProblem.domain)} p-6 text-white relative`}>
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 text-white/80 hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="flex items-center space-x-4">
              <div className="bg-white/20 p-3 rounded-lg">
                <Calculator className="w-8 h-8" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">Math Challenge</h2>
                <div className="flex items-center space-x-4 mt-2">
                  <span className="bg-white/20 px-3 py-1 rounded-full text-sm font-medium">
                    {currentProblem.domain.toUpperCase()}
                  </span>
                  <span className="bg-white/20 px-3 py-1 rounded-full text-sm font-medium">
                    {currentProblem.points} Points
                  </span>
                  <span className="bg-white/20 px-3 py-1 rounded-full text-sm font-medium">
                    Difficulty: {currentProblem.difficulty}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-8">
            {/* Problem Statement */}
            <div className="mb-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Problem</h3>
              <div className="bg-gray-50 p-6 rounded-lg border-l-4 border-blue-500">
                <p className="text-lg text-gray-800 leading-relaxed">
                  {currentProblem.question}
                </p>
              </div>
            </div>

            {/* Answer Input */}
            {!showResult && (
              <motion.form
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                onSubmit={handleSubmit}
                className="mb-6"
              >
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Your Answer
                  </label>
                  <input
                    type="text"
                    value={answer}
                    onChange={(e) => setAnswer(e.target.value)}
                    className="w-full px-4 py-4 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg font-medium"
                    placeholder="Enter your answer here..."
                    required
                    autoFocus
                  />
                  <p className="text-sm text-gray-500 mt-2">
                    💡 Tip: Double-check your calculations before submitting
                  </p>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-600">
                    Attempts: {attempts}
                  </div>
                  <button
                    type="submit"
                    className="btn-primary text-lg px-8 py-3"
                  >
                    Submit Answer
                  </button>
                </div>
              </motion.form>
            )}

            {/* Result */}
            {showResult && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mb-6"
              >
                <div className={`flex items-center space-x-4 mb-6 p-6 rounded-lg ${
                  showResult === 'correct' 
                    ? 'bg-green-50 border border-green-200' 
                    : 'bg-red-50 border border-red-200'
                }`}>
                  {showResult === 'correct' ? (
                    <CheckCircle className="w-12 h-12 text-green-600" />
                  ) : (
                    <XCircle className="w-12 h-12 text-red-600" />
                  )}
                  <div>
                    <h3 className={`text-2xl font-bold ${
                      showResult === 'correct' ? 'text-green-800' : 'text-red-800'
                    }`}>
                      {showResult === 'correct' ? 'Excellent Work!' : 'Not Quite Right'}
                    </h3>
                    <p className={`text-lg ${
                      showResult === 'correct' ? 'text-green-700' : 'text-red-700'
                    }`}>
                      {showResult === 'correct' 
                        ? `You earned ${currentProblem.points} points! Your building is ready to construct.`
                        : `The correct answer is: ${currentProblem.correctAnswer}`
                      }
                    </p>
                  </div>
                </div>

                {/* Explanation */}
                {showExplanation && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6"
                  >
                    <div className="flex items-center space-x-2 mb-3">
                      <Lightbulb className="w-5 h-5 text-blue-600" />
                      <h4 className="font-bold text-blue-900">Solution Explanation</h4>
                    </div>
                    <div className="text-blue-800 whitespace-pre-line leading-relaxed">
                      {currentProblem.explanation}
                    </div>
                  </motion.div>
                )}

                <div className="flex items-center justify-between">
                  {showResult === 'incorrect' && attempts < 3 && (
                    <button
                      onClick={() => {
                        setShowResult(null);
                        setShowExplanation(false);
                        setAnswer('');
                      }}
                      className="btn-secondary"
                    >
                      Try Again
                    </button>
                  )}
                  
                  <button
                    onClick={handleClose}
                    className={`ml-auto ${
                      showResult === 'correct' 
                        ? 'btn-primary' 
                        : 'bg-gray-500 hover:bg-gray-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors'
                    }`}
                  >
                    {showResult === 'correct' ? 'Build Now!' : 'Continue'}
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}