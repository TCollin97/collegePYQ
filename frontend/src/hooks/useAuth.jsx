import { useState, useEffect, useCallback, createContext, useContext } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });

  const [loading, setLoading] = useState(true);

  const fetchUser = useCallback(async () => {
    try {
      const res = await authAPI.getMe();
      setUser(res.data);
      localStorage.setItem('user', JSON.stringify(res.data));
    } catch {
      logout();
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) fetchUser();
    else setLoading(false);
  }, [fetchUser]);

  const login = async (credentials) => {
    const res = await authAPI.login(credentials);

    localStorage.setItem('token', res.data.token);
    localStorage.setItem('user', JSON.stringify(res.data));

    setUser(res.data);
    return res.data;
  };

  const register = async (data) => {
    const res = await authAPI.register(data);

    localStorage.setItem('token', res.data.token);
    localStorage.setItem('user', JSON.stringify(res.data));

    setUser(res.data);
    return res.data;
  };

  const logout = () => {
    localStorage.clear();
    setUser(null);
    window.location.href = '/login';
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
