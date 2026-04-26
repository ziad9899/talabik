import type { FormField } from '../types';
import { Input, Select, Textarea } from './Input';
import { Icon } from './Icon';

interface FieldProps {
  field: FormField;
  value: string;
  onChange: (v: string) => void;
  disabled?: boolean;
  error?: string;
}

export function FieldRenderer({ field, value, onChange, disabled, error }: FieldProps) {
  const common = {
    label: field.label,
    required: field.required,
    placeholder: field.placeholder,
    disabled,
    error,
    name: field.id,
    value,
  };

  switch (field.type) {
    case 'textarea':
      return (
        <Textarea
          {...common}
          rows={4}
          onChange={(e) => onChange(e.target.value)}
        />
      );
    case 'select':
      return (
        <Select
          {...common}
          options={field.options ?? []}
          placeholder={field.placeholder ?? 'اختر'}
          onChange={(e) => onChange((e.target as HTMLSelectElement).value)}
        />
      );
    case 'phone':
      return (
        <Input
          {...common}
          type="tel"
          inputMode="tel"
          dir="ltr"
          onChange={(e) => onChange(e.target.value)}
        />
      );
    case 'number':
      return (
        <Input
          {...common}
          type="number"
          inputMode="numeric"
          onChange={(e) => onChange(e.target.value)}
        />
      );
    case 'date':
      return (
        <Input
          {...common}
          type="date"
          onChange={(e) => onChange(e.target.value)}
        />
      );
    case 'image':
      return (
        <div className="w-full">
          <label className="field-label">
            {field.label}
            {field.required && <span className="text-red-500 ms-1">*</span>}
          </label>
          <div className="border-2 border-dashed border-ink-200 rounded-lg p-5 text-center bg-ink-50/50">
            <div className="mx-auto w-9 h-9 rounded-full bg-white border border-ink-200 flex items-center justify-center text-ink-500 mb-2">
              <Icon name="image" size={18} />
            </div>
            <p className="text-sm text-ink-500">إرفاق صورة</p>
            <p className="text-xs text-ink-400 mt-1">
              ميزة الإرفاق ستفعّل في النسخة الكاملة
            </p>
          </div>
        </div>
      );
    case 'text':
    default:
      return (
        <Input
          {...common}
          type="text"
          onChange={(e) => onChange(e.target.value)}
        />
      );
  }
}
