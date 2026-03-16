import React, { useState, useEffect, useMemo } from 'react';
import { Sidebar, Topbar } from './components/Layout';
import { NotificationEntry, Settings, AppDefaults } from './types';
import { ComposePage } from './pages/ComposePage';
import { HistoryPage } from './pages/HistoryPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { SettingsPage } from './pages/SettingsPage';
import { TemplatesPage } from './pages/TemplatesPage';
import { HelpPage } from './pages/HelpPage';

const App: React.FC = () => {
  const [activePage, setActivePage] = useState('compose');
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [history, setHistory] = useState<NotificationEntry[]>(() => {
    const saved = localStorage.getItem('notifypro_v2_history');
    return saved ? JSON.parse(saved) : [];
  });
  const [settings, setSettings] = useState<Settings>(() => {
    const saved = localStorage.getItem('notifypro_settings');
    return saved ? JSON.parse(saved) : {
      autoSave: true,
      typingEffect: true,
      sound: false,
      confirmDelete: true,
      bgEffect: true,
      accentColor: '#3b82f6'
    };
  });
  const [defaults, setDefaults] = useState<AppDefaults>(() => {
    const saved = localStorage.getItem('notifypro_defaults');
    return saved ? JSON.parse(saved) : {
      channel: 'email',
      lang: 'vi',
      tone: 'professional',
      brand: ''
    };
  });

  useEffect(() => {
    localStorage.setItem('notifypro_v2_history', JSON.stringify(history));
  }, [history]);

  useEffect(() => {
    localStorage.setItem('notifypro_settings', JSON.stringify(settings));
    document.documentElement.style.setProperty('--blue', settings.accentColor);
  }, [settings]);

  useEffect(() => {
    localStorage.setItem('notifypro_defaults', JSON.stringify(defaults));
  }, [defaults]);

  const addToHistory = (entry: NotificationEntry) => {
    setHistory(prev => [entry, ...prev].slice(0, 50));
  };

  const deleteHistoryItem = (id: number) => {
    if (settings.confirmDelete) {
      if (window.confirm('Bạn có chắc muốn xóa thông báo này khỏi lịch sử không?')) {
        setHistory(prev => prev.filter(item => item.id !== id));
      }
    } else {
      setHistory(prev => prev.filter(item => item.id !== id));
    }
  };

  const clearHistory = () => {
    if (window.confirm('Bạn có chắc muốn xóa toàn bộ lịch sử không? Thao tác này không thể hoàn tác!')) {
      setHistory([]);
    }
  };

  const [selectedEntry, setSelectedEntry] = useState<NotificationEntry | null>(null);

  const renderPage = () => {
    switch (activePage) {
      case 'compose':
        return (
          <ComposePage 
            settings={settings} 
            defaults={defaults} 
            addToHistory={addToHistory} 
            historyCount={history.length}
            initialEntry={selectedEntry}
            onClearEntry={() => setSelectedEntry(null)}
          />
        );
      case 'history':
        return (
          <HistoryPage 
            history={history} 
            deleteItem={deleteHistoryItem} 
            clearHistory={clearHistory}
            onReload={(entry) => {
              setSelectedEntry(entry);
              setActivePage('compose');
            }}
          />
        );
      case 'analytics':
        return <AnalyticsPage history={history} />;
      case 'settings':
        return (
          <SettingsPage 
            settings={settings} 
            setSettings={setSettings} 
            defaults={defaults} 
            setDefaults={setDefaults}
            clearHistory={clearHistory}
          />
        );
      case 'templates':
        return <TemplatesPage onSelect={() => setActivePage('compose')} />;
      case 'help':
        return <HelpPage />;
      default:
        return <ComposePage settings={settings} defaults={defaults} addToHistory={addToHistory} historyCount={history.length} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-bg">
      <Sidebar 
        activePage={activePage} 
        setActivePage={setActivePage} 
        collapsed={collapsed} 
        setCollapsed={setCollapsed}
        historyCount={history.length}
      />
      
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar 
          activePage={activePage} 
          collapsed={collapsed} 
          setMobileOpen={setMobileOpen} 
        />
        
        <main className="flex-1 overflow-y-auto p-7">
          {renderPage()}
        </main>
      </div>

      {/* Mobile Sidebar Overlay */}
      {mobileOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-[60] md:hidden"
          onClick={() => setMobileOpen(false)}
        >
          <div 
            className="w-[260px] h-full bg-surface"
            onClick={e => e.stopPropagation()}
          >
            <Sidebar 
              activePage={activePage} 
              setActivePage={(p) => { setActivePage(p); setMobileOpen(false); }} 
              collapsed={false} 
              setCollapsed={() => {}}
              historyCount={history.length}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
