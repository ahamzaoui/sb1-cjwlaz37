import React from 'react';
import { useTranslation } from 'react-i18next';
import { Difficulty } from '../types';

interface DifficultySelectorProps {
  selectedDifficulty: Difficulty;
  onDifficultyChange: (difficulty: Difficulty) => void;
}

const DifficultySelector: React.FC<DifficultySelectorProps> = ({ 
  selectedDifficulty, 
  onDifficultyChange 
}) => {
  const { t } = useTranslation();

  const difficulties: { value: Difficulty; label: string }[] = [
    { value: 'easy', label: t('difficulty.easy') },
    { value: 'medium', label: t('difficulty.medium') },
    { value: 'hard', label: t('difficulty.hard') },
  ];

  return (
    <div className="mb-6">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Difficulty Level
      </label>
      <select
        value={selectedDifficulty}
        onChange={(e) => onDifficultyChange(e.target.value as Difficulty)}
        className="w-full p-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
      >
        {difficulties.map((difficulty) => (
          <option key={difficulty.value} value={difficulty.value}>
            {difficulty.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default DifficultySelector;