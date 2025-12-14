import React, { useState } from 'react';
import { PLACEMENT_QUESTIONS } from '../constants';
import { Button } from '../components/UIComponents';
import { CheckCircle, ArrowRight } from 'lucide-react';

const PlacementTest: React.FC = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [answers, setAnswers] = useState<number[]>([]);

  const handleAnswer = (optionIndex: number) => {
    const isCorrect = optionIndex === PLACEMENT_QUESTIONS[currentQuestion].correctAnswer;
    if (isCorrect) setScore(score + 1);
    
    const newAnswers = [...answers, optionIndex];
    setAnswers(newAnswers);

    if (currentQuestion < PLACEMENT_QUESTIONS.length - 1) {
      setTimeout(() => setCurrentQuestion(currentQuestion + 1), 300);
    } else {
      setTimeout(() => setShowResult(true), 300);
    }
  };

  const getLevel = (score: number) => {
    const total = PLACEMENT_QUESTIONS.length;
    const percentage = (score / total) * 100;
    if (percentage >= 80) return "Upper-Intermediate (B2)";
    if (percentage >= 60) return "Intermediate (B1)";
    if (percentage >= 40) return "Pre-Intermediate (A2)";
    return "Elementary (A1)";
  };

  return (
    <div className="min-h-screen bg-gray-50 py-20">
      <div className="max-w-2xl mx-auto px-4">
        
        {!showResult ? (
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="mb-6 flex justify-between items-center text-sm text-gray-500 font-medium">
              <span>Savol {currentQuestion + 1} / {PLACEMENT_QUESTIONS.length}</span>
              <span className="bg-brand-100 text-brand-700 px-3 py-1 rounded-full">Test Jarayoni</span>
            </div>

            <div className="w-full bg-gray-200 rounded-full h-2 mb-8">
              <div 
                className="bg-brand-600 h-2 rounded-full transition-all duration-500" 
                style={{ width: `${((currentQuestion) / PLACEMENT_QUESTIONS.length) * 100}%` }}
              ></div>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 mb-8">
              {PLACEMENT_QUESTIONS[currentQuestion].question}
            </h2>

            <div className="space-y-4">
              {PLACEMENT_QUESTIONS[currentQuestion].options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(index)}
                  className="w-full text-left p-4 rounded-xl border-2 border-gray-100 hover:border-brand-500 hover:bg-brand-50 transition-all duration-200 font-medium text-gray-700 hover:text-brand-700 flex justify-between items-center group"
                >
                  <span>{option}</span>
                  <ArrowRight size={18} className="opacity-0 group-hover:opacity-100 transition-opacity text-brand-500"/>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="text-green-600" size={40} />
            </div>
            
            <h2 className="text-3xl font-bold text-slate-900 mb-2">Test Yakunlandi!</h2>
            <p className="text-gray-500 mb-6">Sizning natijangiz hisoblandi.</p>
            
            <div className="bg-brand-50 p-6 rounded-xl mb-8 border border-brand-100">
              <p className="text-sm text-brand-600 font-semibold uppercase tracking-wider mb-2">Tavsiya etilgan daraja</p>
              <h3 className="text-3xl font-bold text-brand-800">{getLevel(score)}</h3>
              <p className="mt-2 text-gray-600">To'g'ri javoblar: {score} / {PLACEMENT_QUESTIONS.length}</p>
            </div>

            <p className="text-gray-600 mb-8">
              To'liq va aniqroq natija olish uchun ustoz bilan suhbatga yoziling.
            </p>

            <div className="flex flex-col gap-3">
              <Button to="/contact" className="w-full justify-center">
                Kursga yozilish
              </Button>
              <Button to="/" variant="outline" className="w-full justify-center">
                Bosh sahifaga qaytish
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PlacementTest;