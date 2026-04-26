import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { LogoMark } from '../components/Logo';
import { useApp } from '../state';

const NAV = [
  { to: '/orders', label: 'الطلبات', icon: 'inbox' as const },
  { to: '/builder', label: 'النموذج', icon: 'form' as const },
  { to: '/settings', label: 'الإعدادات', icon: 'settings' as const },
];

export function OwnerLayout() {
  const { profile } = useApp();
  const location = useLocation();
  const showNav = !location.pathname.startsWith('/onboarding');

  return (
    <div className="min-h-full flex flex-col">
      <header className="sticky top-0 z-20 bg-white/80 backdrop-blur border-b border-ink-200">
        <div className="max-w-3xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <LogoMark size={30} />
            <div>
              <div className="text-[15px] font-extrabold text-ink-900 leading-none tracking-tight">
                طلبك
              </div>
              {profile && (
                <div className="text-[11px] text-ink-500 mt-1 leading-none">
                  {profile.name}
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <div className="max-w-3xl mx-auto px-4 py-6 pb-28">
          <Outlet />
        </div>
      </main>

      {showNav && (
        <nav className="fixed bottom-0 inset-x-0 bg-white border-t border-ink-200 z-20">
          <div className="max-w-3xl mx-auto grid grid-cols-3">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex flex-col items-center justify-center gap-1 py-2.5 text-xs transition-colors ${
                    isActive
                      ? 'text-brand-700'
                      : 'text-ink-500 hover:text-ink-900'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon
                      name={item.icon}
                      size={20}
                      className={isActive ? 'stroke-[2]' : ''}
                    />
                    <span className={isActive ? 'font-semibold' : ''}>{item.label}</span>
                  </>
                )}
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </div>
  );
}
