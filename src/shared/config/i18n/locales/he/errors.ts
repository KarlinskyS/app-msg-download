export const errors = {
  unknown: 'משהו השתבש.',
  network: 'שגיאת רשת. בדוק את החיבור.',
  timeout: 'תם הזמן לביצוע הבקשה. נסה שוב.',
  unauthorized: 'אין הרשאה.',
  forbidden: 'הגישה נדחתה.',
  notFound: 'לא נמצא.',
  validation: 'שגיאת אימות. בדוק את הנתונים.',
  businessRuleViolation: 'לא ניתן להשלים את הפעולה עקב כלל עסקי.',
  server: 'שגיאת שרת. נסה שוב מאוחר יותר.',
} as const;
