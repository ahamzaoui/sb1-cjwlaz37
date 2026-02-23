import React from 'react';
import { useTranslation } from 'react-i18next';
import { Player } from '../types';

interface PlayerBoardProps {
  player: Player;
  isCurrentPlayer: boolean;
}

const PlayerBoard: React.FC<PlayerBoardProps> = ({ 
  player, 
  isCurrentPlayer 
}) => {
  const { t } = useTranslation();

  return (
    <div className={`rounded-lg p-4 ${isCurrentPlayer ? 'bg-blue-100 border-2 border-blue-500' : 'bg-gray-100'}`}>
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">{player.name}</h3>
        <div className="text-xl font-bold text-blue-600">
          {t('score')} {player.score}
        </div>
      </div>
      <div className="mt-2 text-sm text-gray-600">
        Correct Answers: {Object.values(player.answers).filter(a => a.isCorrect).length}
      </div>
    </div>
  );
};

export default PlayerBoard;