import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
  id: string;
  username: string;
  email: string;
  points: number;
  totalDeposits: number;
  rank: number;
  dailyScratched: boolean;
  lastScratched?: string;
  photo?: string;
  registeredAt: string;
  lastLogin: string;
  lastDepositCheck: string;
  depositsSince30Days: number;
}

interface Deposit {
  id: string;
  userId: string;
  amount: number;
  bonus: number;
  date: string;
  status: 'pending' | 'confirmed' | 'rejected';
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  login: (username: string, password: string) => Promise<boolean>;
  register: (username: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
  updateUserPoints: (points: number) => void;
  addPendingDeposit: (amount: number, bonus: number) => void;
  updateUserPhoto: (photo: string | null) => void;
  claimDailyBonus: () => boolean;
  checkDepositRequirement: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing session
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      try {
        const userData = JSON.parse(savedUser);
        setUser(userData);
        setIsAuthenticated(true);
        
        // Check deposit requirement on login
        setTimeout(() => {
          checkDepositRequirement();
        }, 1000);
      } catch (error) {
        console.error('Error parsing saved user:', error);
        localStorage.removeItem('currentUser');
      }
    }
    setLoading(false);

    // Listen for user updates
    const handleUserUpdate = (event: CustomEvent) => {
      const updatedUser = event.detail;
      if (user && updatedUser.id === user.id) {
        setUser(updatedUser);
        localStorage.setItem('currentUser', JSON.stringify(updatedUser));
      }
    };

    window.addEventListener('userUpdated', handleUserUpdate as EventListener);
    return () => {
      window.removeEventListener('userUpdated', handleUserUpdate as EventListener);
    };
  }, [user]);

  const login = async (username: string, password: string): Promise<boolean> => {
    try {
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const foundUser = users.find((u: any) => 
        (u.username === username || u.email === username) && u.password === password
      );
      
      if (foundUser) {
        const userData: User = {
          ...foundUser,
          lastLogin: new Date().toISOString()
        };
        
        // Update last login in storage
        const updatedUsers = users.map((u: any) => 
          u.id === foundUser.id ? userData : u
        );
        localStorage.setItem('users', JSON.stringify(updatedUsers));
        
        setUser(userData);
        setIsAuthenticated(true);
        localStorage.setItem('currentUser', JSON.stringify(userData));
        
        return true;
      }
      
      return false;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    }
  };

  const register = async (username: string, email: string, password: string): Promise<boolean> => {
    try {
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      
      // Check if user already exists
      if (users.some((u: any) => u.email === email || u.username === username)) {
        return false;
      }
      
      const newUser: User = {
        id: Date.now().toString(),
        username,
        email,
        points: 100, // Welcome bonus
        totalDeposits: 0,
        rank: users.length + 1,
        dailyScratched: false,
        registeredAt: new Date().toISOString(),
        lastLogin: new Date().toISOString(),
        lastDepositCheck: new Date().toISOString(),
        depositsSince30Days: 0
      };
      
      users.push({ ...newUser, password });
      localStorage.setItem('users', JSON.stringify(users));
      
      setUser(newUser);
      setIsAuthenticated(true);
      localStorage.setItem('currentUser', JSON.stringify(newUser));
      
      return true;
    } catch (error) {
      console.error('Register error:', error);
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('currentUser');
  };

  const updateUser = (updates: Partial<User>) => {
    if (!user) return;
    
    const updatedUser = { ...user, ...updates };
    setUser(updatedUser);
    localStorage.setItem('currentUser', JSON.stringify(updatedUser));
    
    // Update in users array
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const updatedUsers = users.map((u: any) => 
      u.id === user.id ? { ...u, ...updates } : u
    );
    localStorage.setItem('users', JSON.stringify(updatedUsers));

    // Dispatch event for real-time updates
    window.dispatchEvent(new CustomEvent('userUpdated', { 
      detail: updatedUser 
    }));
  };

  const updateUserPoints = (points: number) => {
    if (!user) return;
    updateUser({ points });
  };

  const addPendingDeposit = (amount: number, bonus: number) => {
    if (!user) return;
    
    const deposit: Deposit = {
      id: Date.now().toString(),
      userId: user.id,
      amount,
      bonus,
      date: new Date().toISOString(),
      status: 'pending'
    };
    
    const pendingDeposits = JSON.parse(localStorage.getItem('pendingDeposits') || '[]');
    pendingDeposits.push(deposit);
    localStorage.setItem('pendingDeposits', JSON.stringify(pendingDeposits));
  };

  const updateUserPhoto = (photo: string | null) => {
    if (!user) return;
    updateUser({ photo: photo || undefined });
  };

  const claimDailyBonus = (): boolean => {
    if (!user) return false;
    
    const today = new Date().toDateString();
    const lastScratched = user.lastScratched ? new Date(user.lastScratched).toDateString() : '';
    
    if (lastScratched === today) {
      return false; // Already claimed today
    }
    
    const bonusPoints = 100;
    updateUser({
      points: user.points + bonusPoints,
      dailyScratched: true,
      lastScratched: new Date().toISOString()
    });
    
    return true;
  };

  const checkDepositRequirement = () => {
    if (!user) return;
    
    const now = new Date();
    const lastCheck = new Date(user.lastDepositCheck || user.registeredAt);
    const daysSinceLastCheck = Math.floor((now.getTime() - lastCheck.getTime()) / (1000 * 60 * 60 * 24));
    
    // Se passou 30 dias desde a última verificação
    if (daysSinceLastCheck >= 30) {
      // Calcular depósitos dos últimos 30 dias
      const thirtyDaysAgo = new Date(now.getTime() - (30 * 24 * 60 * 60 * 1000));
      
      // Buscar depósitos confirmados dos últimos 30 dias
      const deposits = JSON.parse(localStorage.getItem('deposits') || '[]');
      const recentDeposits = deposits.filter((deposit: any) => 
        deposit.userId === user.id && 
        deposit.status === 'confirmed' &&
        new Date(deposit.confirmedAt || deposit.date) >= thirtyDaysAgo
      );
      
      const totalDepositsLast30Days = recentDeposits.reduce((sum: number, deposit: any) => sum + deposit.amount, 0);
      
      // Se não atingiu R$100 em 30 dias, zerar pontos
      if (totalDepositsLast30Days < 100) {
        const updatedUser = {
          ...user,
          points: 0,
          lastDepositCheck: now.toISOString(),
          depositsSince30Days: totalDepositsLast30Days
        };
        
        setUser(updatedUser);
        localStorage.setItem('currentUser', JSON.stringify(updatedUser));
        
        // Atualizar no array de usuários
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const updatedUsers = users.map((u: any) => 
          u.id === user.id ? { ...u, points: 0, lastDepositCheck: now.toISOString(), depositsSince30Days: totalDepositsLast30Days } : u
        );
        localStorage.setItem('users', JSON.stringify(updatedUsers));
        
        // Mostrar alerta
        alert(`⚠️ ATENÇÃO!\n\nSeus pontos foram zerados porque você não atingiu o mínimo de R$100 em depósitos nos últimos 30 dias.\n\nTotal depositado: R$${totalDepositsLast30Days.toFixed(2)}\nMínimo necessário: R$100,00\n\nFaça depósitos para continuar acumulando pontos!`);
      } else {
        // Atualizar apenas a data da última verificação
        const updatedUser = {
          ...user,
          lastDepositCheck: now.toISOString(),
          depositsSince30Days: totalDepositsLast30Days
        };
        
        setUser(updatedUser);
        localStorage.setItem('currentUser', JSON.stringify(updatedUser));
        
        // Atualizar no array de usuários
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const updatedUsers = users.map((u: any) => 
          u.id === user.id ? { ...u, lastDepositCheck: now.toISOString(), depositsSince30Days: totalDepositsLast30Days } : u
        );
        localStorage.setItem('users', JSON.stringify(updatedUsers));
      }
    }
  };

  const value: AuthContextType = {
    user,
    isAuthenticated,
    loading,
    login,
    register,
    logout,
    updateUser,
    updateUserPoints,
    addPendingDeposit,
    updateUserPhoto,
    claimDailyBonus,
    checkDepositRequirement
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};