import React from 'react';
import { ArrowLeft, User, LogOut, Trophy, Star, Gift, History, Camera, Edit } from 'lucide-react';
import { Screen } from '../MainApp';
import { useAuth } from '../../contexts/AuthContext';

interface ProfileScreenProps {
  onNavigate: (screen: Screen) => void;
}

const ProfileScreen: React.FC<ProfileScreenProps> = ({ onNavigate }) => {
  const { user, logout, updateUserPhoto, checkDepositRequirement } = useAuth();
  const [showPhotoOptions, setShowPhotoOptions] = React.useState(false);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const photoUrl = e.target?.result as string;
        updateUserPhoto(photoUrl);
        setShowPhotoOptions(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const removePhoto = () => {
    updateUserPhoto(null);
    setShowPhotoOptions(false);
  };

  const handleLogout = () => {
    if (window.confirm('Tem certeza que deseja sair?')) {
      // Manter o último usuário salvo para facilitar próximo login
      const lastUsername = localStorage.getItem('lastUsername');
      logout();
      // Restaurar o último usuário se existir
      if (lastUsername) {
        localStorage.setItem('lastUsername', lastUsername);
      }
    }
  };

  // Verificar requisito de depósito quando entrar no perfil
  React.useEffect(() => {
    checkDepositRequirement();
  }, []);

  // Calcular dias restantes e depósitos necessários
  const getDepositStatus = () => {
    if (!user) return null;
    
    const now = new Date();
    const lastCheck = new Date(user.lastDepositCheck || user.registeredAt);
    const daysSinceLastCheck = Math.floor((now.getTime() - lastCheck.getTime()) / (1000 * 60 * 60 * 24));
    const daysRemaining = Math.max(0, 30 - daysSinceLastCheck);
    
    // Calcular depósitos dos últimos 30 dias
    const thirtyDaysAgo = new Date(now.getTime() - (30 * 24 * 60 * 60 * 1000));
    const deposits = JSON.parse(localStorage.getItem('deposits') || '[]');
    const recentDeposits = deposits.filter((deposit: any) => 
      deposit.userId === user.id && 
      deposit.status === 'confirmed' &&
      new Date(deposit.confirmedAt || deposit.date) >= thirtyDaysAgo
    );
    
    const totalDepositsLast30Days = recentDeposits.reduce((sum: number, deposit: any) => sum + deposit.amount, 0);
    const remainingAmount = Math.max(0, 100 - totalDepositsLast30Days);
    
    return {
      daysRemaining,
      totalDeposited: totalDepositsLast30Days,
      remainingAmount,
      isAtRisk: remainingAmount > 0 && daysRemaining <= 7
    };
  };

  // Função para obter informações do nível
  const getLevelInfo = (points: number) => {
    if (points >= 50000) return { name: 'LENDÁRIO', icon: '👑', color: 'from-yellow-400 to-orange-500', next: 100000, current: 50000 };
    if (points >= 25000) return { name: 'DIAMANTE', icon: '💎', color: 'from-cyan-400 to-blue-500', next: 50000, current: 25000 };
    if (points >= 10000) return { name: 'PLATINA', icon: '🏆', color: 'from-gray-300 to-gray-400', next: 25000, current: 10000 };
    if (points >= 5000) return { name: 'OURO', icon: '🥇', color: 'from-yellow-500 to-yellow-600', next: 10000, current: 5000 };
    if (points >= 2000) return { name: 'PRATA', icon: '🥈', color: 'from-gray-400 to-gray-500', next: 5000, current: 2000 };
    if (points >= 500) return { name: 'BRONZE', icon: '🥉', color: 'from-orange-600 to-orange-700', next: 2000, current: 500 };
    return { name: 'INICIANTE', icon: '🌟', color: 'from-green-500 to-green-600', next: 500, current: 0 };
  };

  const levelInfo = getLevelInfo(user?.points || 0);
  const progressPercentage = user?.points ? Math.min(((user.points - levelInfo.current) / (levelInfo.next - levelInfo.current)) * 100, 100) : 0;

  const depositStatus = getDepositStatus();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-900">
      {/* Header */}
      <div className="bg-black/20 backdrop-blur-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center text-white hover:text-blue-400 transition-colors"
          >
            <ArrowLeft className="h-6 w-6 mr-2" />
            <span>Voltar</span>
          </button>
          <button
            onClick={handleLogout}
            className="flex items-center text-red-400 hover:text-red-300 transition-colors"
          >
            <LogOut className="h-5 w-5 mr-1" />
            <span>Sair</span>
          </button>
        </div>

        <div className="text-center">
          <div className="relative mx-auto mb-4">
            <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center overflow-hidden">
              {user?.photo ? (
                <img
                  src={user.photo}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              ) : (
                <User className="h-10 w-10 text-white" />
              )}
            </div>
            <button
              onClick={() => setShowPhotoOptions(true)}
              className="absolute -bottom-1 -right-1 w-8 h-8 bg-purple-600 hover:bg-purple-700 rounded-full flex items-center justify-center text-white transition-colors"
            >
              <Camera className="h-4 w-4" />
            </button>
          </div>
          <h1 className="text-2xl font-bold text-white">{user?.username}</h1>
          <p className="text-blue-200">{user?.email}</p>
        </div>
      </div>

      {/* Profile Stats */}
      <div className="p-6">
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-black/30 backdrop-blur-sm rounded-xl p-4 text-center">
            <Star className="h-8 w-8 text-yellow-400 mx-auto mb-2" />
            <p className="text-yellow-400 text-2xl font-bold">{user?.points}</p>
            <p className="text-gray-300 text-sm">Pontos Totais</p>
          </div>
          <div className="bg-black/30 backdrop-blur-sm rounded-xl p-4 text-center">
            <Trophy className="h-8 w-8 text-orange-400 mx-auto mb-2" />
            <p className="text-orange-400 text-2xl font-bold">#{user?.rank || 'N/A'}</p>
            <p className="text-gray-300 text-sm">Posição</p>
          </div>
        </div>

        <div className="bg-black/30 backdrop-blur-sm rounded-xl p-4 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white font-bold text-lg">Depósitos Totais</p>
              <p className="text-gray-400 text-sm">Valor confirmado na plataforma</p>
            </div>
            <p className="text-green-400 text-2xl font-bold">R$ {user?.totalDeposits || 0}</p>
          </div>
          
          {/* Mostrar depósitos pendentes se houver */}
          {(() => {
            const pendingDeposits = JSON.parse(localStorage.getItem('pendingDeposits') || '[]')
              .filter((d: any) => d.userId === user?.id);
            const pendingAmount = pendingDeposits.reduce((sum: number, d: any) => sum + d.amount, 0);
            
            if (pendingAmount > 0) {
              return (
                <div className="mt-3 pt-3 border-t border-gray-700">
                  <div className="flex items-center justify-between">
                    <p className="text-yellow-400 text-sm">Depósitos Pendentes:</p>
                    <p className="text-yellow-400 font-bold">R$ {pendingAmount}</p>
                  </div>
                  <p className="text-gray-500 text-xs mt-1">
                    ⏳ Aguardando confirmação da casa de apostas
                  </p>
                </div>
              );
            }
            return null;
          })()}
        </div>

        {/* Quick Actions */}
        <div className="space-y-4">
          <button
            onClick={() => onNavigate('history')}
            className="w-full bg-black/30 backdrop-blur-sm rounded-xl p-4 hover:bg-black/40 transition-all border border-gray-700 hover:border-gray-600 text-left"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <History className="h-6 w-6 text-blue-400 mr-3" />
                <div>
                  <p className="text-white font-bold">Meu Histórico</p>
                  <p className="text-gray-400 text-sm">Ver depósitos e resgates</p>
                </div>
              </div>
              <ArrowLeft className="h-5 w-5 text-gray-400 rotate-180" />
            </div>
          </button>

          <button
            onClick={() => onNavigate('vipstore')}
            className="w-full bg-black/30 backdrop-blur-sm rounded-xl p-4 hover:bg-black/40 transition-all border border-gray-700 hover:border-gray-600 text-left"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Gift className="h-6 w-6 text-purple-400 mr-3" />
                <div>
                  <p className="text-white font-bold">Loja VIP</p>
                  <p className="text-gray-400 text-sm">Resgatar prêmios e vantagens</p>
                </div>
              </div>
              <ArrowLeft className="h-5 w-5 text-gray-400 rotate-180" />
            </div>
          </button>

          <button
            onClick={() => onNavigate('ranking')}
            className="w-full bg-black/30 backdrop-blur-sm rounded-xl p-4 hover:bg-black/40 transition-all border border-gray-700 hover:border-gray-600 text-left"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Trophy className="h-6 w-6 text-yellow-400 mr-3" />
                <div>
                  <p className="text-white font-bold">Ranking da Gangue</p>
                  <p className="text-gray-400 text-sm">Ver posições e competir</p>
                </div>
              </div>
              <ArrowLeft className="h-5 w-5 text-gray-400 rotate-180" />
            </div>
          </button>
        </div>

        {/* Account Level */}
        <div className="mt-8 bg-gradient-to-r from-yellow-600/20 to-orange-600/20 backdrop-blur-sm rounded-xl p-6 border border-yellow-600/30">
          <h3 className="text-lg font-bold text-white mb-4 text-center">🎖️ Status da Conta</h3>
          
          {/* Current Level Display */}
          <div className="text-center mb-6">
            <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-r ${levelInfo.color} mb-3 shadow-lg`}>
              <span className="text-3xl">{levelInfo.icon}</span>
            </div>
            <h4 className="text-2xl font-bold text-white mb-1">{levelInfo.name}</h4>
            <p className="text-gray-300 text-sm">{user?.points || 0} pontos</p>
          </div>

          {/* Progress to Next Level */}
          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-300 text-sm">Progresso para próximo nível</span>
              <span className="text-white font-bold text-sm">{Math.round(progressPercentage)}%</span>
            </div>
            <div className="bg-gray-700 rounded-full h-3 overflow-hidden shadow-inner">
              <div 
                className={`h-3 rounded-full transition-all duration-500 bg-gradient-to-r ${levelInfo.color} relative`}
                style={{ width: `${progressPercentage}%` }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent rounded-full"></div>
              </div>
            </div>
            <div className="flex justify-between mt-2 text-xs text-gray-400">
              <span>{levelInfo.current.toLocaleString()} pts</span>
              <span>{levelInfo.next.toLocaleString()} pts</span>
            </div>
          </div>

          {/* Next Level Info */}
          {user?.points && user.points < 50000 && (
            <div>
              <p className="text-center text-gray-300 text-sm">
                Faltam <span className="text-yellow-400 font-bold">{(levelInfo.next - (user?.points || 0)).toLocaleString()}</span> pontos para o próximo nível
              </p>
            </div>
          )}
        </div>

        {/* All Levels Overview */}
        <div className="mt-6 bg-black/30 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
          <h3 className="text-lg font-bold text-white mb-4 text-center">🏅 Todos os Níveis</h3>
          <div className="grid grid-cols-1 gap-3">
            {[
              { name: 'INICIANTE', icon: '🌟', points: '0 - 499', color: 'from-green-500 to-green-600' },
              { name: 'BRONZE', icon: '🥉', points: '500 - 1.999', color: 'from-orange-600 to-orange-700' },
              { name: 'PRATA', icon: '🥈', points: '2.000 - 4.999', color: 'from-gray-400 to-gray-500' },
              { name: 'OURO', icon: '🥇', points: '5.000 - 9.999', color: 'from-yellow-500 to-yellow-600' },
              { name: 'PLATINA', icon: '🏆', points: '10.000 - 24.999', color: 'from-gray-300 to-gray-400' },
              { name: 'DIAMANTE', icon: '💎', points: '25.000 - 49.999', color: 'from-cyan-400 to-blue-500' },
              { name: 'LENDÁRIO', icon: '👑', points: '50.000+', color: 'from-yellow-400 to-orange-500' }
            ].map((level, index) => {
              const isCurrentLevel = level.name === levelInfo.name;
              return (
                <div 
                  key={index}
                  className={`flex items-center justify-between p-3 rounded-lg transition-all ${
                    isCurrentLevel 
                      ? 'bg-gradient-to-r from-blue-600/30 to-purple-600/30 border border-blue-400/50 shadow-lg' 
                      : 'bg-gray-800/50'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 rounded-full bg-gradient-to-r ${level.color} flex items-center justify-center shadow-md`}>
                      <span className="text-lg">{level.icon}</span>
                    </div>
                    <div>
                      <p className={`font-bold ${isCurrentLevel ? 'text-blue-400' : 'text-white'}`}>
                        {level.name}
                        {isCurrentLevel && <span className="ml-2 text-xs bg-blue-500 px-2 py-1 rounded-full">ATUAL</span>}
                      </p>
                      <p className="text-gray-400 text-sm">{level.points} pontos</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Level Benefits */}
        <div className="mt-6 bg-gradient-to-r from-purple-600/20 to-pink-600/20 backdrop-blur-sm rounded-xl p-6 border border-purple-600/30">
          <h3 className="text-lg font-bold text-white mb-4 text-center">✨ Benefícios do Nível {levelInfo.name}</h3>
          <div className="grid grid-cols-1 gap-2 text-sm">
            {levelInfo.name === 'INICIANTE' && (
              <>
                <p className="text-green-300">• Acesso básico à plataforma</p>
                <p className="text-green-300">• 1 raspadinha grátis por dia</p>
              </>
            )}
          </div>
          <div className="bg-gray-700 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-yellow-500 to-orange-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${Math.min((user?.points || 0) / 1000 * 100, 100)}%` }}
            ></div>
          </div>
        </div>

        {/* Deposit Requirement Warning */}
        {depositStatus && (
          <div className={`mt-8 backdrop-blur-sm rounded-xl p-6 border ${
            depositStatus.isAtRisk 
              ? 'bg-gradient-to-r from-red-600/20 to-orange-600/20 border-red-600/30' 
              : depositStatus.remainingAmount > 0
              ? 'bg-gradient-to-r from-yellow-600/20 to-orange-600/20 border-yellow-600/30'
              : 'bg-gradient-to-r from-green-600/20 to-emerald-600/20 border-green-600/30'
          }`}>
            <div className="flex items-center mb-4">
              {depositStatus.isAtRisk ? (
                <>
                  <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center mr-3 animate-pulse">
                    <span className="text-white text-lg">⚠️</span>
                  </div>
                  <h3 className="text-lg font-bold text-red-400">ALERTA: Pontos em Risco!</h3>
                </>
              ) : depositStatus.remainingAmount > 0 ? (
                <>
                  <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center mr-3">
                    <span className="text-white text-lg">💰</span>
                  </div>
                  <h3 className="text-lg font-bold text-yellow-400">Meta de Depósito</h3>
                </>
              ) : (
                <>
                  <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center mr-3">
                    <span className="text-white text-lg">✅</span>
                  </div>
                  <h3 className="text-lg font-bold text-green-400">Meta Atingida!</h3>
                </>
              )}
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-gray-300 text-sm">Depositado (30 dias)</p>
                <p className={`font-bold text-xl ${
                  depositStatus.totalDeposited >= 100 ? 'text-green-400' : 'text-yellow-400'
                }`}>
                  R$ {depositStatus.totalDeposited.toFixed(2)}
                </p>
              </div>
              <div>
                <p className="text-gray-300 text-sm">Faltam</p>
                <p className={`font-bold text-xl ${
                  depositStatus.remainingAmount === 0 ? 'text-green-400' : 
                  depositStatus.isAtRisk ? 'text-red-400' : 'text-yellow-400'
                }`}>
                  R$ {depositStatus.remainingAmount.toFixed(2)}
                </p>
              </div>
              <div>
                <p className="text-gray-300 text-sm">Dias restantes</p>
                <p className={`font-bold text-xl ${
                  depositStatus.daysRemaining <= 7 ? 'text-red-400' : 'text-blue-400'
                }`}>
                  {depositStatus.daysRemaining}
                </p>
              </div>
              <div>
                <p className="text-gray-300 text-sm">Meta mínima</p>
                <p className="text-gray-400 font-bold text-xl">R$ 100,00</p>
              </div>
            </div>
            
            {depositStatus.remainingAmount > 0 && (
              <div className={`rounded-lg p-4 ${
                depositStatus.isAtRisk ? 'bg-red-500/20' : 'bg-yellow-500/20'
              }`}>
                <p className={`text-sm font-medium ${
                  depositStatus.isAtRisk ? 'text-red-300' : 'text-yellow-300'
                }`}>
                  {depositStatus.isAtRisk ? (
                    <>
                      🚨 <strong>ATENÇÃO:</strong> Você tem apenas {depositStatus.daysRemaining} dias para depositar 
                      R$ {depositStatus.remainingAmount.toFixed(2)} ou seus {user?.points} pontos serão zerados!
                    </>
                  ) : (
                    <>
                      💡 <strong>Lembrete:</strong> Deposite R$ {depositStatus.remainingAmount.toFixed(2)} nos próximos {depositStatus.daysRemaining} dias 
                      para manter seus pontos seguros.
                    </>
                  )}
                </p>
                <button
                  onClick={() => onNavigate('deposit')}
                  className={`mt-3 w-full font-bold py-3 px-4 rounded-lg transition-colors ${
                    depositStatus.isAtRisk 
                      ? 'bg-red-600 hover:bg-red-700 text-white' 
                      : 'bg-yellow-600 hover:bg-yellow-700 text-white'
                  }`}
                >
                  💰 Fazer Depósito Agora
                </button>
              </div>
            )}
            
            {depositStatus.remainingAmount === 0 && (
              <div className="bg-green-500/20 rounded-lg p-4">
                <p className="text-green-300 text-sm font-medium">
                  🎉 <strong>Parabéns!</strong> Você atingiu a meta de R$ 100 em depósitos nos últimos 30 dias. 
                  Seus pontos estão seguros!
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Photo Options Modal */}
      {showPhotoOptions && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-gray-900 rounded-xl w-full max-w-sm border border-gray-700">
            <div className="p-4 border-b border-gray-700">
              <h3 className="text-lg font-bold text-white text-center">Foto do Perfil</h3>
            </div>
            
            <div className="p-4 space-y-3">
              <button
                onClick={() => fileInputRef.current?.click()}
                className="w-full flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg transition-colors"
              >
                <Camera className="h-5 w-5 mr-2" />
                {user?.photo ? 'Alterar Foto' : 'Adicionar Foto'}
              </button>
              
              {user?.photo && (
                <button
                  onClick={removePhoto}
                  className="w-full flex items-center justify-center bg-red-600 hover:bg-red-700 text-white py-3 px-4 rounded-lg transition-colors"
                >
                  <User className="h-5 w-5 mr-2" />
                  Remover Foto
                </button>
              )}
              
              <button
                onClick={() => setShowPhotoOptions(false)}
                className="w-full bg-gray-700 hover:bg-gray-600 text-white py-3 px-4 rounded-lg transition-colors"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handlePhotoUpload}
        className="hidden"
      />
    </div>
  );
};

export default ProfileScreen;