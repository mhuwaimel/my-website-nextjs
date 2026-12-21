import Image1 from "@/public/Images/projects/adaaDashBoard2.png";
import Image2 from "@/public/Images/projects/SeoresDashBoard.png";
import Image3 from "@/public/Images/projects/dashboardacachievement1.png";
import portofolio from "@/public/Images/projects/reactportofolio.png";
import Trainingsystem from "@/public/Images/projects/SystemDashBoard.jpg";
import SlSystem from "@/public/Images/projects/Ls.jpg";
import myWebSite from "@/public/Images/projects/image.png";
import sanadHomePage from "@/public/Images/projects/sanad-homepage.png";
import omrMain from "@/public/Images/projects/omr1.jpg";
import type { StaticImageData } from "next/image";
import { v4 as uuidv4 } from "uuid";

export interface ProjectImage {
  id: string;
  img: string;
  alt: { ar: string; en: string };
}

export interface ProjectTech {
  name: string;
}

export interface Project {
  id: string;
  num: string;
  relatedId: string;
  Title: string;
  fullStack?: boolean;
  updatedAt: string;
  study: { ar: [string, string]; en: [string, string] };
  Description: string;
  Description_All: string;
  metaDescription: string;
  Image: StaticImageData;
  imgs: ProjectImage[];
  techStack: ProjectTech[];
  delayAnimation: string;
  keyWords: string[];
  link: string;
  preview?: string;
  WDate?: string;
}

const projectsData: Project[] = [
  {
    id: "e-training-management-system",
    relatedId: "sanad-education-platform",
    num: "01",
    updatedAt: "2026-12-21",
    study: {
      ar: ["كيف يراجع المنسق حصيلة دورة؟","توضح لوحة التدريب أعداد المشاركين والبرامج. ويمكن للمنسق الرجوع إلى تسجيلات الدورة وطباعة تقريرها أو إصدار شهادة لمتدرب."],
      en: ["What can a coordinator check before issuing a certificate?","The registration list identifies each trainee. Attendance records show who took part, while evaluation reports capture feedback about the course itself."],
    },
    Title: "نظام التدريب الإلكتروني",
    fullStack: true,
    Description: "تسجيل المتدربين ومتابعة الحضور وإصدار الشهادات في إدارة تعليم القويعية.",
    WDate:
      "https://drive.google.com/file/d/1ZQYK2VaLOc5tJKzmZjn3d2CLqgxcmkVw/view?usp=sharing",
    Image: Trainingsystem,
    Description_All: "في قسم التدريب والابتعاث بالقويعية، تبدأ كل دورة بقائمة مرشحين. يربط التطبيق أسماء المسجلين بحضورهم وتقييمهم للدورة، ويتيح للفريق طباعة الشهادات والتقارير.",
    metaDescription:
      "نظام تدريب إلكتروني لإدارة الترشيح والتسجيل والشهادات والتقارير لقسم التدريب والابتعاث في تعليم القويعية.",
    techStack: [
      { name: "ASP.NET Forms" },
      { name: "HTML" },
      { name: "CSS" },
      { name: "Javascript" },
      { name: "SQL-SERVER" },
    ],
    preview: "",
    link: "https://drive.google.com/file/d/1ZQYK2VaLOc5tJKzmZjn3d2CLqgxcmkVw/view?usp=sharing",
    imgs: [
      {
        id: uuidv4(),
        img: "/Images/projects/SystemDashBoard.jpg", alt: { ar: "لوحة التدريب والابتعاث وأعداد المشاركين والبرامج", en: "Training dashboard with participant and programme totals" },
      },
      { id: uuidv4(), img: "/Images/projects/systemLogin.jpg", alt: { ar: "حقول تسجيل الدخول إلى نظام التدريب", en: "Sign-in fields for the training portal" }, },
    ],
    delayAnimation: "0",
    keyWords: [
      "التدريب",
      "قسم التدريب",
      "ابتعاث",
      "إدارة التعليم",
      "محافظة القويعية",
      "الوظائف الأساسية",
      "الترشيح",
      "التسجيل",
      "البرامج التدريبية",
      "تقييم البرامج",
      "طباعة الشهادات",
      "طباعة التقارير",
      "Process Computerization",
      "Process Automation",
      "Training",
      "Training Department",
      "Scholarship",
      "Education Administration",
      "Al-Quwaiyah Province",
      "Basic Functions",
      "Nomination",
      "Registration",
      "Training Programs",
      "Program Evaluation",
      "Certificate Printing",
      "Report Printing",
      "Reports"
    ]
  },

  {
    id: "school-leadership-system",
    relatedId: "educational-supervisor-visits",
    num: "02",
    updatedAt: "2026-12-21",
    study: {
      ar: ["ما الذي توثقه شهادة الشكر؟","منحني قسم الإشراف التربوي بإدارة تعليم القويعية شهادة تقدير لتصميم وبرمجة أداة ترسل مشاهد الحضور والشهادات إلكترونيًا وتتيح طباعتها للقيادة المدرسية."],
      en: ["What does the certificate document?","The Educational Supervision Department issued this signed letter of appreciation for a specific assignment. I designed and programmed a utility for school leaders to send attendance confirmations and certificates electronically and produce printed copies."],
    },
    Title: "نظام القيادة المدرسية",
    fullStack: true,
    Description: "أرشفة ملفات شعبة القيادة المدرسية وتنظيم أعمالها في القويعية.",
    WDate:
      "https://drive.google.com/file/d/1lMjRtqh4VC0w7pZw4Kf8qE4QgwYSry94/view?usp=sharing",
    Image: SlSystem,
    Description_All: "طوّرت تطبيقًا لأرشفة ملفات شعبة القيادة المدرسية بإدارة تعليم القويعية. يجمع أعمال الحفظ والمتابعة في واجهة واحدة يستخدمها فريق الشعبة عند مراجعة سجلات المدارس.",
    metaDescription:
      "نظام إلكتروني لأرشفة ملفات وعمليات الإدارة المدرسية وأتمتة متابعتها في إدارة التعليم بمحافظة القويعية.",

    techStack: [
      { name: "ASP.NET Forms" },
      { name: "HTML" },
      { name: "CSS" },
      { name: "Javascript" },
      { name: "SQL-SERVER" },
    ],
    preview: "",
    link: "",
    imgs: [
      {
        id: uuidv4(),
        img: "/Images/projects/Ls.jpg", alt: { ar: "شهادة شكر عن برمجة إرسال مشاهد الحضور والشهادات وطباعتها", en: "Letter recognising the tool for sending and printing attendance confirmations" },
      },
    ],
    delayAnimation: "100",
    keyWords: [
      "الإدارة المدرسية",
      "برنامج إلكتروني",
      "شبكة الإنترنت",
      "تقنيات الويب",
      "حوسبة العمليات",
      "أتمتة العمليات",
      "إدارة الملفات",
      "أرشفة الملفات",
      "شعبة الإدارة",
      "إدارة التعليم",
      "محافظة القويعية",
      "Management System",
      "File Archiving",
      "School Administration",
      "Electronic Program",
      "Internet Network",
      "Web Technologies",
      "Process Computerization",
      "Process Automation",
      "File Management",
      "File Archiving",
      "Administration Division",
      "Education Administration",
      "Al-Quwaiyah Province"
    ]
  },
  {
    num: "03",
    id: "educational-supervisor-visits",
    relatedId: "supervisory-notes-achievement",
    updatedAt: "2026-12-21",
    study: {
      ar: ["كيف تُقرأ تغطية المدارس؟","تعرض البطاقات عدد الزيارات لكل مدرسة. ينتقل المشرف من مقارنة تلك الأعداد إلى مراجعة تفاصيل زيارة محددة في السجل وتحرير بياناتها."],
      en: ["How can a supervisor compare coverage?","Each campus has a counter. Uneven counts flag destinations worth checking before scheduling the next round. Opening the register reveals which appointments contributed to each figure. These numbers describe frequency, not the quality of supervision."],
    },
    Title: "برنامج زيارات المشرفين التربويين",
    fullStack: true,
    Description: "تخطيط زيارات المشرفين وتوثيقها بحسب المدرسة في مكتب تعليم الرين.",
    WDate: "https://h.mohammadh.me/",
    Image: Image2,
    Description_All: "يعدّ المشرف التربوي في مكتب تعليم الرين خطة زياراته، ويتابع تنفيذها ثم يكتب التقرير الفني لكل زيارة. يربط سجل الزيارات هذه الخطوات بملف المدرسة المعنية.",
    metaDescription:
      "نظام ويب لإعداد الخطط الإشرافية والتقارير الفنية ومتابعة تنفيذها للمشرفين التربويين في محافظة الرين.",

    techStack: [
      { name: "ASP.NET CORE" },
      { name: "CSS" },
      { name: "Javascript" },
      { name: "HTML" },
      { name: "Bootstrap" },
      { name: "SQL-SERVER" },
    ],
    preview: " Link",
    link: "",
    delayAnimation: "300",
    imgs: [
      {
        id: uuidv4(),
        img: "/Images/projects/SeoresDashBoard.png", alt: { ar: "جدول الزيارات في لوحة الإشراف التربوي", en: "Visit records in the supervision dashboard" },
      },
      {
        id: uuidv4(),
        img: "/Images/projects/visitBySchool.png", alt: { ar: "بطاقات تعرض أعداد الزيارات حسب المدرسة", en: "Visit totals grouped by school" },
      },
      {
        id: uuidv4(),
        img: "/Images/projects/Evisit1.png", alt: { ar: "سجل الزيارات مع خيارات العرض والتعديل", en: "Visit log with viewing and editing controls" },
      },
      {
        id: uuidv4(),
        img: "/Images/projects/schoolprofile1.png", alt: { ar: "نافذة بيانات المدرسة داخل ملفها", en: "School details dialog over the school profile" },
      },
    ],
    keyWords: [
      "نظام إدارة",
      "الخطة الإشرافية",
      "التقارير الفنية",
      "برنامج إلكتروني",
      "شبكة الإنترنت",
      "تقنيات الويب",
      "حوسبة العمليات",
      "أتمتة العمليات",
      "إعداد الخطة",
      "تنفيذ الخطة",
      "المشرفين التربويين",
      "أتمتة التقارير",
      "مكتب التعليم",
      "محافظة الرين",
      "Management System",
      "Supervisory Plan",
      "Technical Reports",
      "Electronic Program",
      "Internet Network",
      "Web Technologies",
      "Process Computerization",
      "Process Automation",
      "Plan Preparation",
      "Plan Implementation",
      "Educational Supervisors",
      "Report Automation",
      "Education Office",
      "Al-Rayn Province"
    ]
  },
  {
    num: "04",
    id: "madrasati-analytics",
    relatedId: "kashif-omr",
    updatedAt: "2026-12-21",
    study: {
      ar: ["ماذا تكشف المقارنة بين التحديثات؟","يبين العداد نسبة التفاعل الحالية. وعند مقارنة التحديثات يمكن معرفة اتجاه التغيّر، بينما يساعد مخطط التشتت على ملاحظة القيم المتباعدة."],
      en: ["Why retain successive releases?","A single percentage describes one snapshot. Comparing snapshots reveals whether engagement rose or fell, while the spread of points highlights variation within a period."],
    },
    Title: "برنامج إحصائيات منصة مدرستي",
    fullStack: true,
    Description: "معالجة أكثر من 22 ألف سجل في كل تحديث لمتابعة التفاعل على منصة مدرستي بالقويعية.",
    WDate:
      "https://drive.google.com/file/d/1pYM3ruz2E1IyQmd_4-Tod6ijuKJN9r6p/view?usp=sharing",
    Image: Image1,
    imgs: [
      {
        id: uuidv4(),
        img: "/Images/projects/AdaaLogin.png", alt: { ar: "صفحة الدخول إلى نظام متابعة الأداء التعليمي", en: "Sign-in screen for the educational performance portal" },
      },
      {
        id: uuidv4(),
        img: "/Images/projects/AdaaExplorer.png", alt: { ar: "نموذج الدخول مع رمز التحقق", en: "Login form with a verification code" },
      },
      {
        id: uuidv4(),
        img: "/Images/projects/AdaaExplorer2.png", alt: { ar: "بطاقات تعرض مؤشرات التفاعل للمستخدمين", en: "User cards with engagement indicators" },
      },
      {
        id: uuidv4(),
        img: "/Images/projects/adaaDashBoard1.png", alt: { ar: "نسب التفاعل معروضة في عدادات نصف دائرية", en: "Participation percentages on semicircular gauges" },
      },
      {
        id: uuidv4(),
        img: "/Images/projects/adaaDashBoard2.png", alt: { ar: "مخطط تشتت لمقارنة مؤشرات الأداء", en: "Scatter plot comparing performance indicators" },
      },
    ],
    techStack: [
      { name: "ASP.NET MVC" },
      { name: "CSS" },
      { name: "Javascript" },
      { name: "HTML" },
      { name: "Bootstrap" },
      { name: "SQL-SERVER" },
    ],
    preview: "Link",
    link: "https://drive.google.com/file/d/1pYM3ruz2E1IyQmd_4-Tod6ijuKJN9r6p/view?usp=sharing",
    Description_All: "خلال التعليم عن بُعد، عالجت ملفات وزارة التعليم الخاصة بمنصة مدرستي في القويعية. يضم كل تحديث أكثر من 22 ألف سجل تُستخدم لحساب نسب التفاعل ومقارنة الأداء بين الفترات.",
    metaDescription:
      "نظام لتحليل بيانات منصة مدرستي ومتابعة الأداء والتفاعل التعليمي في إدارة التعليم بمحافظة القويعية.",
    delayAnimation: "400",
    keyWords: [
      "برنامج إلكتروني",
      "شبكة الإنترنت",
      "تقنيات الويب",
      "متابعة الأداء",
      "التعليم عن بعد",
      "فيروس كورونا",
      "معالجة ملفات",
      "البيانات الوزارية",
      "منصة مدرستي",
      "سجلات",
      "تحديث",
      "قياس الأداء",
      "التفاعل",
      "نسب التغيير",
      "إدارة التعليم",
      "محافظة القويعية",
      "برنامج إلكتروني",
      "شبكة الإنترنت",
      "تقنيات الويب",
      "متابعة الأداء",
      "التعليم عن بعد",
      "فيروس كورونا",
      "معالجة ملفات",
      "البيانات الوزارية",
      "منصة مدرستي",
      "سجلات",
      "تحديث",
      "قياس الأداء",
      "التفاعل",
      "نسب التغيير",
      "إدارة التعليم",
      "محافظة القويعية",
    ]
  },
  {
    num: "05",
    id: "supervisory-notes-achievement",
    relatedId: "educational-supervisor-visits",
    updatedAt: "2026-12-21",
    study: {
      ar: ["كيف يراجع المشرف الإجراءات؟","يستعرض المشرف توزيع الملاحظات في الرسم الدائري، ويفتح بطاقات المهام لمراجعة الاستجابة لكل ملاحظة. وتتيح واجهة الهاتف الاطلاع على ملخص المتابعة أثناء التنقل."],
      en: ["How are individual actions reviewed?","The ring chart summarises the distribution of observations. Task cards describe individual responses, and the mobile layout keeps a concise overview available away from a desk."],
    },
    Title: "نظام متابعة الملاحظات والتحصيل الدراسي",
    Description: "متابعة الإجراءات الناتجة عن الزيارات الإشرافية إلى جانب مؤشرات التحصيل الدراسي.",
    WDate: "2222",
    imgs: [
      {
        id: uuidv4(),
        img: "/Images/projects/dashboardacachievement1.png", alt: { ar: "ملخص ملاحظات الزيارات والإجراءات في لوحة المتابعة", en: "Dashboard summarising recorded observations and responses" },
      },
      {
        id: uuidv4(),
        img: "/Images/projects/dashboardacachievement2.png", alt: { ar: "مخطط خطي لمقارنة المؤشرات خلال الفترة الدراسية", en: "Line chart comparing trends across the school term" },
      },
      {
        id: uuidv4(),
        img: "/Images/projects/dashboardacachievement3.png", alt: { ar: "توزيع الملاحظات في رسم دائري وأعمدة للمقارنة", en: "Observation breakdown in a ring chart and grouped bars" },
      },
      {
        id: uuidv4(),
        img: "/Images/projects/dashboardmobile.png", alt: { ar: "بطاقات المتابعة في شاشة الهاتف", en: "Follow-up cards in the mobile layout" },
      },
      {
        id: uuidv4(),
        img: "/Images/projects/taks1.png", alt: { ar: "قائمة المهام وبطاقات الإجراءات", en: "Task list with action cards" },
      },
    ],
    Image: Image3,
    delayAnimation: "500",
    techStack: [
      { name: "REACT" },
      { name: "CSS" },
      { name: "ASP.NET CORE API" },
      { name: "SQL-SERVER" },
    ],
    preview: "Link",
    link: "",
    Description_All: "بعد تسجيل ملاحظة إشرافية، يحتاج المشرف إلى معرفة الإجراء المتخذ بشأنها. تجمع لوحة المتابعة الملاحظات والمهام المرتبطة بها، وتعرض مؤشرات التحصيل الدراسي في رسوم بيانية.",
    metaDescription:
      "نظام إلكتروني لمتابعة ملاحظات الزيارات الإشرافية والإجراءات المرتبطة بها والتحصيل الدراسي.",
    keyWords: [
      "نظام متابعة",
      "ملاحظات الزيارات",
      "الإشرافية",
      "برنامج إلكتروني",
      "شبكة الإنترنت",
      "تقنيات الويب",
      "حوسبة العمليات",
      "أتمتة العمليات",
      "مشرفين تربويين",
      "متابعة الإجراءات",
      "الإجراءات الخاصة",
      "الملاحظات",
      "Tracking System",
      "Visit Notes",
      "Supervisory",
      "Electronic Program",
      "Internet Network",
      "Web Technologies",
      "Process Computerization",
      "Process Automation",
      "Educational Supervisors",
      "Action Follow-up",
      "Special Actions",
      "Notes"
    ]
  },
  {
    num: "06",
    id: "django-nextjs-portfolio",
    relatedId: "nextjs-portfolio",
    updatedAt: "2026-12-21",
    study: {
      ar: ["كيف يتنقل الزائر بين الأعمال؟","تظهر النبذة الشخصية بجانب شريط رأسي للتنقل. وفي المعرض الداكن تحمل كل بطاقة صورة من المشروع، فيستطيع الزائر تصفح الأعمال بصريًا."],
      en: ["How is the gallery organised?","A vertical menu sits beside the introductory portrait. In the gallery, each tile pairs a screenshot with its own caption, helping visitors recognise an application visually before reading about it."],
    },
    Title: "معرض أعمال باستخدام Django وNext.js",
    Description: "معرض يربط واجهة React وNext.js بخادم Django وقاعدة PostgreSQL.",
    WDate: "https://github.com/mhuwaimel/Django-Nextjs-Portfolio-Arabic",
    imgs: [
      {
        id: uuidv4(),
        img: "/Images/projects/reactportofolio.png", alt: { ar: "الواجهة الشخصية مع الصورة وشريط التنقل الجانبي", en: "Profile introduction with portrait and vertical navigation" },
      },
      {
        id: uuidv4(),
        img: "/Images/projects/reactportofolio1.png", alt: { ar: "بطاقات الأعمال في المظهر الداكن", en: "Project thumbnails in the dark gallery" },
      },
    ],
    Image: portofolio,
    delayAnimation: "500",
    techStack: [
      { name: "Nextjs" },
      { name: "PostgreSQL" },
      { name: "Django Python" },
      { name: "React " },
      { name: "framer-motion" },
    ],
    preview: "Link",
    link: "https://github.com/mhuwaimel/Django-Nextjs-Portfolio-Arabic",
    Description_All: "فصلت تخزين بيانات الأعمال ومعالجتها عن طريقة عرضها. تتولى PostgreSQL حفظ السجلات، ويعالج Django منطق التطبيق، بينما تعرض واجهة Next.js نبذتي وبطاقات الأعمال.",
    metaDescription:
      "معرض أعمال محمد الهويمل المبني باستخدام Django وPostgreSQL لعرض المشاريع والخبرات بواجهة Next.js.",
    keyWords: [
      "موقع شخصي",
      "portfolio",
      "معرض الاعمال",
    ],
  },
  {
    num: "07",
    id: "kashif-omr",
    relatedId: "madrasati-analytics",
    updatedAt: "2026-12-21",
    study: {
      ar: ["ماذا يحدث بعد تصحيح الورقة؟","يربط كاشف السؤال بالمهارة التي يقيسها. وعند مقارنة الاختبارات يستطيع المعلم تحديد المهارات التي تحتاج إلى متابعة لدى طلابه."],
      en: ["What can teachers learn beyond a total score?","Linking questions to skills helps teachers identify where pupils need more practice and compare performance on those skills across different exams."],
    },
    Title: "برنامج كاشف للتصحيح الآلي باستخدام OMR",
    Description: "تصحيح أوراق الإجابة بالرؤية الحاسوبية وربط نتائج الطلاب بالمهارات المستهدفة.",
    Image: omrMain,
    imgs: [
      {
        id: uuidv4(),
        img: "/Images/projects/omr1.jpg", alt: { ar: "محرر الشفرة بجانب نموذج الإجابات وعلامات الرصد", en: "Source editor beside a marked answer sheet" },
      },
      {
        id: uuidv4(),
        img: "/Images/projects/omr2.jpg", alt: { ar: "دوائر الاختيارات التي حددها كاشف على ورقة الإجابة", en: "Detected answer bubbles highlighted on the scanned sheet" },
      },
      {
        id: uuidv4(),
        img: "/Images/projects/omr3.png", alt: { ar: "ملخص نتائج الاختبار وجدول الدرجات", en: "Exam summary and score table" },
      },
    ],

    delayAnimation: "500",
    techStack: [
      { name: "Python" },
      { name: "Computer Vision" },
      { name: "OpenCV" },
      { name: "numpy" },
      { name: "pandas" },
    ],
    preview: "Link",
    Description_All: "يستخدم كاشف الرؤية الحاسوبية للتعرف على الدوائر المظللة في ورقة الإجابة. تعرض اللقطات مواضع الاختيارات المرصودة ثم جدول الدرجات، ما يوضح انتقال البيانات من الورقة إلى النتيجة.",
    metaDescription:
      "حل يعتمد الرؤية الحاسوبية لتصحيح أوراق الإجابات وتحليل النتائج وربط الأسئلة بالمهارات المستهدفة.",
    link: "https://kashif-a.vercel.app/",
    keyWords: [

      "تصحيح أوراق الإجابات",
      "تحليل نتائج الطلاب",
      "الرؤية الحاسوبية",
      "أوراق الإجابات",
      "دقة",
      "كفاءة عالية",
      "تحليل النتائج",
      "الطلاب",
      "نسب التغيير",
      "التحسين",
      "اختبارات مختلفة",
      "ربط الأسئلة",
      "المهارات المستهدفة",
      "العملية التعليمية",
      "تعزيز",
      "Computer Vision",
      "Answer Sheets",
      "Accuracy",
      "High Efficiency",
      "Results Analysis",
      "Students",
      "Change Rates",
      "Improvement",
      "Different Tests",
      "Linking Questions",
      "Targeted Skills",
      "Educational Process",
      "Enhancement"
    ],
  },
  {
    num: "08",
    id: "nextjs-portfolio",
    relatedId: "django-nextjs-portfolio",
    updatedAt: "2026-12-21",
    study: {
      ar: ["ماذا تعني نتيجة الأداء في المعرض؟","تضم اللقطات تقرير قياس للصفحة وقت تطوير هذا الإصدار. يخص الرقم الظاهر تلك النسخة وظروف اختبارها، ويحتاج الموقع الحالي إلى قياس مستقل."],
      en: ["Which version does the performance capture cover?","The audit screenshot belongs to that earlier build. Its score reflects a particular run, device and page configuration. Measuring the current release requires a fresh test."],
    },
    Title: "موقع شخصي باستخدام Next.js 14",
    Description: "واجهة شخصية بُنيت بإصدار Next.js 14 ومكونات Shadcn UI وحركات Framer Motion.",

    imgs: [
      {
        id: uuidv4(),
        img: "/Images/projects/image.png", alt: { ar: "النبذة المهنية والصورة في الصفحة الرئيسية للإصدار السابق", en: "Biography and portrait on the earlier homepage" },
      },
      {
        id: uuidv4(),
        img: "/Images/projects/myWebsite2.png", alt: { ar: "شبكة المشاريع في معرض الإصدار السابق", en: "Grid of project previews in the earlier portfolio" },
      },
      {
        id: uuidv4(),
        img: "/Images/projects/pagespeed.png", alt: { ar: "نتيجة قياس أداء الإصدار السابق ومعاينة الصفحة", en: "Performance audit and page preview for the previous version" },
      },
    ],
    Image: myWebSite,
    delayAnimation: "500",
    techStack: [
      { name: "Nextjs" },
      { name: "React" },
      { name: "Shadcn ui" },
      { name: "framer-motion" },
    ],
    preview: "Link",
    link: "https://github.com/mhuwaimel/my-website-nextjs",
    Description_All: "في هذا الإصدار السابق من موقعي استخدمت Next.js 14 وReact لبناء الصفحة الشخصية وشبكة المشاريع. اعتمدت على مكونات Shadcn UI لتنسيق البطاقات وFramer Motion لتحريك عناصر الواجهة.",
    metaDescription:
      "موقع محمد الهويمل الشخصي باستخدام Next.js 14 وReact، مع مكونات Shadcn UI وحركات Framer Motion.",
    keyWords: [
      "موقع شخصي",
      "معرض الأعمال",
      "المشاريع",
      "سيرتي الذاتية",
      "Personal Website",
      "Portfolio",
      "Projects",
      "Resumes"
    ]
  },
  {
    num: "09",
    id: "sanad-education-platform",
    relatedId: "e-training-management-system",
    updatedAt: "2026-12-21",
    study: {
      ar: ["كيف يختار المتعلم درس المراجعة؟","تُظهر لوحة المتعلم ملخص نشاطه. وتفصل بطاقات الأداء النتائج حسب الدروس، فيستطيع العودة إلى الجزء الذي يحتاج فيه إلى تدريب إضافي."],
      en: ["How can a learner choose what to revise?","The dashboard summarises study activity. Lesson-level cards break down performance so learners can return to a topic that needs additional practice."],
    },
    Title: "منصة سند التعليمية",
    Description: "دروس فيديو واختبارات تفاعلية ومتابعة للتقدم في القدرات والتحصيلي وSTEP.",

    imgs: [
      {
        id: uuidv4(),
        img: "/Images/projects/sanad-homepage.png", alt: { ar: "واجهة سند للتعريف بالتحضير للاختبارات", en: "Sanad landing page for exam preparation" },
      },
      {
        id: uuidv4(),
        img: "/Images/projects/sanad-dashboard.png", alt: { ar: "لوحة المتعلم وملخص نشاطه الدراسي", en: "Learner dashboard and study activity summary" },
      },
      {
        id: uuidv4(),
        img: "/Images/projects/sanad-performance.png", alt: { ar: "بطاقات الأداء حسب الدروس", en: "Lesson-level performance cards" },
      },
      {
        id: uuidv4(),
        img: "/Images/projects/sanad-sections.png", alt: { ar: "أقسام الاختبار وقائمة الدروس", en: "Test sections and lesson list" },
      },
    ],
    Image: sanadHomePage,
    delayAnimation: "500",
    techStack: [
      { name: "Nextjs 16" },
      { name: "React" },
      { name: "PostgreSQL" },
      { name: "TypeScript" },
      { name: "Prisma" },
    ],
    preview: "Link",
    link: "https://sanad.study",
    Description_All: "تجمع سند مواد الاستعداد للقدرات العامة وقدرات الجامعيين والتحصيلي واختبار STEP للغة الإنجليزية. يتنقل المتعلم بين أقسام الاختبار، ويشاهد الدروس ثم يجيب عن أسئلة تفاعلية.",
    metaDescription:
      "منصة سند التعليمية للتحضير للقدرات والتحصيلي وSTEP، مع دروس واختبارات تفاعلية وتتبع لتقدم المتعلم.",
    keyWords: [
      "سند",
      "منصة سند التعليمية",
      "القدرات",
      "التحصيلي",
      "قياس",
      "اختبار القدرات العامة",
      "اختبار قدرات الجامعيين",
      "ستيب",
      "STEP",
      "تحصيلي علمي",
      "تحصيلي نظري",
      "نماذج اختبار قياس",
      "اختبار قدرات تجريبي مجاني",
    ]
  },
];
export default projectsData;
