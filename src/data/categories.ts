import type { CategoryId, FormField } from '../types';

export interface Category {
  id: CategoryId;
  label: string;
  description: string;
  serviceOptions: string[];
}

export const CATEGORIES: Category[] = [
  {
    id: 'design',
    label: 'تصميم',
    description: 'هويات بصرية، شعارات، سوشيال ميديا',
    serviceOptions: ['شعار', 'هوية بصرية', 'تصميم سوشيال ميديا', 'تصميم مطبوعات', 'أخرى'],
  },
  {
    id: 'photography',
    label: 'تصوير',
    description: 'منتجات، مناسبات، عقاري، شخصي',
    serviceOptions: ['تصوير منتجات', 'تصوير مناسبات', 'تصوير عقاري', 'جلسة شخصية', 'أخرى'],
  },
  {
    id: 'maintenance',
    label: 'صيانة',
    description: 'كهرباء، سباكة، تكييف، أجهزة',
    serviceOptions: ['كهرباء', 'سباكة', 'تكييف', 'أجهزة كهربائية', 'أخرى'],
  },
  {
    id: 'contracting',
    label: 'مقاولات',
    description: 'بناء، تشطيبات، ترميم، عوازل',
    serviceOptions: ['بناء', 'تشطيبات', 'ترميم', 'عوازل', 'أخرى'],
  },
  {
    id: 'marketing',
    label: 'تسويق',
    description: 'إعلانات، إدارة حسابات، محتوى',
    serviceOptions: ['إعلانات ممولة', 'إدارة حسابات', 'كتابة محتوى', 'استراتيجية تسويقية', 'أخرى'],
  },
  {
    id: 'rental',
    label: 'تأجير',
    description: 'سيارات، معدات، قاعات',
    serviceOptions: ['تأجير سيارة', 'تأجير معدات', 'تأجير قاعة', 'أخرى'],
  },
  {
    id: 'general',
    label: 'خدمات عامة',
    description: 'أي خدمة أخرى',
    serviceOptions: [],
  },
];

export function getCategory(id: CategoryId): Category {
  return CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[CATEGORIES.length - 1];
}

export function buildDefaultFields(categoryId: CategoryId): FormField[] {
  const category = getCategory(categoryId);
  const fields: FormField[] = [
    {
      id: 'name',
      type: 'text',
      label: 'الاسم',
      placeholder: 'اكتب اسمك الكامل',
      required: true,
      enabled: true,
      builtin: true,
    },
    {
      id: 'phone',
      type: 'phone',
      label: 'رقم الجوال',
      placeholder: '05xxxxxxxx',
      required: true,
      enabled: true,
      builtin: true,
    },
    {
      id: 'service',
      type: category.serviceOptions.length ? 'select' : 'text',
      label: 'نوع الخدمة',
      placeholder: 'حدد نوع الخدمة',
      required: true,
      enabled: true,
      options: category.serviceOptions.length ? category.serviceOptions : undefined,
      builtin: true,
    },
    {
      id: 'city',
      type: 'text',
      label: 'المدينة',
      placeholder: 'مثال: الرياض',
      required: false,
      enabled: true,
      builtin: true,
    },
    {
      id: 'budget',
      type: 'text',
      label: 'الميزانية التقريبية',
      placeholder: 'اختياري',
      required: false,
      enabled: categoryId !== 'maintenance',
      builtin: true,
    },
    {
      id: 'date',
      type: 'date',
      label: 'الموعد المناسب',
      required: false,
      enabled: ['photography', 'maintenance', 'contracting', 'rental'].includes(categoryId),
      builtin: true,
    },
    {
      id: 'description',
      type: 'textarea',
      label: 'وصف الطلب',
      placeholder: 'اكتب تفاصيل طلبك بوضوح',
      required: true,
      enabled: true,
      builtin: true,
    },
    {
      id: 'image',
      type: 'image',
      label: 'إرفاق صورة',
      required: false,
      enabled: ['design', 'maintenance', 'contracting'].includes(categoryId),
      builtin: true,
    },
  ];
  return fields;
}
