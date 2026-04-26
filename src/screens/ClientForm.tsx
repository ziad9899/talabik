import { useMemo, useState } from 'react';
import { Button } from '../components/Button';
import { FieldRenderer } from '../components/Field';
import { Icon } from '../components/Icon';
import { useApp } from '../state';
import type { Submission } from '../types';
import { uid } from '../utils/id';
import { buildOrderMessage, buildWaUrl } from '../utils/whatsapp';

export function ClientForm() {
  const { fields, profile, addSubmission } = useApp();
  const enabled = useMemo(() => fields.filter((f) => f.enabled), [fields]);

  const [values, setValues] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<Submission | null>(null);

  if (!profile || enabled.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="mx-auto w-12 h-12 rounded-full bg-ink-100 flex items-center justify-center text-ink-500 mb-3">
          <Icon name="form" />
        </div>
        <p className="text-ink-500">ما في نموذج جاهز للعرض الحين.</p>
      </div>
    );
  }

  function setValue(id: string, v: string) {
    setValues((prev) => ({ ...prev, [id]: v }));
    if (errors[id]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
    }
  }

  function submit() {
    const newErrors: Record<string, string> = {};
    for (const f of enabled) {
      if (f.required && f.type !== 'image') {
        const v = (values[f.id] ?? '').trim();
        if (!v) newErrors[f.id] = 'هذا الحقل مطلوب';
      }
    }
    setErrors(newErrors);
    if (Object.keys(newErrors).length) return;

    const submission: Submission = {
      id: uid('sub'),
      createdAt: Date.now(),
      status: 'new',
      values,
      customerName: values['name'] || undefined,
      serviceLabel: values['service'] || undefined,
    };
    addSubmission(submission);
    setSubmitted(submission);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (submitted) {
    const message = buildOrderMessage(fields, submitted.values);
    const waUrl = profile ? buildWaUrl(profile, message) : '#';
    return (
      <div className="bg-white rounded-2xl border border-ink-200 p-6 sm:p-8 text-center">
        <div className="mx-auto w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
          <Icon name="check" size={28} />
        </div>
        <h2 className="text-xl font-bold text-ink-900">وصلنا طلبك</h2>
        <p className="mt-2 text-ink-500 leading-relaxed">
          شكرًا لك، بنتواصل معك قريب. تقدر ترسل نسخة من طلبك
          على واتساب {profile.name} للتأكيد.
        </p>
        <div className="mt-6 grid gap-2">
          <a href={waUrl} target="_blank" rel="noopener noreferrer">
            <Button
              block
              size="lg"
              variant="whatsapp"
              leftIcon={<Icon name="whatsapp" size={18} />}
            >
              إرسال نسخة عبر واتساب
            </Button>
          </a>
          <Button
            block
            size="lg"
            variant="secondary"
            onClick={() => {
              setSubmitted(null);
              setValues({});
            }}
          >
            إرسال طلب آخر
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-ink-200 overflow-hidden">
      <div className="px-5 py-4 border-b border-ink-200">
        <h2 className="text-lg font-bold text-ink-900">طلب خدمة جديد</h2>
        <p className="text-sm text-ink-500 mt-1">
          اكتب بياناتك بوضوح عشان نقدر نخدمك بأفضل شكل.
        </p>
      </div>

      <div className="p-5 space-y-4">
        {enabled.map((field) => (
          <FieldRenderer
            key={field.id}
            field={field}
            value={values[field.id] ?? ''}
            onChange={(v) => setValue(field.id, v)}
            error={errors[field.id]}
          />
        ))}
      </div>

      <div className="px-5 pb-5">
        <Button block size="lg" onClick={submit}>
          إرسال الطلب
        </Button>
      </div>
    </div>
  );
}
