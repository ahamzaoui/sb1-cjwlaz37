import React from 'react';
import { useTranslation } from 'react-i18next';
import { Question } from '../types';

interface QuestionDisplayProps {
  question: Question;
  selectedOption: string | null;
  onSelectOption: (option: string) => void;
  onSubmit: () => void;
  onSkip: () => void;
  timeLeft: number;
}

const QuestionDisplay: React.FC<QuestionDisplayProps> = ({
  question,
  selectedOption,
  onSelectOption,
  onSubmit,
  onSkip,
  timeLeft
}) => {
  const { t } = useTranslation();

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-gray-800">{t('question')}</h2>
        <div className="text-lg font-medium text-red-600">
          {t('timeLeft')} {timeLeft}s
        </div>
      </div>
      
      <div className="mb-6">
        <p className="text-lg text-gray-700">{question.text}</p>
      </div>
      
      <div className="space-y-3 mb-6">
        {question.options.map((option, index) => (
          <button
            key={index}
            onClick={() => onSelectOption(option)}
            className={`w-full text-left p-3 rounded-md border ${
              selectedOption === option
                ? 'bg-blue-100 border-blue-500 text-blue-700'
                : 'border-gray-300 hover:bg-gray-50'
            }`}
          >
            {String.fromCharCode(65 + index)}. {option}
          </button>
        ))}
      </div>
      
      <div className="flex space-x-4">
        <button
          onClick={onSubmit}
          disabled={!selectedOption}
          className={`flex-1 py-2 px-4 rounded-md ${
            selectedOption
              ? 'bg-green-600 text-white hover:bg-green-700'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          {t('submit')}
        </button>
        
        <button
          onClick={onSkip}
          className="flex-1 py-2 px-4 bg-yellow-500 text-white rounded-md hover:bg-yellow-600"
        >
          {t('skip')}
        </button>
      </div>
    </div>
  );
};

export default QuestionDisplay;