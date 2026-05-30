import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, Mail, Lock, UserPlus, ArrowRight, Eye, EyeOff } from 'lucide-react';
import api from '../services/api';

export default function Register({ onLoginSuccess }) {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !password || !confirmPassword) {
      return setError('Please fill in all inputs.');
    }
    if (password !== confirmPassword) {
      return setError('Passwords do not match.');
    }
    if (password.length < 6) {
      return setError('Password must be at least 6 characters.');
    }

    setError('');
    setLoading(true);
    try {
      const data = await api.post('/auth/register', { name, email, password });
      onLoginSuccess(data);
      navigate('/');
    } catch (err) {
      setError(err.message || 'Registration failed.');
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
            <UserPlus class="h-6 w-6 text-violet-400" />
          </div>
          <h2 class="text-2xl font-extrabold tracking-tight text-white">Create Account</h2>
          <p class="mt-1.5 text-sm text-gray-400">Join AuraFinance and control your budgets</p>
        </div>

        {/* Dynamic Alert Banner */}
        {error && (
          <div class="mb-6 rounded-xl border border-red-500/25 bg-red-500/10 p-3.5 text-sm text-red-400 animate-fade-in flex items-center gap-2">
            <span class="h-1.5 w-1.5 rounded-full bg-red-400"></span>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} class="space-y-4">
          {/* Full Name input */}
          <div class="space-y-1.5">
            <label class="text-xs font-semibold text-gray-400 uppercase tracking-wider">Full Name</label>
            <div class="relative">
              <div class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-gray-500">
                <User class="h-4.5 w-4.5" />
              </div>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jane Doe"
                class="glass-input w-full rounded-2xl py-2.5 pl-11 pr-4 text-sm transition-all focus:ring-2 focus:ring-violet-500/50"
                required
              />
            </div>
          </div>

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
                class="glass-input w-full rounded-2xl py-2.5 pl-11 pr-4 text-sm transition-all focus:ring-2 focus:ring-violet-500/50"
                required
              />
            </div>
          </div>

          {/* Password Input field */}
          <div class="space-y-1.5">
            <label class="text-xs font-semibold text-gray-400 uppercase tracking-wider">Password</label>
            <div class="relative">
              <div class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-gray-500">
                <Lock class="h-4.5 w-4.5" />
              </div>
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Min. 6 characters"
                class="glass-input w-full rounded-2xl py-2.5 pl-11 pr-11 text-sm transition-all focus:ring-2 focus:ring-violet-500/50"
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

          {/* Password Confirmation */}
          <div class="space-y-1.5">
            <label class="text-xs font-semibold text-gray-400 uppercase tracking-wider">Confirm Password</label>
            <div class="relative">
              <div class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-gray-500">
                <Lock class="h-4.5 w-4.5" />
              </div>
              <input
                type={showPassword ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter password"
                class="glass-input w-full rounded-2xl py-2.5 pl-11 pr-4 text-sm transition-all focus:ring-2 focus:ring-violet-500/50"
                required
              />
            </div>
          </div>

          {/* Submit Action Button */}
          <button
            type="submit"
            disabled={loading}
            class="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 py-3.5 text-sm font-bold text-white hover:from-violet-500 hover:to-indigo-500 active:scale-[0.98] transition-all disabled:opacity-50 disabled:pointer-events-none shadow-[0_4px_20px_rgba(99,102,241,0.25)] hover:shadow-[0_4px_25px_rgba(99,102,241,0.4)] pt-3.5"
          >
            {loading ? (
              <span class="flex h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent"></span>
            ) : (
              <>
                Create Account
                <ArrowRight class="h-4.5 w-4.5" />
              </>
            )}
          </button>
        </form>

        {/* Footer Redirect link */}
        <div class="mt-8 text-center text-sm text-gray-400">
          Already have an account?{' '}
          <Link to="/login" class="font-semibold text-violet-400 hover:text-violet-300 underline underline-offset-4">
            Log In
          </Link>
        </div>
      </div>
    </div>
  );
}
