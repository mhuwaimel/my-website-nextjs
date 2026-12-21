# تدقيق mohamed.sa التقني والتحريري | 21 ديسمبر 2026

## متابعة التنفيذ بعد الموافقة على استكمال التحليل

هذا القسم يصف حالة الشفرة بعد التنفيذ. الأقسام التالية له توثّق التدقيق السابق وأمثلته، فلا تُطبّق مقتطفاته مرة أخرى.

- [x] أُبقي نموذج التواصل مع إضافة POST خادمي والتحقق من الحقول وحدّ طلبات لكل نسخة خادم وبديل لفتح المسودة محليًا. اختُبر القبول والأخطاء وغياب الإعدادات عبر محاكاة SendGrid. رمز 202 يعني قبول المزوّد للطلب، ولا يؤكد التسليم لصندوق البريد.
- [x] وُحّدت العدّادات مع البيانات وأضيف تقديم مهني باللغتين مع الاحتفاظ بالعبارة الشخصية. روجعت الحالات التسع وصور المعرض الـ29. حُدّث تاريخ صفحات المشاريع بسبب مراجعة محتواها فعليًا.
- [x] أضيفت أوصاف اللقطات والروابط السياقية وبيانات ProfilePage وWebPage وContactPage وحقول المؤلف والنشر وبطاقات المشاركة. احتُفظ بـCreativeWork وBreadcrumbList. أصبح تبديل اللغة رابطًا مع إبقاء التبديل البرمجي لحفظ الاستعلام والجزء المحدد من الصفحة.
- [x] أضيفت نسخ Markdown للصفحات الـ28 وروابطها المباشرة وترويسات canonical وحظر فهرسة نتائج البحث الداخلية. يعيد Next.js كتابة Vary على HTML، لذلك يفرض الخادم إعادة التحقق قبل إعادة استخدام HTML ويمنع تخزين Markdown. راقب زمن الاستجابة ونسبة إصابات ذاكرة CDN بعد النشر. تبقى صفحات المشروع مولّدة مسبقًا.
- [x] أضيف بديل GitHub عند فشل المصدر، ووُحّدت تهيئة GA4 وأُخّر Umami. حُوّل الخطان العربيان محليًا إلى WOFF2 مع إبقاء الترخيص وجميع المحارف وبيانات التشكيل والأوزان. انخفض الحجم من 320928 إلى 131236 بايت.
- [ ] قبل التفعيل اضبط SENDGRID_API_KEY وCONTACT_FROM_EMAIL وCONTACT_TO_EMAIL في إعدادات الخادم وفق .env.example. استخدم مفتاحًا جديدًا إذا كان السابق متاحًا في ملفات العميل، وألغِ القديم من لوحة المزوّد. لا تضع المفتاح تحت NEXT_PUBLIC_. فعّل حدًا مشتركًا للطلبات على الاستضافة عند تعدّد نسخ الخادم.
- [ ] لم تُنشر التغييرات ولم تُرسل رسائل خارجية ولم تُعدّل حسابات القياس. بعد النشر اختبر الاستلام الفعلي وGA4 DebugView وSearch Console وBing وCrUX والتحقق الخارجي للبيانات المنظمة وفق خطة المتابعة أدناه.

### التحليل البرمجي النهائي

المصدر تسعة سجلات محلية، لكل سجل مساران لغويان. النسبة الأولى تزن تكرارات الكلمات غير الموجودة في أي صفحة أخرى من اللغة نفسها، بما في ذلك المسار والعناوين المشتركة. أما التشابه الزوجي فيقيس تقاطع مجموعتي المفردات مقسومًا على اتحادهما. لا تساوي النسبة الأولى نسبة النص المنسوخ. يؤثر ذكر اسم مشروع ذي صلة في النتيجة حتى عندما يفيد القارئ. المراجعة شملت جميع السجلات، ولا يوصى بإلغاء فهرسة صفحات مفيدة أو حشوها لمجرد اجتياز نسبة لفظية.

**التقدير البرمجي 86/100** بمتوسط ستة محاور تحريرية متساوية الوزن. جودة البيانات 90، تمييز القالب 75، بنية الروابط 100، الترابط الداخلي 85، كفاية المحتوى 70، وإدارة الفهرسة 96. هذه درجات تقديرية للمراجعة. الأرقام المقاسة من HTML المولّد أدناه.

| المسار تحت projects | تفرّد عربي % | تفرّد إنجليزي % | عدد الكلمات عربي / إنجليزي | أقصى تشابه مع صفحة أخرى عربي / إنجليزي % |
|---|---:|---:|---:|---:|
| django-nextjs-portfolio | 36 | 34 | 91 / 109 | 24 / 24 |
| e-training-management-system | 40 | 32 | 84 / 99 | 21 / 23 |
| educational-supervisor-visits | 33 | 32 | 93 / 117 | 25 / 23 |
| kashif-omr | 45 | 45 | 88 / 101 | 19 / 17 |
| madrasati-analytics | 39 | 39 | 102 / 106 | 21 / 21 |
| nextjs-portfolio | 43 | 32 | 95 / 107 | 24 / 24 |
| sanad-education-platform | 48 | 38 | 82 / 92 | 16 / 17 |
| school-leadership-system | 44 | 29 | 89 / 115 | 25 / 23 |
| supervisory-notes-achievement | 34 | 31 | 87 / 106 | 24 / 23 |

انخفض عدد الصفحات الإنجليزية دون 30% من خمس إلى واحدة. بقيت القيادة المدرسية عند 29% بعد مراجعتها، وأقصى تشابه زوجي لها 23%. من أصل 18 صفحة بقيت 12 دون 40% وجميعها قصيرة. روجع كل منها تحريريًا. لا تُضف نصوصًا لرفع النسبة فقط. عند توسعة هذه الصفحة تحديدًا، يُفضّل عرض مثال مجهّل لآلية الأرشفة أو سرد قرار هندسي يؤكده صاحب المشروع. أقصى تشابه بين أي صفحتين من اللغة نفسها 25%. حُسبت الكلمات بفصل سلاسل الحروف والأرقام، وتختلف هذه الطريقة عن تقدير الطول بالمسافات في التدقيق الأولي.

نجح البناء الافتراضي بـTurbopack بعد عزل ذاكرة البناء القديمة في .next/cache/turbopack-pre-seo-check. اجتاز اختبار الإنتاج المحلي جميع الصفحات الـ28 باللغتين، بما فيها الروابط المباشرة لـMarkdown ومطابقتها للصيغة المتفاوض عليها، والصور الـ11 والروابط القديمة التسعة في اللغتين. فُحص تبديل اللغة في المتصفح على الرئيسية وصفحة كاشف بعرض 1265 بكسل. لم يشمل الفحص البصري جميع المقاسات.

النسختان الشخصيتان تمثلان تجربتين مختلفتين. تتناول الأولى توزيع المسؤوليات بين Django وPostgreSQL وواجهة React، وتوثق الثانية واجهة Next.js 14 وتقرير أداء سابقًا. تتناول صفحة الزيارات التخطيط والتوثيق وتختلف عن صفحة متابعة الإجراءات والتحصيل. شهادة القيادة المدرسية تتناول تحديدًا إرسال مشاهد الحضور والشهادات وطباعتها. صفحات التدريب وسند تفصلان تنظيم الدورات عن التحضير الفردي للاختبارات. صفحات كاشف ومدرستي تفصلان تصحيح الورقة عن تحليل معدلات التفاعل.

عند إضافة مشروع جديد، ابدأ من بياناته وصوره وترجمة تخصه وأضف رابطًا إلى مشروع مرتبط. شغّل npm run test:seo على بناء إنتاجي، وراجع أي صف يقل عن 40% يدويًا. عند توفر دليل إضافي يمكن إرفاقه مثل لقطات مجهّلة أو نتيجة موثقة. لا تُنشئ مسارات مترادفة للتقنية أو المحافظة نفسها.


---

## التدقيق الأصلي قبل التنفيذ

## 1. الملخص التنفيذي

**8/10**. محركات البحث تستطيع الوصول إلى أعمال محمد الهويمل باللغتين. أقوى فرصة للنمو هي أن يعرف الباحث من أول شاشة ما يقدمه صاحب الموقع، ثم يجد دليلًا من مشاريعه وطريقة تواصل تعمل. لم أجد مانع فهرسة شاملًا. هذه أهم خمس أولويات، وتختلف في شدتها.

1. **التواصل** يفشل POST محليًا. أصلح مسار التحويل قبل جذب المزيد من الزيارات.
2. **موثوقية الرئيسية** يَعِد عدّاد المشاريع بعشرة، والفهرس يضم تسعة. أول جملة تحت الاسم شخصية وتؤخر وصف التخصص.
3. **اختيار صيغة المحتوى** يعيد طلب Markdown نتيجة 404 لمشاريع موجودة وGitHub، مع نقص في ترويسة التخزين المؤقت.
4. **المشاريع** تعرض لقطات عديدة بعناوين رقمية ولا تربط القارئ مباشرة بعمل ذي صلة. أظهر ما تثبته كل لقطة.
5. **استمرارية الفحص** يتوقف اختبار الرئيسية مبكرًا عند امتداد خط بعينه. وفي صفحات GitHub قد يحل نص فشل مؤقت مكان المحتوى المفهرس ليوم.

### ما الذي قِيس؟

- فحص شجرة العمل الحالية بما فيها التغييرات المحلية. يستخدم الموقع **Next.js 16.5.3 وApp Router** بجذري تخطيط `app/(ar)` و`app/en`. لا يوجد Pages Router. راجعت أدلة النسخة المثبتة في `node_modules/next/dist/docs/app/` للـMetadata وJSON-LD والصور.
- **محليًا** تعذّر اتصال عمال Turbopack بـ127.0.0.1 مع EACCES حتى بعد إعادة المحاولة. نجح `npm run build -- --webpack` بما فيه TypeScript وتوليد 35/35 مخرجًا، وتشمل مسارات خدمة. فُحص HTML المولّد واستجابات خادم الإنتاج. فشل `npm run test:seo` الأصلي في `assert.ok(font)` على / فقط. عند تعطيل كتلة فحص الخط وحدها في الذاكرة اجتازت 28 صفحة و11 صورة وبقية اختبارات التحويل و404. لم يتغير ملف الاختبار.
- **النشر العام** فحص GET مباشر لكل عناوين [خريطة الموقع](https://mohamed.sa/sitemap.xml). 28 استجابة 200 مع 28 عنوانًا و28 وصفًا مختلفًا وH1 واحد وثلاثة بدائل لغوية لكل صفحة. 11 صورة مشاركة PNG بأبعاد 1200×630 وحالة 200. السيرة PDF وmanifest أعادا 200، ومساران وهميان عام ومشروع أعادا 404. أعاد GET العام لـ/api/email حالة 404، ولم أجرّب POST على النشر. قد تختلف نسخة النشر عن التعديلات المحلية.
- لم أدخل حسابات Search Console أو Bing أو GA4، ولم أرسل رسالة فعلية أو أختبر قارئ شاشة أو أشغّل Lighthouse أو أحصل على CrUX. درجات التقرير تقديرات مراجعة، ولا تُثبت الفهرسة أو الترتيب أو جودة مؤشرات الأداء الميدانية.
- **سلامة أدوات التدقيق** قرأت تعليمات المهارات الثلاث ومراجعها المتاحة. لم أشغّل `seo-audit/scripts/verify-workspace.mjs` لأنه يمرر مجلد العمل ومضيفًا خارجيًا إلى `tsconfig-paths-matrix/index.js` الذي ينفّذ نصًا مضغوطًا عبر `runInThisContext` عند السطور 139–147. كما يُرجع المشغّل نجاحًا حتى عند الخطأ. يُنصح بعزل هذه النسخة ومراجعة مصدرها قبل استخدامها. لا دليل من الفحص على وقوع تسريب.

| المعيار | الآن /100 | تقدير بعد الإصلاح | أساس التقدير |
|---|---:|---:|---|
| SEO | 88 | 94 | تغطية الروابط والوسوم والتوليد مقابل جودة المحتوى والصيانة |
| قابلية استخراج الإجابات AEO | 68 | 84 | تعريف متأخر وMarkdown جزئي مع سؤال وجواب حقيقيين في المشاريع |
| سهولة القراءة | 76 | 86 | تسلسل واضح وفقرات طويلة في العربية |
| الإجمالي | 80 | 90 | وزن 50% و25% و25% على الترتيب، بالتقريب |

هذه التوقعات أهداف داخلية مشروطة بإعادة الاختبار، وليست توقعًا للزيارات.

## 2. جدول المشكلات

| الأولوية | الفئة | المشكلة | التأثير | الملف/المكان |
|---|---|---|---|---|
| P1 فوري | تحويل | نموذج بلا معالج محلي | ضياع طلبات التواصل | `components/Contact/Contact-Form.tsx:42` |
| P1 هذا الأسبوع | محتوى | تعارض العدد وتأخر التعريف | ثقة الباحث وفهم التخصص | `components/Hero/hero.tsx:15–27` و`lib/i18n.ts` |
| P1 هذا الأسبوع | تفاوض HTTP | إعادة كتابة عامة وVary ناقص | 404 لعملاء Markdown وخطر خلط الاستجابات | `proxy.ts` و`lib/markdown.ts` |
| P2 | إتاحة ومحتوى | وصف اللقطة برقمها فقط ونهاية بلا عمل تالٍ | ضعف السياق والاكتشاف | `components/Projects/GalleryCarousel.tsx` و`project-gallery.tsx` |
| P2 | اختبارات وأداء | شرط TTF هش وغياب تلميح الخط في بناء Webpack | حجب نتائج الرئيسية واحتمال تأخر النص | `scripts/test-seo.mjs:48–52` و`config/fonts.ts` |
| P2 | ISR | فشل GitHub يتحول إلى قائمة فارغة | محتوى قليل مع 200 | `app/(ar)/github/page.tsx:12–28` |
| P2 | إدارة الفهرسة | مسارات بحث وتمثيلات بديلة دون ضابط مباشر | احتمال ظهور روابط مساعدة | `app/.well-known/search/route.ts` و`app/markdown/[[...path]]/route.ts` |
| P2 | قياس | تحميل GA بلا شرط وتهيئتان محتملتان | طلبات غير ضرورية أو تضخيم المشاهدات | `components/GoogleAnalytics.tsx` |
| P3 | Schema | نقص وصف الصفحة وعدم اتساق هوية الموقع | سياق دلالي أقل | `components/HomeContent.tsx` و`ProjectContent.tsx` |
| P3 | مشاركة ولغات | حقول اختيارية ناقصة وتبديل لغة بزر | توحيد الهوية وإتاحة التنقل | `config/seo.ts` و`components/Shared/NavBar.tsx` |

## 3. الإصلاحات التفصيلية

### 3.1 استعادة وسيلة التواصل

المكوّن يرسل `fetch("/api/email", { method: "POST" })` ثم يحاول `res.json()`. لا يوجد معالج أو rewrite لهذا المسار في المشروع. النتيجة محليًا 404 HTML. وجود `@sendgrid/mail` ضمن الحزم لا يرسل بريدًا تلقائيًا. الأثر على تحويل الزيارة، ولا أعدّه عقوبة ترتيب.

**إصلاح فوري قابل للنسخ** استبدل محتوى ملف المكوّن مؤقتًا بالآتي حتى تتوفر خدمة إرسال موثقة. يستعمل عنوان التواصل المنشور أصلًا ويفتح تطبيق البريد، ويتيح نسخ العنوان. احتفظ بنسخة النموذج في Git عند استعادته.

```tsx
"use client";
import { usePreferences } from "@/components/providers/PreferencesProvider";

export default function ContactForm() {
  const { t, isRTL } = usePreferences();
  const email = "alhuwaimel.m@gmail.com";
  return (
    <section aria-labelledby="contact">
      <h1 id="contact">{t.sections.contactTitle}</h1>
      <p>{isRTL ? "للتعاون المهني، راسلني على" : "For professional enquiries, email me at"}</p>
      <a className="ink-link" dir="ltr" href={"mailto:" + email}>{email}</a>
      <p><a dir="ltr" className="ink-link" href="tel:+966505436532">+966 50 543 6532</a></p>
    </section>
  );
}
```

للحل الدائم أعد النموذج مع `app/api/email/route.ts` وتحقق خادمي من الحقول والأطوال وحدّ الطلبات ومرسل معتمد ومفاتيح خادمية. اختبر التسليم في بيئة تجريبية. في العميل استبدل تحليل JSON غير المشروط بما يلي داخل try، واتفق مع المعالج أن يعيد `{ok:true}` بعد قبول الإرسال.

```ts
if (!res.ok) throw new Error("Delivery failed");
const result = await res.json();
if (result.ok !== true) throw new Error("Delivery not confirmed");
```

### 3.2 اجعل التعريف والعدد قابلين للتحقق

حاليًا `["10", t.stats.projects, "/projects"]` و`["11", t.stats.roles, "/experience"]`. الرقم الثاني مطابق الآن. اربط العددين بالمصدر، وسمِّ الأول «مشاريع معروضة» إن كان الإجمالي المهني أكبر. احتفظ بالرقم 17+ فقط إذا اتفق مع السيرة.

```tsx
// components/Hero/hero.tsx — أضف الاستيراد واستبدل تعريف stats
import projects from "@/data/projects";

const stats = [
  ["17+", t.stats.years, "/experience"],
  [String(resumeData.length), t.stats.roles, "/experience"],
  [String(projects.length), english ? "Featured and listed projects" : "مشاريع معروضة", "/projects"],
];
```

تحت H1 تعرض `{t.role}` عبارة الأبوة باللغتين. احتفظ بها بعد النبذة إن رغبت، وضع بدل سطرها الأول تعريفًا من واقع الأعمال. لا حاجة لتغيير الاسم في H1.

```tsx
<p className="mt-5 text-xl font-semibold text-accent lg:text-2xl">
  {english
    ? "I’m a software developer and educational supervisor in Saudi Arabia. I build tools for automated grading and school performance analysis."
    : "أنا مطور برمجيات ومشرف تربوي في السعودية. أبني أدوات لتصحيح الاختبارات آليًا وتحليل أداء المدارس."}
</p>
```

### 3.3 إصلاح اختيار Markdown

حاليًا `request.headers.get("accept")?.includes("text/markdown")` يطابق حتى `q=0`. يدعم المولّد الرئيسية والمشاريع كفهرس والخبرات والتواصل فقط بلغتين. طلب HTML العادي يعمل. طلب Markdown لـ`/projects/kashif-omr` و`/github` أعاد 404 محليًا وعلنيًا، وحتى `/robots.txt` أعاد 404 محليًا بهذا الترويس فقط. ترويسة HTML على / تفتقد Accept ضمن Vary بينما يرسلها Markdown. لم يثبت وقوع خلط في ذاكرة CDN.

أبقِ تحويلات 308 أولًا. استبدل شرط Markdown وحتى الإرجاع الأخير في `proxy.ts` بهذا الاختيار المحافظ. يفضّل HTML عند التعادل مع طلب HTML صريح، ويترك الموارد الأخرى لمساراتها. ادعم جميع التفاصيل لاحقًا قبل توسيع القائمة.

```ts
const path = url.pathname.replace(/^\/en(?=\/|$)/, "") || "/";
const supported = ["/", "/projects", "/experience", "/contact"].includes(path);
if (!supported || !["GET", "HEAD"].includes(request.method)) {
  return NextResponse.next();
}
const entries = (request.headers.get("accept") ?? "").toLowerCase().split(",");
function quality(type: string) {
  return Math.max(0, ...entries.map(entry => {
    const [mime, ...params] = entry.split(";").map(s => s.trim());
    if (mime !== type) return 0;
    const q = params.find(p => p.startsWith("q="));
    const n = q ? Number(q.slice(2)) : 1;
    return n >= 0 && n <= 1 ? n : 0;
  }));
}
const markdown = quality("text/markdown") > quality("text/html");
if (markdown) url.pathname = "/markdown" + (url.pathname === "/" ? "" : url.pathname);
const response = markdown ? NextResponse.rewrite(url) : NextResponse.next();
response.headers.append("Vary", "Accept");
return response;
```

اختبر الترويسة النهائية في الإنتاج على الصيغتين مع بقاء ترويسات RSC. إن لم يحترم CDN التفاوض فاستخدم رابط Markdown المنفصل فقط. اجعل `/markdown/projects` يسرد روابط المشاريع الحقيقية بدل رابط يعيد القارئ إلى الفهرس نفسه. ملف `public/llms.txt` يشير إلى الإنجليزية ضمنيًا فقط، أضف روابط `/en` و`/en/projects` و`/contact`. لا يشترط Google ملفًا خاصًا للظهور في [ميزات البحث بالذكاء الاصطناعي](https://developers.google.com/search/docs/appearance/ai-features).

### 3.4 أوصاف الصور والروابط

`ProjectItem.tsx` يستخدم `alt=""` على غلاف داخل رابط يحمل اسم المشروع ووصفه. هذا مقبول عند تكرار المعلومة. في المعرض، `caption(index)` ينتج «صورة من المشروع 1» حتى في وضع التكبير. قدّم وصفًا لما يراه المستخدم بعد مراجعة كل لقطة. التعديل التالي تدريجي ويُبقي الوصف القديم عند نقص البيانات.

```ts
// data/projects.ts
export interface ProjectImage {
  id: string;
  img: string;
  alt?: { ar: string; en: string };
}
```
```tsx
// project-gallery.tsx — استبدل نداء المعرض
<CoverflowCarousel key={project.id} title={project.Title}
  images={project.imgs.map(i => i.img)}
  descriptions={project.imgs.map(i => i.alt?.[english ? "en" : "ar"] ?? "")} />
```
```tsx
// GalleryCarousel.tsx — استبدل توقيع الدالة ثم تعريف caption داخلها
export default function CoverflowCarousel({ images, title, descriptions = [] }: {
  images: string[]; title: string; descriptions?: string[];
}) {
  // أبقِ تعريفات الحالة و t الموجودة، ثم استبدل سطر caption
  const caption = (index: number) => descriptions[index]?.trim()
    || title + " — " + t.project.galleryImage + " " + (index + 1);
  // بقية الدالة كما هي
}
```

املأ `alt` في البيانات قبل اعتبار المشكلة محلولة. افحص النص بصوت قارئ شاشة. لدى المعرض `inert` و`aria-hidden` للشرائح غير النشطة. أضف بعد قسم التقنيات رابطًا سياقيًا، مثل الانتقال من تصحيح الاختبارات إلى تحليل النتائج، وتأكد من صحة الرابط في اللغتين.

```tsx
{project.id === "kashif-omr" && (
  <Link className="ink-link" href={prefix + "/projects/madrasati-analytics"}>
    {english ? "Explore Madrasati performance analytics" : "كيف يحلل نظام مدرستي مؤشرات الأداء؟"}
  </Link>
)}
```

### 3.5 الخطوط والأداء والاختبار

- أحجام ملفات البناء قبل نقل الشبكة بالكيلوبايت العشري هي El Messiri ‏137.8 وMada ‏183.2 بصيغة TTF، وNewsreader ‏58.1 وSource Sans 3 ‏28.9 وIBM Plex Mono ‏14.9 بصيغة WOFF2. المجموع نحو 423 كيلوبايت للملفات الخمسة، ولا يعني أن المتصفح يطلبها كلها. `next/font/local` يحدد preload للخط الأول فقط. قد تستعمل الإنجليزية أحرفًا عربية في الشعار. قِس قبل فصل الخطوط. جرّب WOFF2 عربيًا مرخصًا بعد التحقق من التشكيل والأوزان.
- `scripts/test-seo.mjs` يبحث عن `href="…ttf" as="font"` بترتيب ثابت، ثم يوقف فحص / عند الغياب. لا رابط خط في HTML المحلي ولا Link للخط في استجابة / المحلية، بينما وجدت رابط خط واحدًا في كل رئيسية منشورة. افصل مراقبة الأداء عن اختبارات الفهرسة. استبدل كتلة شرط الرئيسية كاملة بهذا المقطع، ثم راقب اختفاء التلميح في اختبار أداء مستقل.

```js
if (path === "/" || path === "/en") {
  const tags = html.match(/<link\b[^>]*>/gi) ?? [];
  const fonts = tags.filter(tag => /\bas="font"/i.test(tag));
  if (!fonts.length) console.warn("Check font preload and HTTP Link", path);
  for (const tag of fonts) {
    const href = tag.match(/\bhref="([^"]+)"/i)?.[1];
    if (!href) continue;
    const url = new URL(href, origin);
    if (url.origin !== new URL(origin).origin) continue;
    const asset = await request(url.pathname + url.search);
    assert.match(asset.headers.get("x-robots-tag") ?? "", /noindex/i);
  }
}
```

- في `hero.tsx` و`ProjectItem` و`GalleryCarousel` الصور عبر next/image مع fill وsizes وحاويات ذات أبعاد أو نسبة عرض. في / رابط preload واحد للصورة وثلاث صور lazy، وفي كاشف الأولى مبكرة والاثنتان الأخريان lazy. عناصر img في مولدات ImageResponse تُرسم داخل PNG. لا تعُد إلى priority المتقادم في [Next Image](https://nextjs.org/docs/app/api-reference/components/image). راقب ما إذا كانت أول لقطة هي LCP فعليًا، خصوصًا على الهاتف. تراكب الشرائح قد يجعل المتصفح يطلب عدة صور رغم lazy.
- تركيب الصفحات والبيانات على الخادم مناسب. التفاعل في شريط التنقل والنموذج والمعرض وGitHub على العميل. `app/globals.css` يحجز نسبة للصورة ويطبّق حركة دخول على الاسم والصورة. راقب توقيت ظهور المحتوى وتبدل الخطوط وشاشة تحميل GitHub قبل الجزم بوجود CLS. قارن ثلاث جولات هاتفية متكافئة لكل من / و/en و/projects و/projects/kashif-omr. الحدود الجيدة عند المئين 75 لكل فئة جهاز هي LCP ≤ 2.5 ثانية وINP ≤ 200 مللي ثانية وCLS ≤ 0.1 وفق [Web Vitals](https://web.dev/articles/vitals). لا تستنتج INP الميداني من Lighthouse وحده.

### 3.6 حماية محتوى GitHub

صفحتا GitHub تستخدمان ISR كل 86400 ثانية. ظهر 12 عنوان مستودع في كل نسخة مبنية، لكن الكود `catch { }` يحوّل انقطاع الخدمة إلى صفحة ناجحة فارغة. أضف قسمًا ثابتًا مفيدًا حتى عند تعذر الاسترجاع، واستبدل فرع `!repositories.length` في `components/GitHub/ProjectList.tsx`. راقب أخطاء المصدر دون طباعة بيانات حساسة. عند توافر نسخة احتياطية أثناء البناء يمكن السماح بفشل إعادة التوليد للاحتفاظ بآخر نسخة ناجحة.

```tsx
{!repositories.length && (
  <div>
    <p role="status">{t.repos.error}</p>
    <a className="ink-link" href="https://github.com/mhuwaimel">
      {isRTL ? "تصفح مستودعات محمد الهويمل على GitHub" : "Browse Mohammed’s repositories on GitHub"}
    </a>
    <a className="ink-link block" href={isRTL ? "/projects" : "/en/projects"}>
      {isRTL ? "استعرض دراسات المشاريع" : "Read the project case studies"}
    </a>
  </div>
)}
```

### 3.7 ضبط الصفحات البديلة

`/.well-known/search?q=omr` و`/markdown/projects` يرجعان 200 دون X-Robots-Tag. لا يوجد دليل على فهرستهما. امنع فهرسة نتائج البحث المتغيرة وأشر من Markdown إلى HTML الأصلي. لا تضف noindex إلى URL عام قابل للتفاوض. أبقِ robots مفتوحًا لقراءة الترويسات.

```ts
// app/.well-known/search/route.ts — أضف داخل headers للنجاح
"X-Robots-Tag": "noindex",
```
```ts
// app/markdown/[[...path]]/route.ts — قبل إرجاع markdown وبعد التحقق من الصفحة
const canonical = new URL("https://mohamed.sa");
canonical.pathname = pathname;
headers.set("Link", "<" + canonical.href + '>; rel="canonical"');
```

### 3.8 القياس

`components/SiteLayout.tsx` يمرر سلسلة فارغة عند غياب المعرّف. `GoogleAnalytics.tsx` يحمّل السكربت في الحالتين ويستدعي config في التهيئة وفي useEffect. تكرار page_view احتمال يحتاج DebugView. Umami موجود أيضًا عبر next/script. لا توجد قياسات تثبت بطئًا. إن فعّلت قياس تغييرات سجل التنقل التلقائي في GA4، استبدل ملف GoogleAnalytics.tsx كاملًا بالمكوّن التالي من الحزمة المثبتة، وتخلّص من التتبع اليدوي المتداخل.

```tsx
import { GoogleAnalytics } from "@next/third-parties/google";

export default function GoogleAnalyticsWithSuspense({ ga_id }: { ga_id?: string }) {
  const id = ga_id?.trim();
  return id ? <GoogleAnalytics gaId={id} /> : null;
}
```

اختبر مشاهدة واحدة عند الدخول وأخرى لكل انتقال وتبديل لغة. قارن الأداء مع وبدون كل مزود قبل الاحتفاظ بالاثنين. أكواد Google وmsvalidate.01 موجودة في metadata. لا يثبت ذلك ملكية الحسابات أو إرسال الخريطة.

### 3.9 البيانات المنظمة

الناتج المحلي يقبل JSON.parse. الرئيسية Person وWebSite، والفهرس CollectionPage مع ItemList، والتفاصيل CreativeWork وBreadcrumbList من ثلاث درجات يطابق مسارًا ظاهرًا. لا مدونة أو مقالات مستقلة تبرر BlogPosting. توجد ست صفحات عادية بلا JSON-LD مخصص هي الخبرات والتواصل وGitHub باللغتين. غياب WebPage العام اختيار تحسيني، وCollectionPage نوع فرعي منه. لا توجد نتيجة من مدقق خارجي تثبت صلاحية كل خاصية.

حاليًا `websiteJsonLd.url` يتغير إلى /en وهو الموقع نفسه و`alternateName` يكرر الاسم الإنجليزي. وحّد هوية الموقع وأضف [ProfilePage](https://developers.google.com/search/docs/appearance/structured-data/profile-page) إلى مصفوفة الرئيسية إن كانت الصفحة تركز على الشخص. احتفظ بمعرّف Person المشترك. ضع هذا قبل return في `HomeContent.tsx` ثم استبدل المصفوفة في JSON.stringify بـ`graph` مع إبقاء تهريب علامة أصغر من.

```ts
const graph = [
  { ...personJsonLd, alternateName: english ? siteConfig.name : "Mohammed AlHuwimmel" },
  { ...websiteJsonLd, "@id": siteConfig.url + "/#website",
    url: siteConfig.url + "/", name: siteConfig.name,
    alternateName: "Mohammed AlHuwimmel", inLanguage: ["ar-SA", "en"] },
  { "@context": "https://schema.org", "@type": "ProfilePage",
    url: siteConfig.url + (english ? "/en" : "/"),
    inLanguage: english ? "en" : "ar-SA",
    mainEntity: { "@id": personJsonLd["@id"] },
    isPartOf: { "@id": siteConfig.url + "/#website" } },
];
```

مثال للصفحات الست، أنشئ `components/PageSchema.tsx` واستورده في ملفات page بجانب المحتوى. مرر المسار النهائي بما فيه /en عند اللزوم. في الإنجليزية التي تعيد استخدام الصفحة العربية مثل التواصل، استخرج المحتوى المشترك أولًا لتجنب تكرار السكربت.

```tsx
import { siteConfig } from "@/config/seo";

export default function PageSchema({ path, name }: { path: string; name: string }) {
  const data = {
    "@context": "https://schema.org",
    "@type": path.endsWith("/contact") ? "ContactPage" : "WebPage",
    url: siteConfig.url + path, name,
    inLanguage: path.startsWith("/en/") ? "en" : "ar-SA",
    isPartOf: { "@id": siteConfig.url + "/#website" },
    about: { "@id": siteConfig.url + "/#person" },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{
    __html: JSON.stringify(data).replace(/</g, "\\u003c"),
  }} />;
}
// <PageSchema path="/en/experience" name="Professional Experience" />
```

### 3.10 Metadata واللغات

- `components/SiteLayout.tsx` يضبط metadataBase وauthors وtitle.template وrobots وverification. تستخدم الصفحات `createPageMetadata` و`englishMetadata`، والتفاصيل `generateMetadata` وparams غير المتزامنة. لا استخدام لـnext/head في المسارات. الـhead اليدوي لتعليمات الوكلاء والثيم وUmami. وجدت canonical وmanifest مرة واحدة لكل صفحة محلية. حقول OG السبعة وحقول Twitter الأربعة المطلوبة موجودة. الإنجليزية en_US والعربية ar_SA. الرئيسية العربية تستخدم ملف opengraph-image، وبطاقة Twitter تستخدم /api/og. صور المشاريع مشتركة بين اللغتين، فتأكد من وضوح محتواها للقارئ الإنجليزي.
- `creator` و`publisher` على مستوى Metadata غائبان. twitter:creator موجود في الرئيسية العربية ويختفي عند استبدال twitter في الصفحات الفرعية. أضف الحقول التالية إن كان صاحب الموقع هو الناشر، بعد تأكيد حسابه. انقل الاسم الإنجليزي إلى `app/en/layout.tsx` أيضًا عند الرغبة. [Next Metadata API](https://nextjs.org/docs/app/api-reference/functions/generate-metadata) يدمج الحقول المتداخلة دمجًا سطحيًا.
- `keywords` موجودة بالعربية وفي بيانات المشاريع ومعطلة في التخطيط الإنجليزي. صحح «نعليم الرين» أو احذف القائمة. [Google يتجاهل meta keywords](https://developers.google.com/search/docs/crawling-indexing/special-tags). لا دليل على حشو في النص الظاهر. ظهر OMR مرتين في متن كاشف بكل لغة، إحداهما في المسار والأخرى في H1. لا تستهدف نسبة ثابتة.

```ts
// components/SiteLayout.tsx — داخل metadata
creator: siteConfig.name,
publisher: siteConfig.name,

// config/seo.ts — استبدل twitter داخل createPageMetadata
twitter: {
  card: "summary_large_image",
  creator: "@mohdaziz_9",
  title, description,
  images: [{ url: image, width: 1200, height: 630, alt: title }],
},
```

`languageLinks` يحدد canonical ذاتيًا وar وen وx-default للعربية، مع روابط متبادلة. هذا يوافق [إرشادات النسخ المحلية](https://developers.google.com/search/docs/specialty/international/localized-versions). التحسين الاختياري هو رابط لغة فعلي يعمل قبل JavaScript. في NavBar أضف `import { usePathname } from "next/navigation"`، وأبقِ toggleDir للحفاظ على query وhash عند النقر العادي.

```tsx
// داخل Navbar قبل return
const pathname = usePathname();
const localPath = pathname.replace(/^\/en(?=\/|$)/, "") || "/";
const other = rtl ? (localPath === "/" ? "/en" : "/en" + localPath) : localPath;

// استبدل زر اللغة داخل nav
<a href={other} hrefLang={rtl ? "en" : "ar"}
  className="inline-flex min-h-11 min-w-11 items-center justify-center"
  aria-label={rtl ? t.aria.switchToEnglish : t.aria.switchToArabic}
  onClick={e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    toggleDir();
  }}>
  {rtl ? "EN" : "عربي"}
</a>
```

### 3.11 ما يعمل بالفعل وكيف تُصان جودته

- `app/robots.ts` يسمح بالزحف ويعلن الخريطة. Content-Signal يعبّر عن تفضيل لاستخدام المحتوى ولا يضمن امتثال كل زاحف. راجع التوافق بين رغبة منع التدريب وقواعد السماح الخاصة بالوكلاء قبل أي تغيير. ترويسة noindex للموارد في `next.config.ts` لا تمنع جلبها. manifest موجود بأيقونتي 192 و512 ولغة عربية وبدء من / حتى عند التثبيت من الإنجليزية، وهو قرار تجربة مستخدم.
- `app/sitemap.ts` يغطي 5 مسارات عامة و9 تفاصيل × لغتين. changeFrequency شهري وpriority بين 0.7 و1. lastModified للمشاريع فقط، وجميعها تحمل 2026-12-18 في البيانات. تحقق من تاريخ التحديث الفعلي لكل سجل. لا تُضف تاريخ البناء تلقائيًا. وفق [دليل الخرائط](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) يتجاهل Google الأولوية والتكرار ويستفيد من تاريخ موثوق. لا يلزم تكرار hreflang في XML مع اكتماله في HTML.
- الروابط قصيرة بشرطات. /projects/ أعاد 308 إلى /projects محليًا وعلنيًا. اختلاف كتابة جذر النطاق مع / أو دونها مكافئ عند التطبيع. `proxy.ts` يعالج www وHTTP وتسعة معرّفات قديمة، ويختبر السكربت أربعة منها لكل لغة وصيغتين. لم أختبر كل تحويل للمضيف الحي. SSG عبر generateStaticParams للغتين. error.tsx وnot-found.tsx لكل لغة وglobal-not-found.tsx ثنائية اللغة بجذر عربي وتجربة globalNotFound مفعّلة. loading.tsx خاص بـGitHub، وهذا كافٍ للانتظار الواضح.
- H1 واحد في كل مستند. الرئيسية H1 ثم H2 للمشاريع والخبرات ثم H3 للبطاقات، التفاصيل H1 وثلاثة H2. لا حاجة إلى H2 مصطنع في التواصل. header وnav وmain وfooter وsection ورابط تجاوز ومعرّفات الحقول وaria-current موجودة. يمكن تغليف دراسة مستقلة بـarticle. روابط الفهرس تحمل اسم المشروع ونبذته. تحقق يدويًا من ترتيب التركيز في نافذة التكبير وقائمة الهاتف واتجاه الأرقام.
- القراءة التقريبية بعد حذف الوسوم والسكربتات من main والفصل بالمسافات تشمل العناوين والأزرار. الرئيسية 299 كلمة عربية و234 إنجليزية، والخبرات 206 و208، وفهرس المشاريع 369 و252. أطول فقرة في الرئيسية 60 و46 كلمة. افصل النبذة عند الانتقال من البرمجة للتعليم. صياغات مثل «بدأت» و«ثم انتقلت» مباشرة وفيها انتقال زمني. لا أقدّم نسبة مبني للمجهول أو مستوى دراسي دون محلل لغوي ملائم لكل لغة.
- يوجد جواب قصير في study لكل مشروع وقوائم تقنيات وتنقل. لا ملخص TL;DR مستقل أو FAQ بأربعة أسئلة أو جدول مقارنة أو خطوات مرقمة في الرئيسية. لا تضف هذه العناصر شكليًا. استخدم أسئلة الزوار الفعلية، مثل «ماذا يحدث بعد تصحيح الورقة؟» الوارد في كاشف. لا يوجد قسم تدوين لمراجعته.

### نتائج الفرادة قبل التوسع البرمجي

المدى التقريبي 70–132 كلمة عربية و60–85 إنجليزية في main للتفاصيل. حُسبت النسب من تكرارات كلمات الحروف والأرقام التي لا تظهر في أي صفحة أخرى من التسع بنفس اللغة، بعد توحيد حالة الأحرف وإزالة الوسوم واحتساب نص القالب. النسب مقربة لأقرب عدد صحيح. المقارنة تتأثر بالكلمات الشائعة والاشتقاق العربي.

| المشروع | عربي % | English % |
|---|---:|---:|
| django-nextjs-portfolio |44|17|
| e-training-management-system |39|35|
| educational-supervisor-visits |30|26|
| kashif-omr |61|58|
| madrasati-analytics |47|38|
| nextjs-portfolio |53|26|
| sanad-education-platform |65|51|
| school-leadership-system |32|24|
| supervisory-notes-achievement |35|24|

تستدعي القيم دون 40% مراجعة وفق مهارة seo-programmatic. خمس نتائج إنجليزية دون 30%، فتوقف الجزء المتخصص في التوسع عند بوابة الموافقة في المهارة. لم أُصدر درجة نهائية لذلك الجزء. هذه حدود المهارة فقط. لا يوجد حد كلمات تفرضه Google وفق [إرشادات المحتوى المفيد](https://developers.google.com/search/docs/fundamentals/creating-helpful-content). لا تحذف أو تمنع فهرسة صفحة بناء على هذا المقياس.

## 4. قائمة التحقق

- [x] فحص الكود الحالي وبناء Webpack ومقارنة خريطة النشر والوسوم والصور والتوجيهات الأساسية.
- [x] توثيق الفرق بين فشل اختبار الخط محليًا ووجود التلميح في النشر. لا إصلاحات تطبيقية منفذة ضمن طلب التقرير.
- [ ] إصلاح التواصل وتأكيد وصول رسالة تجريبية، وتوحيد عدد المشاريع والتعريف.
- [ ] قصر تفاوض الصيغ على الصفحات المدعومة وإضافة اختبارات HTML وMarkdown وq=0 وVary والموارد الثابتة.
- [ ] تعبئة وصف كل لقطة ومراجعة الروابط واللغة ودقة تواريخ المشاريع.
- [ ] تحسين اختبار الخط ومحتوى GitHub البديل وتأكيد تحميل التحليلات مرة واحدة.
- [ ] اختبار البيانات المنظمة والصفحات بالهاتف ولوحة المفاتيح وقارئ الشاشة بعد التعديلات.
- [ ] إعادة البناء والاختبار ثم المقارنة بالنشر. الأمثلة أعلاه تعديلات موضعية مقترحة لم تُدمج أو تُختبر في التطبيق.

```powershell
npm run build -- --webpack
npm run start -- --hostname 127.0.0.1 --port 3000
# في نافذة أخرى
npm run test:seo
```

## 5. خطة المتابعة

1. **الأسبوع الأول** راجع [Search Console](https://search.google.com/search-console) و[Bing Webmaster](https://www.bing.com/webmasters/) وأرسل [الخريطة](https://mohamed.sa/sitemap.xml). افحص اختيار canonical لصفحات عربية وإنجليزية من الرئيسية وكاشف ومدرستي. قارن الصفحات المكتشفة والمفهرسة بالروابط الـ28 مع قراءة سبب أي استثناء.
2. **بعد التعديلات** استخدم [Schema Validator](https://validator.schema.org/) لفحص العلاقات و[Rich Results Test](https://search.google.com/test/rich-results) للأنواع التي يدعمها Google. عدم ظهور CreativeWork كنتيجة منسقة لا يحكم على صحة JSON-LD. اختبر [PageSpeed Insights](https://pagespeed.web.dev/) وLighthouse، وراقب الفرق بين المختبر والميدان.
3. **شهريًا** قارن 28 يومًا بنظيرتها حسب اللغة والصفحة والاستعلام. افصل البحث بالاسم عن «التصحيح الآلي OMR» و«تحليل بيانات مدرستي». راقب النقرات وCTR وبدء التواصل ونجاحه منفصلة. إن ارتفعت مرات الظهور دون النقر فجرّب تغيير العنوان أو الوصف لصفحة واحدة وسجّل تاريخ التجربة.
4. **المحتوى والروابط** اكتب تجربة تقنية موثقة عن ربط السؤال بالمهارة أو معالجة ملفات مدرستي بعد إخفاء بيانات الطلاب. اربط من README للمستودع الموافق ومن صفحة تجربة أو محاضرة مصرح بها إلى العمل المحدد. اعرض مثالًا قابلًا للتحقق قبل نشر ادعاءات الدقة أو الوقت الموفر. تجنب صفحات مترادفة وشراء الروابط.
