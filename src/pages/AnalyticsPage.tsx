import React, { useMemo } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';
import { NotificationEntry } from '../types';

interface AnalyticsPageProps {
  history: NotificationEntry[];
}

export const AnalyticsPage: React.FC<AnalyticsPageProps> = ({ history }) => {
  const stats = useMemo(() => {
    const chanCount: Record<string, number> = { email: 0, sms: 0, app: 0, push: 0, zalo: 0, banner: 0 };
    const urgCount: Record<string, number> = { low: 0, medium: 0, high: 0 };
    const byDay: Record<string, number> = {};
    
    const now = new Date();
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const d = new Date();
      d.setDate(now.getDate() - i);
      return d.toLocaleDateString('vi-VN', { weekday: 'short' });
    }).reverse();

    const last7DaysFull = Array.from({ length: 7 }, (_, i) => {
      const d = new Date();
      d.setDate(now.getDate() - i);
      return d.toDateString();
    });

    history.forEach(h => {
      if (chanCount[h.channel] !== undefined) chanCount[h.channel]++;
      if (urgCount[h.urgency] !== undefined) urgCount[h.urgency]++;
      
      const d = new Date(h.ts);
      const dateStr = d.toDateString();
      if (last7DaysFull.includes(dateStr)) {
        byDay[dateStr] = (byDay[dateStr] || 0) + 1;
      }
    });

    const barData = last7DaysFull.map((dateStr, i) => ({
      name: last7Days[i],
      count: byDay[dateStr] || 0
    })).reverse();

    const pieData = Object.entries(chanCount)
      .filter(([_, val]) => val > 0)
      .map(([name, value]) => ({ name, value }));

    return { chanCount, urgCount, barData, pieData };
  }, [history]);

  const COLORS = ['#3b82f6', '#f59e0b', '#10b981', '#8b5cf6', '#06b6d4', '#f43f5e'];

  return (
    <div className="space-y-7">
      <div className="page-header">
        <div className="page-title">
          <h2 className="font-display text-[1.7rem] font-extrabold leading-tight">📊 Phân Tích & Báo Cáo</h2>
          <p className="text-[0.88rem] text-text-muted mt-1">Thống kê hoạt động tạo thông báo của bạn</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card p-5 relative group">
          <div className="absolute top-0 left-0 right-0 h-0.5 bg-blue-500" />
          <div className="flex items-center justify-between mb-3.5">
            <div className="w-9 h-9 rounded-lg bg-blue-dim flex items-center justify-center text-lg">📣</div>
          </div>
          <div className="font-display text-3xl font-extrabold leading-none">{history.length}</div>
          <div className="text-[0.78rem] text-text-muted mt-1">Tổng thông báo đã lưu</div>
        </div>
        <div className="card p-5 relative group">
          <div className="absolute top-0 left-0 right-0 h-0.5 bg-cyan-500" />
          <div className="flex items-center justify-between mb-3.5">
            <div className="w-9 h-9 rounded-lg bg-cyan-dim flex items-center justify-center text-lg">📧</div>
          </div>
          <div className="font-display text-3xl font-extrabold leading-none">{stats.chanCount.email}</div>
          <div className="text-[0.78rem] text-text-muted mt-1">Email</div>
        </div>
        <div className="card p-5 relative group">
          <div className="absolute top-0 left-0 right-0 h-0.5 bg-emerald-500" />
          <div className="flex items-center justify-between mb-3.5">
            <div className="w-9 h-9 rounded-lg bg-em-dim flex items-center justify-center text-lg">💬</div>
          </div>
          <div className="font-display text-3xl font-extrabold leading-none">{stats.chanCount.sms}</div>
          <div className="text-[0.78rem] text-text-muted mt-1">SMS</div>
        </div>
        <div className="card p-5 relative group">
          <div className="absolute top-0 left-0 right-0 h-0.5 bg-amber-500" />
          <div className="flex items-center justify-between mb-3.5">
            <div className="w-9 h-9 rounded-lg bg-am-dim flex items-center justify-center text-lg">🔴</div>
          </div>
          <div className="font-display text-3xl font-extrabold leading-none">{stats.urgCount.high}</div>
          <div className="text-[0.78rem] text-text-muted mt-1">Thông báo khẩn cấp</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <div className="px-6 py-4.5 border-b border-border flex items-center gap-3">
            <div className="w-8.5 h-8.5 rounded-lg bg-blue-dim flex items-center justify-center text-sm">📈</div>
            <div>
              <h3 className="text-[0.92rem] font-bold">Thông Báo Theo Ngày</h3>
            </div>
          </div>
          <div className="p-6 h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.barData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#161a2e" />
                <XAxis dataKey="name" stroke="#4b5a72" fontSize={12} />
                <YAxis stroke="#4b5a72" fontSize={12} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0d1020', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '12px' }}
                  itemStyle={{ color: '#e2e8f6' }}
                />
                <Bar dataKey="count" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <div className="px-6 py-4.5 border-b border-border flex items-center gap-3">
            <div className="w-8.5 h-8.5 rounded-lg bg-blue-dim flex items-center justify-center text-sm">🥧</div>
            <div>
              <h3 className="text-[0.92rem] font-bold">Phân Bổ Kênh</h3>
            </div>
          </div>
          <div className="p-6 h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={stats.pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {stats.pieData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0d1020', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '12px' }}
                  itemStyle={{ color: '#e2e8f6' }}
                />
                <Legend verticalAlign="bottom" height={36} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
