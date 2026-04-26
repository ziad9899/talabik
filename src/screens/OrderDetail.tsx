import { useMemo, useState } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Icon } from '../components/Icon';
import { PageHeader } from '../components/PageHeader';
import { STATUS_OPTIONS, statusLabel } from '../components/StatusBadge';
import { useApp } from '../state';
import type { SubmissionStatus } from '../types';
import { formatDate, formatRelative, cleanPhone } from '../utils/format';
import { buildOrderMessage, buildWaUrlForCustomer } from '../utils/whatsapp';

export function OrderDetail() {
  const { id } = useParams<{ id: string }>();
  const nav = useNavigate();
  const { submissions, fields, updateStatus, deleteSubmission } = useApp();
  const [copied, setCopied] = useState(false);
  const [confirmingDelete, setConfirmingDelete] = useState(false);

  const submission = useMemo(
    () => submissions.find((s) => s.id === id),
    [submissions, id],
  );

  if (!submission) {
    return <Navigate to="/orders" replace />;
  }

  const message = buildOrderMessage(fields, submission.values);
  const customerPhoneRaw = submission.values['phone'] ?? '';
  const customerPhone = cleanPhone(customerPhoneRaw);
  const waUrl = customerPhone
    ? buildWaUrlForCustomer(customerPhone, message)
    : null;

  function copy() {
    void navigator.clipboard?.writeText(message);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  function setStatus(s: SubmissionStatus) {
    updateStatus(submission!.id, s);
  }

  function remove() {
    deleteSubmission(submission!.id);
    nav('/orders', { replace: true });
  }

  const visibleFields = fields.filter(
    (f) =>
      f.enabled &&
      f.type !== 'image' &&
      (submission.values[f.id] ?? '').trim() !== '',
  );

  return (
    <div>
      <PageHeader
        title={submission.customerName || 'تفاصيل الطلب'}
        subtitle={`${formatDate(submission.createdAt)} · ${formatRelative(submission.createdAt)}`}
        back={
          <button
            onClick={() => nav('/orders')}
            className="text-sm text-ink-500 hover:text-ink-900 inline-flex items-center gap-1"
          >
            <Icon name="chevron-left" size={16} />
            <span>رجوع للطلبات</span>
          </button>
        }
      />

      <Card className="mb-4">
        <div className="text-sm font-semibold text-ink-700 mb-3">حالة الطلب</div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {STATUS_OPTIONS.map((s) => {
            const active = submission.status === s;
            return (
              <button
                key={s}
                onClick={() => setStatus(s)}
                className={`px-3 py-2 rounded-lg text-sm border transition-colors ${
                  active
                    ? 'bg-brand-700 text-white border-brand-700'
                    : 'bg-white text-ink-700 border-ink-200 hover:border-ink-200 hover:bg-ink-50'
                }`}
              >
                {statusLabel(s)}
              </button>
            );
          })}
        </div>
      </Card>

      <Card className="mb-4">
        <div className="text-sm font-semibold text-ink-700 mb-3">بيانات العميل</div>
        <dl className="divide-y divide-ink-100">
          {visibleFields.map((f) => {
            const v = submission.values[f.id];
            const isPhone = f.type === 'phone';
            return (
              <div
                key={f.id}
                className="py-3 flex items-start justify-between gap-4 first:pt-0 last:pb-0"
              >
                <dt className="text-sm text-ink-500 shrink-0">{f.label}</dt>
                <dd
                  className={`text-sm text-ink-900 font-medium text-end break-words ${
                    isPhone ? 'font-mono' : ''
                  }`}
                  dir={isPhone ? 'ltr' : 'auto'}
                >
                  {f.type === 'textarea' ? (
                    <span className="whitespace-pre-wrap">{v}</span>
                  ) : (
                    v
                  )}
                </dd>
              </div>
            );
          })}
        </dl>
      </Card>

      <div className="grid gap-2.5 mb-4">
        {waUrl ? (
          <a href={waUrl} target="_blank" rel="noopener noreferrer">
            <Button
              block
              size="lg"
              variant="whatsapp"
              leftIcon={<Icon name="whatsapp" size={18} />}
            >
              فتح محادثة العميل في واتساب
            </Button>
          </a>
        ) : (
          <Button block size="lg" variant="whatsapp" disabled>
            رقم العميل غير متوفر
          </Button>
        )}

        <Button
          block
          size="lg"
          variant="secondary"
          onClick={copy}
          leftIcon={<Icon name={copied ? 'check' : 'copy'} size={18} />}
        >
          {copied ? 'تم نسخ التفاصيل' : 'نسخ تفاصيل الطلب'}
        </Button>
      </div>

      {!confirmingDelete ? (
        <button
          onClick={() => setConfirmingDelete(true)}
          className="text-sm text-red-600 hover:underline inline-flex items-center gap-1.5"
        >
          <Icon name="trash" size={14} />
          حذف هذا الطلب
        </button>
      ) : (
        <Card className="border-red-200 bg-red-50/40">
          <div className="text-sm text-ink-900 font-semibold mb-1">تأكيد حذف الطلب؟</div>
          <p className="text-xs text-ink-500 mb-3">ما في رجعة بعد الحذف.</p>
          <div className="flex gap-2">
            <Button size="sm" variant="danger" onClick={remove}>
              نعم، احذف
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setConfirmingDelete(false)}>
              إلغاء
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
}
