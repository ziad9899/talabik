import { useState } from 'react';
import { useLocation, useNavigate, Navigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { PageHeader } from '../components/PageHeader';
import { useApp } from '../state';
import { cleanPhone } from '../utils/format';
import type { CategoryId } from '../types';

export function OnboardingProfile() {
  const nav = useNavigate();
  const location = useLocation();
  const { setProfile, completeOnboarding } = useApp();

  const stateCategory = (location.state as { category?: CategoryId } | null)?.category;
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});

  if (!stateCategory) {
    return <Navigate to="/onboarding/category" replace />;
  }

  function submit() {
    const newErrors: typeof errors = {};
    if (!name.trim()) newErrors.name = 'الرجاء كتابة اسم النشاط';
    const cleaned = cleanPhone(phone);
    if (!cleaned) newErrors.phone = 'الرجاء كتابة رقم الواتساب';
    else if (cleaned.length < 9) newErrors.phone = 'الرقم يبدو غير مكتمل';
    setErrors(newErrors);
    if (Object.keys(newErrors).length) return;

    setProfile({ name: name.trim(), phone: cleaned, category: stateCategory! });
    completeOnboarding();
    nav('/builder', { replace: true });
  }

  return (
    <div className="max-w-md mx-auto px-4 py-8">
      <PageHeader
        title="عرّفنا بنشاطك"
        subtitle="بنعرضها للعميل في النموذج، وعليها بنحوّل طلباته على واتساب."
      />

      <div className="space-y-4">
        <Input
          label="اسم النشاط"
          required
          placeholder="مثال: استوديو نون"
          value={name}
          onChange={(e) => setName(e.target.value)}
          error={errors.name}
        />
        <Input
          label="رقم واتساب"
          required
          dir="ltr"
          inputMode="tel"
          placeholder="966501234567"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          hint="اكتب الرقم برمز الدولة بدون + أو 00. مثال: 966501234567"
          error={errors.phone}
        />
      </div>

      <div className="mt-8">
        <Button block size="lg" onClick={submit}>
          حفظ ومتابعة
        </Button>
      </div>
    </div>
  );
}
