import React, { useState } from 'react';
import { CheckCircle, XCircle, RotateCcw, Zap } from 'lucide-react';

export default function Quiz({ moduleId, quiz, onComplete }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);

  if (!quiz || quiz.questions.length === 0) {
    return null;
  }

  const question = quiz.questions[currentQuestion];
  const selectedAnswer = answers[currentQuestion];

  const handleSelectAnswer = (answerIndex) => {
    if (!showResults) {
      setAnswers(prev => ({
        ...prev,
        [currentQuestion]: answerIndex,
      }));
    }
  };

  const handleNext = () => {
    if (currentQuestion < quiz.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      handleSubmitQuiz();
    }
  };

  const handleSubmitQuiz = () => {
    let correctCount = 0;
    quiz.questions.forEach((q, idx) => {
      if (answers[idx] === q.correctAnswer) {
        correctCount++;
      }
    });
    const finalScore = Math.round((correctCount / quiz.questions.length) * 100);
    setScore(finalScore);
    setShowResults(true);
    if (onComplete) onComplete(finalScore >= 80);
  };

  const handleReset = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setShowResults(false);
    setScore(0);
  };

  if (showResults) {
    const passed = score >= 80;
    return (
      <div className="glass-effect border border-dark-border rounded-2xl p-8 max-w-2xl mx-auto">
        <div className="text-center">
          <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6
                          ${passed ? 'bg-green-500/20' : 'bg-orange-500/20'}`}>
            {passed ? (
              <CheckCircle size={32} className="text-green-400" />
            ) : (
              <XCircle size={32} className="text-orange-400" />
            )}
          </div>

          <h2 className="text-3xl font-serif font-bold mb-2">
            {passed ? 'Bravo! 🎉' : 'Presque là!'}
          </h2>
          <p className="text-lg text-gold font-bold mb-4">{score}%</p>
          <p className="text-muted mb-8 max-w-md mx-auto">
            {passed
              ? 'Vous avez réussi le quiz! Vous pouvez maintenant passer au module suivant.'
              : 'Vous êtes proche! Revoyez le contenu et réessayez.'}
          </p>

          {/* Detailed Results */}
          <div className="text-left space-y-3 mb-8 bg-dark-surface/50 rounded-xl p-6 max-h-64 overflow-y-auto">
            {quiz.questions.map((q, idx) => {
              const isCorrect = answers[idx] === q.correctAnswer;
              return (
                <div key={idx} className="flex items-start gap-3">
                  <div className="flex-shrink-0 mt-1">
                    {isCorrect ? (
                      <CheckCircle size={18} className="text-green-400" />
                    ) : (
                      <XCircle size={18} className="text-red-400" />
                    )}
                  </div>
                  <div className="flex-grow">
                    <p className="text-sm font-semibold mb-1">{q.question}</p>
                    <p className="text-xs text-dim">
                      Votre réponse: {q.options[answers[idx]]}
                    </p>
                    {!isCorrect && (
                      <p className="text-xs text-green-400">
                        Bonne réponse: {q.options[q.correctAnswer]}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Actions */}
          <div className="flex gap-4">
            <button
              onClick={handleReset}
              className="flex-1 px-6 py-3 rounded-xl border border-gold/30 text-white font-semibold 
                       hover:bg-gold/5 hover:border-gold/50 transition-all flex items-center justify-center gap-2"
            >
              <RotateCcw size={18} />
              Recommencer
            </button>
            {passed && (
              <button
                onClick={() => onComplete && onComplete(true)}
                className="flex-1 gradient-button flex items-center justify-center gap-2"
              >
                <CheckCircle size={18} />
                Continuer
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="glass-effect border border-dark-border rounded-2xl p-8 max-w-2xl mx-auto">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-semibold">Question {currentQuestion + 1}/{quiz.questions.length}</span>
          <span className="text-xs text-dim font-mono">
            {Math.round(((currentQuestion + 1) / quiz.questions.length) * 100)}%
          </span>
        </div>
        <div className="w-full bg-dark-surface rounded-full h-2 overflow-hidden">
          <div
            className="h-full bg-gradient-gold transition-all duration-500"
            style={{ width: `${((currentQuestion + 1) / quiz.questions.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Question */}
      <div className="mb-8">
        <h3 className="text-xl font-semibold mb-6">{question.question}</h3>

        {/* Options */}
        <div className="space-y-3">
          {question.options.map((option, idx) => (
            <button
              key={idx}
              onClick={() => handleSelectAnswer(idx)}
              className={`w-full text-left p-4 rounded-lg border transition-all ${
                selectedAnswer === idx
                  ? 'border-gold bg-gold/10'
                  : 'border-dark-border hover:border-gold/30 bg-dark-surface/50'
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                    selectedAnswer === idx
                      ? 'border-gold bg-gold'
                      : 'border-dark-border'
                  }`}
                >
                  {selectedAnswer === idx && (
                    <span className="text-black text-xs font-bold">✓</span>
                  )}
                </div>
                <span className="text-muted">{option}</span>
              </div>
            </button>
          ))}
        </div>

        {/* Explanation */}
        {question.explanation && (
          <div className="mt-6 p-4 bg-teal/10 border border-teal/30 rounded-lg">
            <p className="text-sm text-muted">
              <span className="font-semibold text-teal">💡 Explication: </span>
              {question.explanation}
            </p>
          </div>
        )}
      </div>

      {/* Navigation Buttons */}
      <div className="flex gap-4">
        <button
          onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
          disabled={currentQuestion === 0}
          className="flex-1 px-6 py-3 rounded-xl border border-dark-border text-white font-semibold 
                   hover:border-gold/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          ← Précédent
        </button>
        <button
          onClick={handleNext}
          disabled={selectedAnswer === undefined}
          className="flex-1 gradient-button disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {currentQuestion === quiz.questions.length - 1 ? (
            <>
              <Zap size={18} />
              Soumettre
            </>
          ) : (
            <>
              Suivant →
            </>
          )}
        </button>
      </div>
    </div>
  );
}
