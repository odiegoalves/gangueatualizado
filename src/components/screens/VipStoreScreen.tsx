import React, { useState, useEffect } from 'react';
import { ArrowLeft, Gift, Star, Trophy, Crown, Zap, Heart, Diamond } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import type { Screen } from '../MainApp';

interface VipStoreScreenProps {
  onNavigate: (screen: Screen) => void;
}

interface VipItem {
  id: string;
  name: string;
  description: string;
  cost: number;
  icon: React.ReactNode;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  category: 'bonus' | 'cosmetic' | 'special';
}

const VipStoreScreen: React.FC<VipStoreScreenProps> = ({ onNavigate }) => {
  const { user, updateUserPoints } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState<'bonus' | 'cosmetic' | 'special'>('bonus');
  const [purchaseAnimation, setPurchaseAnimation] = useState<string | null>(null);

  const vipItems: VipItem[] = [
    {
      id: '1',
      name: 'Faça um Depósito de 100 e receba 500 pontos!',
      description: 'Deposite R$ 100 e ganhe 500 pontos extras',
      cost: 500,
      icon: <Gift className="h-8 w-8" />,
      rarity: 'rare',
      category: 'bonus'
    },
    {
      id: '1b',
      name: '1 Raspadinha Premium',
      description: 'Uma raspadinha com prêmios de 50 a 500 pontos',
      cost: 200,
      icon: <Gift className="h-8 w-8" />,
      rarity: 'common',
      category: 'bonus'
    },
    {
      id: '1c',
      name: '5 Raspadinhas Premium',
      description: 'Pacote com 5 raspadinhas premium',
      cost: 800,
      icon: <Gift className="h-8 w-8" />,
      rarity: 'rare',
      category: 'bonus'
    },
    {
      id: '1d',
      name: '10 Raspadinhas Premium',
      description: 'Pacote especial com 10 raspadinhas premium',
      cost: 1400,
      icon: <Gift className="h-8 w-8" />,
      rarity: 'epic',
      category: 'bonus'
    },
    {
      id: '2',
      name: 'Avatar Dourado',
      description: 'Avatar exclusivo com moldura dourada',
      cost: 1000,
      icon: <Crown className="h-8 w-8" />,
      rarity: 'epic',
      category: 'cosmetic'
    },
    {
      id: '3',
      name: 'Caneca Personalizada',
      description: 'Caneca exclusiva da Gangue do Diego',
      cost: 900,
      icon: <Gift className="h-8 w-8" />,
      rarity: 'common',
      category: 'special'
    },
    {
      id: '4',
      name: 'Título VIP',
      description: 'Título especial "VIP Platinum"',
      cost: 300,
      icon: <Star className="h-8 w-8" />,
      rarity: 'common',
      category: 'cosmetic'
    },
    {
      id: '5',
      name: 'Bônus Diário +100%',
      description: 'Dobra o bônus diário por 7 dias',
      cost: 1200,
      icon: <Heart className="h-8 w-8" />,
      rarity: 'legendary',
      category: 'bonus'
    },
    {
      id: '6',
      name: 'Blusa Personalizada',
      description: 'Blusa oficial da Gangue do Diego',
      cost: 2000,
      icon: <Star className="h-8 w-8" />,
      rarity: 'rare',
      category: 'special'
    },
    {
      id: '6b',
      name: 'Mimos do Diego',
      description: 'Kit especial com mimos exclusivos do Diego',
      cost: 12000,
      icon: <Heart className="h-8 w-8" />,
      rarity: 'epic',
      category: 'special'
    },
    {
      id: '7',
      name: 'Celular Xiaomi',
      description: 'Smartphone Xiaomi último modelo',
      cost: 15000,
      icon: <Zap className="h-8 w-8" />,
      rarity: 'epic',
      category: 'special'
    },
    {
      id: '8',
      name: 'TV de 32 Polegadas',
      description: 'Smart TV 32" Full HD',
      cost: 40000,
      icon: <Trophy className="h-8 w-8" />,
      rarity: 'epic',
      category: 'special'
    },
    {
      id: '9',
      name: 'iPhone 16',
      description: 'iPhone 16 Pro Max 256GB',
      cost: 300000,
      icon: <Diamond className="h-8 w-8" />,
      rarity: 'legendary',
      category: 'special'
    },
    {
      id: '10',
      name: 'Acumule R$1.000 em Depósitos e Ganhe 10.000 pontos',
      description: 'Meta especial de depósitos com mega bônus',
      cost: 2500,
      icon: <Trophy className="h-8 w-8" />,
      rarity: 'legendary',
      category: 'bonus'
    }
  ];

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'from-gray-500 to-gray-600';
      case 'rare': return 'from-blue-500 to-blue-600';
      case 'epic': return 'from-purple-500 to-purple-600';
      case 'legendary': return 'from-yellow-500 to-orange-500';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  const getRarityBorder = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'border-gray-400';
      case 'rare': return 'border-blue-400';
      case 'epic': return 'border-purple-400';
      case 'legendary': return 'border-yellow-400';
      default: return 'border-gray-400';
    }
  };

  const filteredItems = vipItems.filter(item => item.category === selectedCategory);

  const handlePurchase = async (item: VipItem) => {
    if (!user || user.points < item.cost) {
      return;
    }

    // Animação de compra
    setPurchaseAnimation(item.id);
    
    // Deduzir pontos
    const newPoints = user.points - item.cost;
    updateUserPoints(newPoints);

    // Lógica especial para raspadinhas
    if (item.name.includes('Raspadinha')) {
      let scratchCount = 1;
      if (item.name.includes('5 Raspadinhas')) scratchCount = 5;
      if (item.name.includes('10 Raspadinhas')) scratchCount = 10;
      
      // Salvar raspadinhas compradas no localStorage
      const userScratchCards = JSON.parse(localStorage.getItem(`scratchCards_${user.id}`) || '0');
      const newScratchCount = userScratchCards + scratchCount;
      localStorage.setItem(`scratchCards_${user.id}`, newScratchCount.toString());
      
      alert(`🎫 Parabéns! Você comprou ${scratchCount} raspadinha${scratchCount > 1 ? 's' : ''}!\n\nVá para a seção Raspadinhas para usar suas raspadinhas premium!`);
    }
    // Salvar resgate no localStorage
    const redeems = JSON.parse(localStorage.getItem('redeems') || '[]');
    const newRedeem = {
      id: Date.now().toString(),
      userId: user.id,
      itemName: item.name,
      cost: item.cost,
      date: new Date().toISOString()
    };
    redeems.push(newRedeem);
    localStorage.setItem('redeems', JSON.stringify(redeems));

    // Remover animação após 2 segundos
    setTimeout(() => {
      setPurchaseAnimation(null);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 text-white">
      {/* Header */}
      <div className="bg-gray-800/50 backdrop-blur-sm border-b border-gray-700 sticky top-0 z-10">
        <div className="flex items-center justify-between p-4">
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
            <span>Voltar</span>
          </button>
          
          <div className="text-center">
            <h1 className="text-xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
              🏪 Loja VIP
            </h1>
            <p className="text-sm text-gray-400">Itens exclusivos</p>
          </div>
          
          <div className="flex items-center space-x-2 bg-yellow-500/20 px-3 py-1 rounded-full">
            <Trophy className="h-4 w-4 text-yellow-400" />
            <span className="font-bold text-yellow-400">{user?.points || 0}</span>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="p-4">
        <div className="flex space-x-2 overflow-x-auto">
          {[
            { key: 'bonus', label: 'Bônus', icon: '💰' },
            { key: 'cosmetic', label: 'Visual', icon: '✨' },
            { key: 'special', label: 'Especial', icon: '🎯' }
          ].map((category) => (
            <button
              key={category.key}
              onClick={() => setSelectedCategory(category.key as any)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-full whitespace-nowrap transition-all ${
                selectedCategory === category.key
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              <span>{category.icon}</span>
              <span className="text-sm font-medium">{category.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Items Grid */}
      <div className="p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className={`bg-gray-800/50 backdrop-blur-sm rounded-xl border-2 ${getRarityBorder(item.rarity)} overflow-hidden transition-all hover:scale-105 hover:shadow-2xl ${
              purchaseAnimation === item.id ? 'animate-pulse' : ''
            }`}
          >
            {/* Rarity Header */}
            <div className={`bg-gradient-to-r ${getRarityColor(item.rarity)} p-2 text-center`}>
              <span className="text-xs font-bold uppercase tracking-wider">
                {item.rarity === 'common' && '⚪ Comum'}
                {item.rarity === 'rare' && '🔵 Raro'}
                {item.rarity === 'epic' && '🟣 Épico'}
                {item.rarity === 'legendary' && '🟡 Lendário'}
              </span>
            </div>

            <div className="p-4">
              {/* Icon */}
              <div className="flex justify-center mb-3">
                <div className={`p-3 rounded-full bg-gradient-to-r ${getRarityColor(item.rarity)}`}>
                  {item.icon}
                </div>
              </div>

              {/* Content */}
              <h3 className="text-lg font-bold text-center mb-2">{item.name}</h3>
              <p className="text-sm text-gray-400 text-center mb-4">{item.description}</p>

              {/* Price and Purchase */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-1">
                  <Trophy className="h-4 w-4 text-yellow-400" />
                  <span className="font-bold text-yellow-400">{item.cost}</span>
                </div>

                <button
                  onClick={() => handlePurchase(item)}
                  disabled={!user || user.points < item.cost || purchaseAnimation === item.id}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    !user || user.points < item.cost
                      ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                      : purchaseAnimation === item.id
                      ? 'bg-green-600 text-white'
                      : 'bg-purple-600 hover:bg-purple-700 text-white hover:scale-105'
                  }`}
                >
                  {purchaseAnimation === item.id ? '✅ Comprado!' : 'Comprar'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredItems.length === 0 && (
        <div className="text-center py-12">
          <Gift className="h-16 w-16 text-gray-600 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-400 mb-2">Nenhum item encontrado</h3>
          <p className="text-gray-500">Tente uma categoria diferente</p>
        </div>
      )}

      {/* Footer Info */}
      <div className="p-4 mt-8">
        <div className="bg-red-600/20 rounded-lg p-4 text-center mb-4 border border-red-600/30">
          <h4 className="font-bold text-red-400 mb-2">⚠️ REGRA IMPORTANTE</h4>
          <div className="text-sm text-red-200">
            <p>Para manter seus pontos, você precisa fazer uma movimentação de no mínimo R$ 100,00 a cada 30 dias.</p>
            <p>Não atingir a meta = <strong>PONTOS ZERADOS</strong></p>
          </div>
        </div>

        <div className="bg-gray-800/30 rounded-lg p-4 text-center">
          <h4 className="font-bold text-yellow-400 mb-2">💡 Como ganhar pontos?</h4>
          <div className="text-sm text-gray-400 space-y-1">
            <p>• Faça depósitos para ganhar pontos</p>
            <p>• Jogue slots e ganhe pontos extras</p>
            <p>• Raspadinha diária gratuita</p>
            <p>• Participe de promoções especiais</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VipStoreScreen;