
import React, { useState } from 'react';
import { QuizQuestion } from '../types';

interface QuizProps {
  questions: QuizQuestion[];
}

export const Quiz: React.FC<QuizProps> = ({ questions }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<(string | null)[]>(Array(questions.length).fill(null));
  const [showResults, setShowResults] = useState(false);

  const handleAnswerSelect = (option: string) => {
    if (showResults) return;
    const newAnswers = [...selectedAnswers];
    newAnswers[currentQuestionIndex] = option;
    setSelectedAnswers(newAnswers);
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setShowResults(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswers(Array(questions.length).fill(null));
    setShowResults(false);
  };

  const score = selectedAnswers.reduce((acc, answer, index) => {
    return answer === questions[index].correctAnswer ? acc + 1 : acc;
  }, 0);

  if (questions.length === 0) {
    return <p>No quiz questions available.</p>;
  }

  if (showResults) {
    return (
      <div className="p-6 bg-slate-50 rounded-lg text-center">
        <h3 className="text-2xl font-bold mb-4">Quiz Results</h3>
        <p className="text-xl mb-6">You scored {score} out of {questions.length}</p>
        <button onClick={restartQuiz} className="px-6 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition">
          Try Again
        </button>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];
  const selectedOption = selectedAnswers[currentQuestionIndex];

  return (
    <div className="p-6 bg-slate-50 rounded-lg">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">Question {currentQuestionIndex + 1} of {questions.length}</h3>
      </div>
      <p className="text-xl mb-6">{currentQuestion.question}</p>
      <div className="space-y-3">
        {currentQuestion.options.map((option, index) => {
           const isSelected = selectedOption === option;
           return (
            <button
                key={index}
                onClick={() => handleAnswerSelect(option)}
                className={`w-full text-left p-4 rounded-md border transition-all duration-200 ${
                  isSelected ? 'bg-indigo-500 text-white border-indigo-500 shadow-md' : 'bg-white border-slate-300 hover:bg-slate-100'
                }`}
            >
                {option}
            </button>
           )
        })}
      </div>
      <div className="mt-6 text-right">
        <button
          onClick={nextQuestion}
          disabled={!selectedOption}
          className="px-6 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 disabled:bg-slate-300 disabled:cursor-not-allowed transition"
        >
          {currentQuestionIndex < questions.length - 1 ? 'Next' : 'Finish'}
        </button>
      </div>
    </div>
  );
};
