import { Outlet } from 'react-router-dom';
import { LogoMark } from '../components/Logo';
import { useApp } from '../state';

export function ClientLayout() {
  const { profile } = useApp();
  return (
    <div className="min-h-full flex flex-col bg-ink-50">
      <header className="bg-white border-b border-ink-200">
        <div className="max-w-2xl mx-auto px-4 h-14 flex items-center justify-center">
          <div className="flex items-center gap-2.5">
            <LogoMark size={26} />
            <div className="text-sm font-bold text-ink-900">
              {profile?.name ?? 'استمارة طلب'}
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <div className="max-w-2xl mx-auto px-4 py-6">
          <Outlet />
        </div>
      </main>

      <footer className="py-5 text-center">
        <p className="text-[11px] text-ink-400">
          بواسطة <span className="text-ink-600 font-semibold">طلبك</span>
        </p>
      </footer>
    </div>
  );
}
