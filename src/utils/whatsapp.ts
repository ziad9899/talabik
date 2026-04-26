import type { BusinessProfile, FormField } from '../types';
import { cleanPhone } from './format';

export function buildOrderMessage(
  fields: FormField[],
  values: Record<string, string>,
): string {
  const lines: string[] = ['مرحبًا، وصل طلب جديد:', ''];

  for (const field of fields) {
    if (!field.enabled) continue;
    if (field.type === 'image') continue;
    const v = values[field.id]?.trim();
    if (!v) continue;
    lines.push(`${field.label}:`);
    lines.push(v);
    lines.push('');
  }

  lines.push('المصدر:');
  lines.push('تطبيق طلبك');

  return lines.join('\n');
}

export function buildWaUrl(profile: BusinessProfile, message: string): string {
  const phone = cleanPhone(profile.phone);
  const text = encodeURIComponent(message);
  return `https://wa.me/${phone}?text=${text}`;
}

export function buildWaUrlForCustomer(
  customerPhone: string,
  message: string,
): string {
  const phone = cleanPhone(customerPhone);
  const text = encodeURIComponent(message);
  return `https://wa.me/${phone}?text=${text}`;
}
