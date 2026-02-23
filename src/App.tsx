import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import GameSetup from './components/GameSetup';
import QuestionDisplay from './components/QuestionDisplay';
import PlayerBoard from './components/PlayerBoard';
import { GameConfig, GameState, Player, Question } from './types';
import { generateQuestionsWithDeepSeek } from './services/questionGenerator';

function App() {
  const { t, i18n } = useTranslation();
  const [gameState, setGameState] = useState<GameState | null>(null);
  const [currentConfig, setCurrentConfig] = useState<GameConfig>({
    theme: 'general',
    difficulty: 'medium',
    numberOfQuestions: 10,
    timerPerQuestion: 30,
    language: 'en'
  });
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState<number>(30);

  // Initialize i18n language
  useEffect(() => {
    i18n.changeLanguage(currentConfig.language);
  }, [currentConfig.language, i18n]);

  const handleConfigChange = (config: GameConfig) => {
    setCurrentConfig(config);
  };

  // Store questions in component state so we can access them throughout the game
  const [gameQuestions, setGameQuestions] = useState<Question[]>([]);

  const startGame = async () => {
    try {
      const questions = await generateQuestionsWithDeepSeek(
        currentConfig.theme,
        currentConfig.difficulty,
        currentConfig.numberOfQuestions
      );

      setGameQuestions(questions);

      const initialPlayers: [Player, Player] = [
        {
          id: 'player1',
          name: t('player1'),
          score: 0,
          answers: {}
        },
        {
          id: 'player2',
          name: t('player2'),
          score: 0,
          answers: {}
        }
      ];

      const newGameState: GameState = {
        players: initialPlayers,
        currentQuestion: questions[0],
        currentQuestionIndex: 0,
        totalQuestions: questions.length,
        status: 'playing',
        round: 1,
        timer: currentConfig.timerPerQuestion,
        theme: currentConfig.theme,
        difficulty: currentConfig.difficulty
      };

      setGameState(newGameState);
      setSelectedOption(null);
      setTimeLeft(currentConfig.timerPerQuestion);
    } catch (error) {
      console.error('Error generating questions:', error);
    }
  };

  const handleAnswerSelect = (option: string) => {
    setSelectedOption(option);
  };

  const handleSubmitAnswer = () => {
    if (!gameState || !selectedOption || !gameState.currentQuestion) return;

    const currentPlayerIndex = (gameState.round % 2); // Alternate between players
    const updatedPlayers = [...gameState.players] as [Player, Player];
    const currentPlayer = updatedPlayers[currentPlayerIndex];

    const isCorrect = selectedOption === gameState.currentQuestion.correctAnswer;
    const timeTaken = currentConfig.timerPerQuestion - timeLeft;

    // Update player's score and answers
    currentPlayer.score += isCorrect ? 1 : 0;
    currentPlayer.answers[gameState.currentQuestion.id] = {
      answer: selectedOption,
      isCorrect,
      timeTaken
    };

    // Move to next question or end game
    const nextQuestionIndex = gameState.currentQuestionIndex + 1;
    const nextRound = gameState.round + 1;

    if (nextQuestionIndex >= gameState.totalQuestions) {
      // Game finished
      setGameState({
        ...gameState,
        players: updatedPlayers,
        currentQuestion: null,
        currentQuestionIndex: nextQuestionIndex,
        status: 'finished',
        round: nextRound
      });
    } else {
      // Move to next question
      // Get the next question from the questions array
      const questions = generateQuestionsWithDeepSeek(
        currentConfig.theme,
        currentConfig.difficulty,
        currentConfig.numberOfQuestions
      ).then(qs => qs[nextQuestionIndex]);
      
      // Since we can't await inside setState, we'll update the question separately
      setGameState(prev => {
        if (!prev) return null;
        
        return {
          ...prev,
          players: updatedPlayers,
          currentQuestionIndex: nextQuestionIndex,
          round: nextRound,
          timer: currentConfig.timerPerQuestion
        };
      });
      
      // Update the current question after state update
      generateQuestionsWithDeepSeek(
        currentConfig.theme,
        currentConfig.difficulty,
        currentConfig.numberOfQuestions
      ).then(questions => {
        if (questions[nextQuestionIndex]) {
          setGameState(prev => {
            if (!prev) return null;
            
            return {
              ...prev,
              currentQuestion: questions[nextQuestionIndex]
            };
          });
        }
      });
    }

    setSelectedOption(null);
    setTimeLeft(currentConfig.timerPerQuestion);
  };

  const handleSkip = () => {
    if (!gameState) return;

    // Move to next question or end game
    const nextQuestionIndex = gameState.currentQuestionIndex + 1;
    const nextRound = gameState.round + 1;

    if (nextQuestionIndex >= gameState.totalQuestions) {
      // Game finished
      setGameState({
        ...gameState,
        currentQuestion: null,
        status: 'finished',
        round: nextRound
      });
    } else {
      // Move to next question
      setGameState(prev => {
        if (!prev) return null;
        
        // We need to update the current question here
        return {
          ...prev,
          currentQuestionIndex: nextQuestionIndex,
          round: nextRound,
          timer: currentConfig.timerPerQuestion
        };
      });
    }

    setSelectedOption(null);
    setTimeLeft(currentConfig.timerPerQuestion);
  };

  // Timer effect
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (gameState && gameState.status === 'playing' && timeLeft > 0) {
      timer = setTimeout(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      // Time's up - auto submit or move to next question
      handleSubmitAnswer();
    }
    
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [timeLeft, gameState]);

  // If game hasn't started, show setup screen
  if (!gameState) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <GameSetup 
          config={currentConfig} 
          onConfigChange={handleConfigChange} 
          onStartGame={startGame} 
        />
      </div>
    );
  }

  // If game is finished, show results
  if (gameState.status === 'finished') {
    const [player1, player2] = gameState.players;
    let winnerText = t('tie');
    
    if (player1.score > player2.score) {
      winnerText = `${player1.name} (${t('winner')})`;
    } else if (player2.score > player1.score) {
      winnerText = `${player2.name} (${t('winner')})`;
    }

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-6">
          <h1 className="text-2xl font-bold text-center text-blue-600 mb-6">
            {t('gameOver')}
          </h1>
          
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-center mb-4">{winnerText}</h2>
            
            <div className="space-y-4">
              <PlayerBoard 
                player={player1} 
                isCurrentPlayer={false} 
              />
              
              <PlayerBoard 
                player={player2} 
                isCurrentPlayer={false} 
              />
            </div>
          </div>
          
          <button
            onClick={() => setGameState(null)}
            className="w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Play Again
          </button>
        </div>
      </div>
    );
  }

  // If game is in progress, show the game screen
  if (gameState.status === 'playing' && gameState.currentQuestion) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-6">
            <h1 className="text-3xl font-bold text-blue-600">{t('triviaDuel')}</h1>
            <p className="text-gray-600">
              {t('categories.' + gameState.theme)} | {t('difficulty.' + gameState.difficulty)}
            </p>
          </div>

          {/* Player Boards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <PlayerBoard 
              player={gameState.players[0]} 
              isCurrentPlayer={gameState.round % 2 === 1} 
            />
            <PlayerBoard 
              player={gameState.players[1]} 
              isCurrentPlayer={gameState.round % 2 === 0} 
            />
          </div>

          {/* Progress */}
          <div className="mb-6 text-center text-gray-600">
            Question {gameState.currentQuestionIndex + 1} of {gameState.totalQuestions}
          </div>

          {/* Question Display */}
          <div className="mb-6">
            <QuestionDisplay
              question={gameState.currentQuestion}
              selectedOption={selectedOption}
              onSelectOption={handleAnswerSelect}
              onSubmit={handleSubmitAnswer}
              onSkip={handleSkip}
              timeLeft={timeLeft}
            />
          </div>
        </div>
      </div>
    );
  }

  return null;
}

export default App;