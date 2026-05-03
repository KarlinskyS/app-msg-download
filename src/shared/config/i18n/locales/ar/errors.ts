export const errors = {
  unknown: 'حدث خطأ ما.',
  network: 'خطأ في الشبكة. تحقق من الاتصال.',
  timeout: 'انتهت مهلة الطلب. حاول مرة أخرى.',
  unauthorized: 'غير مصرح لك.',
  forbidden: 'تم رفض الوصول.',
  notFound: 'غير موجود.',
  validation: 'خطأ في التحقق. راجع البيانات.',
  businessRuleViolation: 'لا يمكن إتمام الإجراء بسبب قاعدة عمل.',
  server: 'خطأ في الخادم. حاول لاحقا.',
} as const;
