/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { LayoutDashboard, Briefcase, Store, Users, BarChart2, HelpCircle, LogOut, Bell, Settings, Search, Terminal } from 'lucide-react';
import Dashboard from './Dashboard';
import Marketplace from './Marketplace';
import Armory from './Armory';
import LobbyVeto from './LobbyVeto';

export default function App() {
  const [currentView, setCurrentView] = useState('dashboard');

  const renderView = () => {
    switch (currentView) {
      case 'dashboard': return <Dashboard />;
      case 'marketplace': return <Marketplace />;
      case 'armory': return <Armory />;
      case 'lobbies': return <LobbyVeto />;
      default: return <Dashboard />;
    }
  };

  const navItems = [
    { id: 'dashboard', label: 'DASHBOARD', icon: LayoutDashboard },
    { id: 'inventory', label: 'INVENTORY', icon: Briefcase },
    { id: 'marketplace', label: 'MARKETPLACE', icon: Store },
    { id: 'armory', label: 'ARMORY', icon: Terminal },
    { id: 'lobbies', label: 'LOBBIES', icon: Users },
    { id: 'leaderboard', label: 'LEADERBOARD', icon: BarChart2 },
  ];

  return (
    <div className="min-h-screen bg-background text-on-surface font-body flex selection:bg-primary/30">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-full w-64 z-[60] bg-slate-950/90 backdrop-blur-2xl flex flex-col py-6 shadow-[20px_0_40px_rgba(0,0,0,0.5)] hidden md:flex border-r border-white/5">
        <div className="flex items-center gap-3 px-8 mb-8">
          <div className="w-8 h-8 bg-primary rounded flex items-center justify-center neon-glow-primary">
            <Terminal className="w-5 h-5 text-on-primary" />
          </div>
          <span className="font-headline font-black tracking-tighter text-xl italic uppercase">KINETIC_TERM</span>
        </div>

        <nav className="flex-1 space-y-2 px-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-bold text-xs tracking-widest transition-all ${
                  isActive 
                    ? 'bg-primary/10 text-primary border-l-2 border-primary' 
                    : 'text-slate-400 hover:bg-white/5 hover:text-white border-l-2 border-transparent'
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="space-y-2 pt-6 border-t border-white/5 px-4 mt-auto">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg font-bold text-xs tracking-widest text-slate-400 hover:bg-white/5 hover:text-white transition-all">
            <HelpCircle className="w-4 h-4" /> SUPPORT
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg font-bold text-xs tracking-widest text-error hover:bg-error/10 transition-all">
            <LogOut className="w-4 h-4" /> TERMINATE SESSION
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 md:ml-64 flex flex-col min-h-screen">
        {/* Topbar */}
        <header className="fixed top-0 md:left-64 right-0 h-16 z-50 bg-slate-950/80 backdrop-blur-xl border-b border-white/5 flex justify-between items-center px-8 shadow-[0_0_30px_rgba(79,70,229,0.1)]">
          <div className="flex items-center gap-4 flex-1">
            <div className="relative hidden sm:block w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input 
                type="text" 
                placeholder="SEARCH TERMINAL..." 
                className="w-full bg-surface-container-high/50 border border-white/10 rounded-lg py-1.5 pl-10 pr-4 text-xs font-bold tracking-widest focus:outline-none focus:border-primary/50 transition-colors"
              />
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-4 text-slate-400">
              <button className="hover:text-primary transition-colors relative">
                <Bell className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-error rounded-full"></span>
              </button>
              <button className="hover:text-primary transition-colors">
                <Settings className="w-5 h-5" />
              </button>
            </div>
            <div className="h-6 w-px bg-white/10"></div>
            <div className="flex items-center gap-3 cursor-pointer group">
              <div className="text-right hidden sm:block">
                <span className="block text-xs font-bold uppercase tracking-widest text-white group-hover:text-primary transition-colors">AGENT_007</span>
                <span className="block text-[10px] text-primary font-bold">12,450 KC</span>
              </div>
              <img src="https://i.pravatar.cc/150?u=agent007" alt="Profile" className="w-8 h-8 rounded bg-slate-800 border border-white/10 group-hover:border-primary/50 transition-colors" />
            </div>
          </div>
        </header>

        {/* View Content */}
        <main className="pt-24 pb-12 px-4 sm:px-8 flex-1">
          {renderView()}
        </main>
      </div>
    </div>
  );
}
