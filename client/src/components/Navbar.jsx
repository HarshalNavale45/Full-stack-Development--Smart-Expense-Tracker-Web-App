import React, { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { Wallet, LogOut, LayoutDashboard, Database, RefreshCw, Menu, X } from 'lucide-react';
import api from '../services/api';

export default function Navbar({ user, onLogout, onRefreshData }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [seeding, setSeeding] = useState(false);
  const [seedingSuccess, setSeedingSuccess] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSeed = async () => {
    if (seeding) return;
    setSeeding(true);
    try {
      await api.post('/dashboard/seed');
      setSeedingSuccess(true);
      setTimeout(() => setSeedingSuccess(false), 3000);
      if (onRefreshData) onRefreshData();
    } catch (err) {
      alert('Seeding failed: ' + err.message);
    } finally {
      setSeeding(false);
    }
  };

  const isActive = (path) => location.pathname === path;

  return (
    <header class="sticky top-0 z-40 w-full px-4 pt-4 pb-2">
      <nav class="mx-auto max-w-7xl rounded-2xl border border-white/5 bg-[#121824]/60 px-6 py-3.5 shadow-lg backdrop-blur-lg">
        <div class="flex items-center justify-between">
          {/* Brand Logo */}
          <Link to="/" class="flex items-center gap-2 group">
            <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600/20 text-brand-indigo ring-1 ring-violet-500/30 transition-transform group-hover:scale-105">
              <Wallet class="h-5 w-5 text-violet-400 group-hover:rotate-12 transition-transform duration-300" />
            </div>
            <span class="text-xl font-extrabold tracking-tight bg-gradient-to-r from-white via-gray-200 to-violet-400 bg-clip-text text-transparent">
              AuraFinance
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          {user && (
            <div class="hidden md:flex items-center gap-6">
              <Link
                to="/"
                class={`flex items-center gap-1.5 text-sm font-medium transition-colors ${
                  isActive('/') ? 'text-brand-indigo font-semibold' : 'text-gray-400 hover:text-gray-200'
                }`}
              >
                <LayoutDashboard class="h-4 w-4" />
                Dashboard
              </Link>
            </div>
          )}

          {/* Action Buttons */}
          <div class="hidden md:flex items-center gap-4">
            {user ? (
              <>
                {/* Seeder Action Node */}
                <button
                  onClick={handleSeed}
                  disabled={seeding}
                  class={`relative flex items-center gap-1.5 rounded-xl border border-violet-500/30 bg-violet-500/10 px-4 py-2 text-xs font-semibold tracking-wide text-violet-300 transition-all hover:bg-violet-500/20 active:scale-95 disabled:opacity-50`}
                >
                  {seeding ? (
                    <RefreshCw class="h-3.5 w-3.5 animate-spin text-violet-400" />
                  ) : seedingSuccess ? (
                    <Database class="h-3.5 w-3.5 text-green-400 animate-pulse" />
                  ) : (
                    <Database class="h-3.5 w-3.5 text-violet-400" />
                  )}
                  {seeding ? 'Seeding...' : seedingSuccess ? 'Seeded Success!' : 'Seed Demo Data'}
                </button>

                {/* Profile Widget */}
                <div class="h-4 w-[1px] bg-gray-800"></div>
                <div class="flex items-center gap-3">
                  <div class="flex flex-col items-end">
                    <span class="text-xs font-semibold text-gray-200">{user.name}</span>
                    <span class="text-[10px] text-gray-500">{user.email}</span>
                  </div>
                  <button
                    onClick={onLogout}
                    class="flex h-9 w-9 items-center justify-center rounded-xl bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20 active:scale-95 transition-all"
                    title="Log Out Securely"
                  >
                    <LogOut class="h-4 w-4" />
                  </button>
                </div>
              </>
            ) : (
              <div class="flex gap-3">
                <Link
                  to="/login"
                  class="rounded-xl px-4 py-2 text-sm font-semibold text-gray-300 hover:text-white transition-all"
                >
                  Log In
                </Link>
                <Link
                  to="/register"
                  class="rounded-xl bg-violet-600 px-4.5 py-2.5 text-sm font-bold text-white hover:bg-violet-500 active:scale-95 shadow-[0_4px_12px_rgba(139,92,246,0.3)] transition-all"
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Trigger */}
          <div class="md:hidden flex items-center gap-2">
            {user && (
              <button
                onClick={handleSeed}
                disabled={seeding}
                class="flex h-9 w-9 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/10 text-violet-400 hover:bg-violet-500/20"
              >
                <Database class={`h-4 w-4 ${seeding ? 'animate-spin' : ''}`} />
              </button>
            )}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              class="flex h-9 w-9 items-center justify-center rounded-xl bg-gray-800 text-gray-300 hover:text-white"
            >
              {mobileMenuOpen ? <X class="h-5 w-5" /> : <Menu class="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div class="mt-4 md:hidden flex flex-col gap-4 border-t border-gray-800/50 pt-4 animate-fade-in">
            {user ? (
              <>
                <Link
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  class="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-800/30 text-sm font-medium text-gray-200"
                >
                  <LayoutDashboard class="h-4 w-4 text-violet-400" />
                  Dashboard
                </Link>
                <div class="flex items-center justify-between px-3 py-2 rounded-lg bg-gray-800/10">
                  <div class="flex flex-col">
                    <span class="text-xs font-semibold text-gray-200">{user.name}</span>
                    <span class="text-[10px] text-gray-500">{user.email}</span>
                  </div>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onLogout();
                    }}
                    class="flex items-center gap-1.5 rounded-lg bg-red-500/15 px-3.5 py-1.5 text-xs font-semibold text-red-400 border border-red-500/20"
                  >
                    <LogOut class="h-3.5 w-3.5" />
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <div class="flex flex-col gap-2">
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  class="text-center rounded-xl border border-gray-800 py-2.5 text-sm font-semibold text-gray-300 hover:bg-gray-800"
                >
                  Log In
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  class="text-center rounded-xl bg-violet-600 py-2.5 text-sm font-bold text-white hover:bg-violet-500 shadow-[0_4px_12px_rgba(139,92,246,0.3)]"
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>
        )}
      </nav>
    </header>
  );
}
