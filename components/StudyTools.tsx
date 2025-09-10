
import React, { useState } from 'react';
import { summarizeText, generateFlashcards, generateQuiz } from '../services/geminiService';
import { Flashcard as FlashcardType, QuizQuestion, SummaryLevel } from '../types';
import { Spinner } from './Spinner';
import { Flashcard } from './Flashcard';
import { Quiz } from './Quiz';
import { Icon } from './Icon';

interface StudyToolsProps {
  text: string;
}

type ActiveTool = 'summary' | 'flashcards' | 'quiz' | null;

export const StudyTools: React.FC<StudyToolsProps> = ({ text }) => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTool, setActiveTool] = useState<ActiveTool>(null);
  const [summary, setSummary] = useState<string>('');
  const [flashcards, setFlashcards] = useState<FlashcardType[]>([]);
  const [quiz, setQuiz] = useState<QuizQuestion[]>([]);

  const handleSummarize = async (level: SummaryLevel) => {
    setIsLoading(true);
    setError(null);
    setActiveTool('summary');
    try {
      const result = await summarizeText(text, level);
      setSummary(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerateFlashcards = async () => {
    setIsLoading(true);
    setError(null);
    setActiveTool('flashcards');
    try {
      const result = await generateFlashcards(text);
      setFlashcards(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerateQuiz = async () => {
    setIsLoading(true);
    setError(null);
    setActiveTool('quiz');
    try {
      const result = await generateQuiz(text);
      setQuiz(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  const renderContent = () => {
    if (isLoading) return <div className="flex justify-center items-center h-64"><Spinner /></div>;
    if (error) return <p className="text-red-500 text-center">{error}</p>;

    switch (activeTool) {
      case 'summary':
        return <div className="p-4 bg-slate-50 rounded-md whitespace-pre-wrap font-serif text-slate-700">{summary}</div>;
      case 'flashcards':
        return <FlashcardDeck cards={flashcards} />;
      case 'quiz':
        return <Quiz questions={quiz} />;
      default:
        return (
            <div className="text-center text-slate-400 py-16">
                <Icon name="magic" className="w-12 h-12 mx-auto mb-4" />
                <p>Select a tool above to generate study materials.</p>
            </div>
        );
    }
  };
  
  const FlashcardDeck: React.FC<{ cards: FlashcardType[] }> = ({ cards }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextCard = () => setCurrentIndex((prev) => (prev + 1) % cards.length);
    const prevCard = () => setCurrentIndex((prev) => (prev - 1 + cards.length) % cards.length);

    if (cards.length === 0) return <p>No flashcards generated.</p>;

    return (
      <div className="flex flex-col items-center">
        <p className="mb-4 text-sm text-slate-500">Card {currentIndex + 1} of {cards.length}</p>
        <Flashcard card={cards[currentIndex]} />
        <div className="flex items-center space-x-4 mt-6">
          <button onClick={prevCard} className="px-4 py-2 bg-slate-200 rounded-md hover:bg-slate-300 transition">&larr; Prev</button>
          <button onClick={nextCard} className="px-4 py-2 bg-slate-200 rounded-md hover:bg-slate-300 transition">Next &rarr;</button>
        </div>
      </div>
    );
  };


  return (
    <div className="bg-white p-6 rounded-xl shadow-lg">
      <h2 className="text-xl font-bold mb-4">Study Tools</h2>
      <div className="flex flex-wrap gap-4 mb-6 border-b border-slate-200 pb-6">
        <div className="relative group">
          <button className="px-4 py-2 bg-indigo-100 text-indigo-700 rounded-md hover:bg-indigo-200 transition-colors flex items-center">
            Summarize
          </button>
          <div className="absolute z-10 top-full mt-2 w-32 bg-white shadow-lg rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none group-hover:pointer-events-auto">
            <a onClick={() => handleSummarize(SummaryLevel.Short)} className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-100 cursor-pointer">Short</a>
            <a onClick={() => handleSummarize(SummaryLevel.Medium)} className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-100 cursor-pointer">Medium</a>
            <a onClick={() => handleSummarize(SummaryLevel.Detailed)} className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-100 cursor-pointer">Detailed</a>
          </div>
        </div>
        <button onClick={handleGenerateFlashcards} className="px-4 py-2 bg-purple-100 text-purple-700 rounded-md hover:bg-purple-200 transition-colors">Generate Flashcards</button>
        <button onClick={handleGenerateQuiz} className="px-4 py-2 bg-green-100 text-green-700 rounded-md hover:bg-green-200 transition-colors">Generate Quiz</button>
      </div>
      <div>
        {renderContent()}
      </div>
    </div>
  );
};
