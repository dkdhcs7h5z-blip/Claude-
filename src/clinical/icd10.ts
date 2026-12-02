/**
 * Common women's-health diagnoses with their ICD-10 codes (WHO ICD-10, 2019 edition).
 * This is only a pick-list to speed up entry: any valid ICD-10 code can be typed instead,
 * and a diagnosis may be recorded without a code. Codes are 3-character categories or
 * WHO 4-character subcategories; national modifications (e.g. ICD-10-CM) may differ.
 */
export const ICD10_PATTERN = /^[A-Z][0-9]{2}(\.[0-9A-Z]{1,4})?$/;

export interface Icd10Entry { code: string; en: string; ar: string; group: 'obstetric' | 'gynecology' | 'fertility' | 'menopause' | 'general' }

export const ICD10_COMMON: Icd10Entry[] = [
  // obstetric
  { code: 'Z34', en: 'Supervision of normal pregnancy', ar: 'متابعة حمل طبيعي', group: 'obstetric' },
  { code: 'Z35', en: 'Supervision of high-risk pregnancy', ar: 'متابعة حمل عالي الخطورة', group: 'obstetric' },
  { code: 'O10', en: 'Pre-existing hypertension complicating pregnancy', ar: 'ارتفاع ضغط سابق للحمل', group: 'obstetric' },
  { code: 'O13', en: 'Gestational hypertension', ar: 'ارتفاع ضغط الحمل', group: 'obstetric' },
  { code: 'O14', en: 'Pre-eclampsia', ar: 'تسمم الحمل (ما قبل الإرجاج)', group: 'obstetric' },
  { code: 'O14.1', en: 'Severe pre-eclampsia', ar: 'تسمم حمل شديد', group: 'obstetric' },
  { code: 'O14.2', en: 'HELLP syndrome', ar: 'متلازمة HELLP', group: 'obstetric' },
  { code: 'O15', en: 'Eclampsia', ar: 'الإرجاج (تشنجات الحمل)', group: 'obstetric' },
  { code: 'O21', en: 'Excessive vomiting in pregnancy', ar: 'القيء المفرط في الحمل', group: 'obstetric' },
  { code: 'O24.0', en: 'Pre-existing type 1 diabetes in pregnancy', ar: 'سكري نوع 1 سابق للحمل', group: 'obstetric' },
  { code: 'O24.1', en: 'Pre-existing type 2 diabetes in pregnancy', ar: 'سكري نوع 2 سابق للحمل', group: 'obstetric' },
  { code: 'O24.4', en: 'Diabetes mellitus arising in pregnancy (GDM)', ar: 'سكري الحمل', group: 'obstetric' },
  { code: 'O30.0', en: 'Twin pregnancy', ar: 'حمل توأم', group: 'obstetric' },
  { code: 'O34.2', en: 'Uterine scar from previous surgery', ar: 'ندبة رحمية من عملية سابقة', group: 'obstetric' },
  { code: 'O36.0', en: 'Maternal care for rhesus isoimmunisation', ar: 'تمنيع ريسس', group: 'obstetric' },
  { code: 'O36.5', en: 'Maternal care for poor fetal growth', ar: 'تأخر نمو الجنين', group: 'obstetric' },
  { code: 'O40', en: 'Polyhydramnios', ar: 'زيادة السائل الأمنيوسي', group: 'obstetric' },
  { code: 'O41.0', en: 'Oligohydramnios', ar: 'نقص السائل الأمنيوسي', group: 'obstetric' },
  { code: 'O42', en: 'Premature rupture of membranes', ar: 'تمزق الأغشية المبكر', group: 'obstetric' },
  { code: 'O44', en: 'Placenta praevia', ar: 'المشيمة المنزاحة', group: 'obstetric' },
  { code: 'O45', en: 'Placental abruption', ar: 'انفصال المشيمة المبكر', group: 'obstetric' },
  { code: 'O48', en: 'Prolonged pregnancy', ar: 'حمل متجاوز للموعد', group: 'obstetric' },
  { code: 'O60', en: 'Preterm labour', ar: 'ولادة مبكرة', group: 'obstetric' },
  { code: 'O72', en: 'Postpartum haemorrhage', ar: 'نزيف ما بعد الولادة', group: 'obstetric' },
  { code: 'O99.0', en: 'Anaemia complicating pregnancy', ar: 'فقر الدم في الحمل', group: 'obstetric' },
  { code: 'O00', en: 'Ectopic pregnancy', ar: 'حمل خارج الرحم', group: 'obstetric' },
  { code: 'O01', en: 'Hydatidiform mole', ar: 'الحمل العنقودي', group: 'obstetric' },
  { code: 'O02.1', en: 'Missed abortion', ar: 'إجهاض فائت', group: 'obstetric' },
  { code: 'O03', en: 'Spontaneous abortion', ar: 'إجهاض تلقائي', group: 'obstetric' },
  // gynecology
  { code: 'D25', en: 'Leiomyoma of uterus', ar: 'ورم ليفي بالرحم', group: 'gynecology' },
  { code: 'N80', en: 'Endometriosis', ar: 'بطانة الرحم المهاجرة', group: 'gynecology' },
  { code: 'N84.0', en: 'Polyp of corpus uteri', ar: 'سليلة (بوليب) بالرحم', group: 'gynecology' },
  { code: 'N85.0', en: 'Endometrial glandular hyperplasia', ar: 'تضخم بطانة الرحم', group: 'gynecology' },
  { code: 'E28.2', en: 'Polycystic ovarian syndrome', ar: 'متلازمة تكيس المبايض', group: 'gynecology' },
  { code: 'N83.2', en: 'Ovarian cyst', ar: 'كيس على المبيض', group: 'gynecology' },
  { code: 'N92.0', en: 'Heavy menstrual bleeding, regular cycle', ar: 'نزيف حيض غزير بدورة منتظمة', group: 'gynecology' },
  { code: 'N91.2', en: 'Amenorrhoea', ar: 'انقطاع الطمث', group: 'gynecology' },
  { code: 'N94.6', en: 'Dysmenorrhoea', ar: 'عسر الطمث', group: 'gynecology' },
  { code: 'N73.9', en: 'Pelvic inflammatory disease', ar: 'التهاب الحوض', group: 'gynecology' },
  { code: 'N76.0', en: 'Acute vaginitis', ar: 'التهاب مهبلي حاد', group: 'gynecology' },
  { code: 'N87', en: 'Cervical dysplasia', ar: 'خلل تنسج عنق الرحم', group: 'gynecology' },
  { code: 'N81', en: 'Female genital prolapse', ar: 'هبوط الأعضاء التناسلية', group: 'gynecology' },
  { code: 'N39.3', en: 'Stress incontinence', ar: 'سلس البول الجهدي', group: 'gynecology' },
  { code: 'C53', en: 'Malignant neoplasm of cervix', ar: 'سرطان عنق الرحم', group: 'gynecology' },
  { code: 'C54.1', en: 'Malignant neoplasm of endometrium', ar: 'سرطان بطانة الرحم', group: 'gynecology' },
  { code: 'C56', en: 'Malignant neoplasm of ovary', ar: 'سرطان المبيض', group: 'gynecology' },
  // fertility
  { code: 'N97', en: 'Female infertility', ar: 'عقم أنثوي', group: 'fertility' },
  { code: 'N97.0', en: 'Infertility associated with anovulation', ar: 'عقم بسبب انعدام الإباضة', group: 'fertility' },
  { code: 'N97.1', en: 'Infertility of tubal origin', ar: 'عقم بسبب الأنابيب', group: 'fertility' },
  { code: 'N96', en: 'Recurrent pregnancy loss', ar: 'الإجهاض المتكرر', group: 'fertility' },
  // menopause
  { code: 'N95.0', en: 'Postmenopausal bleeding', ar: 'نزيف ما بعد انقطاع الطمث', group: 'menopause' },
  { code: 'N95.1', en: 'Menopausal and climacteric states', ar: 'أعراض سن اليأس', group: 'menopause' },
  { code: 'N95.2', en: 'Postmenopausal atrophic vaginitis', ar: 'التهاب المهبل الضموري', group: 'menopause' },
  { code: 'M81.0', en: 'Postmenopausal osteoporosis', ar: 'هشاشة العظام بعد انقطاع الطمث', group: 'menopause' },
  // general
  { code: 'I10', en: 'Essential hypertension', ar: 'ارتفاع ضغط الدم', group: 'general' },
  { code: 'E11', en: 'Type 2 diabetes mellitus', ar: 'السكري النوع الثاني', group: 'general' },
  { code: 'E03.9', en: 'Hypothyroidism', ar: 'قصور الغدة الدرقية', group: 'general' },
  { code: 'D50', en: 'Iron deficiency anaemia', ar: 'فقر الدم بنقص الحديد', group: 'general' },
  { code: 'E66', en: 'Obesity', ar: 'السمنة', group: 'general' },
];
