import React, { useState } from 'react';
import { X, CheckCircle, XCircle } from 'lucide-react';
import { useGame } from '../hooks/useGame';

export default function MathProblem() {
  const { currentProblem, solveProblem, clearProblem } = useGame();
  const [answer, setAnswer] = useState('');
  const [showResult, setShowResult] = useState<'correct' | 'incorrect' | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);

  if (!currentProblem) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const isCorrect = solveProblem(answer);
    setShowResult(isCorrect ? 'correct' : 'incorrect');
    setShowExplanation(true);
  };

  const handleClose = () => {
    setAnswer('');
    setShowResult(null);
    setShowExplanation(false);
    clearProblem();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl max-w-2xl w-full p-8 relative animate-in slide-in-from-bottom duration-300">
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="mb-6">
          <div className="flex items-center space-x-2 mb-4">
            <div className={`px-3 py-1 rounded-full text-sm font-bold ${
              currentProblem.domain === 'geometry' ? 'bg-yellow-100 text-yellow-800' :
              currentProblem.domain === 'algebra' ? 'bg-blue-100 text-blue-800' :
              'bg-purple-100 text-purple-800'
            }`}>
              {currentProblem.domain.toUpperCase()}
            </div>
            <div className="bg-gray-100 px-3 py-1 rounded-full text-sm font-bold text-gray-700">
              {currentProblem.points} points
            </div>
          </div>
          
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Math Problem</h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            {currentProblem.question}
          </p>
        </div>

        {!showResult && (
          <form onSubmit={handleSubmit} className="mb-6">
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Your Answer
              </label>
              <input
                type="text"
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
                placeholder="Enter your answer..."
                required
              />
            </div>
            
            <button
              type="submit"
              className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg font-semibold transition-colors text-lg"
            >
              Submit Answer
            </button>
          </form>
        )}

        {showResult && (
          <div className="mb-6">
            <div className={`flex items-center space-x-3 mb-4 p-4 rounded-lg ${
              showResult === 'correct' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
            }`}>
              {showResult === 'correct' ? (
                <CheckCircle className="w-8 h-8" />
              ) : (
                <XCircle className="w-8 h-8" />
              )}
              <div>
                <h3 className="text-xl font-bold">
                  {showResult === 'correct' ? 'Correct!' : 'Incorrect'}
                </h3>
                <p className="text-lg">
                  {showResult === 'correct' 
                    ? `Great job! You earned ${currentProblem.points} points!`
                    : `The correct answer is: ${currentProblem.correctAnswer}`
                  }
                </p>
              </div>
            </div>

            {showExplanation && (
              <div className="bg-gray-50 p-4 rounded-lg mb-4">
                <h4 className="font-bold text-gray-800 mb-2">Explanation:</h4>
                <p className="text-gray-700 whitespace-pre-line">
                  {currentProblem.explanation}
                </p>
              </div>
            )}

            <button
              onClick={handleClose}
              className="w-full bg-gray-500 hover:bg-gray-600 text-white py-3 rounded-lg font-semibold transition-colors"
            >
              Continue Building
            </button>
          </div>
        )}
      </div>
    </div>
  );
}