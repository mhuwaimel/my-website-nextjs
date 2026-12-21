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
}

export interface ProjectTech {
  name: string;
}

export interface Project {
  id: string;
  num: string;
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
    num: "01",
    updatedAt: "2026-12-18",
    study: {
      ar: ["كيف تُدار دورة التدريب؟", "تبدأ العملية بترشيح المتدربين وتسجيلهم. وبعد تقييم البرنامج، يستطيع قسم التدريب والابتعاث إصدار الشهادات وطباعة التقارير من النظام نفسه."],
      en: ["Training workflow", "The training department can nominate and register participants, evaluate courses and issue certificates and reports."],
    },
    Title: "نظام التدريب الإلكتروني",
    fullStack: true,
    Description:
      " برنامج  إلكتروني يعمل على شبكة الإنترنت بتقنيات الويب يقوم بحوسبة وأتمتة العمليات المرتبطة  بالتدريب في قسم التدريب والابتعاث – إدارة التعليم بمحافظة القويعية. ( الترشيح في البرامج التدريبية - التسجيل - تقييم البرنامج - طباعة الشهادات - طباعة التقارير المختلفة.....)  \r\n",
    WDate:
      "https://drive.google.com/file/d/1ZQYK2VaLOc5tJKzmZjn3d2CLqgxcmkVw/view?usp=sharing",
    Image: Trainingsystem,
    Description_All:
      "برنامج إلكتروني يعمل على شبكة الإنترنت باستخدام تقنيات الويب الحديثة. يهدف البرنامج إلى حوسبة وأتمتة العمليات المرتبطة بالتدريب في قسم التدريب والابتعاث بإدارة التعليم بمحافظة القويعية. يوفر البرنامج مجموعة من الوظائف الأساسية التي تسهل عملية الترشيح والتسجيل في البرامج التدريبية، تقييم البرامج، وطباعة الشهادات والتقارير المختلفة",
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
        img: "/Images/projects/SystemDashBoard.jpg",
      },
      { id: uuidv4(), img: "/Images/projects/systemLogin.jpg" },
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
    num: "02",
    updatedAt: "2026-12-18",
    study: {
      ar: ["كيف تُنظّم ملفات الإدارة المدرسية؟", "يجمع النظام إدارة الملفات وأرشفتها في تطبيق ويب واحد، بحيث تستخدم شعبة الإدارة المدرسية في القويعية مسارًا موحدًا لحفظ الملفات ومتابعتها."],
      en: ["School records", "The school administration team in Al-Quwaiiyah can manage and archive records through one web interface."],
    },
    Title: "نظام القيادة المدرسية",
    fullStack: true,
    Description:
      "برنامج إلكتروني يعمل على شبكة الإنترنت بتقنيات الويب لأرشفة وأتمتة ملفات وعمليات شعبة القيادة المدرسية بإدارة التعليم بمحافظة القويعية",
    WDate:
      "https://drive.google.com/file/d/1lMjRtqh4VC0w7pZw4Kf8qE4QgwYSry94/view?usp=sharing",
    Image: SlSystem,
    Description_All:
      "نظام إدارة وأرشفة ملفات الإدارة المدرسية هو برنامج إلكتروني متكامل يعمل على شبكة الإنترنت باستخدام أحدث تقنيات الويب. يهدف البرنامج إلى حوسبة وأتمتة جميع العمليات المرتبطة بإدارة وأرشفة الملفات في شعبة الإدارة المدرسية بإدارة التعليم بمحافظة القويعية.  ",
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
        img: "/Images/projects/Ls.jpg",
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
    updatedAt: "2026-12-18",
    study: {
      ar: ["من خطة الزيارة إلى تقريرها", "يُعِدّ المشرف خطته ويتابع تنفيذها، ثم يوثّق الزيارة في تقرير فني. يجمع النظام هذه المراحل لمشرفي مكتب التعليم بالرين."],
      en: ["From planning to reporting", "Supervisors at the Al-Rayn education office prepare visit plans, track implementation and document visits in technical reports."],
    },
    Title: "برنامج زيارات المشرفين التربويين",
    fullStack: true,
    Description:
      "برنامج إلكتروني يعمل على شبكة الإنترنت بتقنيات الويب ، حيث يقوم البرنامج بحوسبة الخطة الإشرافية للمشرفين التربويين , واتمته التقارير الفنية للمشرفين و تقديم بيانات إحصائية تخص تطورات العملية التعليمية بصورة دورية بمكتب التعليم بمحافظة الرين",
    WDate: "https://h.mohammadh.me/",
    Image: Image2,
    Description_All:
      "نظام إدارة الخطة الإشرافية والتقارير الفنية هو برنامج إلكتروني متكامل يعمل على شبكة الإنترنت باستخدام أحدث تقنيات الويب. يهدف البرنامج إلى حوسبة وأتمتة جميع العمليات المرتبطة بإعداد وتنفيذ الخطة الإشرافية للمشرفين التربويين، بالإضافة إلى أتمتة إعداد التقارير الفنية بمكتب التعليم بمحافظة الرين.",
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
        img: "/Images/projects/SeoresDashBoard.png",
      },
      {
        id: uuidv4(),
        img: "/Images/projects/visitBySchool.png",
      },
      {
        id: uuidv4(),
        img: "/Images/projects/Evisit1.png",
      },
      {
        id: uuidv4(),
        img: "/Images/projects/schoolprofile1.png",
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
    updatedAt: "2026-12-18",
    study: {
      ar: ["ماذا تكشف المقارنة بين التحديثات؟", "تعرض المقارنة اتجاه التغيّر في التفاعل على منصة مدرستي، فيستطيع فريق المتابعة قراءة الأداء عبر فترات التعليم عن بُعد بدل الاكتفاء بقيمة آخر تحديث."],
      en: ["Comparing updates", "Successive data releases reveal how participation changed during remote learning."],
    },
    Title: "برنامج إحصائيات منصة مدرستي",
    fullStack: true,
    Description:
      "خلال التعليم عن بُعد، احتاجت إدارة التعليم بالقويعية إلى متابعة التفاعل على منصة مدرستي. طوّرت نظامًا يعالج ملفات البيانات الوزارية ويقارن مؤشرات الأداء والتفاعل بين التحديثات لتوضيح التغير في المشاركة.",
    WDate:
      "https://drive.google.com/file/d/1pYM3ruz2E1IyQmd_4-Tod6ijuKJN9r6p/view?usp=sharing",
    Image: Image1,
    imgs: [
      {
        id: uuidv4(),
        img: "/Images/projects/AdaaLogin.png",
      },
      {
        id: uuidv4(),
        img: "/Images/projects/AdaaExplorer.png",
      },
      {
        id: uuidv4(),
        img: "/Images/projects/AdaaExplorer2.png",
      },
      {
        id: uuidv4(),
        img: "/Images/projects/adaaDashBoard1.png",
      },
      {
        id: uuidv4(),
        img: "/Images/projects/adaaDashBoard2.png",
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
    Description_All:
      'برنامج إلكتروني يعمل على شبكة الإنترنت بتقنيات الويب، حيث يقوم النظام بمتابعة الأداء التعليمي والمدرسي في فترة التعليم عن بعد "فيروس كورونا، حيث يقوم بمعالجة ملفات البيانات الوزارية الخاصة بمنصة مدرستي والتي يفوق عدد سجلاتها 22000 ألف سجل عند كل تحديث ويعمل على قياس الاداء والتفاعل، والاطلاع على نسب التغيير في التفاعل عبر منصة مدرستي بإدارة التعليم بمحافظة القويعية Adaa.app',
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
    updatedAt: "2026-12-18",
    study: {
      ar: ["كيف تُتابع ملاحظة الزيارة؟", "يتابع المشرف الملاحظة والإجراء المتخذ بشأنها إلى جانب بيانات التحصيل الدراسي، مما يتيح مراجعة ما جرى بعد الزيارة."],
      en: ["Following up after a visit", "Supervisors can review each observation alongside the response it prompted and the academic achievement data."],
    },
    Title: "نظام متابعة الملاحظات والتحصيل الدراسي",
    Description:
      " نظام متابعة ملاحظات الزيارات الإشرافية ومتابعة التحصيل الدراسي",
    WDate: "2222",
    imgs: [
      {
        id: uuidv4(),
        img: "/Images/projects/dashboardacachievement1.png",
      },
      {
        id: uuidv4(),
        img: "/Images/projects/dashboardacachievement2.png",
      },
      {
        id: uuidv4(),
        img: "/Images/projects/dashboardacachievement3.png",
      },
      {
        id: uuidv4(),
        img: "/Images/projects/dashboardmobile.png",
      },
      {
        id: uuidv4(),
        img: "/Images/projects/taks1.png",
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
    Description_All:
      "نظام متابعة ملاحظات الزيارات الإشرافية هو برنامج إلكتروني متكامل يعمل على شبكة الإنترنت باستخدام أحدث تقنيات الويب. يهدف البرنامج إلى حوسبة وأتمتة جميع العمليات المرتبطة بمتابعة ملاحظات الزيارات الإشرافية للمشرفين التربويين، بالإضافة إلى متابعة الإجراءات الخاصة المتخذة بناءً على تلك الملاحظات. ",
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
    updatedAt: "2026-12-18",
    study: {
      ar: ["بنية المعرض", "تتولى PostgreSQL تخزين البيانات، ويعالج Django منطق التطبيق، فيما تعرض مكونات React صفحات المعرض عبر Next.js."],
      en: ["Portfolio architecture", "PostgreSQL stores the data, Django handles application logic and Next.js renders the portfolio with React."],
    },
    Title: "معرض أعمال باستخدام Django وNext.js",
    Description: " موقع شخصي ومعرض الاعمال والمشاريع التي عملت عليها",
    WDate: "https://github.com/mhuwaimel/Django-Nextjs-Portfolio-Arabic",
    imgs: [
      {
        id: uuidv4(),
        img: "/Images/projects/reactportofolio.png",
      },
      {
        id: uuidv4(),
        img: "/Images/projects/reactportofolio1.png",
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
    Description_All: "طوّرت معرضًا يربط واجهة Next.js وReact بخلفية Django وقاعدة PostgreSQL لعرض أعمالي البرمجية وخبراتي في مكان واحد.",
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
    updatedAt: "2026-12-18",
    study: {
      ar: ["ماذا يحدث بعد تصحيح الورقة؟", "يربط كاشف السؤال بالمهارة التي يقيسها، ويقارن نتائج الاختبارات ليتمكن المعلم من تحديد المهارات التي تحتاج إلى متابعة."],
      en: ["After grading", "Kashif links questions to skills and compares results across tests so teachers can identify skills that need attention."],
    },
    Title: "برنامج كاشف للتصحيح الآلي باستخدام OMR",
    Description:
      " حل يستخدم تقنية الرؤية الحاسوبية Computer Vision لتصحيح الآلاف من أوراق الإجابات بدقة وكفاءة عالية. لا يقتصر دور البرنامج على التصحيح فحسب، بل يمتد ليشمل تحليل نتائج الطلاب، مما يوفر رؤى قيمة حول نسب التغيير والتحسين بين الاختبارات المختلفة. كما يعمل البرنامج على ربط كل سؤال بمهارة محددة من المهارات المستهدفة لدى الطلاب، مما يسهم في تعزيز العملية التعليمية وتطويرها",
    Image: omrMain,
    imgs: [
      {
        id: uuidv4(),
        img: "/Images/projects/omr1.jpg",
      },
      {
        id: uuidv4(),
        img: "/Images/projects/omr2.jpg",
      },
      {
        id: uuidv4(),
        img: "/Images/projects/omr3.png",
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
    Description_All:
      " حل يستخدم تقنية الرؤية الحاسوبية Computer Vision لتصحيح الآلاف من أوراق الإجابات بدقة وكفاءة عالية. لا يقتصر دور البرنامج على التصحيح فحسب، بل يمتد ليشمل تحليل نتائج الطلاب، مما يوفر رؤى قيمة حول نسب التغيير والتحسين بين الاختبارات المختلفة. كما يعمل البرنامج على ربط كل سؤال بمهارة محددة من المهارات المستهدفة لدى الطلاب، مما يسهم في تعزيز العملية التعليمية وتطويرها",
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
    updatedAt: "2026-12-18",
    study: {
      ar: ["تجربة تصفّح الأعمال", "يعتمد هذا الإصدار على مكونات واجهة قابلة لإعادة الاستخدام لعرض المشاريع والخبرات، مع انتقالات متحركة بين عناصر الصفحة."],
      en: ["Browsing the work", "Reusable interface components present projects and experience, with motion applied to transitions between elements."],
    },
    Title: "موقع شخصي باستخدام Next.js 14",
    Description: " موقع شخصي ومعرض الاعمال والمشاريع التي عملت عليها",

    imgs: [
      {
        id: uuidv4(),
        img: "/Images/projects/image.png",
      },
      {
        id: uuidv4(),
        img: "/Images/projects/myWebsite2.png",
      },
      {
        id: uuidv4(),
        img: "/Images/projects/pagespeed.png",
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
    Description_All: "أنشأت هذا الإصدار من موقعي باستخدام Next.js 14 وReact. استخدمت مكونات Shadcn UI لبناء الواجهة وFramer Motion لتحريك عناصرها عند التنقل بين الأعمال.",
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
    updatedAt: "2026-12-18",
    study: {
      ar: ["كيف يتدرّب المتعلم؟", "يختار المتعلم اختبارًا مثل القدرات أو STEP، ويتابع دروس الفيديو، ثم يتدرّب على أسئلة تفاعلية ويراجع تقدمه في المنصة."],
      en: ["Learning workflow", "Learners select a test such as STEP, watch lessons, practise with interactive questions and review progress."],
    },
    Title: "منصة سند التعليمية",
    Description: "سند منصة تعليمية متكاملة وجاهزة للإنتاج للتحضير للاختبارات المعيارية. تدعم المنصة اختبار القدرات العامة، قدرات الجامعيين، التحصيلي، اختبار STEP للغة الإنجليزية، دروس فيديو منظّمة، اختبارات تفاعلية بصيغة الاختبارات الرسمية، وتتبعًا شاملًا لتقدم المستخدم.",

    imgs: [
      {
        id: uuidv4(),
        img: "/Images/projects/sanad-homepage.png",
      },
      {
        id: uuidv4(),
        img: "/Images/projects/sanad-dashboard.png",
      },
      {
        id: uuidv4(),
        img: "/Images/projects/sanad-performance.png",
      },
      {
        id: uuidv4(),
        img: "/Images/projects/sanad-sections.png",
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
    Description_All: " سند منصة تعليمية متكاملة وجاهزة للإنتاج للتحضير للاختبارات المعيارية. تدعم المنصة اختبار القدرات العامة، قدرات الجامعيين، التحصيلي، اختبار STEP للغة الإنجليزية، دروس فيديو منظّمة، اختبارات تفاعلية بصيغة الاختبارات الرسمية، وتتبعًا شاملًا لتقدم المستخدم.",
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
