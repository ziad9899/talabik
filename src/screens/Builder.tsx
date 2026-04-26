import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Icon } from '../components/Icon';
import { Input, Select } from '../components/Input';
import { PageHeader } from '../components/PageHeader';
import { useApp } from '../state';
import type { FieldType, FormField } from '../types';
import { uid } from '../utils/id';

const TYPE_LABEL: Record<FieldType, string> = {
  text: 'نص قصير',
  textarea: 'نص طويل',
  phone: 'رقم جوال',
  number: 'رقم',
  select: 'قائمة اختيار',
  date: 'تاريخ',
  image: 'صورة',
};

const TYPES: FieldType[] = ['text', 'textarea', 'phone', 'number', 'select', 'date', 'image'];

export function Builder() {
  const { fields, setFields } = useApp();
  const nav = useNavigate();
  const [editingId, setEditingId] = useState<string | null>(null);

  function update(id: string, patch: Partial<FormField>) {
    setFields(fields.map((f) => (f.id === id ? { ...f, ...patch } : f)));
  }

  function move(id: string, dir: -1 | 1) {
    const idx = fields.findIndex((f) => f.id === id);
    const target = idx + dir;
    if (idx < 0 || target < 0 || target >= fields.length) return;
    const next = [...fields];
    [next[idx], next[target]] = [next[target], next[idx]];
    setFields(next);
  }

  function remove(id: string) {
    setFields(fields.filter((f) => f.id !== id));
    if (editingId === id) setEditingId(null);
  }

  function addCustom() {
    const id = uid('field');
    const newField: FormField = {
      id,
      type: 'text',
      label: 'سؤال جديد',
      required: false,
      enabled: true,
    };
    setFields([...fields, newField]);
    setEditingId(id);
  }

  return (
    <div>
      <PageHeader
        title="نموذج الطلب"
        subtitle="فعّل الأسئلة التي تحتاجها فقط، وأضف ما تريد. كل تغيير يُحفظ مباشرة."
        action={
          <Link to="/preview">
            <Button variant="secondary" size="sm" leftIcon={<Icon name="eye" size={16} />}>
              معاينة
            </Button>
          </Link>
        }
      />

      <div className="space-y-3">
        {fields.map((field, idx) => {
          const isEditing = editingId === field.id;
          return (
            <Card key={field.id} padded={false} className={field.enabled ? '' : 'opacity-60'}>
              <div className="p-4">
                <div className="flex items-start gap-3">
                  <div className="flex flex-col gap-1">
                    <button
                      onClick={() => move(field.id, -1)}
                      disabled={idx === 0}
                      className="w-7 h-7 rounded-md hover:bg-ink-100 flex items-center justify-center text-ink-500 disabled:opacity-30"
                      aria-label="نقل لأعلى"
                    >
                      <Icon name="chevron-up" size={16} />
                    </button>
                    <button
                      onClick={() => move(field.id, 1)}
                      disabled={idx === fields.length - 1}
                      className="w-7 h-7 rounded-md hover:bg-ink-100 flex items-center justify-center text-ink-500 disabled:opacity-30"
                      aria-label="نقل لأسفل"
                    >
                      <Icon name="chevron-down" size={16} />
                    </button>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <div className="font-semibold text-ink-900 truncate">
                          {field.label}
                        </div>
                        <div className="text-xs text-ink-500 mt-0.5 flex items-center gap-2">
                          <span>{TYPE_LABEL[field.type]}</span>
                          {field.required && (
                            <span className="text-red-500">إلزامي</span>
                          )}
                        </div>
                      </div>

                      <label className="inline-flex items-center cursor-pointer shrink-0">
                        <input
                          type="checkbox"
                          checked={field.enabled}
                          onChange={(e) => update(field.id, { enabled: e.target.checked })}
                          className="sr-only peer"
                        />
                        <div className="w-10 h-6 bg-ink-200 rounded-full peer peer-checked:bg-brand-700 transition-colors relative">
                          <div className="absolute top-0.5 start-0.5 w-5 h-5 bg-white rounded-full transition-transform peer-checked:translate-x-[-1rem] rtl:peer-checked:translate-x-[-1rem]" />
                        </div>
                      </label>
                    </div>

                    <div className="mt-3 flex items-center gap-2">
                      <button
                        onClick={() => setEditingId(isEditing ? null : field.id)}
                        className="text-xs text-brand-700 font-medium hover:underline"
                      >
                        {isEditing ? 'إغلاق التعديل' : 'تعديل'}
                      </button>
                      {!field.builtin && (
                        <>
                          <span className="text-ink-300">·</span>
                          <button
                            onClick={() => remove(field.id)}
                            className="text-xs text-red-600 font-medium hover:underline"
                          >
                            حذف
                          </button>
                        </>
                      )}
                    </div>

                    {isEditing && (
                      <div className="mt-4 pt-4 border-t border-ink-200 space-y-3">
                        <Input
                          label="نص السؤال"
                          value={field.label}
                          onChange={(e) => update(field.id, { label: e.target.value })}
                        />
                        <Input
                          label="نص توضيحي (اختياري)"
                          value={field.placeholder ?? ''}
                          onChange={(e) => update(field.id, { placeholder: e.target.value })}
                        />
                        {!field.builtin && (
                          <Select
                            label="نوع السؤال"
                            options={TYPES.map((t) => TYPE_LABEL[t])}
                            value={TYPE_LABEL[field.type]}
                            onChange={(e) => {
                              const label = (e.target as HTMLSelectElement).value;
                              const type = TYPES.find((t) => TYPE_LABEL[t] === label) ?? 'text';
                              update(field.id, { type });
                            }}
                          />
                        )}
                        {field.type === 'select' && (
                          <Input
                            label="الخيارات (افصل بفاصلة)"
                            value={(field.options ?? []).join('، ')}
                            onChange={(e) =>
                              update(field.id, {
                                options: e.target.value
                                  .split(/[،,]/)
                                  .map((s) => s.trim())
                                  .filter(Boolean),
                              })
                            }
                          />
                        )}
                        <label className="inline-flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={field.required}
                            onChange={(e) =>
                              update(field.id, { required: e.target.checked })
                            }
                            className="w-4 h-4 rounded border-ink-200 text-brand-700 focus:ring-brand-100"
                          />
                          <span className="text-sm text-ink-700">سؤال إلزامي</span>
                        </label>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <button
        onClick={addCustom}
        className="mt-4 w-full border-2 border-dashed border-ink-200 rounded-xl py-4 text-ink-500 hover:border-brand-600 hover:text-brand-700 hover:bg-brand-50/30 transition-colors flex items-center justify-center gap-2"
      >
        <Icon name="plus" size={18} />
        <span className="text-sm font-medium">إضافة سؤال مخصص</span>
      </button>

      <div className="mt-8 grid grid-cols-2 gap-3">
        <Link to="/preview">
          <Button block size="lg" variant="secondary">
            معاينة كعميل
          </Button>
        </Link>
        <Button block size="lg" onClick={() => nav('/orders')}>
          تم
        </Button>
      </div>
    </div>
  );
}
