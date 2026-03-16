import React from 'react';

export const HelpPage: React.FC = () => {
  const helpItems = [
    { icon: '✍️', title: 'Bước 1: Nhập Tình Huống', desc: 'Mô tả chi tiết vấn đề đang xảy ra, bao gồm nguyên nhân, phạm vi ảnh hưởng và thời gian dự kiến.' },
    { icon: '🚨', title: 'Bước 2: Chọn Mức Khẩn Cấp', desc: 'Thấp cho cập nhật thông thường, Trung bình cho sự cố nhỏ, Cao cho gián đoạn nghiêm trọng.' },
    { icon: '📡', title: 'Bước 3: Chọn Kênh', desc: 'Email không giới hạn, SMS ≤160 ký tự, Push ≤100 ký tự. AI tự điều chỉnh độ dài theo kênh.' },
    { icon: '⚙️', title: 'Bước 4: Tùy Chỉnh Nâng Cao', desc: 'Chọn giọng điệu, đối tượng khách hàng, ngôn ngữ và số phiên bản muốn tạo để so sánh.' },
    { icon: '⚡', title: 'Mẫu Nhanh', desc: 'Click vào các mẫu có sẵn để điền thông tin tự động. Tiết kiệm thời gian cho các tình huống phổ biến.' },
    { icon: '🔀', title: 'Nhiều Phiên Bản', desc: 'Tạo đến 3 phiên bản khác nhau cùng lúc để chọn phiên bản phù hợp nhất với tình huống.' },
    { icon: '📊', title: 'Phân Tích', desc: 'Xem thống kê hoạt động tạo thông báo, phân bổ theo kênh và biểu đồ theo ngày.' },
    { icon: '💾', title: 'Xuất Dữ Liệu', desc: 'Xuất toàn bộ lịch sử ra JSON, CSV hoặc TXT để sao lưu hoặc sử dụng trong hệ thống khác.' },
  ];

  return (
    <div className="space-y-7">
      <div className="page-header">
        <div className="page-title">
          <h2 className="font-display text-[1.7rem] font-extrabold leading-tight">❓ Hướng Dẫn Sử Dụng</h2>
          <p className="text-[0.88rem] text-text-muted mt-1">Làm quen với NotifyPro Enterprise</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {helpItems.map((h, i) => (
          <div key={i} className="card">
            <div className="p-6">
              <div className="text-3xl mb-3">{h.icon}</div>
              <h3 className="text-[0.9rem] font-bold mb-1.5">{h.title}</h3>
              <p className="text-[0.78rem] text-text-muted leading-relaxed">{h.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="px-6 py-4.5 border-b border-border flex items-center gap-3">
          <div className="w-8.5 h-8.5 rounded-lg bg-blue-dim flex items-center justify-center text-sm">⌨️</div>
          <h3 className="text-[0.92rem] font-bold">Phím Tắt</h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {[
              ['Ctrl + Enter', 'Tạo thông báo nhanh'],
              ['Ctrl + K', 'Mở tìm kiếm'],
              ['Escape', 'Đóng modal/popup'],
            ].map(([k, v]) => (
              <div key={k} className="flex items-center gap-3 p-3 bg-surface2 rounded-lg border border-border">
                <kbd className="bg-surface3 border border-border2 px-2 py-1 rounded-md text-[0.75rem] font-mono text-text-main">{k}</kbd>
                <span className="text-[0.8rem] text-text-muted">{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
