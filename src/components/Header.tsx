/**
 * VolumnBook — Desktop Window Titlebar & Header
 * Native Windows desktop styling with controls, system clock, and status indicators.
 */

import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  Minus,
  Square,
  X,
  Menu,
  Moon,
  Sun,
  Database,
  WifiOff,
  PlusCircle,
  Search,
} from 'lucide-react';
import { formatFullDateTime } from '../lib/dateUtils';
import { NavigationModule } from '../types';

interface HeaderProps {
  currentModule: NavigationModule;
  onNavigate: (module: NavigationModule) => void;
  sidebarCollapsed: boolean;
  onToggleSidebar: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  totalRecordsCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  currentModule,
  onNavigate,
  sidebarCollapsed,
  onToggleSidebar,
  theme,
  onToggleTheme,
  totalRecordsCount,
}) => {
  const [currentDateTime, setCurrentDateTime] = useState<string>(formatFullDateTime(new Date()));
  const [isMaximized, setIsMaximized] = useState<boolean>(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentDateTime(formatFullDateTime(new Date()));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleMinimize = () => {
    // In Electron, ipcRenderer would minimize window
    console.log('Window minimize requested');
  };

  const handleMaximize = () => {
    setIsMaximized(!isMaximized);
    console.log('Window maximize requested');
  };

  const handleClose = () => {
    console.log('Window close requested');
  };

  return (
    <header className="bg-white dark:bg-[#111d18] text-slate-800 dark:text-slate-100 border-b border-[#dce6e0] dark:border-[#1f332a] select-none flex-shrink-0 z-30 shadow-[0_1px_6px_rgba(0,70,48,0.05)]">
      {/* Top Institutional Portal Accent Strip */}
      <div className="flex items-center justify-between px-4 py-1.5 text-xs bg-[#006a4e] dark:bg-[#064e3b] text-white">
        <div className="flex items-center gap-2">
          <BookOpen className="w-3.5 h-3.5 text-emerald-200" />
          <span className="font-semibold tracking-wide text-white">
            VolumnBook — Case & Judgement Volume Management System
          </span>
          <span className="text-[10px] text-emerald-100 px-1.5 py-0.2 bg-white/15 rounded font-mono">
            v1.0.0
          </span>
        </div>

        {/* Window Controls */}
        <div className="flex items-center">
          <button
            onClick={handleMinimize}
            title="Minimize"
            className="px-2.5 py-1 hover:bg-white/15 text-emerald-100 hover:text-white rounded transition-colors"
          >
            <Minus className="w-3 h-3" />
          </button>
          <button
            onClick={handleMaximize}
            title={isMaximized ? 'Restore Down' : 'Maximize'}
            className="px-2.5 py-1 hover:bg-white/15 text-emerald-100 hover:text-white rounded transition-colors"
          >
            <Square className="w-2.5 h-2.5" />
          </button>
          <button
            onClick={handleClose}
            title="Close"
            className="px-2.5 py-1 hover:bg-[#dc2626] text-emerald-100 hover:text-white rounded transition-colors"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Main Portal Navigation Toolbar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-white dark:bg-[#111d18]">
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleSidebar}
            title={sidebarCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
            className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:text-[#006a4e] dark:hover:text-emerald-300 hover:bg-[#e8f5ef] dark:hover:bg-[#172b23] transition-colors cursor-pointer"
          >
            <Menu className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[#006a4e] text-white flex items-center justify-center shadow-xs shrink-0">
              <BookOpen className="w-4 h-4" />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-base font-bold text-[#006a4e] dark:text-emerald-400 tracking-tight whitespace-nowrap">
                VolumnBook
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 hidden sm:inline whitespace-nowrap">
                | Official Legal Registry
              </span>
            </div>
          </div>

          {/* Quick Action Buttons */}
          <div className="hidden md:flex items-center gap-2 ml-4 pl-4 border-l border-[#dce6e0] dark:border-[#1f332a]">
            <button
              onClick={() => onNavigate('new-entry')}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap cursor-pointer ${
                currentModule === 'new-entry'
                  ? 'bg-[#006a4e] text-white shadow-xs'
                  : 'bg-[#e8f5ef] dark:bg-[#172b23] text-[#006a4e] dark:text-emerald-300 hover:bg-[#d5ece1] dark:hover:bg-[#1e382e]'
              }`}
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>New Entry</span>
              <kbd className={`text-[10px] font-mono ml-1 ${currentModule === 'new-entry' ? 'text-emerald-100' : 'text-[#006a4e]/70 dark:text-emerald-400/70'}`}>Ctrl+N</kbd>
            </button>

            <button
              onClick={() => onNavigate('search')}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap cursor-pointer ${
                currentModule === 'search'
                  ? 'bg-[#006a4e] text-white shadow-xs'
                  : 'bg-slate-100 dark:bg-[#172b23] text-slate-700 dark:text-slate-200 hover:bg-[#e8f5ef] hover:text-[#006a4e] dark:hover:bg-[#1e382e]'
              }`}
            >
              <Search className="w-3.5 h-3.5" />
              <span>Search</span>
              <kbd className={`text-[10px] font-mono ml-1 ${currentModule === 'search' ? 'text-emerald-100' : 'text-slate-400'}`}>Ctrl+F</kbd>
            </button>
          </div>
        </div>

        {/* Right Metadata & Controls */}
        <div className="flex items-center gap-4 text-xs">
          <div className="hidden lg:flex items-center gap-2 text-slate-600 dark:text-slate-300">
            <Database className="w-3.5 h-3.5 text-[#006a4e] dark:text-emerald-400" />
            <span className="text-[11px] font-medium">SQLite Active</span>
            <span className="text-slate-300 dark:text-slate-600">·</span>
            <span className="text-[11px] font-mono text-slate-700 dark:text-slate-200">{totalRecordsCount} records</span>
          </div>

          <div className="hidden sm:flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
            <WifiOff className="w-3.5 h-3.5 text-[#006a4e] dark:text-emerald-400" />
            <span className="text-[11px] font-medium">100% Offline</span>
          </div>

          <div className="font-mono text-[11px] text-slate-600 dark:text-slate-300 bg-[#f2f7f4] dark:bg-[#0b1411] px-2.5 py-1 rounded-md border border-[#dce6e0] dark:border-[#1f332a]">
            {currentDateTime}
          </div>

          {/* Theme Toggle */}
          <button
            onClick={onToggleTheme}
            title={theme === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
            className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:text-[#006a4e] dark:hover:text-emerald-300 hover:bg-[#e8f5ef] dark:hover:bg-[#172b23] transition-colors cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </header>
  );
};
