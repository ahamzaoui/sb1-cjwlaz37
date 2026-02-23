import React from 'react';
import { useTranslation } from 'react-i18next';
import { Theme } from '../types';

interface ThemeSelectorProps {
  selectedTheme: Theme;
  onThemeChange: (theme: Theme) => void;
}

const ThemeSelector: React.FC<ThemeSelectorProps> = ({ 
  selectedTheme, 
  onThemeChange 
}) => {
  const { t } = useTranslation();

  const themes: { value: Theme; label: string }[] = [
    { value: 'general', label: t('categories.general') },
    { value: 'science', label: t('categories.science') },
    { value: 'history', label: t('categories.history') },
    { value: 'geography', label: t('categories.geography') },
    { value: 'sports', label: t('categories.sports') },
    { value: 'music', label: t('categories.music') },
    { value: 'movies', label: t('categories.movies') },
    { value: 'literature', label: t('categories.literature') },
    { value: 'art', label: t('categories.art') },
    { value: 'technology', label: t('categories.technology') },
  ];

  return (
    <div className="mb-6">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {t('selectTheme')}
      </label>
      <select
        value={selectedTheme}
        onChange={(e) => onThemeChange(e.target.value as Theme)}
        className="w-full p-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
      >
        {themes.map((theme) => (
          <option key={theme.value} value={theme.value}>
            {theme.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default ThemeSelector;