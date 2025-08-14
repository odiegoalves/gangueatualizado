import React, { useState } from 'react';
import { ArrowLeft, CreditCard, Gift, Star, Zap } from 'lucide-react';
import { Screen } from '../MainApp';
import { useAuth } from '../../contexts/AuthContext';

interface DepositScreenProps {
  onNavigate: (screen: Screen) => void;
}

const DepositScreen: React.FC<DepositScreenProps> = ({ onNavigate }) => {
  const { user, addPendingDeposit } = useAuth();
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState('');
  const [showDepositPopup, setShowDepositPopup] = useState(false);
  const [depositCode, setDepositCode] = useState('');
  const [showVerificationStep, setShowVerificationStep] = useState(false);

  const predefinedAmounts = [
    { value: 10, bonus: 10, popular: false },
    { value: 20, bonus: 30, popular: false },
    { value: 50, bonus: 75, popular: true },
    { value: 100, bonus: 200, popular: false },
    { value: 200, bonus: 500, popular: false },
    { value: 500, bonus: 1500, popular: false },
    { value: 1000, bonus: 3500, popular: false },
    { value: 2000, bonus: 8000, popular: false }
  ];

  const handleAmountSelect = (amount: number) => {
    setSelectedAmount(amount);
    setCustomAmount('');
  };

  const handleCustomAmountChange = (value: string) => {
    setCustomAmount(value);
    setSelectedAmount(null);
  };

  const getSelectedAmount = () => {
    return selectedAmount || parseFloat(customAmount) || 0;
  };

  const getBonusPoints = (amount: number) => {
    if (amount >= 2000) return Math.floor(amount * 4);
    if (amount >= 1000) return Math.floor(amount * 3.5);
    if (amount >= 500) return Math.floor(amount * 3);
    if (amount >= 200) return Math.floor(amount * 2.5);
    if (amount >= 100) return Math.floor(amount * 2);
    if (amount >= 50) return Math.floor(amount * 1.5);
    if (amount >= 20) return Math.floor(amount * 1.5);
    if (amount >= 10) return Math.floor(amount * 1);
    return 0;
  };

  const handleDeposit = () => {
    const amount = getSelectedAmount();
    if (!amount || amount < 10 || !user) {
      return;
    }

    // Mostrar popup de depósito
    setShowDepositPopup(true);
  };

  const handleConfirmDeposit = () => {
    const amount = getSelectedAmount();
    const bonus = getBonusPoints(amount);
    
    // Gerar código único do depósito
    const code = `DEP${Date.now().toString().slice(-6)}${Math.floor(Math.random() * 100)}`;
    setDepositCode(code);
    
    // Adicionar depósito pendente (não credita pontos ainda)
    if (user) {
      addPendingDeposit(amount, bonus);
    }
    
    // Fechar popup e mostrar próximo passo
    setShowDepositPopup(false);
    setShowVerificationStep(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-green-900 to-blue-900">
      {/* Header */}
      <div className="bg-black/20 backdrop-blur-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center text-white hover:text-green-400 transition-colors"
          >
            <ArrowLeft className="h-6 w-6 mr-2" />
            <span>Voltar</span>
          </button>
          <div className="flex items-center bg-yellow-600/20 backdrop-blur-sm rounded-lg px-3 py-2">
            <Star className="h-5 w-5 text-yellow-400 mr-2" />
            <span className="text-yellow-400 font-bold">{user?.points}</span>
          </div>
        </div>

        <div className="text-center">
          <div className="flex items-center justify-center mb-2">
            <CreditCard className="h-8 w-8 text-green-400 mr-2" />
            <h1 className="text-3xl font-bold text-white">Depositar</h1>
          </div>
          <p className="text-green-200">Faça seu depósito e ganhe pontos de bônus!</p>
        </div>
      </div>

      {/* Deposit Popup */}
      {showDepositPopup && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-gray-900 rounded-xl w-full max-w-4xl max-h-[90vh] overflow-hidden border border-gray-700">
            {/* Popup Header */}
            <div className="bg-gradient-to-r from-green-600 to-emerald-600 p-4 text-center">
              <h3 className="text-xl font-bold text-white">💰 Fazer Depósito na BravoBet</h3>
              <p className="text-green-100 text-sm">
                Valor: R$ {getSelectedAmount().toFixed(2)} | Bônus: +{getBonusPoints(getSelectedAmount())} pontos
              </p>
            </div>
            
            {/* Iframe Container */}
            <div className="relative" style={{ height: '70vh' }}>
              <iframe
                src="https://affiliates.bravo.bet.br/links/slots/all?accounts=%2A&register=%2A&btag=1866502_l368720"
                className="w-full h-full border-0"
                title="BravoBet Deposit"
                sandbox="allow-same-origin allow-scripts allow-forms allow-popups allow-top-navigation"
              />
            </div>
            
            {/* Popup Footer */}
            <div className="bg-gray-800 p-4 flex justify-between items-center">
              <div className="text-left">
                <p className="text-white font-bold">Após fazer o depósito:</p>
                <p className="text-gray-300 text-sm">Clique em "Confirmar" para receber seus pontos</p>
              </div>
              <div className="flex space-x-3">
                <button
                  onClick={() => setShowDepositPopup(false)}
                  className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-2 rounded-lg transition-colors"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleConfirmDeposit}
                  className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-6 py-2 rounded-lg transition-colors"
                >
                  ✅ Confirmar Depósito
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Verification Step */}
      {showVerificationStep && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-gray-900 rounded-xl w-full max-w-md border border-gray-700">
            <div className="bg-gradient-to-r from-yellow-600 to-orange-600 p-4 text-center">
              <h3 className="text-xl font-bold text-white">⏳ Verificação de Depósito</h3>
            </div>
            
            <div className="p-6 text-center">
              <div className="text-6xl mb-4">📋</div>
              <h4 className="text-lg font-bold text-white mb-4">Depósito Registrado!</h4>
              
              <div className="bg-gray-800 rounded-lg p-4 mb-4">
                <p className="text-gray-300 text-sm mb-2">Código do Depósito:</p>
                <p className="text-yellow-400 font-bold text-lg">{depositCode}</p>
              </div>
              
              <div className="bg-blue-600/20 rounded-lg p-4 mb-4 border border-blue-600/30">
                <p className="text-blue-200 text-sm">
                  <strong>Valor:</strong> R$ {getSelectedAmount().toFixed(2)}<br/>
                  <strong>Bônus:</strong> +{getBonusPoints(getSelectedAmount())} pontos<br/>
                  <strong>Status:</strong> <span className="text-yellow-400">Pendente</span>
                </p>
              </div>
              
              <div className="bg-yellow-600/20 rounded-lg p-4 mb-6 border border-yellow-600/30">
                <p className="text-yellow-200 text-sm">
                  ⚠️ <strong>Importante:</strong> Seu depósito será verificado pela nossa equipe. 
                  Os pontos serão creditados automaticamente após a confirmação do pagamento.
                </p>
              </div>
              
              <div className="space-y-3">
                <button
                  onClick={() => onNavigate('history')}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg transition-colors"
                >
                  📊 Ver Histórico de Depósitos
                </button>
                
                <button
                  onClick={() => {
                    setShowVerificationStep(false);
                    setSelectedAmount(null);
                    setCustomAmount('');
                    setDepositCode('');
                  }}
                  className="w-full bg-gray-600 hover:bg-gray-700 text-white py-3 px-4 rounded-lg transition-colors"
                >
                  ✅ Entendi
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="p-6 space-y-6">
        {/* Amount Selection */}
        <div className="bg-black/30 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
          <h3 className="text-xl font-bold text-white mb-4">💰 Escolha o Valor</h3>
          
          <div className="grid grid-cols-2 gap-3 mb-4">
            {predefinedAmounts.map((amount) => (
              <button
                key={amount.value}
                onClick={() => handleAmountSelect(amount.value)}
                className={`relative p-4 rounded-lg border-2 transition-all ${
                  selectedAmount === amount.value
                    ? 'border-green-400 bg-green-600/20'
                    : 'border-gray-600 bg-gray-800/50 hover:border-gray-500'
                }`}
              >
                {amount.popular && (
                  <div className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                    POPULAR
                  </div>
                )}
                <div className="text-center">
                  <p className="text-white font-bold text-lg">R$ {amount.value}</p>
                  <p className="text-green-400 text-sm">+{amount.bonus} pontos</p>
                  <p className="text-gray-400 text-xs">
                    {Math.round((amount.bonus / amount.value) * 100)}% bônus
                  </p>
                </div>
              </button>
            ))}
          </div>

          <div className="border-t border-gray-600 pt-4">
            <label className="block text-white font-medium mb-2">Valor Personalizado</label>
            <input
              type="number"
              value={customAmount}
              onChange={(e) => handleCustomAmountChange(e.target.value)}
              placeholder="Mínimo R$ 10"
              min="10"
              className="w-full px-4 py-3 bg-gray-800 text-white rounded-lg border border-gray-600 focus:border-green-500 focus:ring-2 focus:ring-green-500 focus:outline-none"
            />
            {customAmount && parseFloat(customAmount) >= 10 && (
              <p className="text-green-400 text-sm mt-2">
                Você ganhará +{getBonusPoints(parseFloat(customAmount))} pontos de bônus!
              </p>
            )}
          </div>
        </div>

        {/* Deposit Summary */}
        {(selectedAmount || (customAmount && parseFloat(customAmount) >= 10)) && (
          <div className="bg-gradient-to-r from-green-600/20 to-emerald-600/20 backdrop-blur-sm rounded-xl p-6 border border-green-600/30">
            <h3 className="text-lg font-bold text-white mb-4">📋 Resumo do Depósito</h3>
            
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-300">Valor do depósito:</span>
                <span className="text-white font-bold">R$ {getSelectedAmount().toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-300">Pontos de bônus:</span>
                <span className="text-green-400 font-bold">+{getBonusPoints(getSelectedAmount())}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-300">Status:</span>
                <span className="text-yellow-400 font-bold">Pendente verificação</span>
              </div>
            </div>
          </div>
        )}

        {/* Deposit Button */}
        <button
          onClick={handleDeposit}
          disabled={(!selectedAmount && (!customAmount || parseFloat(customAmount) < 10))}
          className={`w-full py-4 rounded-xl font-bold text-lg transition-all ${
            (!selectedAmount && (!customAmount || parseFloat(customAmount) < 10))
              ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
              : 'bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white transform hover:scale-105'
          }`}
        >
          <div className="flex items-center justify-center">
            <Zap className="h-6 w-6 mr-2" />
            Depositar na BravoBet
          </div>
        </button>

        {/* Info Cards */}
        <div className="grid gap-4">
          <div className="bg-blue-600/20 backdrop-blur-sm rounded-xl p-4 border border-blue-600/30">
            <div className="flex items-center mb-2">
              <Gift className="h-5 w-5 text-blue-400 mr-2" />
              <h4 className="text-white font-bold">Sistema de Verificação</h4>
            </div>
            <p className="text-blue-200 text-sm">
              Todos os depósitos são verificados pela nossa equipe antes de creditar os pontos. 
              Isso garante segurança e evita fraudes no sistema.
            </p>
          </div>

          <div className="bg-green-600/20 backdrop-blur-sm rounded-xl p-4 border border-green-600/30">
            <div className="flex items-center mb-2">
              <CreditCard className="h-5 w-5 text-green-400 mr-2" />
              <h4 className="text-white font-bold">Depósito Seguro</h4>
            </div>
            <p className="text-green-200 text-sm">
              Todos os depósitos são processados pela BravoBet, uma plataforma licenciada e segura. 
              Clique no botão para ser redirecionado e fazer seu depósito.
            </p>
          </div>

          <div className="bg-yellow-600/20 backdrop-blur-sm rounded-xl p-4 border border-yellow-600/30">
            <div className="flex items-center mb-2">
              <Star className="h-5 w-5 text-yellow-400 mr-2" />
              <h4 className="text-white font-bold">Como Funciona</h4>
            </div>
            <div className="text-yellow-200 text-sm space-y-1">
              <p>1. Escolha o valor do depósito</p>
              <p>2. Clique em "Depositar na BravoBet"</p>
              <p>3. Faça o depósito no site da BravoBet</p>
              <p>4. Confirme o depósito para gerar código</p>
              <p>5. Aguarde verificação da equipe</p>
              <p>6. Receba seus pontos automaticamente</p>
            </div>
          </div>
        </div>

        {/* Deposit Rule - Last Item */}
        <div className="bg-red-600/20 backdrop-blur-sm rounded-xl p-4 border border-red-600/30">
          <div className="flex items-center mb-2">
            <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center mr-2">
              <span className="text-white text-sm">⚠️</span>
            </div>
            <h4 className="text-white font-bold">REGRA OBRIGATÓRIA</h4>
          </div>
          <p className="text-red-200 text-sm">
            Para manter seus pontos, você precisa fazer uma movimentação de no mínimo R$ 100,00 a cada 30 dias. Caso não atinja essa meta, todos os seus pontos serão zerados automaticamente. Esta regra garante que apenas jogadores ativos mantenham seus benefícios.
          </p>
        </div>
      </div>
    </div>
  );
};

export default DepositScreen;