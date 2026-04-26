import type { SubmissionStatus } from '../types';

const STATUS_LABEL: Record<SubmissionStatus, string> = {
  new: 'جديد',
  in_review: 'قيد المراجعة',
  contacted: 'تم التواصل',
  completed: 'مكتمل',
};

const STATUS_STYLE: Record<SubmissionStatus, string> = {
  new: 'bg-blue-50 text-blue-700 border-blue-100',
  in_review: 'bg-amber-50 text-amber-700 border-amber-100',
  contacted: 'bg-purple-50 text-purple-700 border-purple-100',
  completed: 'bg-emerald-50 text-emerald-700 border-emerald-100',
};

export const STATUS_OPTIONS: SubmissionStatus[] = [
  'new',
  'in_review',
  'contacted',
  'completed',
];

export function statusLabel(s: SubmissionStatus): string {
  return STATUS_LABEL[s];
}

export function StatusBadge({ status }: { status: SubmissionStatus }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-full border ${STATUS_STYLE[status]}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      {STATUS_LABEL[status]}
    </span>
  );
}
