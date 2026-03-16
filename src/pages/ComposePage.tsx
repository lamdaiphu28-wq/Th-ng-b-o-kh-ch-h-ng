import React, { useState, useEffect, useRef } from 'react';
import { 
  Target, 
  AlertCircle, 
  Settings2, 
  Eye, 
  Zap, 
  Lightbulb,
  Copy,
  Download,
  Save,
  RefreshCw,
  Plus
} from 'lucide-react';
import { Settings, AppDefaults, NotificationEntry, Urgency, Channel, Language, Tone, NotifType, Audience } from '../types';
import { TEMPLATES, TIPS, CHANNEL_LABELS, URGENCY_LABELS } from '../constants';
import { generateNotification } from '../services/geminiService';

interface ComposePageProps {
  settings: Settings;
  defaults: AppDefaults;
  addToHistory: (entry: NotificationEntry) => void;
  historyCount: number;
  initialEntry: NotificationEntry | null;
  onClearEntry: () => void;
}

export const ComposePage: React.FC<ComposePageProps> = ({ settings, defaults, addToHistory, historyCount, initialEntry, onClearEntry }) => {
  const [subject, setSubject] = useState('');
  const [situation, setSituation] = useState('');
  const [timeStart, setTimeStart] = useState('');
  const [timeEnd, setTimeEnd] = useState('');
  const [action, setAction] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState('');
  const [urgency, setUrgency] = useState<Urgency>('medium');
  const [channel, setChannel] = useState<Channel>(defaults.channel);
  const [language, setLanguage] = useState<Language>(defaults.lang);
  const [tone, setTone] = useState<Tone>(defaults.tone);
  const [notifType, setNotifType] = useState<NotifType>('maintenance');
  const [audience, setAudience] = useState<Audience>('all');
  const [brand, setBrand] = useState(defaults.brand);
  const [numVer, setNumVer] = useState(3);
  
  const [isGenerating, setIsGenerating] = useState(false);
  const [results, setResults] = useState<string[]>([]);
  const [activeResultIdx, setActiveResultIdx] = useState(0);
  const [typingText, setTypingText] = useState('');

  const situationRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (initialEntry) {
      setSubject(initialEntry.subject || '');
      setSituation(initialEntry.situation || '');
      setAction(initialEntry.action || '');
      setUrgency(initialEntry.urgency);
      setChannel(initialEntry.channel);
      setLanguage(initialEntry.language);
      setTone(initialEntry.tone);
      setNotifType(initialEntry.notifType);
      setAudience(initialEntry.audience);
      setBrand(initialEntry.brand);
      setTags(initialEntry.tags || []);
      setResults(initialEntry.allVersions || [initialEntry.message]);
      setActiveResultIdx(0);
      onClearEntry();
    }
  }, [initialEntry, onClearEntry]);

  const handleGenerate = async () => {
    if (!situation.trim()) {
      alert('Vui lòng nhập mô tả tình huống!');
      situationRef.current?.focus();
      return;
    }

    setIsGenerating(true);
    setResults([]);
    setTypingText('');

    try {
      const versions = await generateNotification({
        subject, situation, urgency, channel, action,
        timeStart, timeEnd, language, tone, notifType,
        audience, brand, numVer
      });

      setResults(versions);
      setActiveResultIdx(0);

      if (settings.autoSave) {
        addToHistory({
          id: Date.now(),
          situation, subject, urgency, channel, action,
          language, tone, notifType, audience, brand,
          tags: [...tags],
          message: versions[0],
          allVersions: versions,
          ts: new Date().toISOString()
        });
      }
    } catch (error) {
      alert('Lỗi: ' + (error instanceof Error ? error.message : 'Không rõ nguyên nhân'));
    } finally {
      setIsGenerating(false);
    }
  };

  useEffect(() => {
    if (results.length > 0 && settings.typingEffect) {
      let i = 0;
      const fullText = results[activeResultIdx];
      const speed = channel === 'sms' || channel === 'push' ? 10 : 16;
      
      const timer = setInterval(() => {
        if (i < fullText.length) {
          setTypingText(fullText.slice(0, i + 1));
          i++;
        } else {
          clearInterval(timer);
        }
      }, speed);
      
      return () => clearInterval(timer);
    } else if (results.length > 0) {
      setTypingText(results[activeResultIdx]);
    }
  }, [results, activeResultIdx, settings.typingEffect, channel]);

  const handleTagKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      const val = tagInput.trim().replace(/,$/, '');
      if (val && !tags.includes(val)) {
        setTags([...tags, val]);
      }
      setTagInput('');
    } else if (e.key === 'Backspace' && !tagInput && tags.length > 0) {
      setTags(tags.slice(0, -1));
    }
  };

  const loadTemplate = (id: number) => {
    const t = TEMPLATES.find(x => x.id === id);
    if (!t) return;
    setSituation(t.situation);
    setAction(t.action || '');
    setTimeStart(t.timeStart || '');
    setTimeEnd(t.timeEnd || '');
    setUrgency(t.urgency);
    setChannel(t.channel);
    setTone(t.tone);
    setNotifType(t.type);
  };

  const insertVar = (v: string) => {
    setSituation(prev => prev + v);
    situationRef.current?.focus();
  };

  const clearForm = () => {
    setSubject('');
    setSituation('');
    setTimeStart('');
    setTimeEnd('');
    setAction('');
    setTags([]);
    setResults([]);
    setTypingText('');
  };

  return (
    <div className="space-y-7">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="font-display text-[1.7rem] font-extrabold leading-tight">✍️ Soạn Thông Báo</h2>
          <p className="text-[0.88rem] text-text-muted mt-1">Tạo thông báo chuyên nghiệp với AI trong vài giây</p>
        </div>
        <div className="flex gap-2.5">
          <button className="btn bg-surface2 text-text-muted border-border hover:text-text-main hover:border-border2" onClick={clearForm}>
            🗑 Xóa form
          </button>
          <button className="btn bg-blue-500 text-white border-blue-500 hover:bg-blue-600 shadow-[0_2px_12px_rgba(59,130,246,0.3)]" onClick={handleGenerate}>
            ⚡ Tạo nhanh
          </button>
        </div>
      </div>

      {/* Stats Mini Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card p-5 relative group">
          <div className="absolute top-0 left-0 right-0 h-0.5 bg-linear-to-r from-blue-500 to-violet-500" />
          <div className="flex items-center justify-between mb-3.5">
            <div className="w-9 h-9 rounded-lg bg-blue-dim flex items-center justify-center text-lg">📣</div>
            <div className="text-[0.72rem] font-bold px-2 py-0.5 rounded-full bg-emerald-500/12 text-emerald-500">↑ 12%</div>
          </div>
          <div className="font-display text-3xl font-extrabold leading-none">{historyCount}</div>
          <div className="text-[0.78rem] text-text-muted mt-1">Tổng thông báo đã tạo</div>
        </div>
        {/* Other stats cards would go here, simplified for now */}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-6">
        <div className="space-y-5">
          {/* Situation Card */}
          <div className="card">
            <div className="px-6 py-4.5 border-b border-border flex items-center gap-3">
              <div className="w-8.5 h-8.5 rounded-lg bg-blue-dim flex items-center justify-center text-sm">🎯</div>
              <div>
                <h3 className="text-[0.92rem] font-bold">Thông Tin Tình Huống</h3>
                <p className="text-[0.75rem] text-text-muted">Mô tả chi tiết sự cố hoặc cập nhật dịch vụ</p>
              </div>
            </div>
            <div className="p-6 space-y-4.5">
              <div className="space-y-1.5">
                <label className="text-[0.73rem] font-bold tracking-wider uppercase text-text-muted flex items-center gap-1.5">
                  Tiêu Đề / Chủ Đề <span className="text-rose-500">*</span>
                </label>
                <input 
                  type="text" 
                  className="bg-surface2 border border-border rounded-xl px-4 py-3 w-full outline-none focus:border-blue-500/50 focus:ring-3 focus:ring-blue-500/10 transition-all"
                  placeholder="VD: Bảo trì hệ thống thanh toán định kỳ"
                  value={subject}
                  onChange={e => setSubject(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[0.73rem] font-bold tracking-wider uppercase text-text-muted flex items-center gap-1.5">
                  Mô Tả Chi Tiết Tình Huống <span className="text-rose-500">*</span>
                </label>
                <textarea 
                  ref={situationRef}
                  className="bg-surface2 border border-border rounded-xl px-4 py-3 w-full min-h-[110px] outline-none focus:border-blue-500/50 focus:ring-3 focus:ring-blue-500/10 transition-all resize-y leading-relaxed"
                  placeholder="Mô tả rõ: vấn đề gì đang xảy ra, nguyên nhân, phạm vi ảnh hưởng, thời gian dự kiến khắc phục..."
                  value={situation}
                  onChange={e => setSituation(e.target.value)}
                />
                <div className="flex justify-between items-center mt-1">
                  <div className="flex-1 h-0.5 bg-border rounded-full overflow-hidden mr-3">
                    <div 
                      className="h-full bg-linear-to-r from-blue-500 to-violet-500 transition-all duration-300" 
                      style={{ width: `${Math.min(situation.length / 800 * 100, 100)}%` }}
                    />
                  </div>
                  <span className={`text-[0.7rem] ${situation.length > 800 ? 'text-rose-500' : 'text-text-dim'}`}>
                    {situation.length} / 800
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[0.73rem] font-bold tracking-wider uppercase text-text-muted">Thời Gian Bắt Đầu</label>
                  <input 
                    type="text" 
                    className="bg-surface2 border border-border rounded-xl px-4 py-3 w-full outline-none focus:border-blue-500/50"
                    placeholder="VD: 23:00 ngày 15/06"
                    value={timeStart}
                    onChange={e => setTimeStart(e.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[0.73rem] font-bold tracking-wider uppercase text-text-muted">Thời Gian Kết Thúc</label>
                  <input 
                    type="text" 
                    className="bg-surface2 border border-border rounded-xl px-4 py-3 w-full outline-none focus:border-blue-500/50"
                    placeholder="VD: 01:00 ngày 16/06"
                    value={timeEnd}
                    onChange={e => setTimeEnd(e.target.value)}
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-[0.73rem] font-bold tracking-wider uppercase text-text-muted">Hành Động Yêu Cầu Khách Hàng</label>
                <input 
                  type="text" 
                  className="bg-surface2 border border-border rounded-xl px-4 py-3 w-full outline-none focus:border-blue-500/50"
                  placeholder="VD: Đặt lại mật khẩu, liên hệ hotline..."
                  value={action}
                  onChange={e => setAction(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[0.73rem] font-bold tracking-wider uppercase text-text-muted">Thẻ / Tag</label>
                <div className="flex flex-wrap gap-1.5 bg-surface2 border border-border rounded-xl px-3 py-2 min-h-[46px] cursor-text" onClick={() => document.getElementById('tag-input')?.focus()}>
                  {tags.map((tag, i) => (
                    <span key={i} className="bg-blue-dim text-blue-500 border border-blue-500/30 rounded-full px-2.5 py-0.5 text-[0.76rem] font-semibold flex items-center gap-1">
                      {tag}
                      <button onClick={() => setTags(tags.filter((_, idx) => idx !== i))} className="opacity-60 hover:opacity-100">×</button>
                    </span>
                  ))}
                  <input 
                    id="tag-input"
                    type="text" 
                    className="bg-transparent border-none outline-none text-[0.85rem] flex-1 min-w-[80px]"
                    placeholder={tags.length === 0 ? "thêm tag..." : ""}
                    value={tagInput}
                    onChange={e => setTagInput(e.target.value)}
                    onKeyDown={handleTagKeyDown}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Urgency & Channel Card */}
          <div className="card">
            <div className="px-6 py-4.5 border-b border-border flex items-center gap-3">
              <div className="w-8.5 h-8.5 rounded-lg bg-blue-dim flex items-center justify-center text-sm">🚨</div>
              <div>
                <h3 className="text-[0.92rem] font-bold">Mức Độ & Kênh Phân Phối</h3>
                <p className="text-[0.75rem] text-text-muted">Chọn mức khẩn cấp và kênh thông báo</p>
              </div>
            </div>
            <div className="p-6 space-y-6">
              <div className="space-y-3">
                <label className="text-[0.73rem] font-bold tracking-wider uppercase text-text-muted">Mức Độ Khẩn Cấp <span className="text-rose-500">*</span></label>
                <div className="grid grid-cols-3 gap-2.5">
                  {(['low', 'medium', 'high'] as Urgency[]).map(u => (
                    <label 
                      key={u} 
                      className={`cursor-pointer border-1.5 rounded-xl p-3 text-center transition-all duration-250 ${
                        urgency === u 
                        ? (u === 'low' ? 'border-emerald-500 bg-em-dim text-emerald-500' : u === 'medium' ? 'border-amber-500 bg-am-dim text-amber-500' : 'border-rose-500 bg-rose-dim text-rose-500 animate-pulse')
                        : 'bg-surface2 border-border hover:border-border2'
                      }`}
                    >
                      <input type="radio" className="hidden" name="urgency" value={u} checked={urgency === u} onChange={() => setUrgency(u)} />
                      <span className="block text-xl mb-1">{u === 'low' ? '🟢' : u === 'medium' ? '🟡' : '🔴'}</span>
                      <span className="block text-[0.8rem] font-bold">{u === 'low' ? 'Thấp' : u === 'medium' ? 'Trung Bình' : 'Cao'}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[0.73rem] font-bold tracking-wider uppercase text-text-muted">Kênh Thông Báo <span className="text-rose-500">*</span></label>
                <div className="grid grid-cols-3 gap-2.5">
                  {(['email', 'sms', 'app', 'push', 'zalo', 'banner'] as Channel[]).map(c => (
                    <label 
                      key={c} 
                      className={`cursor-pointer border-1.5 rounded-xl p-4 text-center transition-all duration-250 ${
                        channel === c 
                        ? 'border-blue-500 bg-blue-dim text-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.12)]'
                        : 'bg-surface2 border-border hover:border-border2'
                      }`}
                    >
                      <input type="radio" className="hidden" name="channel" value={c} checked={channel === c} onChange={() => setChannel(c)} />
                      <span className="block text-2xl mb-1.5">{c === 'email' ? '📧' : c === 'sms' ? '💬' : c === 'app' ? '📱' : c === 'push' ? '🔔' : c === 'zalo' ? '💙' : '🏳️'}</span>
                      <span className="block text-[0.78rem] font-bold capitalize">{c}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Advanced Options Card */}
          <div className="card">
            <div className="px-6 py-4.5 border-b border-border flex items-center gap-3">
              <div className="w-8.5 h-8.5 rounded-lg bg-blue-dim flex items-center justify-center text-sm">🎛️</div>
              <div>
                <h3 className="text-[0.92rem] font-bold">Tùy Chọn Nâng Cao</h3>
                <p className="text-[0.75rem] text-text-muted">Điều chỉnh giọng điệu, ngôn ngữ và phong cách</p>
              </div>
            </div>
            <div className="p-6 space-y-4.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[0.73rem] font-bold tracking-wider uppercase text-text-muted">Ngôn Ngữ</label>
                  <select className="bg-surface2 border border-border rounded-xl px-4 py-3 w-full outline-none focus:border-blue-500/50" value={language} onChange={e => setLanguage(e.target.value as Language)}>
                    <option value="vi">🇻🇳 Tiếng Việt</option>
                    <option value="en">🇺🇸 English</option>
                    <option value="both">🔀 Song ngữ Vi + En</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[0.73rem] font-bold tracking-wider uppercase text-text-muted">Giọng Điệu</label>
                  <select className="bg-surface2 border border-border rounded-xl px-4 py-3 w-full outline-none focus:border-blue-500/50" value={tone} onChange={e => setTone(e.target.value as Tone)}>
                    <option value="professional">💼 Chuyên nghiệp</option>
                    <option value="friendly">😊 Thân thiện</option>
                    <option value="formal">🏛️ Trang trọng</option>
                    <option value="concise">⚡ Cực ngắn gọn</option>
                    <option value="empathetic">🤝 Thông cảm</option>
                    <option value="direct">🎯 Thẳng thắn</option>
                  </select>
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-[0.73rem] font-bold tracking-wider uppercase text-text-muted">Tên Doanh Nghiệp / Thương Hiệu</label>
                <input 
                  type="text" 
                  className="bg-surface2 border border-border rounded-xl px-4 py-3 w-full outline-none focus:border-blue-500/50"
                  placeholder="VD: Công ty TNHH ABC, Ngân hàng XYZ..."
                  value={brand}
                  onChange={e => setBrand(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[0.73rem] font-bold tracking-wider uppercase text-text-muted flex items-center gap-1.5">
                  🔗 Biến Nhanh – Click để chèn
                </label>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {['{{TÊN_KHÁCH_HÀNG}}', '{{THỜI_GIAN}}', '{{HOTLINE}}', '{{WEBSITE}}', '{{MÃ_ĐƠN}}', '{{SỐ_TIỀN}}'].map(v => (
                    <span key={v} className="bg-violet-dim text-violet-500 border border-violet-500/30 rounded-full px-2.5 py-0.5 text-[0.73rem] font-semibold cursor-pointer hover:bg-violet-500/25 hover:scale-105 transition-all font-mono" onClick={() => insertVar(v)}>
                      {v}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <button 
            className="btn-generate group" 
            onClick={handleGenerate}
            disabled={isGenerating}
          >
            <div className="flex items-center gap-2.5 relative z-10">
              {isGenerating ? (
                <div className="w-4.5 h-4.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <Zap size={18} />
              )}
              <span>{isGenerating ? 'AI đang soạn thảo...' : '✨ Tạo Thông Báo với AI'}</span>
            </div>
          </button>

          {isGenerating && (
            <div className="h-[3px] bg-border rounded-full overflow-hidden mt-3">
              <div className="h-full bg-linear-to-r from-blue-500 via-violet-500 to-cyan-500 bg-[length:200%_100%] animate-[loading-move_1.5s_ease_infinite] transition-all duration-400 w-[88%]" />
            </div>
          )}

          {/* Result Panel */}
          {results.length > 0 && (
            <div className="animate-slide-up">
              <div className="card shadow-[0_24px_60px_rgba(0,0,0,0.5)]">
                <div className="px-6 py-4.5 border-b border-border bg-linear-to-br from-blue-500/5 to-transparent flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`badge badge-${urgency}`}>{URGENCY_LABELS[urgency]}</span>
                    <span className="badge badge-channel">{CHANNEL_LABELS[channel]}</span>
                    <span className="badge border border-emerald-500/25 bg-em-dim text-emerald-500">✅ Tạo thành công</span>
                  </div>
                  <div className="flex gap-2 flex-wrap">
                    <button className="btn-sm bg-blue-dim border-blue-500/30 text-blue-500 hover:bg-blue-500/25" onClick={() => {
                      navigator.clipboard.writeText(results[activeResultIdx]);
                      alert('Đã sao chép!');
                    }}>
                      <Copy size={14} /> Sao chép
                    </button>
                    <button className="btn-sm bg-surface2 border-border text-text-muted hover:text-text-main" onClick={() => {
                      const blob = new Blob([results[activeResultIdx]], { type: 'text/plain' });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = `thong-bao-${Date.now()}.txt`;
                      a.click();
                    }}>
                      <Download size={14} /> Xuất file
                    </button>
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  {results.length > 1 && (
                    <div className="flex gap-1.5 flex-wrap">
                      {results.map((_, i) => (
                        <button 
                          key={i} 
                          className={`px-3 py-1 rounded-full text-[0.75rem] font-semibold transition-all ${
                            activeResultIdx === i ? 'bg-blue-dim text-blue-500 border border-blue-500/30' : 'bg-surface2 text-text-muted border border-border hover:text-text-main'
                          }`}
                          onClick={() => setActiveResultIdx(i)}
                        >
                          Phiên bản {i + 1}
                        </button>
                      ))}
                    </div>
                  )}
                  <div className="bg-surface2 border border-border rounded-xl p-5 text-[0.9rem] leading-relaxed whitespace-pre-wrap min-h-[80px] relative">
                    {typingText}
                    {typingText.length < results[activeResultIdx].length && (
                      <span className="inline-block w-0.5 h-[1.1em] bg-blue-500 ml-0.5 align-text-bottom animate-blink" />
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="space-y-5">
          {/* Preview Card */}
          <div className="card">
            <div className="px-6 py-4.5 border-b border-border flex items-center gap-3">
              <div className="w-8.5 h-8.5 rounded-lg bg-blue-dim flex items-center justify-center text-sm">👁️</div>
              <div>
                <h3 className="text-[0.92rem] font-bold">Xem Trước</h3>
                <p className="text-[0.75rem] text-text-muted">Kết quả sẽ hiển thị ở đây</p>
              </div>
            </div>
            <div className="p-4">
              <div className="bg-surface2 border border-border rounded-xl p-4.5 min-h-[160px] flex flex-col items-center justify-center text-center gap-2 text-text-dim transition-all">
                {typingText ? (
                  <div className="text-left w-full text-[0.82rem] leading-relaxed text-text-main">
                    {typingText.slice(0, 220)}{typingText.length > 220 ? '…' : ''}
                  </div>
                ) : (
                  <>
                    <span className="text-4xl animate-bounce-slow">✨</span>
                    <p className="text-[0.78rem] leading-relaxed">
                      Điền thông tin và nhấn<br /><strong>Tạo Thông Báo</strong> để bắt đầu
                    </p>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Quick Templates Card */}
          <div className="card">
            <div className="px-6 py-4.5 border-b border-border flex items-center gap-3">
              <div className="w-8.5 h-8.5 rounded-lg bg-blue-dim flex items-center justify-center text-sm">⚡</div>
              <div>
                <h3 className="text-[0.92rem] font-bold">Mẫu Nhanh</h3>
                <p className="text-[0.75rem] text-text-muted">Click để điền tự động</p>
              </div>
            </div>
            <div className="p-3 space-y-2">
              {TEMPLATES.slice(0, 6).map(t => (
                <div 
                  key={t.id} 
                  className="bg-surface2 border border-border rounded-xl p-3.5 cursor-pointer transition-all hover:border-blue-500/30 hover:bg-surface3 group flex items-start gap-3"
                  onClick={() => loadTemplate(t.id)}
                >
                  <span className="text-xl shrink-0 mt-0.5">{t.icon}</span>
                  <div className="min-w-0 flex-1">
                    <div className="text-[0.82rem] font-bold truncate">{t.name}</div>
                    <div className="text-[0.73rem] text-text-muted truncate mt-0.5">{t.situation}</div>
                    <span className={`inline-block mt-1.5 px-2 py-0.5 rounded-full text-[0.63rem] font-bold ${
                      t.urgency === 'high' ? 'bg-rose-dim text-rose-500' : t.urgency === 'medium' ? 'bg-am-dim text-amber-500' : 'bg-em-dim text-emerald-500'
                    }`}>
                      {t.urgency === 'high' ? 'Cao' : t.urgency === 'medium' ? 'TB' : 'Thấp'}
                    </span>
                  </div>
                  <span className="text-text-dim opacity-0 group-hover:opacity-100 transition-all translate-x-1">›</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tips Card */}
          <div className="card">
            <div className="px-6 py-4.5 border-b border-border flex items-center gap-3">
              <div className="w-8.5 h-8.5 rounded-lg bg-blue-dim flex items-center justify-center text-sm">💡</div>
              <div>
                <h3 className="text-[0.92rem] font-bold">Mẹo Viết Thông Báo</h3>
                <p className="text-[0.75rem] text-text-muted">Để thông báo hiệu quả hơn</p>
              </div>
            </div>
            <div className="p-4 space-y-2">
              {TIPS.map((tip, i) => (
                <div key={i} className="flex gap-2.5 items-start py-2 border-b border-border last:border-none">
                  <span className="text-lg shrink-0">{tip.icon}</span>
                  <span className="text-[0.78rem] text-text-muted leading-relaxed">{tip.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
