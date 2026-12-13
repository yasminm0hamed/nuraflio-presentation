// =============================================================================
// TEAM DATA — the ONE place to edit names, roles, taglines, skills and photos.
//
// PHOTOS: every member has an `image`. To use a real photo, drop a file into
// `public/team/` (e.g. public/team/fatma.jpg) and set  image: asset('team/fatma.jpg').
// If `image` fails to load, the illustrated `fallbackImage` is shown automatically.
//
// ROLES are temporary placeholders — edit `role` (and `orbLabel`, the short tag
// shown in the hero animation) whenever the final roles are confirmed.
// =============================================================================
import { asset } from "../utils/asset";

export const TEAM_MEMBERS = [
  {
    id: "akram",
    name: "أكرم",
    firstName: "أكرم",
    englishName: "Akram",
    role: "Template Editor & Live Review",
    orbLabel: " Live Review",
    accent: "primary",
    tagline: "كل قالب بيتراجع ويتظبط عشان يظهر بأفضل شكل.",
    description:
      "اشتغلت على مراجعة قوالب الـ Portfolio وتعديل تفاصيلها، مع التأكد إن شكلها واضح ومتناسق وسهل التصفح.",
    story:
      "أكرم ركز على تجهيز قوالب متنوعة ومراجعتها، من ترتيب الأقسام والألوان لحد التأكد من ظهورها بشكل مناسب. كمان اهتم بالـ Live Review عشان المستخدم يقدر يشوف التعديلات على الـ Portfolio وقت ما بيعملها.",
    skills: [
      "Template Editing",
      "UI Review",
      "Responsive Design",
      "Live Preview",
    ],
    synergy:
      "بيتعاون مع الفريق على مراجعة القوالب والتأكد إن التعديلات بتظهر للمستخدم بشكل سليم.",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrAsju8igj1aUECb2tXiqQUjzjCbr941lzK-UG5NBgWXskqDrJ_liuGP_xyBjBD2Yg6wfgJpMzewGystTv28Pads2fzqKaSMPgpokuM9M0K-_5f-wzeieSwN7cy6nZaFdfX5sZyXTsc2Bib8MNCamyo5y707XfLE62nEoxn-Gtx7jC7ovfEWZYZKCMftk2pOAeOtABz0BDsm0wNxsDXCmPB1A_PTU7Cz9cTLpuxX96eQKcZ6g03916ue",
    fallbackImage: asset("team/akram.jpeg"),
    socials: [],
  },
  {
    id: "yasmin",
    name: "ياسمين محمد",
    firstName: "ياسمين",
    englishName: "Yasmin Mohamed",
    role: "Frontend Developer",
    orbLabel: "Frontend",
    accent: "secondary",
    tagline: "أنا اللي خلت التصميم يدب فيه الروح!",
    description:
      "حولت التصميمات الثابتة لواجهات حية، سريعة، ومليانة تفاصيل وحركات بتخلي التجربة ممتعة.",
    story:
      "ياسمين مسكت التصميمات من طارق وكتبت كود Frontend نضيف وسريع، وربطت كل تفاعل مع المستخدم بحيث الموقع يرد عليك بسلاسة على الموبايل والديسكتوب.",
    skills: [
      "React",
      "Bootstrap CSS",
      "TypeScript",
      "Animations",
      "Js",
      "Css",
      "Html",
    ],
    synergy: "بتتعاون مع حبيبة على تطوير الـ Frontend وتحسين تجربة المستخدم.",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrCKW_0zZb1-zB9ZBH8lCYtINt7S46Fac2z5EIadatrjizexzjVzHoUZbRud2fHQFHom6KVJYCGFt9ZkbLcFSODvQridNx46Qbz0KfVKijGmxx8oGAqtYKDOQmmA6SSENlIPXE40KlwmFSCbvi9kVwaBDfolEJDVcdFkcDpNNLcUhYGxaxxb7CiASGJNa37UIXdHMPDfPOOQo9ktQjK0XTl-DvvB1vupYxY1SvjXCDFoSub5R9p2APjnojc",
    fallbackImage: asset("team/yasmin.jpeg"),
    socials: [],
  },
  {
    id: "habiba",
    name: "حبيبة",
    firstName: "حبيبة",
    englishName: "Habiba",
    role: "Frontend Developer",
    orbLabel: "Frontend",
    accent: "primary",
    tagline: "حبيبة شاركت في بناء واجهات الموقع وتطوير تفاصيلها.",
    description:
      "ساهمت في تنفيذ مكونات الـ Frontend، وضبط تنسيق الصفحات عشان تظهر بشكل متناسق على الموبايل والديسكتوب.",
    story:
      "حبيبة اشتغلت مع ياسمين على تحويل التصميمات لواجهات فعلية، وشاركت في تنظيم المكونات وتحسين تجربة المستخدم خلال التنقل في الموقع.",
    skills: [
      "React",
      "Bootstrap CSS",
      "TypeScript",
      "Animations",
      "Js",
      "Css",
      "Html",
    ],
    synergy: "بتتعاون مع ياسمين على تطوير واجهات الموقع وتحسين تجربة المستخدم.",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrCu2Z90TFikghud4qnzcYdrQ2uw5cu3EzzhXZb8Fy45F5dzLNT3vTrQ6g0iDI7-qQK0CiUJZL5Td0TySh1Ub9-1YIB5DqOwZB8iH2HcSLglW6tR1zGFNSfJPMZHRHdG8faBaUUNAwzX3-PZwEv1gJ8Jint4B5UfRboFSvsBtfSqT1glcD8Lse4uim5xWCB0_X8OdbisJxvz_ydDubEpxeqk8VqC7mcmXY6Iam9_JLuQ9H67_aB_PaGKoAY",
    fallbackImage: asset("team/habiba.jpeg"),
    socials: [],
  },
  {
    id: "fatma",
    name: "فاطمة ",
    firstName: "فاطمة",
    englishName: "Fatma",
    role: "Backend Developer",
    orbLabel: "Backend",
    accent: "secondary",
    tagline: "اللي بيحصل ورا الكواليس هو اللي بيخلي كل حاجة تشتغل!",
    description:
      "بنى البنية التحتية وقواعد البيانات والـ APIs اللي شايلة المنصة كلها بأمان وسرعة عالية.",
    story:
      "فاطمة هي المهندسة اللي ظبطت السيرفرات، قواعد البيانات، وإدارة حسابات المستخدمين والـ CV، عشان كل طلب يتبعت للـ AI يرجع ويتحفظ في أمان تام.",
    skills: ["Node.js", "PostgreSQL", "REST APIs", "Cloud Auth"],
    synergy:
      "بيربط قاعدة البيانات والـ AI بالـ Frontend ويضمن إن مفيش حاجة تقع.",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrA5jNx6KEKzP5mIet108f9BICAj5owsbttlheSDdRIKb5ieV5k8GzpSQ5cICXEdkB424JUndFOEtJsYJTfnk8CR8AGgZNHRDprAl0OPdtUtRXCjHd87VPkeRPYTBSlpq6waTX1UDOZVJjDWgEnLuwmTXNQqJf9l_xSM6O_E90yfu9Dle3CN2Z2MSTzYlgqgmEt41ejoZ-GueZ3sJ6mOMDaFBbEbwkW5MmosZFo-FLymNEtmFtvikuZ55A",
    fallbackImage: asset("team/fatma.jpeg"),
    socials: [],
  },
  {
    id: "tarek",
    name: "طارق",
    firstName: "طارق",
    englishName: "Tarek",
    role: "UI/UX Designer & AI Integration",
    orbLabel: "UI/UX",
    accent: "primary",
    tagline: "صممت تجربة سهلة، وربطت الذكاء الاصطناعي باحتياج المستخدم.",
    description:
      "اشتغلت على تصميم واجهات واضحة وسهلة الاستخدام، ودمجت خصائص الذكاء الاصطناعي في رحلة إنشاء الـ Portfolio.",
    story:
      "طارق اهتم بفهم احتياجات المستخدم وتحويلها لتصميمات منظمة وسهلة التنقل. كمان اشتغل على دمج خصائص الذكاء الاصطناعي في تجربة إنشاء الـ Portfolio، بحيث تكون خطوات الاستخدام واضحة ومترابطة.",
    skills: ["UI/UX Design", "User Research", "Prototyping", "AI Integration"],
    synergy:
      "بيتعاون مع الفريق لربط تصميم الواجهات بخصائص الذكاء الاصطناعي وتقديم تجربة متكاملة.",
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrCNnGlD24KUykLMdf-yAe82_IzwVfFEMZbPZDrsUWrk5hsglLKJ-IEbbVyzJ7zOLb4hvmbBzOtrHBSxoaswwKafeQUOBAFWzWSQ65VKeogY2919qdJsmO_XR82gpyEGsXFkDFphURozcuv36Qa1hbSKcECr9q7g_x0P8SJL4ROG8uKTYW5mn4GTCPnhXxacaMmVJf9zcNY6F6KvHlo2Z0awqov3mrsC1Vzcb1Hn5YB5nuJoXXxRWWJ00A",
    fallbackImage: asset("team/tarek.jpg"),
    socials: [],
  },
];

export const getMember = (id) => TEAM_MEMBERS.find((m) => m.id === id);

/** Product screenshot used in the showcase (remote design image, with a local fallback). */
export const PRODUCT_SHOT = {
  src: "https://lh3.googleusercontent.com/aida/ALJJyrBzdrxxhloTcciFGsFUeriuABlgqSK_bgSFHHoOvA2_yYicELKPkU3e9zJCE5RsI0sDSOPL0I8H5nunUyJQxxTlxStIBxfn1j058r_k3vowsHkmxvL072ceglpg7TMwEBTqQ1hjh8T_EAQz2SUp5FLAzm_EDQgvvEWVtM6g9x537SMCmE5R1W7_fIt9Qykpu0sH34_IgOsoGtaG05JG7oFgW1RWshDAk4Tun2VluAX9dOguYtpEQTb1M1U",
  fallback: asset("product-mockup.svg"),
  alt: "واجهة منصة NuraFolio لتوليد الـ Portfolio بالذكاء الاصطناعي",
};
