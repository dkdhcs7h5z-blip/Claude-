const csAr = {
  title: 'الملخص السريري', add: 'إضافة',
  allergies: {
    title: 'الحساسية', add: 'إضافة حساسية', substance: 'المادة / الدواء', category: 'النوع', reaction: 'رد الفعل', severity: 'الشدة',
    notedOn: 'تاريخ التسجيل', none: 'لا توجد حساسية مسجلة', nka: 'لا توجد حساسية معروفة', nkaConfirm: 'أكدت المريضة عدم وجود حساسية معروفة',
    unknown: 'لم تُسجل الحساسية بعد: اسألي المريضة', banner: 'حساسية', inactive: 'غير نشطة', reactivate: 'نشطة',
    nkaBlocked: 'أزيلي الحساسية المسجلة أو اجعليها غير نشطة أولاً',
    categoryV: { drug: 'دواء', food: 'طعام', latex: 'لاتكس', environmental: 'بيئية', other: 'أخرى' },
    severityV: { mild: 'خفيفة', moderate: 'متوسطة', severe: 'شديدة', anaphylaxis: 'صدمة تحسسية' },
  },
  problems: {
    title: 'التشخيصات والمشاكل', add: 'إضافة تشخيص', description: 'التشخيص', code: 'رمز ICD-10', codeHelp: 'اختياري. اختاري من القائمة أو اكتبي الرمز، مثل O24.4',
    pick: 'تشخيصات شائعة (ICD-10، منظمة الصحة العالمية)', onset: 'البداية', resolved: 'شُفيت', resolve: 'تعليم كمنتهية', resolvedOn: 'تاريخ الشفاء',
    none: 'لا توجد تشخيصات مسجلة', thisPregnancy: 'مرتبط بالحمل الحالي', showResolved: 'عرض المنتهية ({{count}})', badCode: 'صيغة رمز ICD-10 غير صحيحة (مثل O24.4)',
  },
  meds: {
    title: 'الأدوية الحالية', add: 'إضافة دواء', name: 'الدواء', dose: 'الجرعة', route: 'طريقة الإعطاء', frequency: 'عدد المرات',
    indication: 'سبب الاستخدام', start: 'تاريخ البدء', stop: 'إيقاف', stoppedOn: 'تاريخ الإيقاف', none: 'لا توجد أدوية مسجلة', showStopped: 'عرض الموقوفة ({{count}})',
    routeV: { oral: 'بالفم', iv: 'وريدي', im: 'عضلي', sc: 'تحت الجلد', vaginal: 'مهبلي', topical: 'موضعي', inhaled: 'استنشاق', rectal: 'شرجي', other: 'أخرى' },
  },
  error: 'أُدخل بالخطأ', errorConfirm: 'هل تريدين تعليم هذا الإدخال كخطأ؟ سيُخفى لكنه يبقى في سجل التدقيق.',
  tasks: {
    title: 'المهام', nav: 'المهام', new: 'مهمة جديدة', taskTitle: 'المهمة', details: 'التفاصيل', assignTo: 'إسناد إلى', nobody: 'غير مسندة',
    due: 'الموعد', priority: 'الأولوية', clinic: 'العيادة', patient: 'المريضة', noPatient: 'لا تخص مريضة',
    priorityV: { routine: 'عادية', urgent: 'عاجلة' }, statusV: { open: 'مفتوحة', done: 'منجزة', cancelled: 'ملغاة' },
    mine: 'المسندة إليّ', all: 'كل مهام العيادة', open: 'مفتوحة', done: 'منجزة', any: 'الكل',
    complete: 'تم الإنجاز', reopen: 'إعادة فتح', cancel: 'إلغاء المهمة', overdue: 'متأخرة', dueToday: 'اليوم',
    none: 'لا توجد مهام هنا.', forPatient: 'مهام هذه المريضة', createdBy: 'من {{name}}', completedBy: 'أنجزها {{name}}',
    help: 'متابعات الفريق: نتائج تحتاج متابعة، مريضات للاتصال بهن، نماذج لإكمالها.',
  },
  phrases: {
    title: 'عباراتي السريعة', button: 'عبارات', help: 'نصوص قصيرة تستخدمينها كثيراً. اضغطي عليها في نموذج الزيارة لإدراجها. لا يراها أحد غيرك.',
    add: 'إضافة عبارة', field: 'تُستخدم في', phrase: 'النص', none: 'لا توجد عبارات بعد. أضيفي من هنا أو احفظي من نموذج الزيارة.',
    saveCurrent: 'حفظ هذا النص كعبارة', saved: 'تم الحفظ', empty: 'لا توجد عبارات لهذه الخانة بعد',
    fieldV: { any: 'أي خانة', complaint: 'الشكوى', assessment: 'التقييم', plan: 'الخطة' },
  },
};
export default csAr;
