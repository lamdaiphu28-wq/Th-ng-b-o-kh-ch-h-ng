import React, { useState } from 'react';
import { 
  Home, 
  Settings as SettingsIcon, 
  Palette, 
  Download, 
  Info,
  Check
} from 'lucide-react';
import { Settings, AppDefaults, Channel, Language, Tone } from '../types';

interface SettingsPageProps {
  settings: Settings;
  setSettings: React.Dispatch<React.SetStateAction<Settings>>;
  defaults: AppDefaults;
  setDefaults: React.Dispatch<React.SetStateAction<AppDefaults>>;
  clearHistory: () => void;
}

export const SettingsPage: React.FC<SettingsPageProps> = ({ 
  settings, 
  setSettings, 
  defaults, 
  setDefaults,
  clearHistory
}) => {
  const [activeTab, setActiveTab] = useState('general');

  const toggleSetting = (key: keyof Settings) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleDefaultChange = (key: keyof AppDefaults, value: string) => {
    setDefaults(prev => ({ ...prev, [key]: value }));
  };

  const accentColors = [
    { name: 'Xanh dương', color: '#3b82f6' },
    { name: 'Tím', color: '#8b5cf6' },
    { name: 'Xanh lá', color: '#10b981' },
    { name: 'Vàng', color: '#f59e0b' },
    { name: 'Đỏ', color: '#f43f5e' },
    { name: 'Cyan', color: '#06b6d4' },
  ];

  return (
    <div className="space-y-7">
      <div className="page-header">
        <div className="page-title">
          <h2 className="font-display text-[1.7rem] font-extrabold leading-tight">⚙️ Cài Đặt</h2>
          <p className="text-[0.88rem] text-text-muted mt-1">Tùy chỉnh ứng dụng theo nhu cầu của bạn</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-6">
        <div className="flex flex-col gap-1">
          {[
            { id: 'general', label: 'Chung', icon: Home },
            { id: 'defaults', label: 'Mặc định', icon: SettingsIcon },
            { id: 'appearance', label: 'Giao diện', icon: Palette },
            { id: 'export', label: 'Xuất dữ liệu', icon: Download },
            { id: 'about', label: 'Về ứng dụng', icon: Info },
          ].map(tab => (
            <div 
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl cursor-pointer font-medium text-[0.85rem] transition-all border border-transparent ${
                activeTab === tab.id ? 'bg-blue-dim text-blue-500 border-blue-500/25' : 'text-text-muted hover:bg-surface2 hover:text-text-main'
              }`}
            >
              <tab.icon size={18} />
              {tab.label}
            </div>
          ))}
        </div>

        <div className="space-y-6">
          {activeTab === 'general' && (
            <div className="card">
              <div className="px-6 py-4.5 border-b border-border flex items-center gap-3">
                <div className="w-8.5 h-8.5 rounded-lg bg-blue-dim flex items-center justify-center text-sm">🏠</div>
                <h3 className="text-[0.92rem] font-bold">Cài Đặt Chung</h3>
              </div>
              <div className="p-6 space-y-0 divide-y divide-border">
                {[
                  { id: 'autoSave', label: 'Tự động lưu lịch sử', desc: 'Lưu mọi thông báo đã tạo vào lịch sử tự động' },
                  { id: 'typingEffect', label: 'Hiệu ứng gõ chữ (Typing)', desc: 'Hiển thị văn bản với hiệu ứng typing sinh động' },
                  { id: 'sound', label: 'Thông báo âm thanh', desc: 'Phát âm khi tạo thông báo thành công' },
                  { id: 'confirmDelete', label: 'Xác nhận trước khi xóa', desc: 'Hiển thị hộp thoại xác nhận khi xóa lịch sử' },
                ].map(item => (
                  <div key={item.id} className="flex items-center justify-between py-4.5 first:pt-0 last:pb-0">
                    <div>
                      <h4 className="text-[0.88rem] font-semibold mb-0.5">{item.label}</h4>
                      <p className="text-[0.78rem] text-text-muted leading-relaxed">{item.desc}</p>
                    </div>
                    <div 
                      className={`w-11 h-6 rounded-full border border-border2 relative cursor-pointer transition-all duration-250 ${settings[item.id as keyof Settings] ? 'bg-blue-500 border-transparent' : 'bg-surface3'}`}
                      onClick={() => toggleSetting(item.id as keyof Settings)}
                    >
                      <div className={`absolute top-0.5 left-0.5 w-4.5 h-4.5 rounded-full bg-white shadow-md transition-all duration-250 ${settings[item.id as keyof Settings] ? 'translate-x-5' : ''}`} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'defaults' && (
            <div className="card">
              <div className="px-6 py-4.5 border-b border-border flex items-center gap-3">
                <div className="w-8.5 h-8.5 rounded-lg bg-blue-dim flex items-center justify-center text-sm">⚙️</div>
                <h3 className="text-[0.92rem] font-bold">Giá Trị Mặc Định</h3>
              </div>
              <div className="p-6 space-y-4.5">
                <div className="space-y-1.5">
                  <label className="text-[0.73rem] font-bold tracking-wider uppercase text-text-muted">Kênh mặc định</label>
                  <select 
                    className="bg-surface2 border border-border rounded-xl px-4 py-3 w-full outline-none focus:border-blue-500/50"
                    value={defaults.channel}
                    onChange={e => handleDefaultChange('channel', e.target.value)}
                  >
                    <option value="email">📧 Email</option>
                    <option value="sms">💬 SMS</option>
                    <option value="app">📱 In-App</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[0.73rem] font-bold tracking-wider uppercase text-text-muted">Ngôn ngữ mặc định</label>
                  <select 
                    className="bg-surface2 border border-border rounded-xl px-4 py-3 w-full outline-none focus:border-blue-500/50"
                    value={defaults.lang}
                    onChange={e => handleDefaultChange('lang', e.target.value)}
                  >
                    <option value="vi">🇻🇳 Tiếng Việt</option>
                    <option value="en">🇺🇸 English</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[0.73rem] font-bold tracking-wider uppercase text-text-muted">Giọng điệu mặc định</label>
                  <select 
                    className="bg-surface2 border border-border rounded-xl px-4 py-3 w-full outline-none focus:border-blue-500/50"
                    value={defaults.tone}
                    onChange={e => handleDefaultChange('tone', e.target.value)}
                  >
                    <option value="professional">💼 Chuyên nghiệp</option>
                    <option value="friendly">😊 Thân thiện</option>
                    <option value="formal">🏛️ Trang trọng</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[0.73rem] font-bold tracking-wider uppercase text-text-muted">Tên thương hiệu mặc định</label>
                  <input 
                    type="text" 
                    className="bg-surface2 border border-border rounded-xl px-4 py-3 w-full outline-none focus:border-blue-500/50"
                    placeholder="Tên công ty / thương hiệu của bạn"
                    value={defaults.brand}
                    onChange={e => handleDefaultChange('brand', e.target.value)}
                  />
                </div>
                <button className="btn bg-blue-500 text-white border-blue-500 hover:bg-blue-600 mt-2" onClick={() => alert('Đã lưu cài đặt mặc định!')}>
                  💾 Lưu cài đặt
                </button>
              </div>
            </div>
          )}

          {activeTab === 'appearance' && (
            <div className="card">
              <div className="px-6 py-4.5 border-b border-border flex items-center gap-3">
                <div className="w-8.5 h-8.5 rounded-lg bg-blue-dim flex items-center justify-center text-sm">🎨</div>
                <h3 className="text-[0.92rem] font-bold">Giao Diện</h3>
              </div>
              <div className="p-6 space-y-6">
                <div className="flex items-start justify-between gap-5">
                  <div>
                    <h4 className="text-[0.88rem] font-semibold mb-0.5">Màu Nhấn (Accent Color)</h4>
                    <p className="text-[0.78rem] text-text-muted leading-relaxed">Chọn màu chủ đạo cho giao diện</p>
                  </div>
                  <div className="flex flex-wrap gap-2 justify-end">
                    {accentColors.map(c => (
                      <div 
                        key={c.color}
                        className={`w-7 h-7 rounded-full cursor-pointer border-2 transition-all relative flex items-center justify-center ${settings.accentColor === c.color ? 'border-white scale-110' : 'border-transparent hover:scale-115'}`}
                        style={{ backgroundColor: c.color }}
                        onClick={() => setSettings(prev => ({ ...prev, accentColor: c.color }))}
                        title={c.name}
                      >
                        {settings.accentColor === c.color && <Check size={12} className="text-white" />}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex items-center justify-between py-4.5 border-t border-border">
                  <div>
                    <h4 className="text-[0.88rem] font-semibold mb-0.5">Hiệu ứng nền (Canvas)</h4>
                    <p className="text-[0.78rem] text-text-muted leading-relaxed">Bật/tắt hiệu ứng hạt chuyển động</p>
                  </div>
                  <div 
                    className={`w-11 h-6 rounded-full border border-border2 relative cursor-pointer transition-all duration-250 ${settings.bgEffect ? 'bg-blue-500 border-transparent' : 'bg-surface3'}`}
                    onClick={() => toggleSetting('bgEffect')}
                  >
                    <div className={`absolute top-0.5 left-0.5 w-4.5 h-4.5 rounded-full bg-white shadow-md transition-all duration-250 ${settings.bgEffect ? 'translate-x-5' : ''}`} />
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'export' && (
            <div className="card">
              <div className="px-6 py-4.5 border-b border-border flex items-center gap-3">
                <div className="w-8.5 h-8.5 rounded-lg bg-blue-dim flex items-center justify-center text-sm">📥</div>
                <h3 className="text-[0.92rem] font-bold">Xuất Dữ Liệu</h3>
              </div>
              <div className="p-6 space-y-4">
                <p className="text-[0.85rem] text-text-muted leading-relaxed">
                  Xuất toàn bộ lịch sử thông báo của bạn để sao lưu hoặc sử dụng trong ứng dụng khác.
                </p>
                <div className="flex flex-wrap gap-2.5">
                  <button className="btn bg-blue-500 text-white border-blue-500 hover:bg-blue-600">📄 Xuất JSON</button>
                  <button className="btn bg-surface2 text-text-muted border-border hover:text-text-main">📊 Xuất CSV</button>
                  <button className="btn bg-surface2 text-text-muted border-border hover:text-text-main">📝 Xuất TXT</button>
                </div>
                <div className="h-px bg-border my-4" />
                <button className="btn bg-rose-500/15 text-rose-500 border-rose-500/30 hover:bg-rose-500/25" onClick={clearHistory}>
                  🗑 Xóa toàn bộ lịch sử
                </button>
              </div>
            </div>
          )}

          {activeTab === 'about' && (
            <div className="card">
              <div className="px-6 py-4.5 border-b border-border flex items-center gap-3">
                <div className="w-8.5 h-8.5 rounded-lg bg-blue-dim flex items-center justify-center text-sm">ℹ️</div>
                <h3 className="text-[0.92rem] font-bold">Về NotifyPro</h3>
              </div>
              <div className="p-6 text-center py-10">
                <div className="w-16 h-16 bg-linear-to-br from-blue-500 to-violet-500 rounded-[18px] flex items-center justify-center text-3xl mx-auto mb-4 shadow-[0_0_30px_rgba(59,130,246,0.4)]">📣</div>
                <h3 className="font-display text-2xl font-extrabold mb-1.5">NotifyPro Enterprise</h3>
                <p className="text-text-muted text-[0.85rem]">Phiên bản 2.0.0</p>
                <p className="text-text-dim text-[0.78rem] mt-4 leading-relaxed max-w-xs mx-auto">
                  Hệ thống soạn thông báo khách hàng thông minh,<br />được hỗ trợ bởi Google Gemini AI.
                </p>
                <p className="text-text-dim text-[0.75rem] mt-6">© 2026 NotifyPro · Lĩnh vực: Quản lý dự án, CSKH, Giao tiếp doanh nghiệp</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
