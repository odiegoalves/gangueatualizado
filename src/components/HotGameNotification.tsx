import React, { useState, useEffect } from 'react';
import { X, Flame, TrendingUp } from 'lucide-react';

interface HotGameNotificationProps {
  onClose: () => void;
}

const HotGameNotification: React.FC<HotGameNotificationProps> = ({ onClose }) => {
  const [isVisible, setIsVisible] = useState(true);
  const [currentGame, setCurrentGame] = useState<any>(null);

  const hotGames = [
    {
      name: 'Fortune Tiger',
      status: 'PELANDO',
      multiplier: 'x2500',
      color: 'from-orange-500 to-red-500',
      emoji: '🐅'
    },
    {
      name: 'Gates of Olympus',
      status: 'QUENTE',
      multiplier: 'x5000',
      color: 'from-red-500 to-pink-500',
      emoji: '⚡'
    },
    {
      name: 'Sweet Bonanza',
      status: 'PELANDO',
      multiplier: 'x21000',
      color: 'from-orange-500 to-red-500',
      emoji: '🍭'
    },
    {
      name: 'Fortune Ox',
      status: 'QUENTE',
      multiplier: 'x1000',
      color: 'from-red-500 to-orange-500',
      emoji: '🐂'
    },
    {
      name: 'The Dog House',
      status: 'PELANDO',
      multiplier: 'x6750',
      color: 'from-orange-500 to-red-500',
      emoji: '🐕'
    },
    {
      name: 'Starlight Princess',
      status: 'QUENTE',
      multiplier: 'x5000',
      color: 'from-red-500 to-pink-500',
      emoji: '👸'
    }
  ];

  useEffect(() => {
    // Selecionar jogo aleatório
    const randomGame = hotGames[Math.floor(Math.random() * hotGames.length)];
    setCurrentGame(randomGame);

    // Auto-close após 10 segundos
    const autoCloseTimer = setTimeout(() => {
      handleClose();
    }, 10000);

    return () => clearTimeout(autoCloseTimer);
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(() => {
      onClose();
    }, 300);
  };

  if (!currentGame) return null;

  return (
    <div className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isVisible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'
    }`}>
      <div className={`bg-gradient-to-r ${currentGame.color} p-4 shadow-lg border-b-4 border-yellow-400`}>
        <div className="flex items-center justify-between max-w-6xl mx-auto">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center animate-pulse">
              <span className="text-2xl">{currentGame.emoji}</span>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <Flame className="h-5 w-5 text-yellow-300 animate-bounce" />
                <span className="text-white font-bold text-lg">
                  ALERTA DE JOGO {currentGame.status}!
                </span>
              </div>
              <p className="text-white/90 text-sm">
                <strong>{currentGame.name}</strong> está pagando até <strong>{currentGame.multiplier}</strong> agora!
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <div className="hidden sm:flex items-center space-x-2 bg-white/20 rounded-lg px-3 py-2">
              <TrendingUp className="h-4 w-4 text-yellow-300" />
              <span className="text-white font-bold text-sm">89% PAGANDO</span>
            </div>
            <button
              onClick={handleClose}
              className="w-8 h-8 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
            >
              <X className="h-4 w-4 text-white" />
            </button>
          </div>
        </div>
        
        {/* Animated progress bar */}
        <div className="mt-3 bg-white/20 rounded-full h-1 overflow-hidden">
          <div className="bg-yellow-300 h-1 rounded-full animate-pulse" style={{ width: '75%' }}></div>
        </div>
      </div>
    </div>
  );
};

export default HotGameNotification;