import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Translation resources
const resources = {
  en: {
    translation: {
      triviaDuel: "Trivia Duel",
      selectLanguage: "Select Language",
      selectTheme: "Select Theme",
      startGame: "Start Game",
      nextQuestion: "Next Question",
      player1: "Player 1",
      player2: "Player 2",
      question: "Question",
      answer: "Answer",
      submit: "Submit",
      skip: "Skip",
      timeLeft: "Time Left:",
      score: "Score:",
      waitingForOpponent: "Waiting for opponent...",
      gameOver: "Game Over!",
      winner: "Winner:",
      tie: "It's a tie!",
      categories: {
        general: "General Knowledge",
        science: "Science",
        history: "History",
        geography: "Geography",
        sports: "Sports",
        music: "Music",
        movies: "Movies",
        literature: "Literature",
        art: "Art",
        technology: "Technology"
      },
      difficulty: {
        easy: "Easy",
        medium: "Medium",
        hard: "Hard"
      }
    }
  },
  fr: {
    translation: {
      triviaDuel: "Duel de Trivia",
      selectLanguage: "Sélectionner la langue",
      selectTheme: "Sélectionner le thème",
      startGame: "Commencer le jeu",
      nextQuestion: "Question suivante",
      player1: "Joueur 1",
      player2: "Joueur 2",
      question: "Question",
      answer: "Réponse",
      submit: "Soumettre",
      skip: "Passer",
      timeLeft: "Temps restant:",
      score: "Score:",
      waitingForOpponent: "En attente de l'adversaire...",
      gameOver: "Jeu terminé!",
      winner: "Gagnant:",
      tie: "Égalité!",
      categories: {
        general: "Culture générale",
        science: "Science",
        history: "Histoire",
        geography: "Géographie",
        sports: "Sports",
        music: "Musique",
        movies: "Films",
        literature: "Littérature",
        art: "Art",
        technology: "Technologie"
      },
      difficulty: {
        easy: "Facile",
        medium: "Moyen",
        hard: "Difficile"
      }
    }
  },
  ar: {
    translation: {
      triviaDuel: "الTrivia بال Duel",
      selectLanguage: "اختر اللغة",
      selectTheme: "اختر الموضوع",
      startGame: "ابدأ اللعبة",
      nextQuestion: "السؤال التالي",
      player1: "اللاعب 1",
      player2: "اللاعب 2",
      question: "السؤال",
      answer: "الإجابة",
      submit: "إرسال",
      skip: "تخطي",
      timeLeft: "الوقت المتبقي:",
      score: "النتيجة:",
      waitingForOpponent: "في انتظار الخصم...",
      gameOver: "انتهى اللعبة!",
      winner: "الفائز:",
      tie: "تعادل!",
      categories: {
        general: "معرفي عام",
        science: "علم",
        history: "تاريخ",
        geography: "جغرافيا",
        sports: "رياضة",
        music: "موسيقى",
        movies: "أفلام",
        literature: "أدب",
        art: "فن",
        technology: "تكنولوجيا"
      },
      difficulty: {
        easy: "سهل",
        medium: "متوسط",
        hard: "صعب"
      }
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "en", // default language
    fallbackLng: "en",
    interpolation: {
      escapeValue: false // react already safes from xss
    }
  });

export default i18n;