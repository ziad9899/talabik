import { Navigate, Route, Routes } from 'react-router-dom';
import { AppProvider, useApp } from './state';
import { OwnerLayout } from './layouts/OwnerLayout';
import { ClientLayout } from './layouts/ClientLayout';
import { Welcome } from './screens/Welcome';
import { OnboardingCategory } from './screens/OnboardingCategory';
import { OnboardingProfile } from './screens/OnboardingProfile';
import { Builder } from './screens/Builder';
import { Preview } from './screens/Preview';
import { ClientForm } from './screens/ClientForm';
import { Orders } from './screens/Orders';
import { OrderDetail } from './screens/OrderDetail';
import { Settings } from './screens/Settings';

function RequireOnboarded({ children }: { children: JSX.Element }) {
  const { onboarded } = useApp();
  if (!onboarded) return <Navigate to="/" replace />;
  return children;
}

function Routed() {
  return (
    <Routes>
      <Route path="/" element={<Welcome />} />

      <Route path="/onboarding/category" element={<OnboardingCategory />} />
      <Route path="/onboarding/profile" element={<OnboardingProfile />} />

      <Route element={<ClientLayout />}>
        <Route path="/order" element={<ClientForm />} />
      </Route>

      <Route element={<OwnerLayout />}>
        <Route
          path="/orders"
          element={
            <RequireOnboarded>
              <Orders />
            </RequireOnboarded>
          }
        />
        <Route
          path="/orders/:id"
          element={
            <RequireOnboarded>
              <OrderDetail />
            </RequireOnboarded>
          }
        />
        <Route
          path="/builder"
          element={
            <RequireOnboarded>
              <Builder />
            </RequireOnboarded>
          }
        />
        <Route
          path="/preview"
          element={
            <RequireOnboarded>
              <Preview />
            </RequireOnboarded>
          }
        />
        <Route
          path="/settings"
          element={
            <RequireOnboarded>
              <Settings />
            </RequireOnboarded>
          }
        />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Routed />
    </AppProvider>
  );
}
