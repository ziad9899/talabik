import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { FieldRenderer } from '../components/Field';
import { Icon } from '../components/Icon';
import { LogoMark } from '../components/Logo';
import { PageHeader } from '../components/PageHeader';
import { useApp } from '../state';

export function Preview() {
  const { fields, profile } = useApp();
  const nav = useNavigate();
  const enabled = fields.filter((f) => f.enabled);

  return (
    <div>
      <PageHeader
        title="معاينة النموذج"
        subtitle="هذي الطريقة اللي بيشوف فيها العميل النموذج."
        back={
          <button
            onClick={() => nav(-1)}
            className="text-sm text-ink-500 hover:text-ink-900 inline-flex items-center gap-1"
          >
            <Icon name="chevron-left" size={16} />
            <span>رجوع</span>
          </button>
        }
      />

      <div className="bg-ink-100 rounded-2xl p-3">
        <div className="bg-white rounded-xl overflow-hidden border border-ink-200">
          <div className="px-5 py-4 border-b border-ink-200">
            <div className="flex items-center gap-2.5">
              <LogoMark size={26} />
              <div className="text-sm font-bold text-ink-900">
                {profile?.name ?? 'نشاطك'}
              </div>
            </div>
          </div>

          <div className="p-5">
            <h2 className="text-lg font-bold text-ink-900">طلب خدمة جديد</h2>
            <p className="text-sm text-ink-500 mt-1">
              عبّئ بياناتك ويوصلنا طلبك مباشرة.
            </p>

            <div className="mt-5 space-y-4 pointer-events-none">
              {enabled.map((field) => (
                <FieldRenderer
                  key={field.id}
                  field={field}
                  value=""
                  onChange={() => {}}
                  disabled
                />
              ))}
            </div>

            <div className="mt-6">
              <Button block size="lg" disabled>
                إرسال الطلب
              </Button>
            </div>
          </div>
        </div>
      </div>

      <Card className="mt-6">
        <div className="flex items-start gap-3">
          <div className="shrink-0 w-9 h-9 rounded-lg bg-brand-50 text-brand-700 flex items-center justify-center">
            <Icon name="link" size={18} />
          </div>
          <div className="min-w-0 flex-1">
            <div className="font-semibold text-ink-900">جرّبه كأنك عميل</div>
            <p className="text-sm text-ink-500 mt-1 leading-relaxed">
              افتح النموذج كأنك أنت العميل، عبّئه، وشف كيف بيوصلك الطلب.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Link to="/order">
                <Button size="sm" leftIcon={<Icon name="eye" size={16} />}>
                  افتح كعميل
                </Button>
              </Link>
              <Link to="/builder">
                <Button size="sm" variant="secondary" leftIcon={<Icon name="edit" size={16} />}>
                  تعديل النموذج
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
