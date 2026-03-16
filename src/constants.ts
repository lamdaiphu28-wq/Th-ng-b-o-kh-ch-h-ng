import { NotificationEntry, Urgency, Channel, NotifType, Tone } from './types';

export const TEMPLATES = [
  {
    id: 1, category: 'Kỹ thuật', icon: '🔧', name: 'Bảo trì định kỳ',
    urgency: 'medium' as Urgency, channel: 'email' as Channel, type: 'maintenance' as NotifType, tone: 'professional' as Tone,
    situation: 'Hệ thống sẽ tạm dừng để bảo trì nâng cấp định kỳ.',
    timeStart: '22:00 tối nay', timeEnd: '06:00 sáng mai',
    action: 'Vui lòng hoàn tất các giao dịch trước 22:00'
  },
  {
    id: 2, category: 'Khẩn cấp', icon: '🚨', name: 'Sự cố hệ thống khẩn',
    urgency: 'high' as Urgency, channel: 'sms' as Channel, type: 'incident' as NotifType, tone: 'concise' as Tone,
    situation: 'Hệ thống đang gặp sự cố kỹ thuật nghiêm trọng, dịch vụ bị gián đoạn.',
    action: 'Liên hệ hotline 1800-xxxx để được hỗ trợ khẩn cấp'
  },
  {
    id: 3, category: 'Tính năng', icon: '✨', name: 'Ra mắt tính năng mới',
    urgency: 'low' as Urgency, channel: 'app' as Channel, type: 'update' as NotifType, tone: 'friendly' as Tone,
    situation: 'Chúng tôi vừa ra mắt tính năng mới giúp bạn quản lý tài khoản dễ dàng hơn.',
    action: 'Khám phá ngay trong ứng dụng'
  },
  {
    id: 4, category: 'Thanh toán', icon: '💳', name: 'Lỗi thanh toán',
    urgency: 'high' as Urgency, channel: 'email' as Channel, type: 'payment' as NotifType, tone: 'empathetic' as Tone,
    situation: 'Hệ thống thanh toán đang gặp lỗi kỹ thuật. Một số giao dịch có thể bị trì hoãn.',
    action: 'Kiểm tra trạng thái giao dịch trong 24h, liên hệ CSKH nếu cần'
  },
  {
    id: 5, category: 'Bảo mật', icon: '🔒', name: 'Cảnh báo bảo mật',
    urgency: 'high' as Urgency, channel: 'email' as Channel, type: 'security' as NotifType, tone: 'formal' as Tone,
    situation: 'Chúng tôi phát hiện hoạt động đăng nhập bất thường trên tài khoản của bạn.',
    action: 'Đặt lại mật khẩu ngay và bật xác thực 2 lớp'
  },
  {
    id: 6, category: 'Chính sách', icon: '📜', name: 'Thay đổi điều khoản',
    urgency: 'low' as Urgency, channel: 'email' as Channel, type: 'policy' as NotifType, tone: 'formal' as Tone,
    situation: 'Chúng tôi sẽ cập nhật Điều khoản Dịch vụ và Chính sách Bảo mật có hiệu lực từ 01/07/2025.',
    action: 'Đọc và xem xét các thay đổi tại website của chúng tôi'
  },
  {
    id: 7, category: 'Khuyến mãi', icon: '🎁', name: 'Ưu đãi đặc biệt',
    urgency: 'low' as Urgency, channel: 'push' as Channel, type: 'promotion' as NotifType, tone: 'friendly' as Tone,
    situation: 'Chương trình ưu đãi sinh nhật – giảm 30% cho tất cả dịch vụ trong tháng này.',
    action: 'Dùng mã BIRTHDAY30 khi thanh toán'
  },
  {
    id: 8, category: 'Zalo', icon: '💙', name: 'Thông báo qua Zalo',
    urgency: 'medium' as Urgency, channel: 'zalo' as Channel, type: 'maintenance' as NotifType, tone: 'friendly' as Tone,
    situation: 'Nâng cấp ứng dụng phiên bản mới với nhiều cải tiến về hiệu năng.',
    action: 'Cập nhật ứng dụng ngay để trải nghiệm tốt hơn'
  },
];

export const TIPS = [
  { icon: '📏', text: 'SMS: Giữ dưới 160 ký tự, chỉ thông tin cốt lõi.' },
  { icon: '🎯', text: 'Luôn có Call-to-Action rõ ràng, cụ thể.' },
  { icon: '⏰', text: 'Ghi rõ thời gian bắt đầu và kết thúc.' },
  { icon: '🤝', text: 'Thể hiện sự xin lỗi và đồng cảm với khách.' },
  { icon: '📞', text: 'Luôn cung cấp kênh hỗ trợ: hotline/email.' },
];

export const CHANNEL_LABELS: Record<Channel, string> = {
  email: '📧 Email',
  sms: '💬 SMS',
  app: '📱 In-App',
  push: '🔔 Push',
  zalo: '💙 Zalo',
  banner: '🏳️ Banner'
};

export const URGENCY_LABELS: Record<Urgency, string> = {
  low: '🟢 Thấp',
  medium: '🟡 Trung Bình',
  high: '🔴 Cao'
};
