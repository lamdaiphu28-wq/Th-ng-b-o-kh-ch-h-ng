export type Urgency = 'low' | 'medium' | 'high';
export type Channel = 'email' | 'sms' | 'app' | 'push' | 'zalo' | 'banner';
export type Language = 'vi' | 'en' | 'both';
export type Tone = 'professional' | 'friendly' | 'formal' | 'concise' | 'empathetic' | 'direct';
export type NotifType = 'maintenance' | 'incident' | 'update' | 'payment' | 'security' | 'promotion' | 'policy' | 'custom';
export type Audience = 'all' | 'premium' | 'new' | 'enterprise' | 'retail';

export interface NotificationEntry {
  id: number;
  situation: string;
  subject: string;
  urgency: Urgency;
  channel: Channel;
  action: string;
  language: Language;
  tone: Tone;
  notifType: NotifType;
  audience: Audience;
  brand: string;
  tags: string[];
  message: string;
  allVersions: string[];
  ts: string;
}

export interface Settings {
  autoSave: boolean;
  typingEffect: boolean;
  sound: boolean;
  confirmDelete: boolean;
  bgEffect: boolean;
  accentColor: string;
}

export interface AppDefaults {
  channel: Channel;
  lang: Language;
  tone: Tone;
  brand: string;
}
