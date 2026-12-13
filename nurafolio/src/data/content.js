// =============================================================================
// SITE CONTENT (everything except the team, which lives in team.js).
// `icon` values are keys of the map in components/Icon.jsx.
// =============================================================================

export const NAV_LINKS = [
  { id: 'team', label: 'مين إحنا', drawerLabel: 'مين إحنا 👀' },
  { id: 'behind-the-scenes', label: 'ورا الكواليس', drawerLabel: 'ورا الكواليس' },
  { id: 'journey', label: 'الرحلة', drawerLabel: 'الرحلة' },
  { id: 'product', label: 'المنتج', drawerLabel: 'المنتج' },
  { id: 'connection', label: 'ترابطنا', drawerLabel: 'سر قوتنا' },
];

export const SECTION_IDS = ['hero', ...NAV_LINKS.map((l) => l.id), 'final-cta'];

export const HERO_STATS = [
  { value: 5, label: 'عقول متكاملة', tone: 'primary' },
  { text: 'AI', label: 'توليد ذكي في ثواني', tone: 'default' },
  { value: 100, suffix: '%', label: 'شغف وتنفيذ مصري', tone: 'secondary' },
];

export const BTS_DISCIPLINES = [
  {
    id: 'uiux',
    title: 'UI/UX Design',
    arabic: 'تجربة المستخدم والهوية',
    owner: "طارق",
    memberId: 'tarek',
    icon: 'design',
    desc: 'كل رحلة بدأت برسم الـ User Flows وتحديد الهوية البصرية. صممنا نظام ألوان مريح للعين وقوالب Portfolio تبرز شغل كل مستخدم بأفضل شكل.',
    connections: [
      { target: 'Frontend', targetId: 'frontend', note: 'تسليم Design System كامل ومكونات جاهزة للكود.' },
      { target: 'AI Integration', targetId: 'ai', note: 'تصميم واجهة الـ Prompt بحيث تكون سهلة ومفهومة.' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    arabic: 'بناء الواجهات والتفاعل',
    owner: 'ياسمين & حبيبة',
    memberId: 'yasmin',
    icon: 'code',
    desc: 'حولنا التصميمات لكود تفاعلي متجاوب مع كل الشاشات، مع محرر مباشر يخليك تعدل على الـ Portfolio بتاعك وتشوف التغيير لحظة بلحظة.',
    connections: [
      { target: 'UI/UX Design', targetId: 'uiux', note: 'تطبيق أدق تفاصيل الحركة والـ Responsive Layout.' },
      { target: 'Backend', targetId: 'backend', note: 'استقبال البيانات وحفظ التعديلات لحظياً عبر الـ APIs.' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Architecture',
    arabic: 'البنية التحتية والبيانات',
    owner: 'فاطمة',
    memberId: 'fatma',
    icon: 'server',
    desc: 'صممنا معمارية تتحمل التوسع وتأمين بيانات المستخدمين وملفات الـ CV، مع تنظيم الـ Endpoints اللي بتربط الواجهة بمحرك الذكاء الاصطناعي.',
    connections: [
      { target: 'AI Integration', targetId: 'ai', note: 'إدارة طلبات التوليد وتخزين المخرجات بسرعة.' },
      { target: 'Frontend', targetId: 'frontend', note: 'توفير APIs سريعة ومستقرة للوحة التحكم.' },
    ],
  },
  {
    id: 'ai',
    title: 'AI Integration',
    arabic: 'الذكاء الاصطناعي وتوليد المحتوى',
    owner: 'طارق',
    memberId: 'tarek',
    icon: 'brain',
    desc: 'دمجنا نماذج ذكاء اصطناعي بتفهم وصف المستخدم أو الـ CV بتاعه، وترتب الأقسام وتصيغ النصوص باحترافية بدل ما تبدأ من صفحة فاضية.',
    connections: [
      { target: 'Backend', targetId: 'backend', note: 'معالجة النصوص وإرجاع JSON منظم للـ Portfolio.' },
      { target: 'Testing & QA', targetId: 'qa', note: 'اختبار دقة المخرجات وتنوعها لكل المجالات.' },
    ],
  },
];

export const JOURNEY_STEPS = [
  { title: 'أول فكرة.', desc: 'سألنا نفسنا: ليه عمل الـ Portfolio بياخد أيام؟ طب ما نخلي الـ AI يعمله في دقايق!' },
  { title: 'فهم المشكلة والبحث.', desc: 'سمعنا من طلبة وخريجين ومصممين وعرفنا إيه أكتر حاجة بتعطلهم وهما بيعرضوا شغلهم.' },
  { title: 'رسم التجربة والتصميم.', desc: 'طارق رسم الـ Wireframes والهوية البصرية عشان الرحلة تكون بسيطة ومبهجة.' },
  { title: 'بدأنا نبني.', desc: 'الفريق كله اشتغل على تطوير الواجهات والـ Backend، وكل واحد ساهم بدوره عشان المشروع يكتمل.' },
  { title: 'وصلنا الـ AI.', desc: 'طارق ربط محرك الذكاء الاصطناعي وخلى المنصة تفهم الـ Prompts وتولد محتوى حقيقي.' },
  { title: 'اختبرنا وطورنا.', desc: 'الفريق راجع تفاصيل المشروع، عالج المشاكل، وحسّن الأداء وتجربة الاستخدام على الموبايل.' },
  { title: 'NuraFolio بقى حقيقة!', desc: 'النهارده بنقدملكم منتج شغال تقدر تعتمد عليه وتبني بيه حضورك الرقمي.' },
];

export const PRODUCT_FEATURES = [
  {
    icon: 'sparkles',
    title: 'AI-Powered Portfolio Generation',
    arTitle: 'توليد بالذكاء الاصطناعي',
    desc: 'الـ AI بيقرأ بياناتك ويجهزلك Portfolio متكامل ومتناسق في ثواني معدودة.',
  },
  {
    icon: 'grid',
    title: 'Ready-to-use Portfolio Templates',
    arTitle: 'قوالب جاهزة ومحترفة',
    desc: 'مجموعة قوالب عصرية تناسب المبرمجين، المصممين، وصناع المحتوى.',
  },
  {
    icon: 'terminal',
    title: 'Generate from Scratch using AI prompts',
    arTitle: 'ابدأ من الصفر بـ Prompt',
    desc: 'اوصف اللي في بالك بجملة واحدة، وسيب NuraFolio يبنيلك الهيكل والمحتوى.',
  },
  {
    icon: 'dashboard',
    title: 'Smart Portfolio Dashboard',
    arTitle: 'لوحة تحكم ذكية',
    desc: 'تابع مشاريعك، عدد الزيارات، وحالة الـ Portfolio بتاعك من مكان واحد.',
  },
  {
    icon: 'badge',
    title: 'CV and Profile Management',
    arTitle: 'إدارة الـ CV والبروفايل',
    desc: 'ارفع الـ CV بتاعك أو عدل خبراتك ومهاراتك بسهولة وتحديث فوري.',
  },
  {
    icon: 'tune',
    title: 'Editable & Customizable Portfolios',
    arTitle: 'تعديل وتخصيص كامل',
    desc: 'غيّر الألوان، رتب الأقسام، وعدل أي نص براحتك لحد ما يطلع على مزاجك.',
  },
];

export const CONNECTION_DEFAULT = {
  title: 'فريق NuraFolio',
  text: '5 تخصصات بتكمل بعض عشان تطلع تجربة واحدة متكاملة.',
};
