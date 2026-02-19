import React, { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Lock, User } from 'lucide-react';

const AUTH_TOKEN_KEY = 'auth_token';
const LOGIN_USER = 'admin';
const LOGIN_PASS = 'admin123';

export const getAuthToken = () => localStorage.getItem(AUTH_TOKEN_KEY);
export const setAuthToken = (token) => localStorage.setItem(AUTH_TOKEN_KEY, token);
export const clearAuthToken = () => localStorage.removeItem(AUTH_TOKEN_KEY);

const Login = () => {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  if (getAuthToken()) {
    return <Navigate to="/" replace />;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (login.trim() === LOGIN_USER && password === LOGIN_PASS) {
      setAuthToken('logged_in_' + Date.now());
      toast.success('Kirish muvaffaqiyatli');
      navigate('/', { replace: true });
    } else {
      toast.error('Login parol xato');
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-[#F4F7FE] dark:bg-gray-900 p-4">
      <div className="w-full max-w-sm rounded-2xl bg-white dark:bg-gray-800 p-6 shadow-[0_4px_20px_rgba(0,0,0,0.08)] dark:shadow-none border border-gray-100 dark:border-gray-700">
        <h1 className="text-xl font-bold text-[#323C59] dark:text-white text-center mb-6">
          Tizimga kirish
        </h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#323C59] dark:text-gray-300 mb-1.5">
              Login
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8A92A6] dark:text-gray-400" />
              <input
                type="text"
                value={login}
                onChange={(e) => setLogin(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-[#323C59] dark:text-white placeholder-[#8A92A6] dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#5e72e4] focus:border-transparent"
                placeholder="Loginni kiriting"
                autoComplete="username"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-[#323C59] dark:text-gray-300 mb-1.5">
              Parol
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8A92A6] dark:text-gray-400" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-[#323C59] dark:text-white placeholder-[#8A92A6] dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#5e72e4] focus:border-transparent"
                placeholder="Parolni kiriting"
                autoComplete="current-password"
              />
            </div>
          </div>
          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-[#5e72e4] text-white font-medium hover:opacity-90 transition-opacity focus:outline-none focus:ring-2 focus:ring-[#5e72e4] focus:ring-offset-2"
          >
            Kirish
          </button>
        </form>
      </div>
    </main>
  );
};

export default Login;
