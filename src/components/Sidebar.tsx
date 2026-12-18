/**
 * VolumnBook — Collapsible Left Sidebar Navigation
 * Hosts all 12 modules with professional office typography and keyboard indicators.
 */

import React from 'react';
import {
  LayoutDashboard,
  PlusCircle,
  TableProperties,
  Search,
  FileText,
  Printer,
  FileSpreadsheet,
  Upload,
  DatabaseBackup,
  RotateCcw,
  Trash2,
  Settings,
  Info,
} from 'lucide-react';
import { NavigationModule } from '../types';

interface SidebarProps {
  currentModule: NavigationModule;
  onNavigate: (module: NavigationModule) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
  totalRecordsCount: number;
}

interface NavItemConfig {
  id: NavigationModule;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  shortcut?: string;
  badge?: number | string;
  destructive?: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentModule,
  onNavigate,
  collapsed,
  totalRecordsCount,
}) => {
  const navItems: NavItemConfig[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'new-entry', label: 'New Entry', icon: PlusCircle, shortcut: 'Ctrl+N' },
    { id: 'all-records', label: 'All Records', icon: TableProperties, badge: totalRecordsCount },
    { id: 'search', label: 'Search', icon: Search, shortcut: 'Ctrl+F' },
    { id: 'reports', label: 'Reports', icon: FileText },
    { id: 'print', label: 'Print', icon: Printer, shortcut: 'Ctrl+P' },
    { id: 'export', label: 'Export', icon: FileSpreadsheet, shortcut: 'Ctrl+E' },
    { id: 'import', label: 'Import CSV', icon: Upload, shortcut: 'Ctrl+I' },
    { id: 'backup', label: 'Backup Database', icon: DatabaseBackup, shortcut: 'Ctrl+B' },
    { id: 'restore', label: 'Restore Database', icon: RotateCcw },
    { id: 'clean', label: 'Clean Database', icon: Trash2, destructive: true },
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'about', label: 'About', icon: Info },
  ];

  return (
    <aside
      className={`bg-white dark:bg-[#111d18] border-r border-[#dce6e0] dark:border-[#1f332a] text-slate-700 dark:text-slate-300 flex flex-col justify-between transition-all duration-200 select-none flex-shrink-0 z-20 ${
        collapsed ? 'w-16' : 'w-60'
      }`}
    >
      {/* Navigation List */}
      <div className="py-3 overflow-y-auto flex-1 custom-scrollbar">
        <div className="px-3 mb-2">
          {!collapsed && (
            <div className="text-[11px] font-semibold tracking-wide text-slate-400 dark:text-slate-500 px-2 py-1">
              Modules
            </div>
          )}
        </div>

        <nav className="space-y-1 px-2.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentModule === item.id;

            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                title={collapsed ? item.label : undefined}
                className={`w-full flex items-center gap-3 px-3 py-2.5 text-xs font-medium rounded-lg transition-all text-left group cursor-pointer ${
                  isActive
                    ? 'bg-[#006a4e] text-white shadow-xs font-semibold'
                    : item.destructive
                    ? 'text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-[#e8f5ef] dark:hover:bg-[#172b23] hover:text-[#006a4e] dark:hover:text-emerald-300'
                }`}
              >
                <Icon
                  className={`w-4 h-4 flex-shrink-0 transition-transform ${
                    isActive
                      ? 'text-white'
                      : item.destructive
                      ? 'text-red-500 dark:text-red-400'
                      : 'text-slate-400 dark:text-slate-500 group-hover:text-[#006a4e] dark:group-hover:text-emerald-300'
                  }`}
                />

                {!collapsed && (
                  <div className="flex items-center justify-between flex-1 truncate">
                    <span className="truncate">{item.label}</span>
                    <div className="flex items-center gap-1.5 ml-2">
                      {item.badge !== undefined && (
                        <span
                          className={`text-[10px] px-1.5 py-0.5 rounded font-mono ${
                            isActive
                              ? 'bg-white/20 text-white'
                              : 'bg-[#f2f7f4] dark:bg-[#0b1411] text-slate-600 dark:text-slate-400'
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                      {item.shortcut && (
                        <span
                          className={`text-[9px] font-mono ${
                            isActive ? 'text-emerald-100' : 'text-slate-400 dark:text-slate-500'
                          }`}
                        >
                          {item.shortcut}
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Sidebar Footer info */}
      <div className="p-3 border-t border-[#dce6e0] dark:border-[#1f332a] text-[11px] text-slate-500 dark:text-slate-400 bg-[#f8fbf9] dark:bg-[#0e1915]">
        {!collapsed ? (
          <div className="flex flex-col gap-0.5">
            <span className="font-semibold text-[#006a4e] dark:text-emerald-400">VolumnBook System</span>
            <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">SQLite Local DB Engine</span>
          </div>
        ) : (
          <div className="flex justify-center" title="VolumnBook v1.0.0">
            <span className="text-[10px] font-mono text-[#006a4e] dark:text-emerald-400 font-semibold">v1.0</span>
          </div>
        )}
      </div>
    </aside>
  );
};
