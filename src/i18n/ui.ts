export type Lang = 'en' | 'ar';

export const BOOKING_URL = 'https://calendar.app.google/2Gqq5DufQ6kZD9eZ6';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/hamzaalayed';
export const GITHUB_URL = 'https://github.com/HamzaAlayed';
export const GUILD_URL = 'https://github.com/HamzaAlayed/laravel-claude-agents';
export const WHATSAPP_URL = 'https://wa.me/962789199799';

/** Prefix a path for the given language. path must start with "/". */
export function href(lang: Lang, path: string) {
  if (lang === 'en') return path;
  return path === '/' ? '/ar/' : `/ar${path}`;
}

/** Map the current URL to the same page in the other language. */
export function switchHref(pathname: string, lang: Lang) {
  // Blog posts differ per language: send to the other language's blog index.
  const isPost = /\/blog\/[^/]+\/?$/.test(pathname);
  if (lang === 'en') {
    if (isPost) return '/ar/blog/';
    return pathname === '/' ? '/ar/' : `/ar${pathname}`;
  }
  if (isPost) return '/blog/';
  const p = pathname.replace(/^\/ar/, '');
  return p === '' ? '/' : p;
}

export const ui = {
  en: {
    dir: 'ltr',
    name: 'Hamza Alayed',
    title: 'Founder & Senior Laravel Engineer',
    tagline: 'I build AI-powered SaaS products for the Arab world, and help teams ship theirs.',
    subline: '15+ years of PHP · a decade of Laravel · Amman, Jordan',
    metaDescription:
      'Hamza Alayed: founder and senior Laravel engineer in Amman, Jordan, building AI-powered, Arabic-first SaaS products for MENA.',
    nav: { home: 'Home', work: 'Work with me', resume: 'Resume', blog: 'Blog' },
    langSwitch: 'عربي',
    langSwitchLabel: 'اقرأ الموقع بالعربية',
    cta: { work: 'Work with me', blog: 'Read the blog', resume: 'Resume', book: 'Book a call', email: 'Email me' },
    links: {
      heading: 'Find me',
      book: 'Book a call',
      bookNote: 'Intro call via Google Calendar',
      whatsapp: 'WhatsApp',
      email: 'Email',
      phone: 'Phone',
      linkedin: 'LinkedIn',
      github: 'GitHub',
    },
    about: {
      heading: 'About',
      p1: "I'm a software engineer and founder from Amman, Jordan. I started writing PHP in 2011, spent years leading remote development teams for US companies, and since 2023 I've been building my own products: AI-driven SaaS designed Arabic-first for MENA markets.",
      p2: 'I care about clean, maintainable Laravel code, products that actually work in Arabic (not just translated), and shipping fast without breaking things. Today I work heavily with AI coding agents. I even built an open-source Laravel agent team for Claude Code.',
    },
    now: {
      heading: 'Now',
      intro: 'Building AI-powered SaaS products for MENA. The one I can show you today:',
      guildDesc: 'An open-source team of 18 AI agent roles, plus workflow playbooks and cookbooks, for Laravel work in Claude Code.',
      guildTag: 'Open source',
      view: 'View on GitHub',
    },
    latest: { heading: 'Writing', all: 'All posts', none: 'First posts coming soon.' },
    work: {
      title: 'Work with me',
      intro: 'I take on a small number of client engagements alongside my own products.',
      services: [
        { t: 'Laravel builds & rescues', d: "New apps and APIs, or taking over a codebase that's slow, buggy, or stuck." },
        { t: 'AI features in your product', d: 'LLM-powered features, agents, and automation inside existing Laravel apps.' },
        { t: 'Arabic-first products', d: 'Bilingual Arabic/English apps with proper right-to-left support, not an afterthought.' },
        { t: 'Technical lead for startups', d: 'Architecture, code review, and delivery for early-stage MENA teams.' },
      ],
      howHeading: 'How it works',
      how: 'Fixed-scope projects or a monthly retainer. Remote, on Amman time (UTC+3).',
      contactHeading: 'Get in touch',
      contactIntro: 'The fastest way is a short call. Email and WhatsApp work too.',
    },
    resume: {
      title: 'Resume',
      print: 'Save as PDF',
      experience: 'Experience',
      skills: 'Skills',
      education: 'Education',
      jobs: [
        { when: '2023 – Present', role: 'Founder', org: 'Independent', d: 'Building AI-powered SaaS products for MENA. Creator of Laravel Guild (open source).' },
        { when: '2021 – 2022', role: 'Senior Software Engineer (Remote)', org: 'Interior Define', d: 'Worked across the full product lifecycle: specs, design, development, deployment and maintenance of clean, scalable PHP.' },
        { when: '2018 – May 2025', role: 'Web Development Team Leader (Remote)', org: 'Coalition Technologies', d: 'Led delivery on time and within scope, coordinated stakeholders, reviewed code and solved performance problems. Laravel, PHP, MySQL, AWS.' },
        { when: '2016 – 2018', role: 'Senior Web Developer (Remote)', org: 'Coalition Technologies', d: 'Built sites on Laravel and Magento; integrated QuickBooks, WordPress, Google Analytics and other APIs; acceptance tests in Laravel.' },
        { when: '2015 – 2016', role: 'Development Team Lead', org: 'MiralNet', d: 'Managed a team of developers and multiple concurrent projects from design through release.' },
        { when: '2014 – 2015', role: 'Senior Web Developer', org: 'MiralNet', d: 'Designed and built web applications, database architecture and integrations.' },
        { when: '2013 – 2015', role: 'Freelance Developer', org: 'Freelance', d: 'Web systems with remote teams, WordPress and Magento plugins, Linux servers, social and Google API integrations.' },
        { when: '2013', role: 'Mobile Developer (Part-time)', org: 'Mstaml.com', d: 'Android and iOS apps with PhoneGap/Cordova.' },
        { when: '2011 – 2014', role: 'Software Developer', org: 'NCIT Solutions', d: 'Web and mobile applications, MySQL/PostgreSQL databases, AWS servers.' },
      ],
      skillGroups: [
        { t: 'Backend', d: 'PHP, Laravel, REST APIs, MySQL, PostgreSQL, Redis, queues' },
        { t: 'Frontend', d: 'Inertia, React, Tailwind, Alpine, jQuery' },
        { t: 'Infrastructure', d: 'Linux, AWS, Cloudflare, Docker, Git workflows' },
        { t: 'AI', d: 'LLM integration, AI agents, Claude Code workflows' },
        { t: 'Leadership', d: 'Remote team lead, Scrum, scoping and delivery' },
      ],
      edu: { degree: 'B.Sc. Management Information Systems', school: "Al-Balqa' Applied University", when: '2003 – 2007' },
    },
    blog: { title: 'Blog', intro: 'Notes on building AI products, Laravel, and shipping software in the Arab world.', back: 'All posts', other: 'Arabic posts' },
    footer: 'Built with Astro, served by Cloudflare.',
    notFound: { title: 'Page not found', body: "This page doesn't exist.", home: 'Go home' },
  },
  ar: {
    dir: 'rtl',
    name: 'حمزة العايد',
    title: 'مؤسس ومهندس Laravel أول',
    tagline: 'أبني منتجات SaaS مدعومة بالذكاء الاصطناعي للعالم العربي، وأساعد الفرق على إطلاق منتجاتها.',
    subline: 'أكثر من 15 عامًا في PHP · عقد كامل مع Laravel · عمّان، الأردن',
    metaDescription:
      'حمزة العايد: مؤسس ومهندس Laravel أول من عمّان، يبني منتجات SaaS مدعومة بالذكاء الاصطناعي، بالعربية أولًا، لأسواق الشرق الأوسط وشمال أفريقيا.',
    nav: { home: 'الرئيسية', work: 'اعمل معي', resume: 'السيرة الذاتية', blog: 'المدونة' },
    langSwitch: 'EN',
    langSwitchLabel: 'Read in English',
    cta: { work: 'اعمل معي', blog: 'المدونة', resume: 'السيرة الذاتية', book: 'احجز مكالمة', email: 'راسلني' },
    links: {
      heading: 'تواصل معي',
      book: 'احجز مكالمة',
      bookNote: 'مكالمة تعارف عبر تقويم Google',
      whatsapp: 'واتساب',
      email: 'البريد الإلكتروني',
      phone: 'الهاتف',
      linkedin: 'لينكدإن',
      github: 'GitHub',
    },
    about: {
      heading: 'نبذة',
      p1: 'أنا مهندس برمجيات ومؤسس من عمّان، الأردن. بدأت البرمجة بلغة PHP عام 2011، وقضيت سنوات في قيادة فرق تطوير عن بُعد لشركات أمريكية، ومنذ 2023 أبني منتجاتي الخاصة: منصات SaaS مدعومة بالذكاء الاصطناعي، مصممة بالعربية أولًا لأسواق الشرق الأوسط وشمال أفريقيا.',
      p2: 'أهتم بكود Laravel نظيف وسهل الصيانة، وبمنتجات تعمل بالعربية فعلًا لا مجرد ترجمة، وبالإطلاق السريع دون أن ينكسر شيء. أعمل اليوم بكثافة مع وكلاء البرمجة بالذكاء الاصطناعي، وبنيت فريق وكلاء Laravel مفتوح المصدر لـ Claude Code.',
    },
    now: {
      heading: 'الآن',
      intro: 'أبني منتجات SaaS مدعومة بالذكاء الاصطناعي للمنطقة. وهذا ما يمكنني عرضه اليوم:',
      guildDesc: 'فريق مفتوح المصدر من 18 دورًا لوكلاء الذكاء الاصطناعي، مع أدلة عمل ووصفات جاهزة، لأعمال Laravel في Claude Code.',
      guildTag: 'مفتوح المصدر',
      view: 'على GitHub',
    },
    latest: { heading: 'كتابات', all: 'كل المقالات', none: 'أولى المقالات قريبًا.' },
    work: {
      title: 'اعمل معي',
      intro: 'أعمل مع عدد محدود من العملاء إلى جانب منتجاتي الخاصة.',
      services: [
        { t: 'بناء وإنقاذ مشاريع Laravel', d: 'تطبيقات وواجهات API جديدة، أو استلام مشروع بطيء أو مليء بالأخطاء أو متعثر.' },
        { t: 'ميزات الذكاء الاصطناعي في منتجك', d: 'ميزات مبنية على النماذج اللغوية، ووكلاء، وأتمتة داخل تطبيقات Laravel القائمة.' },
        { t: 'منتجات بالعربية أولًا', d: 'تطبيقات ثنائية اللغة مع دعم صحيح للكتابة من اليمين لليسار، لا كإضافة لاحقة.' },
        { t: 'قيادة تقنية للشركات الناشئة', d: 'معمارية، ومراجعة كود، وإدارة تسليم للفرق الناشئة في المنطقة.' },
      ],
      howHeading: 'آلية العمل',
      how: 'مشاريع بنطاق محدد أو اشتراك شهري. عن بُعد، بتوقيت عمّان (UTC+3).',
      contactHeading: 'تواصل معي',
      contactIntro: 'أسرع طريقة هي مكالمة قصيرة. ويمكنك أيضًا مراسلتي بالبريد أو واتساب.',
    },
    resume: {
      title: 'السيرة الذاتية',
      print: 'حفظ كملف PDF',
      experience: 'الخبرة',
      skills: 'المهارات',
      education: 'التعليم',
      jobs: [
        { when: '2023 – الآن', role: 'مؤسس', org: 'مستقل', d: 'أبني منتجات SaaS مدعومة بالذكاء الاصطناعي للمنطقة. مطوّر Laravel Guild مفتوح المصدر.' },
        { when: '2021 – 2022', role: 'مهندس برمجيات أول (عن بُعد)', org: 'Interior Define', d: 'العمل على دورة حياة المنتج كاملة: المواصفات والتصميم والتطوير والنشر والصيانة، بكود PHP نظيف وقابل للتوسع.' },
        { when: '2018 – أيار 2025', role: 'قائد فريق تطوير الويب (عن بُعد)', org: 'Coalition Technologies', d: 'قيادة التسليم في الوقت وضمن النطاق، والتنسيق مع أصحاب المصلحة، ومراجعة الكود وحل مشاكل الأداء. Laravel وPHP وMySQL وAWS.' },
        { when: '2016 – 2018', role: 'مطوّر ويب أول (عن بُعد)', org: 'Coalition Technologies', d: 'بناء مواقع على Laravel وMagento، وربط QuickBooks وWordPress وGoogle Analytics وواجهات أخرى، واختبارات قبول في Laravel.' },
        { when: '2015 – 2016', role: 'قائد فريق التطوير', org: 'MiralNet', d: 'إدارة فريق من المطورين وعدة مشاريع متزامنة من التصميم حتى الإطلاق.' },
        { when: '2014 – 2015', role: 'مطوّر ويب أول', org: 'MiralNet', d: 'تصميم وبناء تطبيقات الويب ومعمارية قواعد البيانات والتكاملات.' },
        { when: '2013 – 2015', role: 'مطوّر مستقل', org: 'عمل حر', d: 'أنظمة ويب مع فرق عن بُعد، وإضافات WordPress وMagento، وخوادم Linux، وتكاملات مع واجهات التواصل الاجتماعي وGoogle.' },
        { when: '2013', role: 'مطوّر تطبيقات جوال (دوام جزئي)', org: 'Mstaml.com', d: 'تطبيقات Android وiOS باستخدام PhoneGap/Cordova.' },
        { when: '2011 – 2014', role: 'مطوّر برمجيات', org: 'NCIT Solutions', d: 'تطبيقات ويب وجوال، وقواعد بيانات MySQL/PostgreSQL، وخوادم AWS.' },
      ],
      skillGroups: [
        { t: 'الواجهة الخلفية', d: 'PHP، Laravel، واجهات REST، MySQL، PostgreSQL، Redis، الطوابير' },
        { t: 'الواجهة الأمامية', d: 'Inertia، React، Tailwind، Alpine، jQuery' },
        { t: 'البنية التحتية', d: 'Linux، AWS، Cloudflare، Docker، سير عمل Git' },
        { t: 'الذكاء الاصطناعي', d: 'دمج النماذج اللغوية، وكلاء الذكاء الاصطناعي، سير عمل Claude Code' },
        { t: 'القيادة', d: 'قيادة فرق عن بُعد، Scrum، تحديد النطاق والتسليم' },
      ],
      edu: { degree: 'بكالوريوس نظم المعلومات الإدارية', school: 'جامعة البلقاء التطبيقية', when: '2003 – 2007' },
    },
    blog: { title: 'المدونة', intro: 'ملاحظات عن بناء منتجات الذكاء الاصطناعي، وLaravel، وإطلاق البرمجيات في العالم العربي.', back: 'كل المقالات', other: 'English posts' },
    footer: 'مبني بـ Astro، ويعمل على Cloudflare.',
    notFound: { title: 'الصفحة غير موجودة', body: 'هذه الصفحة غير موجودة.', home: 'العودة للرئيسية' },
  },
} as const;
