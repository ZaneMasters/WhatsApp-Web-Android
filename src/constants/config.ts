export const WHATSAPP_CONFIG = {
  URL: 'https://web.whatsapp.com/',
  ALLOWED_ORIGINS: ['https://*.whatsapp.com', 'https://*.whatsapp.net', 'blob:*'],
  /**
   * User-Agent de Google Chrome en Windows 10/11 (64-bit) actualizado.
   * Necesario para evitar que WhatsApp Web redirija a la página móvil de descarga.
   */
  DESKTOP_USER_AGENT:
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
  PLATFORM: 'Win32',
  VENDOR: 'Google Inc.',
} as const;

export const COLORS = {
  background: '#111B21',
  surface: '#202C33',
  primary: '#00A884',
  primaryDark: '#008069',
  textPrimary: '#E9EDEF',
  textSecondary: '#8696A0',
  border: '#2A3942',
  danger: '#F15C6D',
} as const;

export type ViewMode = 'responsive' | 'desktop';
export type MobilePane = 'chats' | 'conversation';
export type MobileChatFit = 'fit' | 'scroll';
