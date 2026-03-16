import React from 'react';
import { TEMPLATES, URGENCY_LABELS, CHANNEL_LABELS } from '../constants';

interface TemplatesPageProps {
  onSelect: () => void;
}

export const TemplatesPage: React.FC<TemplatesPageProps> = ({ onSelect }) => {
  const categories = [...new Set(TEMPLATES.map(t => t.category))];

  return (
    <div className="space-y-7">
      <div className="page-header">
        <div className="page-title">
          <h2 className="font-display text-[1.7rem] font-extrabold leading-tight">📋 Thư Viện Mẫu</h2>
          <p className="text-[0.88rem] text-text-muted mt-1">Bộ sưu tập mẫu thông báo chuyên nghiệp theo ngành</p>
        </div>
        <div className="page-actions">
          <button className="btn bg-blue-500 text-white border-blue-500 hover:bg-blue-600 shadow-[0_2px_12px_rgba(59,130,246,0.3)]" onClick={() => alert('Tính năng thêm mẫu mới sắp ra mắt!')}>
            + Thêm mẫu mới
          </button>
        </div>
      </div>

      {categories.map(cat => (
        <div key={cat} className="space-y-4">
          <div className="flex items-center gap-2 text-[0.7rem] font-bold tracking-widest uppercase text-text-dim">
            {cat}
            <div className="flex-1 h-px bg-border" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {TEMPLATES.filter(t => t.category === cat).map(t => (
              <div 
                key={t.id} 
                className="card cursor-pointer transition-all duration-200 hover:border-blue-500/30 group"
                onClick={onSelect}
              >
                <div className="p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-3xl">{t.icon}</span>
                    <div>
                      <div className="font-bold text-[0.88rem]">{t.name}</div>
                      <div className="flex gap-1.5 mt-1">
                        <span className={`badge badge-${t.urgency} text-[0.63rem] px-1.5 py-0.5`}>
                          {URGENCY_LABELS[t.urgency]}
                        </span>
                        <span className="badge badge-channel text-[0.63rem] px-1.5 py-0.5 uppercase">
                          {t.channel}
                        </span>
                      </div>
                    </div>
                  </div>
                  <p className="text-[0.78rem] text-text-muted leading-relaxed line-clamp-3">
                    {t.situation}
                  </p>
                  <div className="mt-3 text-right text-[0.75rem] text-blue-500 font-semibold group-hover:translate-x-1 transition-all">
                    Dùng mẫu này →
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};
