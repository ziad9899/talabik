import { Link, Navigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { Icon } from '../components/Icon';
import { Logo } from '../components/Logo';
import { useApp } from '../state';

const POINTS = [
  {
    icon: 'message' as const,
    title: 'لا تضيع تفاصيل أي طلب',
    desc: 'كل طلب يوصلك في نموذج واضح، بدل ما يتفرّق في رسائل واتساب.',
  },
  {
    icon: 'list' as const,
    title: 'سجل مرتب لطلباتك',
    desc: 'تتابع الطلب من أول ما يصل لين ما يخلص. ولا عميل يضيع منك.',
  },
  {
    icon: 'whatsapp' as const,
    title: 'يفتح واتساب جاهز',
    desc: 'كل طلب يجهّز لك رسالة منسّقة، تضغط ويفتح محادثة العميل بثانية.',
  },
];

export function Welcome() {
  const { onboarded } = useApp();

  if (onboarded) {
    return <Navigate to="/orders" replace />;
  }

  return (
    <div className="min-h-full flex flex-col bg-ink-50">
      <main className="flex-1">
        <div className="max-w-xl mx-auto px-5 pt-12 pb-10">
          <Logo size={36} withWordmark className="mb-10" />

          <h1 className="text-3xl sm:text-[34px] font-extrabold text-ink-900 leading-[1.25] tracking-tight">
            نظّم طلبات عملائك
            <br />
            بدل فوضى الواتساب.
          </h1>
          <p className="mt-4 text-ink-500 leading-relaxed text-[15px]">
            صمّم نموذج يناسب نشاطك، شاركه مع عملائك،
            ويوصلك كل طلب مرتب في مكان واحد. بدون اشتراك ولا تعقيد.
          </p>

          <div className="mt-8 space-y-3">
            {POINTS.map((p) => (
              <div
                key={p.title}
                className="flex items-start gap-3 bg-white border border-ink-200 rounded-xl p-4"
              >
                <div className="shrink-0 w-9 h-9 rounded-lg bg-brand-50 text-brand-700 flex items-center justify-center">
                  <Icon name={p.icon} size={18} />
                </div>
                <div className="min-w-0">
                  <div className="font-semibold text-ink-900 text-[14px]">{p.title}</div>
                  <div className="text-[13px] text-ink-500 mt-0.5 leading-relaxed">
                    {p.desc}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <Link to="/onboarding/category">
              <Button block size="lg" rightIcon={<Icon name="arrow-left" size={18} />}>
                ابدأ تنظيم طلباتك
              </Button>
            </Link>
            <p className="mt-4 text-center text-xs text-ink-400">
              يشتغل من متصفحك مباشرة. بياناتك تبقى عندك على جهازك.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
