import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Trash2, 
  Copy, 
  RefreshCw, 
  Clock,
  ExternalLink
} from 'lucide-react';
import { NotificationEntry, Urgency, Channel } from '../types';
import { CHANNEL_LABELS, URGENCY_LABELS } from '../constants';

interface HistoryPageProps {
  history: NotificationEntry[];
  deleteItem: (id: number) => void;
  clearHistory: () => void;
  onReload: (entry: NotificationEntry) => void;
}

export const HistoryPage: React.FC<HistoryPageProps> = ({ history, deleteItem, clearHistory, onReload }) => {
  const [search, setSearch] = useState('');
  const [urgencyFilter, setUrgencyFilter] = useState<Urgency | ''>('');
  const [channelFilter, setChannelFilter] = useState<Channel | ''>('');

  const filteredHistory = history.filter(h => {
    const matchesSearch = !search || 
      h.situation.toLowerCase().includes(search.toLowerCase()) || 
      h.message.toLowerCase().includes(search.toLowerCase()) || 
      h.subject.toLowerCase().includes(search.toLowerCase());
    const matchesUrgency = !urgencyFilter || h.urgency === urgencyFilter;
    const matchesChannel = !channelFilter || h.channel === channelFilter;
    return matchesSearch && matchesUrgency && matchesChannel;
  });

  const formatDate = (ts: string) => {
    const d = new Date(ts);
    return d.toLocaleString('vi-VN', { 
      hour: '2-digit', 
      minute: '2-digit', 
      day: '2-digit', 
      month: '2-digit', 
      year: 'numeric' 
    });
  };

  return (
    <div className="space-y-7">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="font-display text-[1.7rem] font-extrabold leading-tight">📂 Lịch Sử Thông Báo</h2>
          <p className="text-[0.88rem] text-text-muted mt-1">Xem lại và tái sử dụng các thông báo đã tạo</p>
        </div>
        <div className="flex gap-2.5">
          <button className="btn bg-surface2 text-text-muted border-border hover:text-text-main hover:border-border2" onClick={clearHistory}>
            🗑 Xóa tất cả
          </button>
          <button className="btn bg-blue-500 text-white border-blue-500 hover:bg-blue-600 shadow-[0_2px_12px_rgba(59,130,246,0.3)]" onClick={() => onReload(history[0])}>
            + Tạo mới
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex-1 min-w-[200px] flex items-center gap-2 bg-surface2 border border-border rounded-xl px-3.5 py-2.5 focus-within:border-blue-500/40 transition-all">
          <Search size={18} className="text-text-dim" />
          <input 
            type="text" 
            className="bg-transparent border-none outline-none text-[0.88rem] text-text-main w-full"
            placeholder="Tìm kiếm thông báo..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <select 
          className="bg-surface2 border border-border rounded-xl px-3.5 py-2.5 text-[0.85rem] text-text-main outline-none focus:border-blue-500/40 cursor-pointer"
          value={urgencyFilter}
          onChange={e => setUrgencyFilter(e.target.value as Urgency | '')}
        >
          <option value="">Tất cả mức độ</option>
          <option value="high">🔴 Cao</option>
          <option value="medium">🟡 Trung bình</option>
          <option value="low">🟢 Thấp</option>
        </select>
        <select 
          className="bg-surface2 border border-border rounded-xl px-3.5 py-2.5 text-[0.85rem] text-text-main outline-none focus:border-blue-500/40 cursor-pointer"
          value={channelFilter}
          onChange={e => setChannelFilter(e.target.value as Channel | '')}
        >
          <option value="">Tất cả kênh</option>
          <option value="email">📧 Email</option>
          <option value="sms">💬 SMS</option>
          <option value="app">📱 In-App</option>
          <option value="push">🔔 Push</option>
          <option value="zalo">💙 Zalo</option>
          <option value="banner">🏳️ Banner</option>
        </select>
      </div>

      {filteredHistory.length === 0 ? (
        <div className="text-center py-16 text-text-dim">
          <div className="text-6xl mb-4 animate-bounce-slow">📭</div>
          <h3 className="text-base font-semibold text-text-muted mb-2">Chưa có lịch sử</h3>
          <p className="text-[0.83rem]">Tạo thông báo đầu tiên của bạn để bắt đầu lưu lịch sử.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredHistory.map(h => (
            <div key={h.id} className="card group flex flex-col hover:-translate-y-1 hover:border-border2 hover:shadow-[0_16px_40px_rgba(0,0,0,0.3)] transition-all duration-250 cursor-pointer">
              <div className={`h-1 w-full ${
                h.urgency === 'high' ? 'bg-linear-to-r from-rose-500 to-orange-500' : 
                h.urgency === 'medium' ? 'bg-linear-to-r from-amber-500 to-orange-500' : 
                'bg-linear-to-r from-emerald-500 to-cyan-500'
              }`} />
              <div className="p-4.5 flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className={`badge badge-${h.urgency} text-[0.65rem] px-2 py-0.5`}>
                    {URGENCY_LABELS[h.urgency]}
                  </span>
                  <span className="badge badge-channel text-[0.65rem] px-2 py-0.5">
                    {CHANNEL_LABELS[h.channel]}
                  </span>
                  {h.subject && (
                    <span className="text-[0.72rem] text-text-dim ml-auto truncate max-w-[100px]">
                      {h.subject}
                    </span>
                  )}
                </div>
                {h.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1 mb-2">
                    {h.tags.map((t, i) => (
                      <span key={i} className="bg-blue-dim text-blue-500 px-1.5 py-0.5 rounded-full text-[0.65rem] font-semibold">
                        #{t}
                      </span>
                    ))}
                  </div>
                )}
                <div className="text-[0.83rem] leading-relaxed text-text-muted line-clamp-3">
                  {h.message}
                </div>
              </div>
              <div className="px-4.5 py-3 border-t border-border flex items-center justify-between text-[0.72rem] text-text-dim bg-surface/50">
                <span className="flex items-center gap-1">
                  <Clock size={12} /> {formatDate(h.ts)}
                </span>
                <div className="flex gap-1.5" onClick={e => e.stopPropagation()}>
                  <button 
                    className="w-7 h-7 rounded-md bg-surface2 border border-border flex items-center justify-center hover:border-border2 hover:text-text-main transition-all"
                    title="Sao chép"
                    onClick={() => {
                      navigator.clipboard.writeText(h.message);
                      alert('Đã sao chép!');
                    }}
                  >
                    <Copy size={14} />
                  </button>
                  <button 
                    className="w-7 h-7 rounded-md bg-surface2 border border-border flex items-center justify-center hover:border-border2 hover:text-text-main transition-all"
                    title="Tải lại vào form"
                    onClick={() => onReload(h)}
                  >
                    <RefreshCw size={14} />
                  </button>
                  <button 
                    className="w-7 h-7 rounded-md bg-surface2 border border-border flex items-center justify-center hover:border-rose-500/40 hover:text-rose-500 transition-all"
                    title="Xóa"
                    onClick={() => deleteItem(h.id)}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
