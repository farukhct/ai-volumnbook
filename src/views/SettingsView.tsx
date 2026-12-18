/**
 * VolumnBook — Settings & Configuration Module
 * Manages theme, report defaults, database paths, and local log inspection.
 */

import React, { useState, useEffect } from 'react';
import {
  Settings,
  Moon,
  Sun,
  HardDrive,
  FileCode,
  FileText,
  Keyboard,
  RotateCcw,
  CheckCircle,
} from 'lucide-react';
import { AppSettings, LogEntry } from '../types';
import { logger } from '../lib/logger';
import { useToast } from '../components/Toast';

interface SettingsViewProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({ theme, onToggleTheme }) => {
  const { showToast } = useToast();
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [defaultOrientation, setDefaultOrientation] = useState<'portrait' | 'landscape'>('landscape');
  const [autoBackup, setAutoBackup] = useState<boolean>(true);

  useEffect(() => {
    setLogs(logger.getLogs());
  }, []);

  const handleClearLogs = () => {
    logger.clearLogs();
    setLogs([]);
    showToast('Application logs cleared.', 'info');
  };

  const handleExportLogs = () => {
    const text = logger.exportLogFileContent();
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `volumnbook_log_${new Date().toISOString().slice(0, 10)}.log`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    showToast('Log file exported successfully.', 'success');
  };

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      <div className="pb-4 border-b border-[#dce6e0] dark:border-[#1f332a]">
        <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
          <Settings className="w-5 h-5 text-[#006a4e] dark:text-emerald-400" />
          Application Settings
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Configure interface appearance, database directories, report preferences, and inspect system logs.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Appearance & Themes */}
        <div className="bg-white dark:bg-[#111d18] rounded-xl border border-[#dce6e0] dark:border-[#1f332a] shadow-[0_2px_12px_rgba(0,70,48,0.05)] p-5 space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
            Appearance & Display
          </h2>

          <div className="flex items-center justify-between p-3 rounded-lg bg-[#f8fbf9] dark:bg-[#0e1915] border border-[#dce6e0] dark:border-[#1f332a]">
            <div>
              <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 block">
                Visual Theme
              </span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                Current mode: {theme === 'dark' ? 'Dark Theme' : 'Light Theme'}
              </span>
            </div>
            <button
              onClick={onToggleTheme}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-white dark:bg-[#111d18] border border-[#cbd5cf] dark:border-[#2a4237] text-slate-700 dark:text-slate-200 hover:bg-[#e8f5ef] dark:hover:bg-[#1a2e25] transition-colors cursor-pointer"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-400" /> Switch to Light
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-[#006a4e]" /> Switch to Dark
                </>
              )}
            </button>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block">
              Default Date Display Format
            </label>
            <input
              type="text"
              disabled
              value="dd-MM-yyyy (Strict Office Standard)"
              className="w-full px-3 py-1.5 text-xs bg-[#f8fbf9] dark:bg-[#0e1915] border border-[#dce6e0] dark:border-[#1f332a] rounded-lg font-mono text-slate-500 cursor-not-allowed"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block">
              Default Report Orientation
            </label>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setDefaultOrientation('landscape')}
                className={`flex-1 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                  defaultOrientation === 'landscape'
                    ? 'border-[#006a4e] bg-[#e8f5ef] dark:bg-emerald-950/60 text-[#00523c] dark:text-emerald-300 font-semibold'
                    : 'border-[#dce6e0] dark:border-[#1f332a] text-slate-600 dark:text-slate-400 hover:bg-[#f8fbf9] dark:hover:bg-[#15241e]'
                }`}
              >
                Landscape (Recommended)
              </button>
              <button
                onClick={() => setDefaultOrientation('portrait')}
                className={`flex-1 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                  defaultOrientation === 'portrait'
                    ? 'border-[#006a4e] bg-[#e8f5ef] dark:bg-emerald-950/60 text-[#00523c] dark:text-emerald-300 font-semibold'
                    : 'border-[#dce6e0] dark:border-[#1f332a] text-slate-600 dark:text-slate-400 hover:bg-[#f8fbf9] dark:hover:bg-[#15241e]'
                }`}
              >
                Portrait
              </button>
            </div>
          </div>
        </div>

        {/* Database Directory Information */}
        <div className="bg-white dark:bg-[#111d18] rounded-xl border border-[#dce6e0] dark:border-[#1f332a] shadow-[0_2px_12px_rgba(0,70,48,0.05)] p-5 space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
            Database & File Architecture
          </h2>

          <div className="space-y-3 text-xs">
            <div>
              <span className="text-[10px] text-slate-400 uppercase font-semibold block">
                Primary Database File
              </span>
              <div className="mt-1 font-mono text-[11px] p-2 bg-[#f8fbf9] dark:bg-[#0e1915] rounded-lg border border-[#dce6e0] dark:border-[#1f332a] text-slate-700 dark:text-slate-300 break-all">
                %APPDATA%\VolumnBook\data\VolumnBook.db
              </div>
            </div>

            <div>
              <span className="text-[10px] text-slate-400 uppercase font-semibold block">
                Backups Storage Path
              </span>
              <div className="mt-1 font-mono text-[11px] p-2 bg-[#f8fbf9] dark:bg-[#0e1915] rounded-lg border border-[#dce6e0] dark:border-[#1f332a] text-slate-700 dark:text-slate-300 break-all">
                %APPDATA%\VolumnBook\backups\
              </div>
            </div>

            <div>
              <span className="text-[10px] text-slate-400 uppercase font-semibold block">
                Application Logs Path
              </span>
              <div className="mt-1 font-mono text-[11px] p-2 bg-[#f8fbf9] dark:bg-[#0e1915] rounded-lg border border-[#dce6e0] dark:border-[#1f332a] text-slate-700 dark:text-slate-300 break-all">
                %APPDATA%\VolumnBook\logs\volumnbook.log
              </div>
            </div>
          </div>
        </div>

        {/* Keyboard Shortcuts Reference */}
        <div className="bg-white dark:bg-[#111d18] rounded-xl border border-[#dce6e0] dark:border-[#1f332a] shadow-[0_2px_12px_rgba(0,70,48,0.05)] p-5 space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
            <Keyboard className="w-4 h-4 text-[#006a4e] dark:text-emerald-400" />
            <span>Keyboard Shortcuts</span>
          </h2>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="flex items-center justify-between p-2 rounded-lg bg-[#f8fbf9] dark:bg-[#0e1915] border border-[#dce6e0] dark:border-[#1f332a]">
              <span className="text-slate-600 dark:text-slate-400">New Entry</span>
              <kbd className="font-mono text-[10px] bg-white dark:bg-[#111d18] px-1.5 py-0.5 rounded border border-[#cbd5cf] dark:border-[#2a4237] font-bold">
                Ctrl + N
              </kbd>
            </div>
            <div className="flex items-center justify-between p-2 rounded-lg bg-[#f8fbf9] dark:bg-[#0e1915] border border-[#dce6e0] dark:border-[#1f332a]">
              <span className="text-slate-600 dark:text-slate-400">Search Records</span>
              <kbd className="font-mono text-[10px] bg-white dark:bg-[#111d18] px-1.5 py-0.5 rounded border border-[#cbd5cf] dark:border-[#2a4237] font-bold">
                Ctrl + F
              </kbd>
            </div>
            <div className="flex items-center justify-between p-2 rounded-lg bg-[#f8fbf9] dark:bg-[#0e1915] border border-[#dce6e0] dark:border-[#1f332a]">
              <span className="text-slate-600 dark:text-slate-400">Print Preview</span>
              <kbd className="font-mono text-[10px] bg-white dark:bg-[#111d18] px-1.5 py-0.5 rounded border border-[#cbd5cf] dark:border-[#2a4237] font-bold">
                Ctrl + P
              </kbd>
            </div>
            <div className="flex items-center justify-between p-2 rounded-lg bg-[#f8fbf9] dark:bg-[#0e1915] border border-[#dce6e0] dark:border-[#1f332a]">
              <span className="text-slate-600 dark:text-slate-400">Save Form</span>
              <kbd className="font-mono text-[10px] bg-white dark:bg-[#111d18] px-1.5 py-0.5 rounded border border-[#cbd5cf] dark:border-[#2a4237] font-bold">
                Ctrl + S
              </kbd>
            </div>
            <div className="flex items-center justify-between p-2 rounded-lg bg-[#f8fbf9] dark:bg-[#0e1915] border border-[#dce6e0] dark:border-[#1f332a]">
              <span className="text-slate-600 dark:text-slate-400">Backup Database</span>
              <kbd className="font-mono text-[10px] bg-white dark:bg-[#111d18] px-1.5 py-0.5 rounded border border-[#cbd5cf] dark:border-[#2a4237] font-bold">
                Ctrl + B
              </kbd>
            </div>
            <div className="flex items-center justify-between p-2 rounded-lg bg-[#f8fbf9] dark:bg-[#0e1915] border border-[#dce6e0] dark:border-[#1f332a]">
              <span className="text-slate-600 dark:text-slate-400">Dismiss Modal</span>
              <kbd className="font-mono text-[10px] bg-white dark:bg-[#111d18] px-1.5 py-0.5 rounded border border-[#cbd5cf] dark:border-[#2a4237] font-bold">
                Escape
              </kbd>
            </div>
          </div>
        </div>

        {/* Application System Logs Viewer */}
        <div className="bg-white dark:bg-[#111d18] rounded-xl border border-[#dce6e0] dark:border-[#1f332a] shadow-[0_2px_12px_rgba(0,70,48,0.05)] p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
              <FileCode className="w-4 h-4 text-[#006a4e] dark:text-emerald-400" />
              <span>System Activity Log</span>
            </h2>
            <div className="flex items-center gap-1.5">
              <button
                onClick={handleExportLogs}
                className="text-[11px] font-medium text-[#006a4e] dark:text-emerald-400 hover:underline cursor-pointer"
              >
                Export Log File
              </button>
              <span className="text-slate-300 dark:text-slate-600">·</span>
              <button
                onClick={handleClearLogs}
                className="text-[11px] text-red-500 hover:underline cursor-pointer"
              >
                Clear
              </button>
            </div>
          </div>

          <div className="bg-[#09130f] text-slate-300 p-3 rounded-lg border border-[#1f332a] font-mono text-[10px] max-h-40 overflow-y-auto space-y-1">
            {logs.length === 0 ? (
              <span className="text-slate-500">No log entries available.</span>
            ) : (
              logs.map((l) => (
                <div key={l.id} className="leading-tight">
                  <span className="text-slate-500">[{l.timestamp}]</span>{' '}
                  <span
                    className={
                      l.level === 'ERROR'
                        ? 'text-red-400 font-bold'
                        : l.level === 'WARN'
                        ? 'text-amber-400'
                        : 'text-emerald-400'
                    }
                  >
                    [{l.category}]
                  </span>{' '}
                  <span>{l.message}</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
