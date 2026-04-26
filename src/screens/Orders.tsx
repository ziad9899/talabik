import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { EmptyState } from '../components/EmptyState';
import { Icon } from '../components/Icon';
import { PageHeader } from '../components/PageHeader';
import { STATUS_OPTIONS, StatusBadge, statusLabel } from '../components/StatusBadge';
import { useApp } from '../state';
import type { SubmissionStatus } from '../types';
import { formatRelative } from '../utils/format';

type Filter = 'all' | SubmissionStatus;

export function Orders() {
  const { submissions } = useApp();
  const [filter, setFilter] = useState<Filter>('all');
  const [copied, setCopied] = useState(false);

  const filtered = useMemo(() => {
    if (filter === 'all') return submissions;
    return submissions.filter((s) => s.status === filter);
  }, [submissions, filter]);

  const counts = useMemo(() => {
    const c: Record<Filter, number> = {
      all: submissions.length,
      new: 0,
      in_review: 0,
      contacted: 0,
      completed: 0,
    };
    for (const s of submissions) c[s.status]++;
    return c;
  }, [submissions]);

  function copyLink() {
    const url = `${window.location.origin}/order`;
    void navigator.clipboard?.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div>
      <PageHeader
        title="الطلبات"
        subtitle="كل اللي وصلك من عملائك، الأحدث في الأول."
        action={
          <Button
            size="sm"
            variant="secondary"
            onClick={copyLink}
            leftIcon={<Icon name={copied ? 'check' : 'link'} size={16} />}
          >
            {copied ? 'تم النسخ' : 'رابط النموذج'}
          </Button>
        }
      />

      {submissions.length > 0 && (
        <div className="flex gap-2 overflow-x-auto pb-2 mb-4 -mx-1 px-1">
          {(['all', ...STATUS_OPTIONS] as Filter[]).map((f) => {
            const isActive = filter === f;
            const label = f === 'all' ? 'الكل' : statusLabel(f);
            return (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm border transition-colors ${
                  isActive
                    ? 'bg-ink-900 text-white border-ink-900'
                    : 'bg-white text-ink-700 border-ink-200 hover:border-ink-200 hover:bg-ink-50'
                }`}
              >
                {label}
                <span
                  className={`text-xs ${isActive ? 'text-white/80' : 'text-ink-400'}`}
                >
                  {counts[f]}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {filtered.length === 0 ? (
        submissions.length === 0 ? (
          <EmptyState
            icon={<Icon name="inbox" />}
            title="ما وصلك أي طلب لين الحين"
            description="شارك رابط النموذج مع عملائك، وطلباتهم بتظهر لك هنا مرتبة."
            action={
              <div className="flex gap-2">
                <Link to="/order">
                  <Button variant="secondary" leftIcon={<Icon name="eye" size={16} />}>
                    افتح كعميل
                  </Button>
                </Link>
                <Button onClick={copyLink} leftIcon={<Icon name="link" size={16} />}>
                  نسخ رابط النموذج
                </Button>
              </div>
            }
          />
        ) : (
          <EmptyState
            icon={<Icon name="inbox" />}
            title="ما في طلبات بهذه الحالة"
            description="جرّب حالة ثانية من الأعلى."
          />
        )
      ) : (
        <div className="space-y-2.5">
          {filtered.map((s) => (
            <Link key={s.id} to={`/orders/${s.id}`} className="block">
              <Card padded={false} className="hover:border-brand-600/40 transition-colors">
                <div className="p-4 flex items-center justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-ink-900 truncate">
                        {s.customerName || 'عميل بدون اسم'}
                      </h3>
                    </div>
                    <div className="text-xs text-ink-500 mt-1 flex items-center gap-2 flex-wrap">
                      {s.serviceLabel && (
                        <>
                          <span className="truncate">{s.serviceLabel}</span>
                          <span className="text-ink-300">·</span>
                        </>
                      )}
                      <span>{formatRelative(s.createdAt)}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <StatusBadge status={s.status} />
                    <Icon name="chevron-left" size={18} className="text-ink-400" />
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
