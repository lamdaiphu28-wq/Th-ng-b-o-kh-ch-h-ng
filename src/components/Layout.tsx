import React from 'react';
import { 
  PenLine, 
  History, 
  LayoutTemplate, 
  BarChart3, 
  Settings as SettingsIcon, 
  HelpCircle, 
  ChevronLeft, 
  ChevronRight,
  Bell,
  User
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface SidebarProps {
  activePage: string;
  setActivePage: (page: string) => void;
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
  historyCount: number;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  activePage, 
  setActivePage, 
  collapsed, 
  setCollapsed,
  historyCount
}) => {
  const navItems = [
    { id: 'compose', label: 'Soạn Thông Báo', icon: PenLine, section: 'Chính' },
    { id: 'history', label: 'Lịch Sử', icon: History, section: 'Chính', badge: historyCount },
    { id: 'templates', label: 'Thư Viện Mẫu', icon: LayoutTemplate, section: 'Chính' },
    { id: 'analytics', label: 'Phân Tích', icon: BarChart3, section: 'Chính' },
    { id: 'settings', label: 'Cài Đặt', icon: SettingsIcon, section: 'Cấu Hình' },
    { id: 'help', label: 'Hướng Dẫn', icon: HelpCircle, section: 'Cấu Hình' },
  ];

  return (
    <aside className={cn(
      "bg-surface border-r border-border flex flex-col sticky top-0 h-screen overflow-y-auto transition-all duration-300 ease-in-out z-50",
      collapsed ? "w-[68px]" : "w-[260px]"
    )}>
      <div className="p-5 pb-5 flex items-center gap-3 border-b border-border min-h-[72px]">
        <div className="w-9 h-9 shrink-0 bg-linear-to-br from-blue-500 to-violet-500 rounded-xl flex items-center justify-center text-lg shadow-[0_0_20px_rgba(59,130,246,0.35)]">
          📣
        </div>
        {!collapsed && (
          <div className="overflow-hidden whitespace-nowrap">
            <h1 className="font-display text-[1.05rem] font-extrabold bg-linear-to-r from-white to-blue-500 bg-clip-text text-transparent">
              NotifyPro
            </h1>
            <span className="text-[0.68rem] text-text-dim font-medium tracking-widest uppercase">
              Enterprise v2.0
            </span>
          </div>
        )}
        <button 
          onClick={() => setCollapsed(!collapsed)}
          className="ml-auto bg-none border-none text-text-dim cursor-pointer p-1 rounded-md transition-colors hover:text-text-main shrink-0"
        >
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>

      <div className="flex-1 py-4">
        {['Chính', 'Cấu Hình'].map((section) => (
          <React.Fragment key={section}>
            {!collapsed && (
              <div className="text-[0.62rem] font-bold tracking-[0.14em] uppercase text-text-dim px-5 pt-4 pb-2 overflow-hidden whitespace-nowrap">
                {section}
              </div>
            )}
            {navItems.filter(item => item.section === section).map((item) => (
              <div
                key={item.id}
                onClick={() => setActivePage(item.id)}
                className={cn(
                  "nav-item",
                  activePage === item.id && "active"
                )}
              >
                <item.icon className="shrink-0" size={20} />
                {!collapsed && <span>{item.label}</span>}
                {!collapsed && item.badge !== undefined && item.badge > 0 && (
                  <span className="ml-auto bg-rose-500 text-white text-[0.6rem] font-bold px-1.5 py-0.5 rounded-full shrink-0">
                    {item.badge}
                  </span>
                )}
              </div>
            ))}
          </React.Fragment>
        ))}
      </div>

      <div className="mt-auto p-4 border-t border-border">
        <div className="flex items-center gap-2.5 p-2.5 rounded-xl cursor-pointer transition-colors hover:bg-surface2 overflow-hidden">
          <div className="w-8 h-8 shrink-0 bg-linear-to-br from-violet-500 to-blue-500 rounded-full flex items-center justify-center text-[0.85rem] font-bold">
            NP
          </div>
          {!collapsed && (
            <div className="overflow-hidden whitespace-nowrap">
              <div className="text-[0.82rem] font-semibold">NotifyPro User</div>
              <div className="text-[0.7rem] text-text-dim">Enterprise Plan</div>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};

interface TopbarProps {
  activePage: string;
  collapsed: boolean;
  setMobileOpen: (open: boolean) => void;
}

export const Topbar: React.FC<TopbarProps> = ({ activePage, collapsed, setMobileOpen }) => {
  const pageTitles: Record<string, string> = {
    compose: 'Soạn Thông Báo',
    history: 'Lịch Sử',
    templates: 'Thư Viện Mẫu',
    analytics: 'Phân Tích',
    settings: 'Cài Đặt',
    help: 'Hướng Dẫn'
  };

  return (
    <div className="h-[60px] border-b border-border bg-bg/80 backdrop-blur-md flex items-center gap-4 px-7 sticky top-0 z-40">
      <button 
        className="md:hidden w-9 h-9 rounded-lg bg-surface2 border border-border flex items-center justify-center cursor-pointer text-text-muted transition-all hover:border-border2 hover:text-text-main"
        onClick={() => setMobileOpen(true)}
      >
        <PenLine size={20} />
      </button>
      
      <div className="flex items-center gap-2 text-[0.82rem] text-text-dim">
        <span>NotifyPro</span>
        <span className="opacity-40">/</span>
        <span className="text-text-main font-semibold">{pageTitles[activePage] || activePage}</span>
      </div>

      <div className="flex-1" />

      <div className="hidden sm:flex items-center gap-2 bg-surface2 border border-border rounded-lg px-3.5 py-1.5 text-[0.82rem] text-text-dim cursor-pointer transition-colors hover:border-border2">
        <span>🔍 Tìm kiếm...</span>
        <kbd className="bg-surface3 border border-border2 rounded px-1.5 py-0.5 text-[0.65rem] text-text-dim">Ctrl K</kbd>
      </div>

      <div className="flex items-center gap-2">
        <button className="w-9 h-9 rounded-lg bg-surface2 border border-border flex items-center justify-center cursor-pointer text-text-muted transition-all hover:border-border2 hover:text-text-main" title="Lưu">
          💾
        </button>
        <button className="w-9 h-9 rounded-lg bg-surface2 border border-border flex items-center justify-center cursor-pointer text-text-muted transition-all hover:border-border2 hover:text-text-main relative" title="Thông báo">
          <Bell size={18} />
          <div className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-rose-500 border border-bg animate-pulse" />
        </button>
        <button className="w-9 h-9 rounded-lg bg-surface2 border border-border flex items-center justify-center cursor-pointer text-text-muted transition-all hover:border-border2 hover:text-text-main" title="Cài đặt">
          <SettingsIcon size={18} />
        </button>
      </div>
    </div>
  );
};
