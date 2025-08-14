import React from 'react';
import { Gamepad2, Gift, Trophy, TrendingUp, Users, Star, Calendar, Target } from 'lucide-react';
import { Screen } from '../MainApp';
import { useAuth } from '../../contexts/AuthContext';

interface HomeScreenProps {
  onNavigate: (screen: Screen) => void;
}

interface Transaction {
  id: string;
  type: 'win' | 'withdrawal';
  username: string;
  amount: number;
  game?: string;
  timestamp: number;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ onNavigate }) => {
  const { user, checkDepositRequirement } = useAuth();
  const [transactions, setTransactions] = React.useState<Transaction[]>([]);

  // Estados para estatísticas dinâmicas
  const [onlineUsers, setOnlineUsers] = React.useState(2847);
  const [winPercentage, setWinPercentage] = React.useState(89);
  const [todayWins, setTodayWins] = React.useState(156);

  // Base de dados massiva para gerar transações realistas
  const firstNames = [
    'João', 'Maria', 'Pedro', 'Ana', 'Carlos', 'Lucia', 'Rafael', 'Fernanda', 'Bruno', 'Camila',
    'Diego', 'Juliana', 'Lucas', 'Beatriz', 'Thiago', 'Amanda', 'Gabriel', 'Larissa', 'Felipe', 'Mariana',
    'André', 'Carla', 'Rodrigo', 'Patricia', 'Marcelo', 'Renata', 'Vinicius', 'Daniela', 'Leonardo', 'Vanessa',
    'Gustavo', 'Priscila', 'Eduardo', 'Cristina', 'Ricardo', 'Adriana', 'Fabio', 'Monica', 'Alexandre', 'Sandra',
    'Henrique', 'Tatiana', 'Mateus', 'Roberta', 'Daniel', 'Claudia', 'Fernando', 'Simone', 'Roberto', 'Eliane',
    'Antonio', 'Silvia', 'Jose', 'Regina', 'Paulo', 'Vera', 'Sergio', 'Denise', 'Marco', 'Fatima',
    'Luiz', 'Rosana', 'Francisco', 'Solange', 'Claudio', 'Marcia', 'Edson', 'Valeria', 'Wagner', 'Celia',
    'Cesar', 'Lilian', 'Leandro', 'Rosangela', 'Flavio', 'Aparecida', 'Mauro', 'Sonia', 'Renato', 'Teresa',
    'Marcos', 'Marta', 'Joao', 'Neusa', 'Gilberto', 'Sueli', 'Nelson', 'Marlene', 'Rubens', 'Ivone',
    'Geraldo', 'Conceicao', 'Milton', 'Roseli', 'Waldir', 'Neuza', 'Ademir', 'Cleusa', 'Valdir', 'Dirce',
    'Osvaldo', 'Zilda', 'Benedito', 'Odete', 'Sebastiao', 'Alzira', 'Domingos', 'Nair', 'Manoel', 'Olga'
  ];

  const lastNames = [
    'Silva', 'Santos', 'Oliveira', 'Souza', 'Rodrigues', 'Ferreira', 'Alves', 'Pereira', 'Lima', 'Gomes',
    'Costa', 'Ribeiro', 'Martins', 'Carvalho', 'Almeida', 'Lopes', 'Soares', 'Fernandes', 'Vieira', 'Barbosa',
    'Rocha', 'Dias', 'Monteiro', 'Cardoso', 'Reis', 'Araujo', 'Cavalcanti', 'Nascimento', 'Moreira', 'Campos',
    'Freitas', 'Cunha', 'Pinto', 'Farias', 'Castro', 'Correia', 'Teixeira', 'Machado', 'Melo', 'Franco',
    'Ramos', 'Nunes', 'Moura', 'Mendes', 'Andrade', 'Barros', 'Azevedo', 'Vasconcelos', 'Coelho', 'Morais',
    'Duarte', 'Nogueira', 'Brito', 'Santana', 'Fonseca', 'Guimaraes', 'Peixoto', 'Batista', 'Matos', 'Amaral',
    'Borges', 'Tavares', 'Marques', 'Macedo', 'Moraes', 'Siqueira', 'Bastos', 'Magalhaes', 'Dantas', 'Paiva',
    'Medeiros', 'Lacerda', 'Brandao', 'Leite', 'Figueiredo', 'Sampaio', 'Cordeiro', 'Mendonca', 'Vargas', 'Pacheco',
    'Rezende', 'Miranda', 'Silveira', 'Bueno', 'Camargo', 'Leal', 'Godoy', 'Xavier', 'Cabral', 'Senna',
    'Aguiar', 'Prado', 'Lemos', 'Serra', 'Valente', 'Caldeira', 'Pessoa', 'Viana', 'Carneiro', 'Evangelista'
  ];

  const games = [
    'Fortune Tiger', 'Fortune Ox', 'Gates of Olympus', 'Sweet Bonanza', 'The Dog House',
    'Fortune Rabbit', 'Sugar Rush', 'Starlight Princess', 'Big Bass Bonanza', 'Fruit Party',
    'Pragmatic Slots', 'Wild West Gold', 'John Hunter', 'Madame Destiny', 'Wolf Gold',
    'Great Rhino', 'Buffalo King', 'Chilli Heat', 'Extra Juicy', 'Fire Strike',
    'Gems Bonanza', 'Hand of Midas', 'Hot to Burn', 'Joker Jewels', 'Lucky Lightning',
    'Money Train', 'Mustang Gold', 'Pirate Gold', 'Release the Kraken', 'Razor Shark',
    'Santa', 'Tomb of Gold', 'Vikings', 'Wild Walker', 'Zeus vs Hades',
    'Fortune Dragon', 'Dragon Hatch', 'Mahjong Ways', 'Wild Bounty', 'Candy Burst'
  ];

  const cities = [
    'São Paulo', 'Rio de Janeiro', 'Belo Horizonte', 'Salvador', 'Brasília', 'Fortaleza', 'Curitiba', 'Recife',
    'Porto Alegre', 'Manaus', 'Belém', 'Goiânia', 'Guarulhos', 'Campinas', 'São Luís', 'São Gonçalo',
    'Maceió', 'Duque de Caxias', 'Natal', 'Teresina', 'Campo Grande', 'Nova Iguaçu', 'São Bernardo',
    'João Pessoa', 'Santo André', 'Osasco', 'Jaboatão', 'Contagem', 'São José dos Campos', 'Uberlândia',
    'Sorocaba', 'Cuiabá', 'Aparecida de Goiânia', 'Aracaju', 'Feira de Santana', 'Londrina', 'Juiz de Fora',
    'Joinville', 'Niterói', 'Ananindeua', 'Belford Roxo', 'Caxias do Sul', 'Campos dos Goytacazes', 'Macapá',
    'Vila Velha', 'São João de Meriti', 'Florianópolis', 'Santos', 'Ribeirão Preto', 'Cariacica', 'Olinda'
  ];

  // Gerar nome de usuário realista
  const generateUsername = () => {
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    const city = cities[Math.floor(Math.random() * cities.length)];
    
    const patterns = [
      `${firstName}${Math.floor(Math.random() * 9999)}`,
      `${firstName}_${lastName}`,
      `${firstName.toLowerCase()}${lastName.toLowerCase()}`,
      `${firstName}_${city.replace(/\s+/g, '')}`,
      `${lastName}${Math.floor(Math.random() * 999)}`,
      `${firstName.slice(0, 3)}${lastName.slice(0, 3)}${Math.floor(Math.random() * 99)}`,
      `${city.replace(/\s+/g, '').toLowerCase()}${Math.floor(Math.random() * 9999)}`,
      `${firstName.toLowerCase()}.${lastName.toLowerCase()}`,
      `${firstName}${lastName}${Math.floor(Math.random() * 99)}`,
      `${firstName.toLowerCase()}_${Math.floor(Math.random() * 9999)}`
    ];
    
    return patterns[Math.floor(Math.random() * patterns.length)];
  };

  // Gerar valores realistas
  const generateWinAmount = () => {
    const ranges = [
      { min: 10, max: 50, weight: 40 },      // Ganhos pequenos (40%)
      { min: 51, max: 200, weight: 30 },     // Ganhos médios (30%)
      { min: 201, max: 500, weight: 15 },    // Ganhos bons (15%)
      { min: 501, max: 1000, weight: 10 },   // Ganhos altos (10%)
      { min: 1001, max: 5000, weight: 4 },   // Ganhos muito altos (4%)
      { min: 5001, max: 25000, weight: 1 }   // Jackpots (1%)
    ];
    
    const totalWeight = ranges.reduce((sum, range) => sum + range.weight, 0);
    let random = Math.random() * totalWeight;
    
    for (const range of ranges) {
      random -= range.weight;
      if (random <= 0) {
        return Math.floor(Math.random() * (range.max - range.min + 1)) + range.min;
      }
    }
    
    return 50; // fallback
  };

  const generateWithdrawalAmount = () => {
    const ranges = [
      { min: 20, max: 100, weight: 35 },     // Saques pequenos (35%)
      { min: 101, max: 300, weight: 25 },    // Saques médios (25%)
      { min: 301, max: 800, weight: 20 },    // Saques bons (20%)
      { min: 801, max: 2000, weight: 15 },   // Saques altos (15%)
      { min: 2001, max: 10000, weight: 5 }   // Saques muito altos (5%)
    ];
    
    const totalWeight = ranges.reduce((sum, range) => sum + range.weight, 0);
    let random = Math.random() * totalWeight;
    
    for (const range of ranges) {
      random -= range.weight;
      if (random <= 0) {
        return Math.floor(Math.random() * (range.max - range.min + 1)) + range.min;
      }
    }
    
    return 100; // fallback
  };

  // Gerar transação aleatória
  const generateTransaction = (): Transaction => {
    const isWin = Math.random() > 0.3; // 70% ganhos, 30% saques
    
    if (isWin) {
      return {
        id: Math.random().toString(36).substr(2, 9),
        type: 'win',
        username: generateUsername(),
        amount: generateWinAmount(),
        game: games[Math.floor(Math.random() * games.length)],
        timestamp: Date.now()
      };
    } else {
      return {
        id: Math.random().toString(36).substr(2, 9),
        type: 'withdrawal',
        username: generateUsername(),
        amount: generateWithdrawalAmount(),
        timestamp: Date.now()
      };
    }
  };

  React.useEffect(() => {
    // Gerar transações iniciais (mais para preencher a tela)
    const initialTransactions = Array.from({ length: 15 }, () => generateTransaction());
    setTransactions(initialTransactions);

    // Função para atualizar usuários online (varia entre 2.500 - 3.500)
    const updateOnlineUsers = () => {
      const baseUsers = 2800;
      const variation = Math.floor(Math.random() * 700) - 350; // -350 a +350
      const newCount = Math.max(2500, Math.min(3500, baseUsers + variation));
      setOnlineUsers(newCount);
    };

    // Função para atualizar % de ganhos (varia entre 85% - 94%)
    const updateWinPercentage = () => {
      const basePercentage = 89;
      const variation = Math.floor(Math.random() * 10) - 5; // -5 a +5
      const newPercentage = Math.max(85, Math.min(94, basePercentage + variation));
      setWinPercentage(newPercentage);
    };

    // Função para atualizar vitórias hoje (varia entre 120 - 200)
    const updateTodayWins = () => {
      const baseWins = 156;
      const variation = Math.floor(Math.random() * 80) - 40; // -40 a +40
      const newWins = Math.max(120, Math.min(200, baseWins + variation));
      setTodayWins(newWins);
    };

    // Atualizar imediatamente
    updateOnlineUsers();
    updateWinPercentage();
    updateTodayWins();

    // Atualizar usuários online a cada 3 segundos
    const onlineUsersInterval = setInterval(updateOnlineUsers, 3000);
    
    // Atualizar % de ganhos a cada 8 segundos
    const winPercentageInterval = setInterval(updateWinPercentage, 8000);
    
    // Atualizar vitórias hoje a cada 12 segundos
    const todayWinsInterval = setInterval(updateTodayWins, 12000);
    // Adicionar nova transação apenas quando a animação completar um ciclo
    // Cada animação dura 30s, então atualizamos a cada 30s
    const interval = setInterval(() => {
      // Gerar um novo conjunto de transações
      const newTransactions = Array.from({ length: 15 }, () => generateTransaction());
      setTransactions(newTransactions);
    }, 30000); // 30 segundos - tempo da animação completa

    return () => {
      clearInterval(interval);
      clearInterval(onlineUsersInterval);
      clearInterval(winPercentageInterval);
      clearInterval(todayWinsInterval);
    };
  }, []);

  // Verificar requisito de depósito ao entrar na home
  React.useEffect(() => {
    if (user) {
      checkDepositRequirement();
    }
  }, [user]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-indigo-900">
      {/* Header */}
      <div className="bg-black/20 backdrop-blur-sm p-6 text-center">
        <div className="flex items-center justify-center mb-2">
          <Trophy className="h-8 w-8 text-yellow-400 mr-2" />
          <h1 className="text-3xl font-bold text-white">Gangue do Diego</h1>
        </div>
        <p className="text-purple-200">Sua plataforma de apostas premium</p>
        
        {/* User Welcome */}
        {user && (
          <div className="mt-4 bg-gradient-to-r from-blue-600/20 to-purple-600/20 backdrop-blur-sm rounded-lg p-3">
            <p className="text-white">Bem-vindo, <span className="font-bold text-blue-400">{user.username}</span>!</p>
            <div className="flex items-center justify-center space-x-4 mt-2">
              <div className="flex items-center">
                <Trophy className="h-4 w-4 text-yellow-400 mr-1" />
                <span className="text-yellow-400 font-bold">{user.points}</span>
                <span className="text-gray-300 text-sm ml-1">pontos</span>
              </div>
              <div className="flex items-center">
                <span className="text-gray-400 text-sm">Posição:</span>
                <span className="text-blue-400 font-bold ml-1">#{user.rank || 'N/A'}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Real-time Transactions Ticker */}
      <div className="bg-black/30 backdrop-blur-sm border-y border-gray-700 py-3 overflow-hidden">
        <div className="flex items-center mb-2 px-6">
          <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse mr-2"></div>
          <span className="text-green-400 font-bold text-sm">🔥 GANHOS E SAQUES EM TEMPO REAL</span>
        </div>
        <div className="relative overflow-hidden">
          <div className="flex animate-scroll-ticker whitespace-nowrap">
            {transactions.map((transaction) => (
              <div
                key={transaction.id}
                className={`inline-flex items-center mx-4 px-4 py-2 rounded-lg ${
                  transaction.type === 'win' 
                    ? 'bg-green-600/20 border border-green-500/30' 
                    : 'bg-blue-600/20 border border-blue-500/30'
                }`}
              >
                <span className="text-2xl mr-2">
                  {transaction.type === 'win' ? '🎉' : '💰'}
                </span>
                <div className="text-left">
                  <div className="flex items-center space-x-2">
                    <span className="text-white font-bold text-sm">{transaction.username}</span>
                    <span className={`font-bold text-sm ${
                      transaction.type === 'win' ? 'text-green-400' : 'text-blue-400'
                    }`}>
                      {transaction.type === 'win' ? 'GANHOU' : 'SACOU'} R$ {transaction.amount.toLocaleString('pt-BR')}
                    </span>
                  </div>
                  {transaction.game && (
                    <p className="text-gray-400 text-xs">no {transaction.game}</p>
                  )}
                </div>
              </div>
            ))}
            {/* Duplicate for seamless loop */}
            {transactions.map((transaction) => (
              <div
                key={`${transaction.id}-dup`}
                className={`inline-flex items-center mx-4 px-4 py-2 rounded-lg ${
                  transaction.type === 'win' 
                    ? 'bg-green-600/20 border border-green-500/30' 
                    : 'bg-blue-600/20 border border-blue-500/30'
                }`}
              >
                <span className="text-2xl mr-2">
                  {transaction.type === 'win' ? '🎉' : '💰'}
                </span>
                <div className="text-left">
                  <div className="flex items-center space-x-2">
                    <span className="text-white font-bold text-sm">{transaction.username}</span>
                    <span className={`font-bold text-sm ${
                      transaction.type === 'win' ? 'text-green-400' : 'text-blue-400'
                    }`}>
                      {transaction.type === 'win' ? 'GANHOU' : 'SACOU'} R$ {transaction.amount.toLocaleString('pt-BR')}
                    </span>
                  </div>
                  {transaction.game && (
                    <p className="text-gray-400 text-xs">no {transaction.game}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Live Stats */}
      <div className="px-6 py-4 bg-black/10 backdrop-blur-sm border-b border-gray-700">
        <div className="flex justify-around text-center">
          <div className="flex items-center">
            <Users className="h-5 w-5 text-blue-400 mr-1" />
            <span className="text-white text-sm font-bold">{(onlineUsers / 1000).toFixed(1)}K</span>
            <span className="text-gray-400 text-xs ml-1">online</span>
          </div>
          <div className="flex items-center">
            <TrendingUp className="h-5 w-5 text-green-400 mr-1" />
            <span className="text-white text-sm font-bold">{winPercentage}%</span>
            <span className="text-gray-400 text-xs ml-1">ganhos</span>
          </div>
          <div className="flex items-center">
            <Target className="h-5 w-5 text-yellow-400 mr-1" />
            <span className="text-white text-sm font-bold">{todayWins}</span>
            <span className="text-gray-400 text-xs ml-1">vitórias hoje</span>
          </div>
          <div className="flex items-center">
            <Calendar className="h-5 w-5 text-purple-400 mr-1" />
            <span className="text-white text-sm font-bold">24h</span>
            <span className="text-gray-400 text-xs ml-1">ativo</span>
          </div>
        </div>
      </div>

      {/* Games Cards */}
      <div className="p-6 space-y-4">
        {/* Slots */}
        <button
          onClick={() => onNavigate('slots')}
          className="w-full bg-gradient-to-r from-purple-600/20 to-pink-600/20 backdrop-blur-sm rounded-xl p-6 hover:from-purple-600/30 hover:to-pink-600/30 transition-all transform hover:scale-[1.02] border border-purple-500/30"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl flex items-center justify-center mr-4">
                <Gamepad2 className="h-8 w-8 text-white" />
              </div>
              <div className="text-left">
                <div className="flex items-center space-x-2 mb-1">
                  <h3 className="text-2xl font-bold text-white">🎰 Slots Premium</h3>
                  <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded animate-pulse">HOT</span>
                </div>
                <p className="text-purple-200 text-sm">Fortune Tiger, Gates of Olympus e mais com análise IA</p>
              </div>
            </div>
            <div className="text-right">
              <div className="bg-green-600 hover:bg-green-700 text-white font-bold px-6 py-3 rounded-lg transition-colors">
                JOGAR
              </div>
            </div>
          </div>
        </button>

        {/* Raspadinhas */}
        <button
          onClick={() => onNavigate('scratches')}
          className="w-full bg-gradient-to-r from-green-600/20 to-emerald-600/20 backdrop-blur-sm rounded-xl p-6 hover:from-green-600/30 hover:to-emerald-600/30 transition-all transform hover:scale-[1.02] border border-green-500/30"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-16 h-16 bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl flex items-center justify-center mr-4">
                <Gift className="h-8 w-8 text-white" />
              </div>
              <div className="text-left">
                <div className="flex items-center space-x-2 mb-1">
                  <h3 className="text-2xl font-bold text-white">🎫 Raspadinhas</h3>
                  <span className="bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded">GRÁTIS</span>
                </div>
                <p className="text-green-200 text-sm">1 raspadinha grátis por dia + pacotes VIP</p>
              </div>
            </div>
            <div className="text-right">
              <div className="bg-green-600 hover:bg-green-700 text-white font-bold px-6 py-3 rounded-lg transition-colors">
                JOGAR
              </div>
            </div>
          </div>
        </button>

        {/* Futebol Brasileiro */}
        <button
          onClick={() => onNavigate('football')}
          className="w-full bg-gradient-to-r from-blue-600/20 to-cyan-600/20 backdrop-blur-sm rounded-xl p-6 hover:from-blue-600/30 hover:to-cyan-600/30 transition-all transform hover:scale-[1.02] border border-blue-500/30"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-xl flex items-center justify-center mr-4">
                <Trophy className="h-8 w-8 text-white" />
              </div>
              <div className="text-left">
                <div className="flex items-center space-x-2 mb-1">
                  <h3 className="text-2xl font-bold text-white">⚽ Futebol BR</h3>
                  <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded animate-pulse">AO VIVO</span>
                </div>
                <p className="text-blue-200 text-sm">Brasileirão com odds em tempo real</p>
              </div>
            </div>
            <div className="text-right">
              <div className="bg-green-600 hover:bg-green-700 text-white font-bold px-6 py-3 rounded-lg transition-colors">
                APOSTAR
              </div>
            </div>
          </div>
        </button>

        {/* Análise de Times */}
        <button
          onClick={() => onNavigate('teams')}
          className="w-full bg-gradient-to-r from-orange-600/20 to-red-600/20 backdrop-blur-sm rounded-xl p-6 hover:from-orange-600/30 hover:to-red-600/30 transition-all transform hover:scale-[1.02] border border-orange-500/30"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-16 h-16 bg-gradient-to-r from-orange-600 to-red-600 rounded-xl flex items-center justify-center mr-4">
                <TrendingUp className="h-8 w-8 text-white" />
              </div>
              <div className="text-left">
                <div className="flex items-center space-x-2 mb-1">
                  <h3 className="text-2xl font-bold text-white">📊 Análise IA</h3>
                  <span className="bg-purple-500 text-white text-xs font-bold px-2 py-1 rounded">PREMIUM</span>
                </div>
                <p className="text-orange-200 text-sm">Estatísticas e previsões dos times</p>
              </div>
            </div>
            <div className="text-right">
              <div className="bg-green-600 hover:bg-green-700 text-white font-bold px-6 py-3 rounded-lg transition-colors">
                ANALISAR
              </div>
            </div>
          </div>
        </button>

        {/* Loja VIP */}
        <button
          onClick={() => onNavigate('vipstore')}
          className="w-full bg-gradient-to-r from-yellow-600/20 to-orange-600/20 backdrop-blur-sm rounded-xl p-6 hover:from-yellow-600/30 hover:to-orange-600/30 transition-all transform hover:scale-[1.02] border border-yellow-500/30"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-16 h-16 bg-gradient-to-r from-yellow-600 to-orange-600 rounded-xl flex items-center justify-center mr-4">
                <Gift className="h-8 w-8 text-white" />
              </div>
              <div className="text-left">
                <div className="flex items-center space-x-2 mb-1">
                  <h3 className="text-2xl font-bold text-white">🏪 Loja VIP</h3>
                  <span className="bg-yellow-500 text-black text-xs font-bold px-2 py-1 rounded">EXCLUSIVO</span>
                </div>
                <p className="text-yellow-200 text-sm">Resgatar prêmios com seus pontos</p>
              </div>
            </div>
            <div className="text-right">
              <div className="bg-green-600 hover:bg-green-700 text-white font-bold px-6 py-3 rounded-lg transition-colors">
                RESGATAR
              </div>
            </div>
          </div>
        </button>

        {/* Ranking */}
        <button
          onClick={() => onNavigate('ranking')}
          className="w-full bg-gradient-to-r from-indigo-600/20 to-purple-600/20 backdrop-blur-sm rounded-xl p-6 hover:from-indigo-600/30 hover:to-purple-600/30 transition-all transform hover:scale-[1.02] border border-indigo-500/30"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-16 h-16 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center mr-4">
                <Users className="h-8 w-8 text-white" />
              </div>
              <div className="text-left">
                <div className="flex items-center space-x-2 mb-1">
                  <h3 className="text-2xl font-bold text-white">🏆 Ranking</h3>
                  <span className="bg-indigo-500 text-white text-xs font-bold px-2 py-1 rounded">COMPETIR</span>
                </div>
                <p className="text-indigo-200 text-sm">Compete com outros jogadores</p>
              </div>
            </div>
            <div className="text-right">
              <div className="bg-green-600 hover:bg-green-700 text-white font-bold px-6 py-3 rounded-lg transition-colors">
                VER RANK
              </div>
            </div>
          </div>
        </button>
      </div>
    </div>
  );
};

export default HomeScreen;