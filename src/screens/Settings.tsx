import { useState } from 'react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Icon } from '../components/Icon';
import { Input, Select } from '../components/Input';
import { PageHeader } from '../components/PageHeader';
import { CATEGORIES } from '../data/categories';
import { useApp } from '../state';
import { cleanPhone } from '../utils/format';
import type { CategoryId } from '../types';

export function Settings() {
  const { profile, setProfile, resetAll } = useApp();
  const [name, setName] = useState(profile?.name ?? '');
  const [phone, setPhone] = useState(profile?.phone ?? '');
  const [category, setCategory] = useState<CategoryId>(profile?.category ?? 'general');
  const [saved, setSaved] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  function save() {
    if (!name.trim() || !phone.trim()) return;
    setProfile({ name: name.trim(), phone: cleanPhone(phone), category });
    setSaved(true);
    setTimeout(() => setSaved(false), 1800);
  }

  return (
    <div>
      <PageHeader title="الإعدادات" subtitle="عدّل بيانات نشاطك، أو ابدأ من جديد لو حبيت." />

      <Card className="mb-4">
        <div className="text-sm font-semibold text-ink-700 mb-4">بيانات النشاط</div>
        <div className="space-y-4">
          <Input
            label="اسم النشاط"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <Input
            label="رقم واتساب"
            dir="ltr"
            inputMode="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            hint="اكتب الرقم برمز الدولة بدون + أو 00."
          />
          <Select
            label="نوع النشاط"
            options={CATEGORIES.map((c) => c.label)}
            value={CATEGORIES.find((c) => c.id === category)?.label ?? ''}
            onChange={(e) => {
              const label = (e.target as HTMLSelectElement).value;
              const cat = CATEGORIES.find((c) => c.label === label);
              if (cat) setCategory(cat.id);
            }}
            hint="تغيير النوع ما بيعدل أسئلة النموذج، عدّلها من شاشة النموذج."
          />
        </div>
        <div className="mt-5">
          <Button
            onClick={save}
            leftIcon={saved ? <Icon name="check" size={16} /> : undefined}
          >
            {saved ? 'تم الحفظ' : 'حفظ التغييرات'}
          </Button>
        </div>
      </Card>

      <Card className="border-red-100">
        <div className="text-sm font-semibold text-ink-900 mb-1">إعادة تعيين كل البيانات</div>
        <p className="text-xs text-ink-500 mb-3 leading-relaxed">
          بنحذف بيانات نشاطك وكل الطلبات المحفوظة على هذا المتصفح. ما في رجعة.
        </p>
        {!confirmReset ? (
          <Button
            variant="danger"
            size="sm"
            onClick={() => setConfirmReset(true)}
            leftIcon={<Icon name="trash" size={14} />}
          >
            بدء من جديد
          </Button>
        ) : (
          <div className="flex gap-2">
            <Button
              variant="danger"
              size="sm"
              onClick={() => {
                resetAll();
                window.location.href = '/';
              }}
            >
              نعم، احذف كل شيء
            </Button>
            <Button variant="ghost" size="sm" onClick={() => setConfirmReset(false)}>
              إلغاء
            </Button>
          </div>
        )}
      </Card>
    </div>
  );
}
