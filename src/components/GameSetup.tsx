import React from 'react';
import { useTranslation } from 'react-i18next';
import LanguageSelector from './LanguageSelector';
import ThemeSelector from './ThemeSelector';
import DifficultySelector from './DifficultySelector';
import { GameConfig } from '../types';

interface GameSetupProps {
  config: GameConfig;
  onConfigChange: (config: GameConfig) => void;
  onStartGame: () => void;
}

const GameSetup: React.FC<GameSetupProps> = ({ 
  config, 
  onConfigChange, 
  onStartGame 
}) => {
  const { t } = useTranslation();

  return (
    <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-6">
      <h1 className="text-2xl font-bold text-center text-blue-600 mb-6">
        {t('triviaDuel')}
      </h1>
      
      <LanguageSelector
        selectedLanguage={config.language}
        onLanguageChange={(lang) => onConfigChange({ ...config, language: lang as any })}
      />
      
      <ThemeSelector
        selectedTheme={config.theme}
        onThemeChange={(theme) => onConfigChange({ ...config, theme })}
      />
      
      <DifficultySelector
        selectedDifficulty={config.difficulty}
        onDifficultyChange={(difficulty) => onConfigChange({ ...config, difficulty })}
      />
      
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Number of Questions
        </label>
        <input
          type="number"
          min="5"
          max="50"
          value={config.numberOfQuestions}
          onChange={(e) => onConfigChange({ ...config, numberOfQuestions: parseInt(e.target.value) || 10 })}
          className="w-full p-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        />
      </div>
      
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Time per Question (seconds)
        </label>
        <input
          type="number"
          min="10"
          max="120"
          value={config.timerPerQuestion}
          onChange={(e) => onConfigChange({ ...config, timerPerQuestion: parseInt(e.target.value) || 30 })}
          className="w-full p-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        />
      </div>
      
      <button
        onClick={onStartGame}
        className="w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
      >
        {t('startGame')}
      </button>
    </div>
  );
};

export default GameSetup;