import axios from 'axios';
import { Question, Theme, Difficulty } from '../types';

// Mock implementation for now - in a real application, this would connect to DeepSeek API
export const generateQuestions = async (
  theme: Theme,
  difficulty: Difficulty,
  count: number
): Promise<Question[]> => {
  // In a real implementation, we would call the DeepSeek API here
  // For now, we'll return mock questions
  
  const mockQuestions: Record<Theme, Record<Difficulty, Question[]>> = {
    general: {
      easy: [
        {
          id: '1',
          text: 'What is the capital of France?',
          options: ['London', 'Berlin', 'Paris', 'Madrid'],
          correctAnswer: 'Paris',
          theme: 'general',
          difficulty: 'easy'
        },
        {
          id: '2',
          text: 'How many continents are there?',
          options: ['5', '6', '7', '8'],
          correctAnswer: '7',
          theme: 'general',
          difficulty: 'easy'
        }
      ],
      medium: [
        {
          id: '3',
          text: 'Who painted the Mona Lisa?',
          options: ['Vincent van Gogh', 'Pablo Picasso', 'Leonardo da Vinci', 'Michelangelo'],
          correctAnswer: 'Leonardo da Vinci',
          theme: 'general',
          difficulty: 'medium'
        }
      ],
      hard: [
        {
          id: '4',
          text: 'What is the chemical symbol for gold?',
          options: ['Go', 'Gd', 'Au', 'Ag'],
          correctAnswer: 'Au',
          theme: 'general',
          difficulty: 'hard'
        }
      ]
    },
    science: {
      easy: [
        {
          id: '5',
          text: 'What planet is known as the Red Planet?',
          options: ['Venus', 'Mars', 'Jupiter', 'Saturn'],
          correctAnswer: 'Mars',
          theme: 'science',
          difficulty: 'easy'
        }
      ],
      medium: [
        {
          id: '6',
          text: 'What is the hardest natural substance on Earth?',
          options: ['Gold', 'Iron', 'Diamond', 'Platinum'],
          correctAnswer: 'Diamond',
          theme: 'science',
          difficulty: 'medium'
        }
      ],
      hard: [
        {
          id: '7',
          text: 'What is the atomic number of carbon?',
          options: ['4', '6', '8', '12'],
          correctAnswer: '6',
          theme: 'science',
          difficulty: 'hard'
        }
      ]
    },
    history: {
      easy: [
        {
          id: '8',
          text: 'In which year did World War II end?',
          options: ['1943', '1945', '1950', '1939'],
          correctAnswer: '1945',
          theme: 'history',
          difficulty: 'easy'
        }
      ],
      medium: [
        {
          id: '9',
          text: 'Who was the first President of the United States?',
          options: ['Thomas Jefferson', 'Abraham Lincoln', 'George Washington', 'John Adams'],
          correctAnswer: 'George Washington',
          theme: 'history',
          difficulty: 'medium'
        }
      ],
      hard: [
        {
          id: '10',
          text: 'In which year was the Magna Carta signed?',
          options: ['1066', '1215', '1348', '1453'],
          correctAnswer: '1215',
          theme: 'history',
          difficulty: 'hard'
        }
      ]
    },
    geography: {
      easy: [
        {
          id: '11',
          text: 'What is the largest ocean on Earth?',
          options: ['Atlantic Ocean', 'Indian Ocean', 'Arctic Ocean', 'Pacific Ocean'],
          correctAnswer: 'Pacific Ocean',
          theme: 'geography',
          difficulty: 'easy'
        }
      ],
      medium: [
        {
          id: '12',
          text: 'Which country has the most natural lakes?',
          options: ['Canada', 'Russia', 'United States', 'Finland'],
          correctAnswer: 'Canada',
          theme: 'geography',
          difficulty: 'medium'
        }
      ],
      hard: [
        {
          id: '13',
          text: 'What is the world\'s longest river?',
          options: ['Amazon River', 'Nile River', 'Yangtze River', 'Mississippi River'],
          correctAnswer: 'Nile River',
          theme: 'geography',
          difficulty: 'hard'
        }
      ]
    },
    sports: {
      easy: [
        {
          id: '14',
          text: 'How many players are there in a soccer team?',
          options: ['10', '11', '12', '13'],
          correctAnswer: '11',
          theme: 'sports',
          difficulty: 'easy'
        }
      ],
      medium: [
        {
          id: '15',
          text: 'Which sport is played at Wimbledon?',
          options: ['Football', 'Tennis', 'Golf', 'Cricket'],
          correctAnswer: 'Tennis',
          theme: 'sports',
          difficulty: 'medium'
        }
      ],
      hard: [
        {
          id: '16',
          text: 'In which year did the first modern Olympic Games take place?',
          options: ['1896', '1900', '1904', '1908'],
          correctAnswer: '1896',
          theme: 'sports',
          difficulty: 'hard'
        }
      ]
    },
    music: {
      easy: [
        {
          id: '17',
          text: 'How many strings does a violin have?',
          options: ['3', '4', '5', '6'],
          correctAnswer: '4',
          theme: 'music',
          difficulty: 'easy'
        }
      ],
      medium: [
        {
          id: '18',
          text: 'Which band was George Harrison a member of?',
          options: ['The Rolling Stones', 'The Beatles', 'The Who', 'Led Zeppelin'],
          correctAnswer: 'The Beatles',
          theme: 'music',
          difficulty: 'medium'
        }
      ],
      hard: [
        {
          id: '19',
          text: 'What is the name of Beethoven\'s 9th symphony?',
          options: ['Eroica', 'Ode to Joy', 'Moonlight Sonata', 'Fate Symphony'],
          correctAnswer: 'Ode to Joy',
          theme: 'music',
          difficulty: 'hard'
        }
      ]
    },
    movies: {
      easy: [
        {
          id: '20',
          text: 'Who played Iron Man in the Marvel movies?',
          options: ['Chris Evans', 'Chris Hemsworth', 'Robert Downey Jr.', 'Mark Ruffalo'],
          correctAnswer: 'Robert Downey Jr.',
          theme: 'movies',
          difficulty: 'easy'
        }
      ],
      medium: [
        {
          id: '21',
          text: 'In which movie did Al Pacino say "I love the smell of napalm in the morning"?',
          options: ['Scarface', 'The Godfather', 'Heat', 'Apocalypse Now'],
          correctAnswer: 'Apocalypse Now',
          theme: 'movies',
          difficulty: 'medium'
        }
      ],
      hard: [
        {
          id: '22',
          text: 'Which film won the Academy Award for Best Picture in 2020?',
          options: ['Joker', 'Parasite', '1917', 'Once Upon a Time in Hollywood'],
          correctAnswer: 'Parasite',
          theme: 'movies',
          difficulty: 'hard'
        }
      ]
    },
    literature: {
      easy: [
        {
          id: '23',
          text: 'Who wrote "Romeo and Juliet"?',
          options: ['Charles Dickens', 'William Shakespeare', 'Jane Austen', 'Mark Twain'],
          correctAnswer: 'William Shakespeare',
          theme: 'literature',
          difficulty: 'easy'
        }
      ],
      medium: [
        {
          id: '24',
          text: 'In which book would you find the character Harry Potter?',
          options: ['The Chronicles of Narnia', 'The Lord of the Rings', 'Harry Potter series', 'Twilight'],
          correctAnswer: 'Harry Potter series',
          theme: 'literature',
          difficulty: 'medium'
        }
      ],
      hard: [
        {
          id: '25',
          text: 'Who wrote "One Hundred Years of Solitude"?',
          options: ['Gabriel García Márquez', 'Mario Vargas Llosa', 'Pablo Neruda', 'Isabel Allende'],
          correctAnswer: 'Gabriel García Márquez',
          theme: 'literature',
          difficulty: 'hard'
        }
      ]
    },
    art: {
      easy: [
        {
          id: '26',
          text: 'What color do you get when you mix red and blue?',
          options: ['Green', 'Purple', 'Orange', 'Yellow'],
          correctAnswer: 'Purple',
          theme: 'art',
          difficulty: 'easy'
        }
      ],
      medium: [
        {
          id: '27',
          text: 'Which artistic movement was Salvador Dalí associated with?',
          options: ['Impressionism', 'Cubism', 'Surrealism', 'Expressionism'],
          correctAnswer: 'Surrealism',
          theme: 'art',
          difficulty: 'medium'
        }
      ],
      hard: [
        {
          id: '28',
          text: 'Who sculpted the statue of David?',
          options: ['Donatello', 'Michelangelo', 'Bernini', 'Raphael'],
          correctAnswer: 'Michelangelo',
          theme: 'art',
          difficulty: 'hard'
        }
      ]
    },
    technology: {
      easy: [
        {
          id: '29',
          text: 'What does CPU stand for?',
          options: ['Central Processing Unit', 'Computer Personal Unit', 'Central Processor Unit', 'Computer Processing Unit'],
          correctAnswer: 'Central Processing Unit',
          theme: 'technology',
          difficulty: 'easy'
        }
      ],
      medium: [
        {
          id: '30',
          text: 'Which company developed the Android operating system?',
          options: ['Apple', 'Microsoft', 'Google', 'Samsung'],
          correctAnswer: 'Google',
          theme: 'technology',
          difficulty: 'medium'
        }
      ],
      hard: [
        {
          id: '31',
          text: 'In which year was the first computer virus created?',
          options: ['1971', '1980', '1983', '1986'],
          correctAnswer: '1971',
          theme: 'technology',
          difficulty: 'hard'
        }
      ]
    }
  };

  // Return the requested number of questions for the specified theme and difficulty
  const availableQuestions = mockQuestions[theme][difficulty];
  const shuffled = [...availableQuestions].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
};

// Function to simulate calling the DeepSeek API
export const generateQuestionsWithDeepSeek = async (
  theme: Theme,
  difficulty: Difficulty,
  count: number
): Promise<Question[]> => {
  // This is a placeholder for the actual DeepSeek API integration
  // In a real implementation, you would:
  // 1. Format a prompt requesting questions on the specific theme and difficulty
  // 2. Call the DeepSeek API with the prompt
  // 3. Parse the response into Question objects
  // 4. Return the array of questions
  
  console.log(`Requesting ${count} questions on ${theme} at ${difficulty} difficulty from DeepSeek`);
  
  // For now, just return the mock questions
  return generateQuestions(theme, difficulty, count);
};