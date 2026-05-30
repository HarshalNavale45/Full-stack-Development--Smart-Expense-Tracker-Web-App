import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, LogIn, ArrowRight, Eye, EyeOff } from 'lucide-react';
import api from '../services/api';

export default function Login({ onLoginSuccess }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      return setError('Please fill in all input fields.');
    }
    setError('');
    setLoading(true);
    try {
      const data = await api.post('/auth/login', { email, password });
      onLoginSuccess(data);
      navigate('/');
    } catch (err) {
      setError(err.message || 'Login failed, check credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div class="flex min-h-[80vh] items-center justify-center px-4 py-12">
      <div class="w-full max-w-md rounded-3xl border border-white/5 bg-[#121824]/40 p-8 shadow-2xl backdrop-blur-xl animate-slide-up">
        {/* Header Branding */}
        <div class="mb-8 text-center">
          <div class="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-600/10 text-brand-indigo ring-1 ring-violet-500/20 mb-3">
            <LogIn class="h-6 w-6 text-violet-400" />
          </div>
          <h2 class="text-2xl font-extrabold tracking-tight text-white">Welcome Back</h2>
          <p class="mt-1.5 text-sm text-gray-400">Log in to your secure AuraFinance account</p>
        </div>

        {/* Dynamic Alert Banner */}
        {error && (
          <div class="mb-6 rounded-xl border border-red-500/25 bg-red-500/10 p-3.5 text-sm text-red-400 animate-fade-in flex items-center gap-2">
            <span class="h-1.5 w-1.5 rounded-full bg-red-400"></span>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} class="space-y-5">
          {/* Email input field */}
          <div class="space-y-1.5">
            <label class="text-xs font-semibold text-gray-400 uppercase tracking-wider">Email Address</label>
            <div class="relative">
              <div class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-gray-500">
                <Mail class="h-4.5 w-4.5" />
              </div>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your.name@domain.com"
                class="glass-input w-full rounded-2xl py-3 pl-11 pr-4 text-sm transition-all focus:ring-2 focus:ring-violet-500/50"
                required
              />
            </div>
          </div>

          {/* Password Input field */}
          <div class="space-y-1.5">
            <div class="flex items-center justify-between">
              <label class="text-xs font-semibold text-gray-400 uppercase tracking-wider">Password</label>
            </div>
            <div class="relative">
              <div class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-gray-500">
                <Lock class="h-4.5 w-4.5" />
              </div>
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                class="glass-input w-full rounded-2xl py-3 pl-11 pr-11 text-sm transition-all focus:ring-2 focus:ring-violet-500/50"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                class="absolute inset-y-0 right-0 flex items-center pr-3.5 text-gray-500 hover:text-gray-300"
              >
                {showPassword ? <EyeOff class="h-4.5 w-4.5" /> : <Eye class="h-4.5 w-4.5" />}
              </button>
            </div>
          </div>

          {/* Submit Action Button */}
          <button
            type="submit"
            disabled={loading}
            class="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 py-3.5 text-sm font-bold text-white hover:from-violet-500 hover:to-indigo-500 active:scale-[0.98] transition-all disabled:opacity-50 disabled:pointer-events-none shadow-[0_4px_20px_rgba(99,102,241,0.25)] hover:shadow-[0_4px_25px_rgba(99,102,241,0.4)]"
          >
            {loading ? (
              <span class="flex h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent"></span>
            ) : (
              <>
                Continue Securely
                <ArrowRight class="h-4.5 w-4.5" />
              </>
            )}
          </button>
        </form>

        {/* Footer Redirect link */}
        <div class="mt-8 text-center text-sm text-gray-400">
          New to AuraFinance?{' '}
          <Link to="/register" class="font-semibold text-violet-400 hover:text-violet-300 underline underline-offset-4">
            Create an account
          </Link>
        </div>
      </div>
    </div>
  );
}
