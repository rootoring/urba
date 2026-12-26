import { siteConfig } from '~/config/site';

/** Ссылка на чат WhatsApp; при переданном тексте открывает чат с готовым сообщением. */
export function whatsAppLink(message?: string): string {
  const base = siteConfig.contacts.whatsappUrl;

  if (!message) return base;

  try {
    const url = new URL(base);
    url.searchParams.set('text', message);
    return url.toString();
  } catch {
    return base;
  }
}
