import { GoogleGenAI } from "@google/genai";
import { Urgency, Channel, Language, Tone, NotifType, Audience } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

interface GenerateParams {
  subject: string;
  situation: string;
  urgency: Urgency;
  channel: Channel;
  action: string;
  timeStart: string;
  timeEnd: string;
  language: Language;
  tone: Tone;
  notifType: NotifType;
  audience: Audience;
  brand: string;
  numVer: number;
}

export async function generateNotification(params: GenerateParams): Promise<string[]> {
  const {
    subject, situation, urgency, channel, action,
    timeStart, timeEnd, language, tone, notifType,
    audience, brand, numVer
  } = params;

  const channelGuide = {
    email: 'Email đầy đủ (3–6 câu). Bắt đầu bằng dòng "Subject: <tiêu đề email>".',
    sms: 'SMS cực ngắn, TỐI ĐA 160 ký tự, không tiêu đề, không lời chào dài.',
    app: 'In-App notification ngắn gọn 2–3 câu, thân thiện.',
    push: 'Push notification CỰC NGẮN, tối đa 100 ký tự.',
    zalo: 'Zalo OA – thân thiện, 2–4 câu, emoji phù hợp.',
    banner: 'Web Banner – CHỈ 1 dòng tiêu đề ngắn + 1 dòng mô tả phụ.',
  };

  const urgGuide = {
    low: 'thông tin thường, nhẹ nhàng',
    medium: 'cần chú ý, ảnh hưởng dịch vụ',
    high: 'KHẨN CẤP – mở đầu bằng từ/cụm gây chú ý ngay'
  };

  const toneGuide = {
    professional: 'chuyên nghiệp, rõ ràng, lịch sự',
    friendly: 'thân thiện, ấm áp, gần gũi',
    formal: 'trang trọng, nghiêm túc',
    concise: 'cực ngắn gọn, thẳng vào vấn đề',
    empathetic: 'đồng cảm sâu sắc, xin lỗi chân thành',
    direct: 'thẳng thắn, không vòng vo'
  };

  const audMap = {
    all: 'tất cả khách hàng',
    premium: 'khách hàng Premium/VIP',
    new: 'khách hàng mới',
    enterprise: 'đối tác doanh nghiệp',
    retail: 'khách hàng lẻ'
  };

  const langInstr = language === 'vi' ? 'Viết Tiếng Việt.' : language === 'en' ? 'Write in English only.' : 'Viết song ngữ: Tiếng Việt đầy đủ trước, sau đó dòng phân cách "---EN---", rồi bản English đầy đủ bên dưới.';
  const verInstr = numVer > 1 ? `Tạo ĐÚNG ${numVer} phiên bản với cách diễn đạt khác nhau. Phân cách bằng dòng "===PHIÊN BẢN 2===" (và "===PHIÊN BẢN 3===" nếu cần).` : '';

  const prompt = `Bạn là chuyên gia truyền thông doanh nghiệp. Hãy soạn thông báo gửi khách hàng theo thông tin sau:

• Tiêu đề/chủ đề: ${subject || '(không có)'}
• Tình huống: ${situation}
• Loại thông báo: ${notifType}
• Thời gian: ${timeStart ? 'Bắt đầu ' + timeStart : ''}${timeEnd ? ' – Kết thúc ' + timeEnd : ''}
• Mức khẩn cấp: ${urgGuide[urgency]}
• Kênh phân phối: ${channelGuide[channel]}
• Giọng điệu: ${toneGuide[tone]}
• Đối tượng: ${audMap[audience]}
${brand ? '• Tên thương hiệu: ' + brand : ''}
${action ? '• Hành động yêu cầu khách hàng: ' + action : ''}
${langInstr}
${verInstr}

Chỉ trả về nội dung thông báo hoàn chỉnh, không giải thích, không dùng markdown (không ** hay ##).`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });

    const rawText = response.text || "";
    if (!rawText) throw new Error("Phản hồi rỗng từ AI");

    const versions = rawText
      .split(/===PHIÊN BẢN \d+===/)
      .map(v => v.trim())
      .filter(Boolean);

    return versions.length > 0 ? versions : [rawText];
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
}
