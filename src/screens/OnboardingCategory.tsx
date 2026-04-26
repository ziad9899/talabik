import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Button } from '../components/Button';
import { PageHeader } from '../components/PageHeader';
import { Icon } from '../components/Icon';
import { CATEGORIES, buildDefaultFields } from '../data/categories';
import { useApp } from '../state';
import type { CategoryId } from '../types';

export function OnboardingCategory() {
  const nav = useNavigate();
  const { setFields } = useApp();
  const [selected, setSelected] = useState<CategoryId | null>(null);

  function next() {
    if (!selected) return;
    setFields(buildDefaultFields(selected));
    nav('/onboarding/profile', { state: { category: selected } });
  }

  return (
    <div className="max-w-xl mx-auto px-4 py-8 pb-32">
      <PageHeader
        title="ما نوع نشاطك؟"
        subtitle="نحضر لك نموذج جاهز يناسب طبيعة عملك. تقدر تعدله لاحقًا."
      />

      <div className="grid grid-cols-2 gap-3">
        {CATEGORIES.map((c) => {
          const active = selected === c.id;
          return (
            <button
              key={c.id}
              onClick={() => setSelected(c.id)}
              className={`text-right rounded-xl border p-4 transition-all ${
                active
                  ? 'border-brand-600 bg-brand-50/40 shadow-soft'
                  : 'border-ink-200 bg-white hover:border-ink-200 hover:bg-ink-50'
              }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="font-semibold text-ink-900">{c.label}</div>
                  <div className="text-xs text-ink-500 mt-1 leading-relaxed">
                    {c.description}
                  </div>
                </div>
                {active && (
                  <div className="w-5 h-5 rounded-full bg-brand-700 text-white flex items-center justify-center shrink-0">
                    <Icon name="check" size={14} />
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>

      <div className="fixed bottom-0 inset-x-0 bg-white/95 backdrop-blur border-t border-ink-200">
        <div className="max-w-xl mx-auto px-4 py-3">
          <Button block size="lg" disabled={!selected} onClick={next}>
            التالي
          </Button>
        </div>
      </div>
    </div>
  );
}
