const COURSES = {};

COURSES.html = {
  id: "html", name: "HTML", desc: "هيكل صفحات الويب", icon: "🌐", badge: "badge-html",
  levels: [
    {
      title: "مقدمة في HTML وبنية الصفحة",
      explanation: `<h3>ما هي HTML؟</h3><p><strong>بتعمل إيه:</strong> لغة توصيف — بتوصف للمتصفح "ده عنوان، دي فقرة، دي صورة". المتصفح يقرأها ويعرضها. <strong>مش لغة برمجة</strong> (مفيش شروط ولا حلقات).</p><h3>&lt;!DOCTYPE html&gt;</h3><p><strong>بيعمل إيه:</strong> يقول للمتصفح "HTML5 حديثة — اشتغل بالوضع القياسي".</p><p><strong>لو مش موجود:</strong> المتصفح يدخل في "Quirks Mode" — الصناديق تتحسب غلط، بعض خصائص CSS ما تشتغلش، التصميم يبقى مشوّه.</p><h3>&lt;html&gt; ... &lt;/html&gt;</h3><p><strong>بيعمل إيه:</strong> يحوي كل حاجة في الصفحة. المتصفح يفهم من &lt;html&gt; إن دي البداية، ومن &lt;/html&gt; إن دي النهاية.</p><p><strong>lang="ar" بيعمل إيه:</strong> يقول "المحتوى عربي". النتيجة: قارئ الشاشة يقرأ بنطق عربي، جوجل يفهم الصفحة عربية، المتصفح يختار خط عربي تلقائياً.</p><h3>&lt;head&gt; ... &lt;/head&gt;</h3><p><strong>بيعمل إيه:</strong> يحوي البيانات الوصفية — حاجات مش بتظهر للمستخدم لكن المتصفح يقرأها.</p><p><strong>إيه اللي المستخدم بيشوفه:</strong> بس عنوان التاب (من title). الباقي مستخبي.</p><h3>&lt;meta charset="UTF-8"&gt;</h3><p><strong>بيعمل إيه:</strong> يقول "الكلام مترمّز بطريقة UTF-8 اللي بتدعم كل اللغات". النتيجة إن العربي يظهر صح.</p><p><strong>لو مش موجود:</strong> العربي ممكن يظهر <code>Ù…Ø±ØØ¨Ø§</code> أو <code>؟؟؟؟</code> (رموز غريبة).</p><h3>&lt;title&gt; ... &lt;/title&gt;</h3><p><strong>بيعمل إيه:</strong> يحدد عنوان الصفحة.</p><p><strong>إيه اللي المستخدم بيشوفه:</strong> نص في تبويب المتصفح فوق. وفي نتائج جوجل — العنوان الأزرق.</p><p><strong>لو كتبته في body:</strong> مش هيشتغل. لازم في head.</p><h3>&lt;body&gt; ... &lt;/body&gt;</h3><p><strong>بيعمل إيه:</strong> يحوي كل حاجة المستخدم بيشوفها — عناوين، فقرات، صور، أزرار.</p><h3>التعليق &lt;!-- --&gt;</h3><p><strong>بيعمل إيه:</strong> المتصفح يتجاهله تماماً. مش بيظهر في الصفحة ولا في الكود المرئي.</p><div class="tip">💡 HTML = هيكل، CSS = شكل، JS = حركة</div>`,
      questions: [
        { type: "mcq", q: "ما الاختصار الصحيح لـ HTML؟", o: ["HyperText Markup Language", "High Tech Modern Language", "Hyperlink Text Management", "Home Tool Markup"], a: 0 },
        { type: "mcq", q: "أي وسم يمثل الجذر الأساسي لصفحة HTML؟", o: ["&lt;body&gt;", "&lt;html&gt;", "&lt;head&gt;", "&lt;root&gt;"], a: 1 },
        { type: "mcq", q: "أين يوضع المحتوى المرئي للمستخدم؟", o: ["داخل &lt;head&gt;", "داخل &lt;body&gt;", "داخل &lt;title&gt;", "خارج &lt;html&gt;"], a: 1 },
        { type: "mcq", q: "ما وظيفة <code>charset=\"UTF-8\"</code>؟", o: ["تغيير لون الصفحة", "ضمان عرض الأحرف العربية", "إضافة صورة", "تحديد العنوان"], a: 1 },
        { type: "mcq", q: "كيف يُكتب تعليق في HTML؟", o: ["// تعليق", "# تعليق", "&lt;!-- تعليق --&gt;", "/* تعليق */"], a: 2 },
        { type: "code", lang: "html", q: "اكتب عنصر h1 فيه أي نص تختاره", keywords: ["<h1>", "</h1>"], hint: "مثال: <h1>مرحباً</h1>", starter: "<h1></h1>" },
        { type: "code", lang: "html", q: "اكتب فقرة p فيها أي نص", keywords: ["<p>", "</p>"], hint: "مثال: <p>فقرة</p>", starter: "<p></p>" }
      ],
      altQuestions: [
        { type: "mcq", q: "HTML هي لغة:", o: ["برمجة", "توصيف", "قواعد بيانات", "شبكات"], a: 1 },
        { type: "mcq", q: "العنصر الذي يشمل كل الصفحة:", o: ["&lt;body&gt;", "&lt;html&gt;", "&lt;main&gt;", "&lt;all&gt;"], a: 1 },
        { type: "mcq", q: "<code>&lt;title&gt;</code> يوجد بداخل:", o: ["body", "head", "footer", "main"], a: 1 },
        { type: "mcq", q: "ملف HTML يُحفظ بامتداد:", o: [".exe", ".html", ".py", ".css"], a: 1 },
        { type: "mcq", q: "للتعليقات في HTML نستخدم:", o: ["//", "#", "&lt;!-- --&gt;", "**"], a: 2 },
        { type: "code", lang: "html", q: "اكتب عنصر h2 بأي نص", keywords: ["<h2>", "</h2>"], hint: "<h2>عنوان</h2>", starter: "<h2></h2>" },
        { type: "code", lang: "html", q: "اكتب div بأي نص", keywords: ["<div>", "</div>"], hint: "<div>محتوى</div>", starter: "<div></div>" }
      ]
    },
    {
      title: "النصوص والعناوين",
      explanation: `<h3>&lt;h1&gt; إلى &lt;h6&gt; — العناوين الستة</h3><p><strong>بيعملوا إيه:</strong> يعرضوا النص بحجم كبير، سميك، في سطر لوحده، مع مسافة فوق وتحت.</p><ul><li><strong>&lt;h1&gt;</strong> (32px): أكبر وأهم عنوان — مرة واحدة بس في الصفحة</li><li><strong>&lt;h2&gt;</strong> (24px): عنوان قسم رئيسي</li><li><strong>&lt;h3&gt;</strong> (18.7px): عنوان فرعي</li><li><strong>&lt;h4&gt;</strong> (16px): عنوان أعمق</li><li><strong>&lt;h5&gt;</strong> (13.3px): نادراً</li><li><strong>&lt;h6&gt;</strong> (10.7px): أصغر عنوان</li></ul><h3>&lt;p&gt; — الفقرة</h3><p><strong>بيعمل إيه:</strong> يعرض النص بحجم عادي، في سطر لوحده، مع مسافة فوق وتحت.</p><h3>&lt;strong&gt; vs &lt;b&gt;</h3><p><strong>بيعملوا إيه:</strong> يعرضوا النص عريض. &lt;strong&gt; دلالي (مهم)، &lt;b&gt; شكلي (عريض بس).</p><h3>&lt;em&gt; vs &lt;i&gt;</h3><p><strong>بيعملوا إيه:</strong> يعرضوا النص مائل. &lt;em&gt; دلالي (تأكيد)، &lt;i&gt; شكلي (مصطلح أجنبي).</p><h3>&lt;mark&gt;</h3><p><strong>بيعمل إيه:</strong> يعرض النص بخلفية صفراء (زي الماركر).</p><h3>&lt;del&gt; و &lt;ins&gt;</h3><p><strong>&lt;del&gt;:</strong> مشطوب (محذوف). <strong>&lt;ins&gt;:</strong> تحته خط (مضاف).</p><h3>&lt;sub&gt; و &lt;sup&gt;</h3><p><strong>&lt;sub&gt;:</strong> نص سفلي — H₂O. <strong>&lt;sup&gt;:</strong> نص علوي — mc².</p><h3>&lt;small&gt;</h3><p><strong>بيعمل إيه:</strong> نص صغير (80%). للشروط والحقوق.</p><h3>&lt;br&gt; و &lt;hr&gt;</h3><p><strong>&lt;br&gt;:</strong> سطر جديد داخل نفس الفقرة. <strong>&lt;hr&gt;:</strong> خط أفقي للفصل.</p><div class="tip">💡 strong/em دلالي، b/i شكلي</div>`,
      questions: [
        { type: "mcq", q: "كم مستوى للعناوين في HTML؟", o: ["3", "4", "6", "9"], a: 2 },
        { type: "mcq", q: "أي عنوان هو الأكبر حجماً؟", o: ["h1", "h6", "h3", "h4"], a: 0 },
        { type: "mcq", q: "الفرق بين &lt;b&gt; و&lt;strong&gt;:", o: ["لا فرق", "b شكلية وstrong دلالية", "strong شكلية وb دلالية", "strong لا تعمل"], a: 1 },
        { type: "mcq", q: "&lt;mark&gt; يُستخدم لـ:", o: ["شطب النص", "تمييز النص بخلفية", "تكبير النص", "إخفاء النص"], a: 1 },
        { type: "mcq", q: "&lt;sub&gt; يُظهر النص:", o: ["عالياً", "سفلياً", "كبيراً", "صغيراً"], a: 1 },
        { type: "code", lang: "html", q: "اكتب strong بأي نص", keywords: ["<strong>", "</strong>"], hint: "<strong>مهم</strong>", starter: "<strong></strong>" },
        { type: "code", lang: "html", q: "اكتب em بأي نص", keywords: ["<em>", "</em>"], hint: "<em>تأكيد</em>", starter: "<em></em>" }
      ],
      altQuestions: [
        { type: "mcq", q: "أصغر عنوان هو:", o: ["h1", "h3", "h6", "h2"], a: 2 },
        { type: "mcq", q: "وسم الفقرة:", o: ["&lt;div&gt;", "&lt;p&gt;", "&lt;span&gt;", "&lt;b&gt;"], a: 1 },
        { type: "mcq", q: "&lt;em&gt; تعني:", o: ["تأكيد دلالي", "حذف", "عريض", "صغير"], a: 0 },
        { type: "mcq", q: "&lt;del&gt; يُظهر النص:", o: ["عريضاً", "مشطوباً", "ملوناً", "مائلاً"], a: 1 },
        { type: "mcq", q: "سطر أفقي:", o: ["&lt;hr&gt;", "&lt;line&gt;", "&lt;br&gt;", "&lt;div&gt;"], a: 0 },
        { type: "code", lang: "html", q: "اكتب mark بأي نص", keywords: ["<mark>", "</mark>"], hint: "<mark>مهم</mark>", starter: "<mark></mark>" },
        { type: "code", lang: "html", q: "اكتب h3 بأي نص", keywords: ["<h3>", "</h3>"], hint: "<h3>عنوان</h3>", starter: "<h3></h3>" }
      ]
    },
    {
      title: "الروابط والصور",
      explanation: `<h3>الرابط &lt;a&gt;</h3><p><strong>بيعمل إيه:</strong> يخلي النص أو الصورة قابلة للضغط. لما المستخدم يدوس، المتصفح ينقله لمكان تاني.</p><p><strong>إيه اللي المستخدم بيشوفه:</strong> النص أزرق وتحته خط، المؤشر بيتحول لإيد بتشاور.</p><h3>href — الوجهة</h3><ul><li><code>href="https://google.com"</code>: موقع خارجي</li><li><code>href="about.html"</code>: صفحة محلية</li><li><code>href="#section"</code>: قسم في نفس الصفحة</li><li><code>href="mailto:a@b.com"</code>: يفتح البريد</li><li><code>href="tel:+20..."</code>: يفتح الاتصال</li></ul><h3>target</h3><ul><li><code>_self</code>: نفس التاب</li><li><code>_blank</code>: تاب جديد</li></ul><h3>rel="noopener"</h3><p><strong>بيعمل إيه:</strong> حماية أمنية لما تفتح رابط في تاب جديد (لمنع ثغرة tabnabbing).</p><h3>download</h3><p><strong>بيعمل إيه:</strong> بدل ما المتصفح يفتح الملف، بيحمله.</p><h3>الصورة &lt;img&gt;</h3><p><strong>بيعمل إيه:</strong> يعرض صورة. <strong>ذاتي — مش بيتقفل.</strong></p><h3>src و alt</h3><p><strong>src:</strong> مسار الصورة. <strong>alt:</strong> نص بديل يظهر لو الصورة مش تحمّلت، ويقرأه قارئ الشاشة.</p><div class="tip">💡 alt دايماً وصفي: "قطة برتقالية" مش "صورة"</div>`,
      questions: [
        { type: "mcq", q: "الخاصية التي تحدد وجهة الرابط:", o: ["src", "href", "url", "to"], a: 1 },
        { type: "mcq", q: "فتح الرابط في تبويب جديد:", o: ["_self", "_blank", "_new", "new"], a: 1 },
        { type: "mcq", q: "خاصية target=\"_blank\" لازم معاها:", o: ["rel=\"noopener\"", "download", "href", "id"], a: 0 },
        { type: "mcq", q: "download تعمل إيه؟", o: ["تحميل الملف بدل فتحه", "تعطيل الرابط", "تكراره", "حذفه"], a: 0 },
        { type: "mcq", q: "alt وظيفتها:", o: ["نص بديل للصورة", "حجم الصورة", "لونها", "مسارها"], a: 0 },
        { type: "code", lang: "html", q: "اكتب رابط a فيه href=\"#\" وأي نص", keywords: ["<a ", "href=", "</a>"], hint: "<a href=\"#\">اضغط</a>", starter: "<a href=\"#\"></a>" },
        { type: "code", lang: "html", q: "اكتب صورة img فيها src و alt", keywords: ["<img", "src=", "alt="], hint: "<img src=\"a.jpg\" alt=\"صورة\">", starter: "<img src=\"\" alt=\"\">" }
      ],
      altQuestions: [
        { type: "mcq", q: "href تعني:", o: ["وجهة الرابط", "مصدر الصورة", "الخاصية", "اللون"], a: 0 },
        { type: "mcq", q: "src تعني:", o: ["مصدر الصورة", "الوجهة", "الرابط", "الحدث"], a: 0 },
        { type: "mcq", q: "mailto: تُفتح لـ:", o: ["البريد الإلكتروني", "الاتصال", "الصورة", "الموقع"], a: 0 },
        { type: "mcq", q: "<img> وسم:", o: ["ذاتي (لا يُغلق)", "مزدوج", "مفتوح", "لا شيء"], a: 0 },
        { type: "mcq", q: "alt وصف دقيق وليس:", o: ["\"صورة\"", "\"قطة\"", "\"شعار\"", "\"رسم\""], a: 0 },
        { type: "code", lang: "html", q: "اكتب img فيه src", keywords: ["<img", "src="], hint: "<img src=\"a.jpg\">", starter: "<img src=\"\">" },
        { type: "code", lang: "html", q: "اكتب a فيه href", keywords: ["<a ", "href=", "</a>"], hint: "<a href=\"#\">نص</a>", starter: "<a href=\"#\"></a>" }
      ]
    },
    {
      title: "القوائم",
      explanation: `<h3>&lt;ul&gt; — قائمة غير مرتبة</h3><p><strong>بيعمل إيه:</strong> يعرض عناصر بنقاط (•). الترتيب مش مهم.</p><p><strong>إيه اللي المستخدم بيشوفه:</strong> نقاط سودا + النص.</p><h3>&lt;ol&gt; — قائمة مرتبة</h3><p><strong>بيعمل إيه:</strong> يعرض عناصر بأرقام. الترتيب مهم.</p><p><strong>إيه اللي المستخدم بيشوفه:</strong> 1, 2, 3 + النص.</p><ul><li><code>type="A"</code>: حروف كبيرة</li><li><code>start="5"</code>: يبدأ من 5</li></ul><h3>&lt;li&gt; — عنصر القائمة</h3><p>يمثل عنصر واحد جوه ul أو ol.</p><h3>&lt;dl&gt; — قائمة الوصف</h3><p><strong>بيعمل إيه:</strong> يعرض مصطلح + تعريفه (زي القاموس).</p><ul><li><code>&lt;dt&gt;</code>: المصطلح</li><li><code>&lt;dd&gt;</code>: التعريف</li></ul><h3>التداخل</h3><p>القائمة الداخلية تتحط جوه &lt;li&gt; (مش جوه &lt;ul&gt; مباشرة).</p>`,
      questions: [
        { type: "mcq", q: "القائمة النقطية:", o: ["&lt;ol&gt;", "&lt;ul&gt;", "&lt;dl&gt;", "&lt;list&gt;"], a: 1 },
        { type: "mcq", q: "القائمة المرقمة:", o: ["&lt;ul&gt;", "&lt;ol&gt;", "&lt;dl&gt;", "&lt;li&gt;"], a: 1 },
        { type: "mcq", q: "start=\"5\" في ol:", o: ["يبدأ من 5", "ينتهي عند 5", "يخفي", "لا شيء"], a: 0 },
        { type: "mcq", q: "type=\"A\" يعرض:", o: ["حروف كبيرة", "أرقام", "روماني", "حروف صغيرة"], a: 0 },
        { type: "mcq", q: "المصطلح في dl:", o: ["&lt;dt&gt;", "&lt;dd&gt;", "&lt;li&gt;", "&lt;term&gt;"], a: 0 },
        { type: "code", lang: "html", q: "اكتب ul فيه li", keywords: ["<ul>", "<li>", "</li>", "</ul>"], hint: "<ul><li>عنصر</li></ul>", starter: "<ul><li></li></ul>" },
        { type: "code", lang: "html", q: "اكتب ol فيه li", keywords: ["<ol>", "<li>", "</li>", "</ol>"], hint: "<ol><li>خطوة</li></ol>", starter: "<ol><li></li></ol>" }
      ],
      altQuestions: [
        { type: "mcq", q: "نقط (•) في:", o: ["ul", "ol", "dl", "li"], a: 0 },
        { type: "mcq", q: "أرقام في:", o: ["ol", "ul", "dl", "li"], a: 0 },
        { type: "mcq", q: "dt تعني:", o: ["مصطلح", "تعريف", "عنصر", "بند"], a: 0 },
        { type: "mcq", q: "dd تعني:", o: ["تعريف", "مصطلح", "عنصر", "بند"], a: 0 },
        { type: "mcq", q: "القائمة الداخلية تتحط جوه:", o: ["&lt;li&gt;", "&lt;ul&gt; مباشرة", "&lt;dl&gt;", "خارج القائمة"], a: 0 },
        { type: "code", lang: "html", q: "اكتب li", keywords: ["<li>", "</li>"], hint: "<li>عنصر</li>", starter: "<li></li>" },
        { type: "code", lang: "html", q: "اكتب dl فيه dt و dd", keywords: ["<dl>", "<dt>", "<dd>", "</dl>"], hint: "<dl><dt>مصطلح</dt><dd>تعريف</dd></dl>", starter: "<dl><dt></dt><dd></dd></dl>" }
      ]
    },
    {
      title: "الجداول",
      explanation: `<h3>&lt;table&gt; — الجدول</h3><p><strong>بيعمل إيه:</strong> يعرض بيانات منظمة في صفوف وأعمدة.</p><h3>&lt;tr&gt; — الصف</h3><p>يمثل صف أفقي.</p><h3>&lt;td&gt; — خلية بيانات</h3><p>خلية عادية.</p><h3>&lt;th&gt; — خلية رأس</h3><p>خلية رأس (عنوان) — بتظهر عريضة ووسط.</p><h3>أقسام الجدول</h3><ul><li><code>&lt;thead&gt;</code>: رأس الجدول</li><li><code>&lt;tbody&gt;</code>: جسم الجدول</li><li><code>&lt;tfoot&gt;</code>: ذيل (مجاميع)</li><li><code>&lt;caption&gt;</code>: عنوان الجدول</li></ul><h3>colspan و rowspan</h3><p><strong>colspan:</strong> دمج أعمدة. <strong>rowspan:</strong> دمج صفوف.</p>`,
      questions: [
        { type: "mcq", q: "الصف:", o: ["&lt;td&gt;", "&lt;tr&gt;", "&lt;th&gt;", "&lt;row&gt;"], a: 1 },
        { type: "mcq", q: "خلية بيانات:", o: ["&lt;td&gt;", "&lt;th&gt;", "&lt;cell&gt;", "&lt;data&gt;"], a: 0 },
        { type: "mcq", q: "خلية رأس:", o: ["&lt;th&gt;", "&lt;td&gt;", "&lt;head&gt;", "&lt;rh&gt;"], a: 0 },
        { type: "mcq", q: "دمج الأعمدة:", o: ["colspan", "rowspan", "merge", "cross"], a: 0 },
        { type: "mcq", q: "عنوان الجدول:", o: ["&lt;caption&gt;", "&lt;title&gt;", "&lt;cap&gt;", "&lt;head&gt;"], a: 0 },
        { type: "code", lang: "html", q: "اكتب table فيه tr و td", keywords: ["<table>", "<tr>", "<td>", "</table>"], hint: "<table><tr><td>خلية</td></tr></table>", starter: "<table><tr><td></td></tr></table>" },
        { type: "code", lang: "html", q: "اكتب th بأي نص", keywords: ["<th>", "</th>"], hint: "<th>عنوان</th>", starter: "<th></th>" }
      ],
      altQuestions: [
        { type: "mcq", q: "tr:", o: ["صف", "رأس", "خلية", "جسم"], a: 0 },
        { type: "mcq", q: "tbody:", o: ["جسم الجدول", "رأس", "ذيل", "عنوان"], a: 0 },
        { type: "mcq", q: "thead:", o: ["رأس الجدول", "جسم", "ذيل", "عنوان"], a: 0 },
        { type: "mcq", q: "tfoot:", o: ["ذيل", "رأس", "جسم", "عنوان"], a: 0 },
        { type: "mcq", q: "دمج الصفوف:", o: ["rowspan", "colspan", "merge", "span"], a: 0 },
        { type: "code", lang: "html", q: "اكتب tr فيه td", keywords: ["<tr>", "<td>"], hint: "<tr><td>خلية</td></tr>", starter: "<tr><td></td></tr>" },
        { type: "code", lang: "html", q: "اكتب table", keywords: ["<table>", "</table>"], hint: "<table></table>", starter: "<table></table>" }
      ]
    },
    {
      title: "النماذج Forms",
      explanation: `<h3>&lt;form&gt; — الحاوية</h3><p><strong>بيعمل إيه:</strong> يجمع كل حقول الإدخال في مكان واحد.</p><ul><li><code>action</code>: URL الإرسال</li><li><code>method</code>: GET (في الرابط) / POST (في الـ body)</li></ul><h3>&lt;input&gt; — أهم عنصر</h3><p><strong>بيعمل إيه:</strong> يعرض حقل إدخال (ذاتي). النوع بـ type:</p><ul><li><code>text</code>: نص</li><li><code>password</code>: كلمة سر (نقاط)</li><li><code>email</code>: إيميل (يتحقق تلقائياً)</li><li><code>checkbox</code>: مربع اختيار (متعدد)</li><li><code>radio</code>: اختيار واحد</li><li><code>submit</code>: زر إرسال</li></ul><h3>خصائص مهمة</h3><ul><li><code>name</code>: مفتاح البيانات</li><li><code>placeholder</code>: نص إرشادي رمادي</li><li><code>required</code>: إلزامي</li></ul><h3>عناصر أخرى</h3><ul><li><code>&lt;textarea&gt;</code>: نص طويل (مش ذاتي)</li><li><code>&lt;select&gt;</code>+<code>&lt;option&gt;</code>: قائمة منسدلة</li><li><code>&lt;label for="id"&gt;</code>: ربط التسمية بالحقل</li></ul>`,
      questions: [
        { type: "mcq", q: "action تحدد:", o: ["URL الإرسال", "طريقة الإرسال", "اللون", "الحجم"], a: 0 },
        { type: "mcq", q: "method تحدد:", o: ["GET أو POST", "الاسم", "العرض", "الحجم"], a: 0 },
        { type: "mcq", q: "حقل كلمة مرور:", o: ["type=\"password\"", "type=\"secret\"", "type=\"hidden\"", "type=\"text\""], a: 0 },
        { type: "mcq", q: "اختيار واحد فقط:", o: ["type=\"radio\"", "type=\"checkbox\"", "type=\"choice\"", "type=\"select\""], a: 0 },
        { type: "mcq", q: "placeholder:", o: ["نص إرشادي رمادي", "قيمة نهائية", "نوع الحقل", "حجم الحقل"], a: 0 },
        { type: "code", lang: "html", q: "اكتب form فيه input type=\"text\"", keywords: ["<form", "<input", "type="], hint: "<form><input type=\"text\"></form>", starter: "<form><input type=\"text\"></form>" },
        { type: "code", lang: "html", q: "اكتب input من نوع password", keywords: ["<input", "password"], hint: "<input type=\"password\">", starter: "<input type=\"password\">" }
      ],
      altQuestions: [
        { type: "mcq", q: "نص طويل متعدد الأسطر:", o: ["&lt;textarea&gt;", "&lt;input type=\"text\"&gt;", "&lt;longtext&gt;", "&lt;textbox&gt;"], a: 0 },
        { type: "mcq", q: "القائمة المنسدلة:", o: ["&lt;select&gt;", "&lt;dropdown&gt;", "&lt;list&gt;", "&lt;choices&gt;"], a: 0 },
        { type: "mcq", q: "زر الإرسال:", o: ["type=\"submit\"", "type=\"send\"", "type=\"button\"", "type=\"ok\""], a: 0 },
        { type: "mcq", q: "label مرتبط بـ:", o: ["for = id", "name = for", "id = id", "link = id"], a: 0 },
        { type: "mcq", q: "required:", o: ["حقل إلزامي", "اختياري", "مخفي", "معطّل"], a: 0 },
        { type: "code", lang: "html", q: "اكتب input type=\"email\"", keywords: ["<input", "email"], hint: "<input type=\"email\">", starter: "<input type=\"email\">" },
        { type: "code", lang: "html", q: "اكتب textarea", keywords: ["<textarea", "</textarea>"], hint: "<textarea></textarea>", starter: "<textarea></textarea>" }
      ]
    },
    {
      title: "الوسوم الدلالية",
      explanation: `<h3>ليه؟</h3><p>بدل <code>&lt;div&gt;</code> لكل شيء، HTML5 جابت وسوم ذات معنى للـ SEO وقارئات الشاشة.</p><h3>&lt;header&gt;</h3><p>رأس الصفحة أو قسم.</p><h3>&lt;nav&gt;</h3><p>قائمة تنقل.</p><h3>&lt;main&gt;</h3><p>المحتوى الرئيسي. <strong>واحد فقط</strong> في الصفحة.</p><h3>&lt;article&gt;</h3><p>محتوى مستقل بذاته (مقال، منشور).</p><h3>&lt;section&gt;</h3><p>قسم مواضيعي. لازم يكون فيه عنوان.</p><h3>&lt;aside&gt;</h3><p>محتوى جانبي (سايدبار).</p><h3>&lt;footer&gt;</h3><p>تذييل الصفحة.</p><h3>&lt;figure&gt; + &lt;figcaption&gt;</h3><p>صورة مع تعليقها.</p>`,
      questions: [
        { type: "mcq", q: "رأس الصفحة:", o: ["&lt;header&gt;", "&lt;head&gt;", "&lt;top&gt;", "&lt;heading&gt;"], a: 0 },
        { type: "mcq", q: "قائمة التنقل:", o: ["&lt;nav&gt;", "&lt;menu&gt;", "&lt;navbar&gt;", "&lt;link&gt;"], a: 0 },
        { type: "mcq", q: "المحتوى الرئيسي (واحد فقط):", o: ["&lt;main&gt;", "&lt;content&gt;", "&lt;body&gt;", "&lt;center&gt;"], a: 0 },
        { type: "mcq", q: "مقال مستقل بذاته:", o: ["&lt;article&gt;", "&lt;post&gt;", "&lt;blog&gt;", "&lt;news&gt;"], a: 0 },
        { type: "mcq", q: "تعليق الصورة:", o: ["&lt;figcaption&gt;", "&lt;caption&gt;", "&lt;desc&gt;", "&lt;label&gt;"], a: 0 },
        { type: "code", lang: "html", q: "اكتب header بأي محتوى", keywords: ["<header>", "</header>"], hint: "<header>رأس</header>", starter: "<header></header>" },
        { type: "code", lang: "html", q: "اكتب main بأي محتوى", keywords: ["<main>", "</main>"], hint: "<main>محتوى</main>", starter: "<main></main>" }
      ],
      altQuestions: [
        { type: "mcq", q: "قسم مواضيعي:", o: ["&lt;section&gt;", "&lt;div&gt;", "&lt;part&gt;", "&lt;area&gt;"], a: 0 },
        { type: "mcq", q: "محتوى جانبي:", o: ["&lt;aside&gt;", "&lt;side&gt;", "&lt;extra&gt;", "&lt;sidebar&gt;"], a: 0 },
        { type: "mcq", q: "تذييل:", o: ["&lt;footer&gt;", "&lt;bottom&gt;", "&lt;end&gt;", "&lt;tail&gt;"], a: 0 },
        { type: "mcq", q: "section لازم فيه:", o: ["عنوان h2-h6", "صورة", "رابط", "زر"], a: 0 },
        { type: "mcq", q: "كم main في الصفحة؟", o: ["واحد", "اثنان", "ثلاثة", "غير محدود"], a: 0 },
        { type: "code", lang: "html", q: "اكتب nav بأي محتوى", keywords: ["<nav>", "</nav>"], hint: "<nav>روابط</nav>", starter: "<nav></nav>" },
        { type: "code", lang: "html", q: "اكتب footer بأي محتوى", keywords: ["<footer>", "</footer>"], hint: "<footer>تذييل</footer>", starter: "<footer></footer>" }
      ]
    },
    {
      title: "الوسائط (فيديو، صوت، iframe)",
      explanation: `<h3>&lt;video&gt;</h3><p>يعرض فيديو مع أزرار التحكم. يحتاج <code>controls</code>. <code>autoplay</code> يحتاج <code>muted</code>.</p><h3>&lt;source&gt;</h3><p>مصادر متعددة للفيديو (MP4، WebM).</p><h3>&lt;audio&gt;</h3><p>مشغل صوت.</p><h3>&lt;iframe&gt;</h3><p>تضمين صفحة خارجية (يوتيوب، خرائط).</p>`,
      questions: [
        { type: "mcq", q: "وسم الفيديو:", o: ["&lt;video&gt;", "&lt;movie&gt;", "&lt;media&gt;", "&lt;film&gt;"], a: 0 },
        { type: "mcq", q: "وسم الصوت:", o: ["&lt;audio&gt;", "&lt;sound&gt;", "&lt;music&gt;", "&lt;voice&gt;"], a: 0 },
        { type: "mcq", q: "تضمين صفحة خارجية:", o: ["&lt;iframe&gt;", "&lt;frame&gt;", "&lt;embed&gt;", "&lt;include&gt;"], a: 0 },
        { type: "mcq", q: "controls:", o: ["أزرار التحكم", "حجم", "نوع", "لون"], a: 0 },
        { type: "mcq", q: "autoplay يحتاج معه:", o: ["muted", "loop", "controls", "poster"], a: 0 },
        { type: "code", lang: "html", q: "اكتب video فيه controls", keywords: ["<video", "controls", "</video>"], hint: "<video controls></video>", starter: "<video controls></video>" },
        { type: "code", lang: "html", q: "اكتب audio فيه controls", keywords: ["<audio", "controls", "</audio>"], hint: "<audio controls></audio>", starter: "<audio controls></audio>" }
      ],
      altQuestions: [
        { type: "mcq", q: "poster:", o: ["صورة غلاف", "اسم", "نوع", "حجم"], a: 0 },
        { type: "mcq", q: "loop:", o: ["تكرار", "إيقاف", "حذف", "تصغير"], a: 0 },
        { type: "mcq", q: "muted:", o: ["كتم الصوت", "تشغيل", "تكرار", "إخفاء"], a: 0 },
        { type: "mcq", q: "source:", o: ["مصدر ونوع", "عنوان", "حجم", "غلاف"], a: 0 },
        { type: "mcq", q: "iframe لـ:", o: ["تضمين", "صوت", "صور", "فيديو فقط"], a: 0 },
        { type: "code", lang: "html", q: "اكتب iframe فيه src", keywords: ["<iframe", "src="], hint: "<iframe src=\"#\"></iframe>", starter: "<iframe src=\"#\"></iframe>" },
        { type: "code", lang: "html", q: "اكتب video", keywords: ["<video", "</video>"], hint: "<video></video>", starter: "<video></video>" }
      ]
    },
    {
      title: "قسم head والـ Meta",
      explanation: `<h3>&lt;head&gt;</h3><p>قسم البيانات الوصفية (غير مرئي).</p><h3>&lt;title&gt;</h3><p>عنوان التبويب ونتائج البحث.</p><h3>&lt;meta charset="UTF-8"&gt;</h3><p>ترميز الأحرف (للعربي).</p><h3>&lt;meta name="viewport"&gt;</h3><p>أساس التجاوب مع الموبايل.</p><h3>&lt;meta name="description"&gt;</h3><p>وصف الصفحة في البحث.</p><h3>&lt;link rel="stylesheet"&gt;</h3><p>ربط CSS.</p><h3>&lt;script defer&gt;</h3><p>JS مؤجل (بعد HTML).</p><h3>Open Graph</h3><p>og:title, og:image لمشاركة السوشيال.</p>`,
      questions: [
        { type: "mcq", q: "title يوضع داخل:", o: ["head", "body", "footer", "main"], a: 0 },
        { type: "mcq", q: "viewport يخص:", o: ["التجاوب مع الموبايل", "لون الصفحة", "الصور", "الفيديو"], a: 0 },
        { type: "mcq", q: "charset=\"UTF-8\" لـ:", o: ["ترميز الأحرف", "الألوان", "الخطوط", "الصور"], a: 0 },
        { type: "mcq", q: "description تظهر في:", o: ["نتائج جوجل", "العنوان", "التذييل", "القائمة"], a: 0 },
        { type: "mcq", q: "script defer:", o: ["تنفيذ بعد HTML", "تنفيذ فوري", "حذف", "تجميد"], a: 0 },
        { type: "code", lang: "html", q: "اكتب meta charset", keywords: ["<meta", "charset"], hint: "<meta charset=\"UTF-8\">", starter: "<meta charset=\"UTF-8\">" },
        { type: "code", lang: "html", q: "اكتب title بأي نص", keywords: ["<title>", "</title>"], hint: "<title>عنوان</title>", starter: "<title></title>" }
      ],
      altQuestions: [
        { type: "mcq", q: "icon:", o: ["أيقونة التبويب", "رابط", "نص", "صور"], a: 0 },
        { type: "mcq", q: "author:", o: ["اسم المؤلف", "العنوان", "الوصف", "اللغة"], a: 0 },
        { type: "mcq", q: "viewport الأساسي:", o: ["width=device-width, initial-scale=1", "width=100%", "scale=1", "auto"], a: 0 },
        { type: "mcq", q: "og:title:", o: ["Open Graph", "HTML5", "CSS", "JS"], a: 0 },
        { type: "mcq", q: "stylesheet:", o: ["ربط CSS", "ربط JS", "ربط صورة", "ربط خط"], a: 0 },
        { type: "code", lang: "html", q: "اكتب meta viewport", keywords: ["<meta", "viewport"], hint: "<meta name=\"viewport\" content=\"width=device-width\">", starter: "<meta name=\"viewport\" content=\"width=device-width\">" },
        { type: "code", lang: "html", q: "اكتب link rel=\"stylesheet\"", keywords: ["<link", "stylesheet"], hint: "<link rel=\"stylesheet\" href=\"a.css\">", starter: "<link rel=\"stylesheet\" href=\"\">" }
      ]
    },
    {
      title: "HTML5 APIs والوسوم المتقدمة",
      explanation: `<h3>&lt;canvas&gt;</h3><p>لوحة رسم بـ JS.</p><h3>&lt;svg&gt;</h3><p>رسوميات متجهية بوسوم.</p><h3>&lt;details&gt; + &lt;summary&gt;</h3><p>Accordion أصلي بدون JS.</p><h3>&lt;progress&gt;</h3><p>شريط تقدم.</p><h3>&lt;meter&gt;</h3><p>مقياس.</p><h3>&lt;dialog&gt;</h3><p>نافذة منبثقة.</p><h3>data-*</h3><p>بيانات مخصصة (dataset).</p>`,
      questions: [
        { type: "mcq", q: "canvas يُدار بـ:", o: ["JavaScript", "CSS", "HTML فقط", "SVG"], a: 0 },
        { type: "mcq", q: "SVG رسوميات:", o: ["متجهية (تتكبر بلا فقدان)", "نقطية", "فيديو", "صوت"], a: 0 },
        { type: "mcq", q: "&lt;details&gt; يفتح/يغلق:", o: ["بدون JS", "بـ CSS", "لا يفتح", "بـ JS فقط"], a: 0 },
        { type: "mcq", q: "summary يوضع داخل:", o: ["details", "canvas", "svg", "dialog"], a: 0 },
        { type: "mcq", q: "data-* لـ:", o: ["بيانات مخصصة", "تنسيق", "حدث", "لا شيء"], a: 0 },
        { type: "code", lang: "html", q: "اكتب canvas فيه id", keywords: ["<canvas", "id=", "</canvas>"], hint: "<canvas id=\"c\"></canvas>", starter: "<canvas id=\"c\"></canvas>" },
        { type: "code", lang: "html", q: "اكتب details فيه summary", keywords: ["<details>", "<summary>", "</details>"], hint: "<details><summary>عنوان</summary>محتوى</details>", starter: "<details><summary></summary></details>" }
      ],
      altQuestions: [
        { type: "mcq", q: "progress:", o: ["شريط تقدم", "زر", "صورة", "نموذج"], a: 0 },
        { type: "mcq", q: "meter:", o: ["مقياس", "تقدم", "صورة", "فيديو"], a: 0 },
        { type: "mcq", q: "dialog:", o: ["نافذة منبثقة", "زر", "صورة", "نموذج"], a: 0 },
        { type: "mcq", q: "SVG يتكبر:", o: ["بلا فقدان جودة", "بفقدان", "لا يتكبر", "حسب المتصفح"], a: 0 },
        { type: "mcq", q: "canvas للألعاب:", o: ["نعم", "لا", "فقط SVG", "لا يمكن"], a: 0 },
        { type: "code", lang: "html", q: "اكتب svg", keywords: ["<svg", "</svg>"], hint: "<svg></svg>", starter: "<svg></svg>" },
        { type: "code", lang: "html", q: "اكتب progress", keywords: ["<progress", "</progress>"], hint: "<progress value=\"50\" max=\"100\"></progress>", starter: "<progress value=\"0\" max=\"100\"></progress>" }
      ]
    }
  ]
};

COURSES.css = {
  id: "css", name: "CSS", desc: "تنسيق وتصميم", icon: "🎨", badge: "badge-css",
  levels: [
    {
      title: "مقدمة وأساسيات CSS",
      explanation: `<h3>ما هي CSS؟</h3><p><strong>بتعمل إيه:</strong> لغة تنسيق تحدد شكل عناصر HTML — الألوان، الأحجام، المسافات، المواقع. HTML = هيكل، CSS = شكل.</p><h3>صيغة القاعدة</h3><pre><code>selector {
  property: value;
}</code></pre><p><strong>بيعمل إيه:</strong> كل حاجة بين { } تُطبق على العناصر اللي الـ selector بيشاور عليها.</p><h3>طرق الإضافة الثلاثة</h3><ul><li><strong>Inline</strong> (داخل الوسم): <code>&lt;h1 style="color: red;"&gt;</code> — بيأثر على عنصر واحد بس، مش مستحسن.</li><li><strong>Internal</strong> (في head): <code>&lt;style&gt; h1 { color: red; } &lt;/style&gt;</code> — لصفحة واحدة.</li><li><strong>External</strong> (ملف .css + link): <code>&lt;link rel="stylesheet" href="style.css"&gt;</code> — <strong>الأفضل</strong> لأنه منفصل وبيتحفظ في الكاش.</li></ul><h3>المحددات (Selectors)</h3><ul><li><code>h1</code>: كل عناصر h1</li><li><code>.class</code>: عناصر بـ class معين</li><li><code>#id</code>: عنصر واحد بـ id معين</li><li><code>*</code>: كل العناصر</li><li><code>h1, h2</code>: مجموعة (h1 و h2 مع بعض)</li><li><code>div p</code>: p جوه div (أي عمق)</li><li><code>div > p</code>: p ابن مباشر لـ div</li></ul><h3>الأولوية (Specificity)</h3><p><strong>لما يكون فيه تعارض — مين يكسب:</strong></p><ul><li>Inline (1000 نقطة) — الأعلى</li><li>ID (100 نقطة)</li><li>Class (10 نقاط)</li><li>Element (1 نقطة) — الأقل</li></ul><div class="tip">💡 استخدم .class دايماً، ID للعناصر الفريدة بس</div>`,
      questions: [
        { type: "mcq", q: "CSS اختصار:", o: ["Cascading Style Sheets", "Computer Style Sheets", "Creative System", "Color Sheets"], a: 0 },
        { type: "mcq", q: "اختيار الصنف:", o: [".class", "#class", "class", "*class"], a: 0 },
        { type: "mcq", q: "اختيار المعرف:", o: ["#id", ".id", "id", "*id"], a: 0 },
        { type: "mcq", q: "الأولوية الأعلى:", o: ["Inline", "ID", "Class", "Element"], a: 0 },
        { type: "mcq", q: "الابن المباشر:", o: [">", " ", "+", "~"], a: 0 },
        { type: "code", lang: "css", q: "اكتب قاعدة تغير لون h1", keywords: ["h1", "color:"], hint: "h1 { color: red; }", starter: "h1 { color: ; }" },
        { type: "code", lang: "css", q: "اكتب قاعدة تغير حجم h1", keywords: ["h1", "font-size:"], hint: "h1 { font-size: 24px; }", starter: "h1 { font-size: ; }" }
      ],
      altQuestions: [
        { type: "mcq", q: "CSS تنسق:", o: ["الشكل", "المحتوى", "الهيكل", "العنوان"], a: 0 },
        { type: "mcq", q: "ربط CSS خارجي:", o: ["&lt;link rel=\"stylesheet\"&gt;", "&lt;style&gt;", "&lt;script&gt;", "&lt;css&gt;"], a: 0 },
        { type: "mcq", q: "اختيار الكل:", o: ["*", "all", "every", "any"], a: 0 },
        { type: "mcq", q: "Inline style:", o: ["داخل وسم HTML", "خارجي", "head", "لا يوجد"], a: 0 },
        { type: "mcq", q: "التعليق في CSS:", o: ["/* */", "//", "#", "&lt;!-- --&gt;"], a: 0 },
        { type: "code", lang: "css", q: "اكتب قاعدة تغير خلفية body", keywords: ["body", "background"], hint: "body { background: #fff; }", starter: "body { background: ; }" },
        { type: "code", lang: "css", q: "اكتب قاعدة تغير لون p", keywords: ["p", "color:"], hint: "p { color: blue; }", starter: "p { color: ; }" }
      ]
    },
    {
      title: "الألوان والخلفيات",
      explanation: `<h3>5 أنظمة للألوان</h3><ul><li><strong>أسماء</strong>: <code>red</code>, <code>blue</code> — بسيطة، لكن محدودة (140 اسم).</li><li><strong>Hex</strong>: <code>#ff0000</code> — 6 خانات (RRGGBB)، ممكن تختصر لـ 3 لو مكررة <code>#f00</code>.</li><li><strong>RGB</strong>: <code>rgb(255, 0, 0)</code> — كل قيمة 0-255.</li><li><strong>RGBA</strong>: <code>rgba(255, 0, 0, 0.5)</code> — الرابعة شفافية 0-1.</li><li><strong>HSL</strong>: <code>hsl(0, 100%, 50%)</code> — Hue (0-360)، Saturation %، Lightness %.</li></ul><h3>color — لون النص</h3><p><strong>بيعمل إيه:</strong> يغير لون النص بس (مش الخلفية).</p><h3>background-color — لون الخلفية</h3><p><strong>بيعمل إيه:</strong> يغير لون الخلفية ورا المحتوى.</p><h3>background-image</h3><p><strong>بيعمل إيه:</strong> يحط صورة كخلفية. <code>url('bg.jpg')</code>.</p><h3>background-size</h3><ul><li><code>cover</code>: يغطي كامل المساحة، ممكن يقطع أطراف الصورة.</li><li><code>contain</code>: يظهر كل الصورة، ممكن يبقى فراغ.</li></ul><h3>background-repeat</h3><ul><li><code>no-repeat</code>: مرة واحدة.</li><li><code>repeat-x</code> / <code>repeat-y</code>: اتجاه واحد بس.</li></ul><h3>التدرجات</h3><ul><li><strong>linear-gradient</strong>: تدرج خطي.</li><li><strong>radial-gradient</strong>: تدرج دائري من المركز.</li></ul><div class="tip">💡 cover للصور الخلفية، contain للصور اللي محتاج تشوفها كلها</div>`,
      questions: [
        { type: "mcq", q: "لون النص:", o: ["color", "text-color", "fg", "fill"], a: 0 },
        { type: "mcq", q: "لون الخلفية:", o: ["background-color", "bgcolor", "fill", "bg"], a: 0 },
        { type: "mcq", q: "شفافية rgba:", o: ["القيمة الرابعة", "الأولى", "كلها", "لا"], a: 0 },
        { type: "mcq", q: "cover تعني:", o: ["يغطي المساحة", "يصغر", "يكرر", "يخفي"], a: 0 },
        { type: "mcq", q: "linear-gradient:", o: ["تدرج خطي", "دائري", "لون", "نص"], a: 0 },
        { type: "code", lang: "css", q: "اكتب قاعدة تعطي body لون خلفية", keywords: ["body", "background"], hint: "body { background-color: #eee; }", starter: "body { background: ; }" },
        { type: "code", lang: "css", q: "اكتب قاعدة تعطي h1 لون", keywords: ["h1", "color:"], hint: "h1 { color: #333; }", starter: "h1 { color: ; }" }
      ],
      altQuestions: [
        { type: "mcq", q: "hsl تعني:", o: ["Hue Sat Light", "High Style", "Hidden", "لا"], a: 0 },
        { type: "mcq", q: "contain تعني:", o: ["يحتوي كاملاً", "يغطي", "يقتطع", "يخفي"], a: 0 },
        { type: "mcq", q: "no-repeat:", o: ["مرة واحدة", "يكرر", "يكرر أفقي", "يكرر عمودي"], a: 0 },
        { type: "mcq", q: "background-attachment fixed:", o: ["ثابت عند التمرير", "يتحرك", "يختفي", "يكبر"], a: 0 },
        { type: "mcq", q: "radial-gradient:", o: ["دائري", "خطي", "نص", "لا"], a: 0 },
        { type: "code", lang: "css", q: "اكتب قاعدة تغير لون p", keywords: ["p", "color:"], hint: "p { color: #555; }", starter: "p { color: ; }" },
        { type: "code", lang: "css", q: "اكتب قاعدة تعطي div خلفية", keywords: ["div", "background"], hint: "div { background: #f5f5f5; }", starter: "div { background: ; }" }
      ]
    },
    {
      title: "الخطوط والطباعة",
      explanation: `<h3>font-family — نوع الخط</h3><p><strong>بيعمل إيه:</strong> يحدد نوع الخط للنص.</p><p><strong>قاعدة مهمة:</strong> دايماً اكتب احتياطي — <code>'Cairo', Tahoma, sans-serif</code>.</p><h3>font-size — الحجم</h3><p><strong>بيعمل إيه:</strong> يحدد حجم النص.</p><p><strong>الوحدات:</strong></p><ul><li><code>px</code>: ثابت (16px).</li><li><code>em</code>: نسبة لحجم الأب (1.5em = 24px لو الأب 16).</li><li><code>rem</code>: نسبة لحجم الجذر (1rem = 16px دايماً) — <strong>الأفضل</strong>.</li></ul><h3>font-weight — السماكة</h3><p><strong>بيعمل إيه:</strong> يحدد تخانة الخط (100-900). <code>bold</code> = 700.</p><h3>line-height — ارتفاع السطر</h3><p><strong>بيعمل إيه:</strong> المسافة بين السطور. 1.5 - 1.7 للنصوص العادية.</p><h3>letter-spacing</h3><p><strong>بيعمل إيه:</strong> المسافة بين الحروف.</p><h3>text-align — المحاذاة</h3><ul><li><code>right</code>: لليمين (للعربي).</li><li><code>center</code>: وسط.</li><li><code>justify</code>: للجانبين.</li></ul><h3>text-decoration — الزخرفة</h3><ul><li><code>underline</code>: تحته خط.</li><li><code>line-through</code>: مشطوب.</li><li><code>none</code>: بدون (لإزالة خط الروابط).</li></ul><div class="tip">💡 استخدم rem للخطوط، line-height: 1.5 للنصوص</div>`,
      questions: [
        { type: "mcq", q: "نوع الخط:", o: ["font-family", "font-type", "type", "family"], a: 0 },
        { type: "mcq", q: "حجم الخط:", o: ["font-size", "text-size", "size", "text"], a: 0 },
        { type: "mcq", q: "سماكة الخط:", o: ["font-weight", "weight", "bold", "font"], a: 0 },
        { type: "mcq", q: "ارتفاع السطر:", o: ["line-height", "height", "row-height", "text"], a: 0 },
        { type: "mcq", q: "rem مرتبط بـ:", o: ["حجم الجذر", "الأب", "الشاشة", "النص"], a: 0 },
        { type: "code", lang: "css", q: "اكتب قاعدة تعطي body نوع خط", keywords: ["body", "font-family"], hint: "body { font-family: Arial; }", starter: "body { font-family: ; }" },
        { type: "code", lang: "css", q: "اكتب قاعدة تعطي h1 حجم", keywords: ["h1", "font-size:"], hint: "h1 { font-size: 32px; }", starter: "h1 { font-size: ; }" }
      ],
      altQuestions: [
        { type: "mcq", q: "letter-spacing:", o: ["مسافة حروف", "كلمات", "أسطر", "نص"], a: 0 },
        { type: "mcq", q: "text-align:", o: ["محاذاة", "لون", "حجم", "حدود"], a: 0 },
        { type: "mcq", q: "underline:", o: ["تحته خط", "عريض", "مائل", "لون"], a: 0 },
        { type: "mcq", q: "uppercase:", o: ["حروف كبيرة", "صغيرة", "عنوان", "لا"], a: 0 },
        { type: "mcq", q: "em:", o: ["حجم الأب", "الجذر", "الشاشة", "مطلق"], a: 0 },
        { type: "code", lang: "css", q: "اكتب قاعدة تعطي p محاذاة وسط", keywords: ["p", "text-align:"], hint: "p { text-align: center; }", starter: "p { text-align: ; }" },
        { type: "code", lang: "css", q: "اكتب قاعدة تعطي h2 font-weight", keywords: ["h2", "font-weight:"], hint: "h2 { font-weight: 800; }", starter: "h2 { font-weight: ; }" }
      ]
    },
    {
      title: "Box Model",
      explanation: `<h3>كل عنصر HTML هو صندوق</h3><p>Box Model = إزاي أبعاد الصندوق بتتحسب. من الداخل للخارج:</p><ol><li><strong>Content</strong>: المحتوى.</li><li><strong>Padding</strong>: حشو داخلي.</li><li><strong>Border</strong>: الحدود.</li><li><strong>Margin</strong>: هامش خارجي.</li></ol><h3>padding</h3><p><strong>بيعمل إيه:</strong> مسافة جوه العنصر، بين المحتوى والحدود.</p><ul><li><code>padding: 10px 20px</code> — عمودي أفقي.</li></ul><h3>margin</h3><p><strong>بيعمل إيه:</strong> مسافة خارج العنصر، بينه وبين الجيران.</p><p><strong>Trick مشهور:</strong> <code>margin: 0 auto</code> — توسيط أفقي.</p><h3>border</h3><p><strong>بيعمل إيه:</strong> خط حوالين العنصر.</p><p><strong>الصيغة:</strong> <code>border: 2px solid #333</code> (عرض نمط لون).</p><p><strong>الأنماط:</strong> solid, dashed, dotted, double, none.</p><p><strong>border-radius:</strong> دوائر الزوايا (50% = دائرة لو مربع).</p><h3>box-sizing — أهم خاصية</h3><p><strong>بيعمل إيه:</strong> يحدد إزاي العرض يتحسب. <code>border-box</code> يخلي العرض يشمل padding والحدود. دايماً استخدمه.</p><pre><code>* { box-sizing: border-box; }</code></pre><div class="tip">💡 دايماً box-sizing: border-box — يوفر وجع دماغ</div>`,
      questions: [
        { type: "mcq", q: "الحشو الداخلي:", o: ["padding", "margin", "border", "gap"], a: 0 },
        { type: "mcq", q: "الهامش الخارجي:", o: ["margin", "padding", "border", "gap"], a: 0 },
        { type: "mcq", q: "الحدود:", o: ["border", "line", "edge", "stroke"], a: 0 },
        { type: "mcq", q: "border-box:", o: ["يشمل padding+border", "لا يشمل", "يحذف", "لا"], a: 0 },
        { type: "mcq", q: "الافتراضي:", o: ["content-box", "border-box", "margin-box", "auto"], a: 0 },
        { type: "code", lang: "css", q: "اكتب قاعدة تعطي div padding", keywords: ["div", "padding:"], hint: "div { padding: 20px; }", starter: "div { padding: ; }" },
        { type: "code", lang: "css", q: "اكتب قاعدة تعطي p margin", keywords: ["p", "margin:"], hint: "p { margin: 10px; }", starter: "p { margin: ; }" }
      ],
      altQuestions: [
        { type: "mcq", q: "عدد طبقات Box:", o: ["4", "3", "2", "1"], a: 0 },
        { type: "mcq", q: "dashed:", o: ["متقطع", "منقط", "مزدوج", "صلب"], a: 0 },
        { type: "mcq", q: "dotted:", o: ["منقط", "متقطع", "صلب", "مزدوج"], a: 0 },
        { type: "mcq", q: "double:", o: ["مزدوج", "صلب", "متقطع", "منقط"], a: 0 },
        { type: "mcq", q: "border-radius: 50%:", o: ["دائرة (لو مربع)", "مربع", "مثلث", "لا"], a: 0 },
        { type: "code", lang: "css", q: "اكتب قاعدة تعطي h1 margin", keywords: ["h1", "margin:"], hint: "h1 { margin: 16px; }", starter: "h1 { margin: ; }" },
        { type: "code", lang: "css", q: "اكتب قاعدة تعطي div border", keywords: ["div", "border:"], hint: "div { border: 1px solid #000; }", starter: "div { border: ; }" }
      ]
    },
    {
      title: "display و overflow",
      explanation: `<h3>display</h3><p><strong>بيعمل إيه:</strong> يحدد إزاي العنصر يظهر في التخطيط.</p><h3>block</h3><p>عرض كامل، سطر جديد. يقبل أبعاد.</p><h3>inline</h3><p>بحجم المحتوى، نفس السطر. مش بيقبل أبعاد.</p><h3>inline-block</h3><p>يجمع الاتنين — نفس السطر + يقبل أبعاد.</p><h3>none</h3><p><strong>بيعمل إيه:</strong> يخفي العنصر <strong>تماماً</strong> — مش بياخد مساحة.</p><p><strong>الفرق عن visibility: hidden:</strong> visibility بيخفي لكن بيحتفظ بالمساحة.</p><h3>overflow</h3><p><strong>بيعمل إيه:</strong> يحدد إيه يحصل لو المحتوى أكبر من العنصر.</p><ul><li><code>visible</code> (افتراضي).</li><li><code>hidden</code>: يقطع.</li><li><code>scroll</code>: شريط دايماً.</li><li><code>auto</code>: شريط لو محتاج.</li></ul><h3>aspect-ratio</h3><p>نسبة العرض للارتفاع (16/9 للفيديو).</p><div class="tip">💡 max-width أفضل من width ثابت للتجاوب</div>`,
      questions: [
        { type: "mcq", q: "block:", o: ["عرض كامل", "بحجم المحتوى", "inline", "لا"], a: 0 },
        { type: "mcq", q: "inline:", o: ["بحجم المحتوى", "عرض كامل", "block", "لا"], a: 0 },
        { type: "mcq", q: "none:", o: ["يخفي تماماً", "يخفي شكلاً", "يعرض", "لا"], a: 0 },
        { type: "mcq", q: "overflow hidden:", o: ["يقطع الزائد", "يعرض", "شريط تمرير", "لا"], a: 0 },
        { type: "mcq", q: "max-width:", o: ["أقصى عرض", "أقصى ارتفاع", "أدنى", "عرض"], a: 0 },
        { type: "code", lang: "css", q: "اكتب قاعدة تخفي div تماماً", keywords: ["div", "display:", "none"], hint: "div { display: none; }", starter: "div { display: ; }" },
        { type: "code", lang: "css", q: "اكتب قاعدة تعطي p overflow hidden", keywords: ["p", "overflow:", "hidden"], hint: "p { overflow: hidden; }", starter: "p { overflow: ; }" }
      ],
      altQuestions: [
        { type: "mcq", q: "inline-block:", o: ["inline يقبل أبعاد", "block", "inline", "لا"], a: 0 },
        { type: "mcq", q: "flex:", o: ["حاوية مرنة", "شبكة", "نص", "صورة"], a: 0 },
        { type: "mcq", q: "grid:", o: ["شبكة", "مرن", "نص", "صورة"], a: 0 },
        { type: "mcq", q: "overflow scroll:", o: ["شريط تمرير دايماً", "يقطع", "يعرض", "لا"], a: 0 },
        { type: "mcq", q: "aspect-ratio:", o: ["نسبة العرض للارتفاع", "الحجم", "اللون", "لا"], a: 0 },
        { type: "code", lang: "css", q: "اكتب قاعدة تعطي h1 display block", keywords: ["h1", "display:", "block"], hint: "h1 { display: block; }", starter: "h1 { display: ; }" },
        { type: "code", lang: "css", q: "اكتب قاعدة تعطي div height", keywords: ["div", "height:"], hint: "div { height: 100px; }", starter: "div { height: ; }" }
      ]
    },
    {
      title: "position و z-index",
      explanation: `<h3>position</h3><p><strong>بيعمل إيه:</strong> يحدد المرجع اللي العنصر بيتحرك بالنسبة له.</p><ul><li><code>static</code>: الافتراضي (لا يتحرك).</li><li><code>relative</code>: يتحرك من موضعه الأصلي (مساحته محفوظة).</li><li><code>absolute</code>: يطلع من التدفق. بيتحرك نسبة لأقرب أب relative.</li><li><code>fixed</code>: ثابت بالشاشة عند التمرير.</li><li><code>sticky</code>: عادي لحد نقطة، بعدين يلتصق (يحتاج top/bottom).</li></ul><h3>top/right/bottom/left</h3><p>مسافة من الحواف. تعمل مع position غير static.</p><h3>z-index</h3><p><strong>بيعمل إيه:</strong> ترتيب التراكب — الأعلى يظهر فوق.</p><p><strong>⚠️ شرط:</strong> يعمل مع position غير static.</p><div class="tip">💡 absolute يحتاج أب relative دايماً</div>`,
      questions: [
        { type: "mcq", q: "الافتراضي:", o: ["static", "relative", "absolute", "fixed"], a: 0 },
        { type: "mcq", q: "نسبة للأب:", o: ["absolute", "static", "fixed", "relative"], a: 0 },
        { type: "mcq", q: "ثابت بالتمرير:", o: ["fixed", "absolute", "static", "relative"], a: 0 },
        { type: "mcq", q: "يلتصق عند التمرير:", o: ["sticky", "fixed", "absolute", "static"], a: 0 },
        { type: "mcq", q: "z-index:", o: ["ترتيب التراكب", "شفافية", "حجم", "لون"], a: 0 },
        { type: "code", lang: "css", q: "اكتب قاعدة تجعل div position absolute", keywords: ["div", "position:", "absolute"], hint: "div { position: absolute; }", starter: "div { position: ; }" },
        { type: "code", lang: "css", q: "اكتب قاعدة تجعل h1 position sticky", keywords: ["h1", "position:", "sticky"], hint: "h1 { position: sticky; }", starter: "h1 { position: ; }" }
      ],
      altQuestions: [
        { type: "mcq", q: "absolute يحتاج:", o: ["أب relative", "لا", "أب static", "لا شيء"], a: 0 },
        { type: "mcq", q: "sticky يحتاج:", o: ["top أو bottom", "فقط top", "فقط bottom", "لا"], a: 0 },
        { type: "mcq", q: "z-index يعمل مع:", o: ["position غير static", "دائماً", "لا", "فقط fixed"], a: 0 },
        { type: "mcq", q: "relative:", o: ["نسبة للأصل", "للأب", "للشاشة", "لا"], a: 0 },
        { type: "mcq", q: "fixed:", o: ["ثابت بالشاشة", "ثابت بالأب", "يتحرك", "لا"], a: 0 },
        { type: "code", lang: "css", q: "اكتب قاعدة تجعل p position relative", keywords: ["p", "position:", "relative"], hint: "p { position: relative; }", starter: "p { position: ; }" },
        { type: "code", lang: "css", q: "اكتب قاعدة تعطي div z-index", keywords: ["div", "z-index:"], hint: "div { z-index: 10; }", starter: "div { z-index: ; }" }
      ]
    },
    {
      title: "Flexbox",
      explanation: `<h3>Flexbox — تخطيط أحادي البعد</h3><p><strong>بيعمل إيه:</strong> يوزع العناصر في صف أو عمود بذكاء.</p><h3>display: flex</h3><p>يحول الحاوية لـ flex container.</p><h3>flex-direction</h3><ul><li><code>row</code> (افتراضي): أفقي.</li><li><code>column</code>: عمودي.</li></ul><h3>justify-content — المحور الرئيسي</h3><ul><li><code>center</code>: الوسط.</li><li><code>space-between</code>: مسافة بين العناصر.</li></ul><h3>align-items — المحور العرضي</h3><ul><li><code>center</code>: وسط عمودي.</li></ul><h3>gap</h3><p>المسافة بين العناصر. أنضف من margin.</p><h3>flex: 1</h3><p>العنصر يتمدد وياخد مساحة متساوية.</p><h3>التوسيط الكامل</h3><pre><code>display: flex;
justify-content: center;
align-items: center;</code></pre><div class="tip">💡 justify = رئيسي، align = عرضي</div>`,
      questions: [
        { type: "mcq", q: "flexbox:", o: ["display: flex", "display: block", "position: flex", "لا"], a: 0 },
        { type: "mcq", q: "flex-direction:", o: ["اتجاه المحور", "محاذاة", "حجم", "لون"], a: 0 },
        { type: "mcq", q: "justify-content:", o: ["المحور الرئيسي", "العرضي", "حجم", "لون"], a: 0 },
        { type: "mcq", q: "align-items:", o: ["المحور العرضي", "الرئيسي", "حجم", "لون"], a: 0 },
        { type: "mcq", q: "space-between:", o: ["مسافة بين العناصر", "حول", "تساوي", "لا"], a: 0 },
        { type: "code", lang: "css", q: "اكتب قاعدة تعطي div display flex", keywords: ["div", "display:", "flex"], hint: "div { display: flex; }", starter: "div { display: ; }" },
        { type: "code", lang: "css", q: "اكتب justify-content center", keywords: ["justify-content:", "center"], hint: ".c { justify-content: center; }", starter: ".c { justify-content: ; }" }
      ],
      altQuestions: [
        { type: "mcq", q: "row:", o: ["أفقي", "عمودي", "كلاهما", "لا"], a: 0 },
        { type: "mcq", q: "column:", o: ["عمودي", "أفقي", "كلاهما", "لا"], a: 0 },
        { type: "mcq", q: "gap:", o: ["مسافة بين العناصر", "حجم", "لون", "لا"], a: 0 },
        { type: "mcq", q: "flex: 1:", o: ["يتمدد", "ينكمش", "ثابت", "لا"], a: 0 },
        { type: "mcq", q: "flex-wrap:", o: ["يلتف", "ثابت", "ينكمش", "لا"], a: 0 },
        { type: "code", lang: "css", q: "اكتب flex-direction column", keywords: ["flex-direction:", "column"], hint: ".b { flex-direction: column; }", starter: ".b { flex-direction: ; }" },
        { type: "code", lang: "css", q: "اكتب align-items center", keywords: ["align-items:", "center"], hint: "div { align-items: center; }", starter: "div { align-items: ; }" }
      ]
    },
    {
      title: "Grid",
      explanation: `<h3>Grid — تخطيط ثنائي البعد</h3><p><strong>بيعمل إيه:</strong> يوزع العناصر في شبكة (صفوف وأعمدة).</p><h3>display: grid</h3><h3>grid-template-columns</h3><ul><li><code>1fr 1fr 1fr</code>: 3 متساوية.</li><li><code>repeat(3, 1fr)</code>: تكرار.</li></ul><h3>minmax()</h3><p>حد أدنى وأقصى — <code>minmax(100px, 1fr)</code>.</p><h3>auto-fit + minmax</h3><p>عدد الأعمدة يتحدد تلقائياً — مثالي للبطاقات المتجاوبة!</p><h3>grid-column و grid-row</h3><p>موضع العنصر وامتداده.</p><h3>grid-template-areas</h3><p>تحديد التخطيط بالاسم — أقوى استخدام لـ Grid.</p><div class="tip">💡 auto-fit + minmax للتجاوب — سطر واحد يغنيك عن media queries كتير</div>`,
      questions: [
        { type: "mcq", q: "Grid:", o: ["display: grid", "display: flex", "position: grid", "لا"], a: 0 },
        { type: "mcq", q: "أعمدة:", o: ["grid-template-columns", "grid-columns", "columns", "cols"], a: 0 },
        { type: "mcq", q: "صفوف:", o: ["grid-template-rows", "grid-rows", "rows", "row"], a: 0 },
        { type: "mcq", q: "1fr:", o: ["جزء مرن", "ثابت", "مئوي", "لا"], a: 0 },
        { type: "mcq", q: "repeat:", o: ["تكرار", "حجم", "لون", "لا"], a: 0 },
        { type: "code", lang: "css", q: "اكتب قاعدة تعطي div display grid", keywords: ["div", "display:", "grid"], hint: "div { display: grid; }", starter: "div { display: ; }" },
        { type: "code", lang: "css", q: "اكتب grid-template-columns", keywords: ["grid-template-columns"], hint: ".c { grid-template-columns: 1fr 1fr; }", starter: ".c { grid-template-columns: ; }" }
      ],
      altQuestions: [
        { type: "mcq", q: "minmax:", o: ["حد أدنى وأقصى", "أدنى", "أقصى", "لا"], a: 0 },
        { type: "mcq", q: "auto-fit:", o: ["ملء تلقائي", "ثابت", "لا", "عشوائي"], a: 0 },
        { type: "mcq", q: "grid-column:", o: ["موضع العمود", "صف", "لون", "حجم"], a: 0 },
        { type: "mcq", q: "grid-row:", o: ["موضع الصف", "عمود", "لون", "حجم"], a: 0 },
        { type: "mcq", q: "gap:", o: ["مسافة", "حجم", "لون", "لا"], a: 0 },
        { type: "code", lang: "css", q: "اكتب grid-template-rows", keywords: ["grid-template-rows"], hint: ".g { grid-template-rows: 1fr 1fr; }", starter: ".g { grid-template-rows: ; }" },
        { type: "code", lang: "css", q: "اكتب gap", keywords: ["gap:"], hint: ".b { gap: 20px; }", starter: ".b { gap: ; }" }
      ]
    },
    {
      title: "الانتقالات والتحولات والحركات",
      explanation: `<h3>transition</h3><p><strong>بيعمل إيه:</strong> بيخلي التغيير يحصل بالتدريج بدل ما يكون فوري.</p><pre><code>transition: property duration timing-function delay;</code></pre><h3>transform</h3><p><strong>بيعمل إيه:</strong> يغير شكل العنصر بدون ما يأثر على التخطيط.</p><ul><li><code>translate(x, y)</code>: تحريك.</li><li><code>scale(n)</code>: تكبير/تصغير.</li><li><code>rotate(deg)</code>: دوران.</li></ul><h3>@keyframes</h3><p>تعريف حركة بأسماء.</p><h3>animation</h3><p>تطبيق الحركة (اسم، مدة، تكرار).</p><h3>Pseudo-classes</h3><ul><li><code>:hover</code>: تحويم.</li><li><code>:focus</code>: تركيز.</li><li><code>:nth-child(odd/even)</code>: فردي/زوجي.</li></ul><h3>Pseudo-elements</h3><p><code>::before</code> و <code>::after</code> — يحتاجان <code>content</code>.</p><div class="tip">💡 transition للتغييرات البسيطة، animation للحركات المعقدة</div>`,
      questions: [
        { type: "mcq", q: "transition:", o: ["انتقال سلس", "حركة دائمة", "تحويل", "لا"], a: 0 },
        { type: "mcq", q: "transform:", o: ["تحويل", "انتقال", "حركة", "لا"], a: 0 },
        { type: "mcq", q: "translate:", o: ["تحريك", "تكبير", "دوران", "إمالة"], a: 0 },
        { type: "mcq", q: "scale:", o: ["تكبير", "تحريك", "دوران", "إمالة"], a: 0 },
        { type: "mcq", q: ":hover:", o: ["عند التحويم", "عند النقر", "عند التركيز", "لا"], a: 0 },
        { type: "code", lang: "css", q: "اكتب قاعدة تعطي button transition", keywords: ["button", "transition:"], hint: "button { transition: all .3s; }", starter: "button { transition: ; }" },
        { type: "code", lang: "css", q: "اكتب قاعدة تعطي h1 transform", keywords: ["h1", "transform:"], hint: "h1 { transform: scale(1.1); }", starter: "h1 { transform: ; }" }
      ],
      altQuestions: [
        { type: "mcq", q: "rotate:", o: ["دوران", "تحريك", "تكبير", "إمالة"], a: 0 },
        { type: "mcq", q: "@keyframes:", o: ["تعريف حركة", "انتقال", "تحويل", "لا"], a: 0 },
        { type: "mcq", q: "animation:", o: ["تطبيق حركة", "انتقال", "تحويل", "لا"], a: 0 },
        { type: "mcq", q: ":focus:", o: ["تركيز", "تحويم", "نقر", "لا"], a: 0 },
        { type: "mcq", q: ":nth-child:", o: ["طفل محدد", "أول", "أخير", "لا"], a: 0 },
        { type: "code", lang: "css", q: "اكتب animation", keywords: ["animation:"], hint: ".b { animation: fadeIn 1s; }", starter: ".b { animation: ; }" },
        { type: "code", lang: "css", q: "اكتب transform rotate", keywords: ["transform:", "rotate"], hint: "button { transform: rotate(45deg); }", starter: "button { transform: ; }" }
      ]
    },
    {
      title: "Media Queries والتجاوب",
      explanation: `<h3>@media</h3><p><strong>بيعمل إيه:</strong> CSS جوه البلوك يشتغل بس لو العرض أقل أو أكبر من قيمة معينة.</p><ul><li><code>max-width</code>: للشاشات الصغيرة.</li><li><code>min-width</code>: للشاشات الكبيرة.</li></ul><h3>Mobile First</h3><p>تبدأ بـ CSS للموبايل، بعدين تضيف للشاشات الكبيرة بـ min-width. الأفضل.</p><h3>Breakpoints شائعة</h3><p>576px، 768px، 992px، 1200px.</p><h3>وحدات نسبية</h3><ul><li><code>%</code>: نسبة للأب.</li><li><code>vw</code>: عرض الشاشة.</li><li><code>vh</code>: ارتفاع الشاشة.</li><li><code>rem</code>: الجذر.</li></ul><h3>صور متجاوبة</h3><pre><code>img { max-width: 100%; height: auto; }</code></pre><h3>viewport meta</h3><p>أساس التجاوب — بدونه الصفحة تظهر صغيرة على الموبايل.</p><div class="tip">💡 Mobile First أسرع وأسهل من Desktop First</div>`,
      questions: [
        { type: "mcq", q: "media query:", o: ["@media", "media", "@query", "query"], a: 0 },
        { type: "mcq", q: "للموبايل:", o: ["max-width", "min-width", "width", "fixed"], a: 0 },
        { type: "mcq", q: "للديسكتوب:", o: ["min-width", "max-width", "fixed", "width"], a: 0 },
        { type: "mcq", q: "vw:", o: ["عرض الشاشة", "الارتفاع", "الأب", "الجذر"], a: 0 },
        { type: "mcq", q: "rem:", o: ["الجذر", "الأب", "الشاشة", "ثابت"], a: 0 },
        { type: "code", lang: "css", q: "اكتب media query للموبايل (max-width)", keywords: ["@media", "max-width:"], hint: "@media (max-width: 600px) { }", starter: "@media (max-width: 600px) { }" },
        { type: "code", lang: "css", q: "اكتب قاعدة img مع max-width", keywords: ["img", "max-width:"], hint: "img { max-width: 100%; }", starter: "img { max-width: ; }" }
      ],
      altQuestions: [
        { type: "mcq", q: "vh:", o: ["ارتفاع الشاشة", "العرض", "الأب", "الجذر"], a: 0 },
        { type: "mcq", q: "em:", o: ["الأب", "الجذر", "الشاشة", "ثابت"], a: 0 },
        { type: "mcq", q: "Mobile First:", o: ["ابدأ بالموبايل", "بالديسكتوب", "كله", "لا"], a: 0 },
        { type: "mcq", q: "viewport meta:", o: ["أساس التجاوب", "لون", "حجم", "لا"], a: 0 },
        { type: "mcq", q: "100%:", o: ["نسبة للأب", "ثابت", "لا", "عشوائي"], a: 0 },
        { type: "code", lang: "css", q: "اكتب @media للديسكتوب min-width", keywords: ["@media", "min-width:"], hint: "@media (min-width: 1024px) { }", starter: "@media (min-width: 1024px) { }" },
        { type: "code", lang: "css", q: "اكتب قاعدة div width 100%", keywords: ["div", "width:"], hint: "div { width: 100%; }", starter: "div { width: ; }" }
      ]
    }
  ]
};

COURSES.js = {
  id: "js", name: "JavaScript", desc: "لغة برمجة الويب", icon: "⚡", badge: "badge-js",
  levels: [
    {
      title: "مقدمة في JavaScript",
      explanation: `<h3>ما هي JavaScript؟</h3><p><strong>بتعمل إيه:</strong> لغة <strong>برمجة</strong> (مش توصيف) — تضيف <strong>المنطق والتفاعل</strong> للصفحة. بتشتغل في المتصفح وأيضاً على السيرفر (Node.js).</p><h3>الفرق بين الثلاثة</h3><ul><li>HTML: الهيكل (إيه الموجود).</li><li>CSS: الشكل (إزاي يظهر).</li><li>JS: الحركة (إزاي يتفاعل — أزرار، اختبارات، حسابات).</li></ul><h3>طرق الإضافة</h3><ul><li><code>&lt;script src="app.js"&gt;&lt;/script&gt;</code>: <strong>خارجي</strong> — الأفضل (منفصل، يتحفظ في الكاش).</li><li><code>&lt;script&gt;...&lt;/script&gt;</code>: داخلي.</li><li><code>defer</code>: يأجل تنفيذ JS لحد ما HTML يخلص تحميل. الصفحة تظهر أسرع.</li></ul><h3>console.log</h3><p><strong>بيعمل إيه:</strong> يطبع أي قيمة في <strong>Console</strong> (أدوات المطور F12). المستخدم <strong>مش بيشوفها</strong> في الصفحة — للمطورين بس.</p><h3>alert</h3><p><strong>بيعمل إيه:</strong> يفتح نافذة منبثقة في وسط الشاشة فيها النص، ولازم المستخدم يدوس OK عشان يقفلها.</p><h3>المتغيرات</h3><ul><li><strong>let</strong>: متغير يمكن تغييره.</li><li><strong>const</strong>: ثابت لا يتغير (الأفضل).</li><li><strong>var</strong>: قديم (تجنبه).</li></ul><div class="tip">💡 استخدم const افتراضياً، let لو محتاج تغيير</div>`,
      questions: [
        { type: "mcq", q: "JavaScript هي لغة:", o: ["برمجة", "توصيف", "استعلام", "تنسيق"], a: 0 },
        { type: "mcq", q: "console.log تطبع فين؟", o: ["Console (للمطور)", "الصفحة", "نافذة", "ملف"], a: 0 },
        { type: "mcq", q: "متغير يمكن تغييره:", o: ["let", "const", "class", "fixed"], a: 0 },
        { type: "mcq", q: "ثابت لا يتغير:", o: ["const", "let", "var", "no"], a: 0 },
        { type: "mcq", q: "defer تعني:", o: ["تنفيذ بعد HTML", "تنفيذ فوري", "حذف", "تجميد"], a: 0 },
        { type: "code", lang: "js", q: "اكتب console.log بأي نص", keywords: ["console.log"], hint: "console.log(\"مرحباً\");", starter: "console.log(\"\");" },
        { type: "code", lang: "js", q: "اكتب let اسمه x وقيمته 10", keywords: ["let", "x", "=10"], hint: "let x = 10;", starter: "let x = ;" }
      ],
      altQuestions: [
        { type: "mcq", q: "alert تعمل إيه؟", o: ["نافذة تنبيه", "طباعة console", "كتابة صفحة", "حفظ ملف"], a: 0 },
        { type: "mcq", q: "const تسمح بـ:", o: ["منع تغيير القيمة", "تغيير القيمة", "حذفها", "لا شيء"], a: 0 },
        { type: "mcq", q: "let تسمح بـ:", o: ["تغيير القيمة", "منع التغيير", "الحذف", "لا شيء"], a: 0 },
        { type: "mcq", q: "ربط خارجي:", o: ["&lt;script src&gt;", "&lt;link&gt;", "&lt;style&gt;", "&lt;js&gt;"], a: 0 },
        { type: "mcq", q: "var مقارنة بـ let:", o: ["أقدم", "أحدث", "أسرع", "لا"], a: 0 },
        { type: "code", lang: "js", q: "اكتب alert بأي نص", keywords: ["alert"], hint: "alert(\"تنبيه\");", starter: "alert(\"\");" },
        { type: "code", lang: "js", q: "اكتب const اسمه y وقيمته 5", keywords: ["const", "y", "=5"], hint: "const y = 5;", starter: "const y = ;" }
      ]
    },
    {
      title: "الأنواع والعمليات",
      explanation: `<h3>الأنواع الأساسية</h3><ul><li><strong>Number</strong>: أعداد — <code>5</code>, <code>3.14</code>.</li><li><strong>String</strong>: نصوص — <code>"أحمد"</code>.</li><li><strong>Boolean</strong>: <code>true</code> أو <code>false</code>.</li><li><strong>Undefined</strong>: متغير بدون قيمة.</li><li><strong>Null</strong>: قيمة فاضية عمداً.</li><li><strong>Object</strong> و <strong>Array</strong>.</li></ul><h3>العمليات الحسابية</h3><pre><code>5 + 3;    // 8
17 % 5;   // 2 (باقي القسمة)
2 ** 3;   // 8 (أس)</code></pre><h3>⚠️ فخ + مع النصوص</h3><p><strong>القاعدة:</strong> لو <strong>طرف واحد نص</strong>، الناتج <strong>نص</strong> (بيتم دمج مش جمع).</p><pre><code>"5" + 3;    // "53"</code></pre><h3>المقارنة</h3><p><strong>===</strong> (مساواة صارمة): يقارن <strong>قيمة + نوع</strong>. <strong>الأفضل دايماً.</strong></p><p><strong>==</strong> (مساواة بالقيمة): بيعمل تحويل تلقائي — ممكن يعمل مشاكل.</p><pre><code>5 == "5";   // true
5 === "5";  // false</code></pre><h3>العمليات المنطقية</h3><ul><li><code>&amp;&amp;</code> (AND): لازم الاتنين.</li><li><code>||</code> (OR): واحد كفاية.</li><li><code>!</code> (NOT): يعكس.</li></ul><h3>Template Literal</h3><p>نص يدعم إدراج متغيرات بـ <code>\${}</code>.</p><pre><code>let name = "أحمد";
let msg = \`أهلاً \${name}\`;</code></pre><div class="tip">💡 استخدم === و !== دايماً</div>`,
      questions: [
        { type: "mcq", q: "10 + 5 =", o: ["15", "105", "510", "خطأ"], a: 0 },
        { type: "mcq", q: "17 % 5 =", o: ["2", "3", "0", "1"], a: 0 },
        { type: "mcq", q: "2 ** 3 =", o: ["8", "6", "5", "9"], a: 0 },
        { type: "mcq", q: "مساواة صارمة:", o: ["===", "==", "=", "!="], a: 0 },
        { type: "mcq", q: "&& تعني:", o: ["AND", "OR", "NOT", "لا"], a: 0 },
        { type: "code", lang: "js", q: "اكتب let sum = 5 + 3", keywords: ["let", "sum", "=5+3"], hint: "let sum = 5 + 3;", starter: "let sum = ;" },
        { type: "code", lang: "js", q: "اكتب const name وقيمته أي نص", keywords: ["const", "name", "="], hint: "const name = \"أحمد\";", starter: "const name = ;" }
      ],
      altQuestions: [
        { type: "mcq", q: "النوع في \"5\":", o: ["String", "Number", "Boolean", "Object"], a: 0 },
        { type: "mcq", q: "null نوعه:", o: ["Object", "Null", "Undefined", "Boolean"], a: 0 },
        { type: "mcq", q: "!== تعني:", o: ["لا تساوي صارمة", "تساوي", "أكبر", "أصغر"], a: 0 },
        { type: "mcq", q: "Template literal:", o: ["\`نص \${var}\`", "\"نص\"", "'نص'", "لا"], a: 0 },
        { type: "mcq", q: "true نوعه:", o: ["Boolean", "Number", "String", "Object"], a: 0 },
        { type: "code", lang: "js", q: "اكتب let age = 25", keywords: ["let", "age", "=25"], hint: "let age = 25;", starter: "let age = ;" },
        { type: "code", lang: "js", q: "اكتب let total = 10 - 3", keywords: ["let", "total", "=10-3"], hint: "let total = 10 - 3;", starter: "let total = ;" }
      ]
    },
    {
      title: "الشروط",
      explanation: `<h3>if</h3><p><strong>بيعمل إيه:</strong> ينفذ كود معين <strong>بس لو</strong> الشرط صحيح.</p><h3>if / else</h3><p><strong>بيعمل إيه:</strong> لو الشرط false، ينفذ بلوك <code>else</code>.</p><h3>else if</h3><p>يفحص شروط بالترتيب — أول شرط true ينفذ ويخرج.</p><h3>Ternary — <code>? :</code></h3><p>اختصار if/else في سطر واحد.</p><pre><code>let status = age >= 18 ? "بالغ" : "قاصر";</code></pre><h3>switch</h3><p>يفحص قيمة متغير مقابل حالات محددة.</p><ul><li><code>case</code>: حالة.</li><li><code>break</code>: يخرج (⚠️ بدونه التنفيذ يكمل).</li><li><code>default</code>: لو مفيش حالة اتحققت.</li></ul>`,
      questions: [
        { type: "mcq", q: "AND:", o: ["&&", "||", "!", "+"], a: 0 },
        { type: "mcq", q: "OR:", o: ["||", "&&", "!", "-"], a: 0 },
        { type: "mcq", q: "NOT:", o: ["!", "&&", "||", "="], a: 0 },
        { type: "mcq", q: "ternary:", o: ["? :", "if", "switch", "لا"], a: 0 },
        { type: "mcq", q: "break في switch:", o: ["يوقف التنفيذ", "يكمل", "يحذف", "لا"], a: 0 },
        { type: "code", lang: "js", q: "اكتب شرط if يفحص age > 18", keywords: ["if", "age", ">18"], hint: "if (age > 18) { }", starter: "if (age > 18) { }" },
        { type: "code", lang: "js", q: "اكتب متغير بـ ternary", keywords: ["?"], hint: "let x = 5 > 3 ? \"نعم\" : \"لا\";", starter: "let x = 5 > 3 ? \"\" : \"\";" }
      ],
      altQuestions: [
        { type: "mcq", q: "else:", o: ["بديل الشرط", "شرط ثان", "نهاية", "لا"], a: 0 },
        { type: "mcq", q: "else if:", o: ["شرط إضافي", "بديل", "نهاية", "لا"], a: 0 },
        { type: "mcq", q: "switch:", o: ["حالات متعددة", "if", "for", "لا"], a: 0 },
        { type: "mcq", q: "default:", o: ["افتراضي", "أول", "إيقاف", "لا"], a: 0 },
        { type: "mcq", q: "if:", o: ["شرط", "دورة", "دالة", "كائن"], a: 0 },
        { type: "code", lang: "js", q: "اكتب if مع else", keywords: ["if", "else"], hint: "if (x) { } else { }", starter: "if (x) { } else { }" },
        { type: "code", lang: "js", q: "اكتب switch", keywords: ["switch", "case"], hint: "switch (x) { case 1: break; }", starter: "switch (x) { case 1: break; }" }
      ]
    },
    {
      title: "الحلقات Loops",
      explanation: `<h3>for</h3><p><strong>بيعمل إيه:</strong> يكرر كود <strong>عدد مرات معروف</strong>.</p><pre><code>for (let i = 0; i < 5; i++) { }</code></pre><h3>while</h3><p><strong>بيعمل إيه:</strong> يكرر <strong>طالما الشرط true</strong>.</p><h3>do...while</h3><p><strong>بيعمل إيه:</strong> ينفذ <strong>مرة على الأقل</strong> قبل فحص الشرط.</p><h3>for...of</h3><p><strong>بيعمل إيه:</strong> يمر على <strong>قيم</strong> مصفوفة.</p><h3>for...in</h3><p><strong>بيعمل إيه:</strong> يمر على <strong>مفاتيح</strong> كائن.</p><h3>break و continue</h3><p><strong>break:</strong> يخرج من الحلقة فوراً.</p><p><strong>continue:</strong> يتخطى الدورة الحالية.</p><div class="tip">💡 for...of للمصفوفات، for...in للكائنات</div>`,
      questions: [
        { type: "mcq", q: "for:", o: ["for (let i=0; i<5; i++)", "for i", "loop", "لا"], a: 0 },
        { type: "mcq", q: "while:", o: ["ما دام الشرط", "دائماً", "مرة", "لا"], a: 0 },
        { type: "mcq", q: "do...while:", o: ["مرة على الأقل", "لا", "دائماً", "لا"], a: 0 },
        { type: "mcq", q: "for...of:", o: ["مصفوفات", "كائنات", "نصوص فقط", "لا"], a: 0 },
        { type: "mcq", q: "break:", o: ["خروج", "تخطي", "تكرار", "لا"], a: 0 },
        { type: "code", lang: "js", q: "اكتب for من 0 إلى 5", keywords: ["for", "i=0", "i<"], hint: "for (let i = 0; i < 5; i++) { }", starter: "for (let i = 0; i < 5; i++) { }" },
        { type: "code", lang: "js", q: "اكتب while", keywords: ["while"], hint: "let i = 0; while (i < 5) { i++; }", starter: "let i = 0; while (i < 5) { i++; }" }
      ],
      altQuestions: [
        { type: "mcq", q: "continue:", o: ["تخطي", "خروج", "تكرار", "لا"], a: 0 },
        { type: "mcq", q: "for...in:", o: ["كائنات", "مصفوفات", "نصوص", "لا"], a: 0 },
        { type: "mcq", q: "i++:", o: ["+1", "-1", "لا", "*2"], a: 0 },
        { type: "mcq", q: "do:", o: ["مرة على الأقل", "صفر", "لا", "دائماً"], a: 0 },
        { type: "mcq", q: "of:", o: ["مصفوفات", "كائنات", "نصوص", "لا"], a: 0 },
        { type: "code", lang: "js", q: "اكتب for من 1 إلى 10", keywords: ["for", "i=1"], hint: "for (let i = 1; i < 11; i++) { }", starter: "for (let i = 1; i < 11; i++) { }" },
        { type: "code", lang: "js", q: "اكتب break داخل for", keywords: ["for", "break"], hint: "for (let i=0; i<5; i++) { break; }", starter: "for (let i=0; i<5; i++) { break; }" }
      ]
    },
    {
      title: "الدوال Functions",
      explanation: `<h3>الدالة</h3><p><strong>بتعمل إيه:</strong> كتلة كود بتنفذ مهمة معينة. بتكتبها مرة، وتستخدمها كتير.</p><pre><code>function greet(name) {
  return "أهلاً " + name;
}</code></pre><h3>return</h3><p><strong>بيعمل إيه:</strong> يرجع قيمة <strong>ويوقف تنفيذ الدالة</strong>.</p><h3>Arrow Function</h3><p>شكل مختصر للدالة.</p><pre><code>const add = (a, b) => a + b;</code></pre><p><strong>الفرق:</strong> arrow ملهاش <code>this</code> خاص.</p><h3>قيم افتراضية</h3><p><code>function greet(name = "زائر")</code> — لو مفيش قيمة اتمررت يستخدم "زائر".</p><h3>Rest Parameters</h3><p><code>...nums</code> — يجمع المعاملات في مصفوفة.</p><h3>Scope</h3><ul><li><strong>Global:</strong> متاح في كل مكان.</li><li><strong>Local:</strong> جوه الدالة بس.</li></ul><div class="tip">💡 arrow functions أقصر وأوضح</div>`,
      questions: [
        { type: "mcq", q: "تعريف دالة:", o: ["function name()", "def", "fn", "لا"], a: 0 },
        { type: "mcq", q: "Arrow:", o: ["() => {}", "function", "=>", "لا"], a: 0 },
        { type: "mcq", q: "return:", o: ["إرجاع قيمة وتوقف", "خروج فقط", "تكرار", "لا"], a: 0 },
        { type: "mcq", q: "قيمة افتراضية:", o: ["function f(x=5)", "f(5)", "default", "لا"], a: 0 },
        { type: "mcq", q: "Rest:", o: ["...args", "args", "[]args", "لا"], a: 0 },
        { type: "code", lang: "js", q: "اكتب دالة function اسمها greet", keywords: ["function", "greet"], hint: "function greet() { }", starter: "function greet() { }" },
        { type: "code", lang: "js", q: "اكتب arrow function اسمها add", keywords: ["add", "=>"], hint: "const add = (a, b) => a + b;", starter: "const add = () => ;" }
      ],
      altQuestions: [
        { type: "mcq", q: "Scope عام:", o: ["في كل مكان", "داخل الدالة", "ملف", "لا"], a: 0 },
        { type: "mcq", q: "Scope محلي:", o: ["داخل الدالة", "عام", "لا", "كل"], a: 0 },
        { type: "mcq", q: "سهم:", o: ["=>", "->", "<-", "="], a: 0 },
        { type: "mcq", q: "بدون return:", o: ["undefined", "null", "0", "لا"], a: 0 },
        { type: "mcq", q: "callback:", o: ["دالة كمعامل", "متغير", "كائن", "لا"], a: 0 },
        { type: "code", lang: "js", q: "اكتب دالة ترجع نص", keywords: ["function", "return"], hint: "function f() { return \"نص\"; }", starter: "function f() { return \"\"; }" },
        { type: "code", lang: "js", q: "اكتب arrow function", keywords: ["=>"], hint: "const f = () => 5;", starter: "const f = () => ;" }
      ]
    },
    {
      title: "المصفوفات Arrays",
      explanation: `<h3>المصفوفة</h3><p>قائمة مرتبة من القيم. index يبدأ من 0.</p><h3>push / pop</h3><p>إضافة/إزالة من النهاية.</p><h3>unshift / shift</h3><p>إضافة/إزالة من البداية.</p><h3>map</h3><p><strong>بيعمل إيه:</strong> ينفذ دالة على كل عنصر ويرجّع <strong>مصفوفة جديدة</strong>.</p><h3>filter</h3><p><strong>بيعمل إيه:</strong> يرجّع مصفوفة جديدة بالعناصر اللي الشرط عليها true.</p><h3>reduce</h3><p><strong>بيعمل إيه:</strong> يجمع العناصر في قيمة واحدة.</p><h3>slice vs splice</h3><ul><li><code>slice</code>: قطعة (بدون تعديل).</li><li><code>splice</code>: تعديل (بيعدل الأصل).</li></ul><div class="tip">💡 map/filter/reduce يرجّعوا جديد بدون تعديل الأصل</div>`,
      questions: [
        { type: "mcq", q: "الوصول لأول عنصر:", o: ["arr[0]", "arr(0)", "arr.0", "لا"], a: 0 },
        { type: "mcq", q: "الطول:", o: ["length", "size", "count", "لا"], a: 0 },
        { type: "mcq", q: "إضافة نهاية:", o: ["push", "pop", "add", "لا"], a: 0 },
        { type: "mcq", q: "map:", o: ["تحويل كل عنصر", "فلترة", "إيجاد", "لا"], a: 0 },
        { type: "mcq", q: "filter:", o: ["فلترة", "تحويل", "إيجاد", "لا"], a: 0 },
        { type: "code", lang: "js", q: "اكتب مصفوفة const arr = [1,2,3]", keywords: ["const", "arr", "[1,2,3]"], hint: "const arr = [1, 2, 3];", starter: "const arr = [];" },
        { type: "code", lang: "js", q: "اكتب arr.push لإضافة عنصر", keywords: ["arr", "push"], hint: "arr.push(4);", starter: "arr.push();" }
      ],
      altQuestions: [
        { type: "mcq", q: "pop:", o: ["إزالة نهاية", "إضافة", "بداية", "لا"], a: 0 },
        { type: "mcq", q: "unshift:", o: ["إضافة بداية", "نهاية", "حذف", "لا"], a: 0 },
        { type: "mcq", q: "shift:", o: ["إزالة بداية", "إضافة", "نهاية", "لا"], a: 0 },
        { type: "mcq", q: "reduce:", o: ["تجميع", "فلترة", "تحويل", "لا"], a: 0 },
        { type: "mcq", q: "slice:", o: ["قطعة بدون تعديل", "تعديل", "حذف", "لا"], a: 0 },
        { type: "code", lang: "js", q: "اكتب arr.map", keywords: ["map"], hint: "arr.map(x => x * 2);", starter: "arr.map(x => );" },
        { type: "code", lang: "js", q: "اكتب مصفوفة فارغة", keywords: ["let", "=[]"], hint: "let arr = [];", starter: "let arr = [];" }
      ]
    },
    {
      title: "الكائنات Objects",
      explanation: `<h3>الكائن</h3><p>مجموعة خصائص (key: value) بتوصف شيء واحد.</p><h3>الوصول</h3><ul><li><code>obj.key</code> (نقطة).</li><li><code>obj["key"]</code> (قوس).</li></ul><h3>التعديل والحذف</h3><p><code>obj.age = 26;</code> / <code>delete obj.age;</code></p><h3>this</h3><p>داخل method يشير للكائن الحالي.</p><h3>Object.keys/values/entries</h3><p>استخراج المفاتيح/القيم/الأزواج.</p><h3>Destructuring</h3><p><code>const { name, age } = user;</code></p><h3>Spread</h3><p><code>{ ...user, age: 26 }</code> — نسخة أو دمج.</p><div class="tip">💡 destructuring + spread = كود أنضف بكتير</div>`,
      questions: [
        { type: "mcq", q: "الوصول:", o: ["obj.key", "obj(key)", "obj->key", "لا"], a: 0 },
        { type: "mcq", q: "الوصول بقوس:", o: ["obj[\"key\"]", "obj(key)", "obj->key", "لا"], a: 0 },
        { type: "mcq", q: "حذف خاصية:", o: ["delete", "remove", "obj.delete", "لا"], a: 0 },
        { type: "mcq", q: "المفاتيح:", o: ["Object.keys", "Object.values", "entries", "لا"], a: 0 },
        { type: "mcq", q: "this:", o: ["الكائن الحالي", "عام", "لا", "undefined"], a: 0 },
        { type: "code", lang: "js", q: "اكتب كائن const user فيه name", keywords: ["const", "user", "{", "name"], hint: "const user = { name: \"أحمد\" };", starter: "const user = { name: \"\" };" },
        { type: "code", lang: "js", q: "اكتب Object.keys", keywords: ["Object.keys"], hint: "Object.keys(user);", starter: "Object.keys();" }
      ],
      altQuestions: [
        { type: "mcq", q: "values:", o: ["Object.values", "keys", "entries", "لا"], a: 0 },
        { type: "mcq", q: "destructuring:", o: ["const {a}=obj", "const a=obj", "obj[]", "لا"], a: 0 },
        { type: "mcq", q: "نسخة:", o: ["{...obj}", "obj.copy", "clone()", "لا"], a: 0 },
        { type: "mcq", q: "freeze:", o: ["منع كل تعديل", "منع الإضافة فقط", "يسمح بالكل", "لا"], a: 0 },
        { type: "mcq", q: "optional chaining:", o: ["?.", "??", "!!", "لا"], a: 0 },
        { type: "code", lang: "js", q: "اكتب كائن فيه name و age", keywords: ["{", "name", "age"], hint: "const u = { name: \"a\", age: 20 };", starter: "const u = { name: \"\", age: 0 };" },
        { type: "code", lang: "js", q: "اكتب user.name", keywords: ["user.name"], hint: "user.name;", starter: "user.name;" }
      ]
    },
    {
      title: "DOM Manipulation",
      explanation: `<h3>إيه هو DOM؟</h3><p>شجرة العناصر اللي المتصفح بيبنيها من HTML. JS تقدر تقرأها، تعدلها، تضيف، تحذف.</p><h3>الوصول</h3><ul><li><code>getElementById</code>: بالـ id.</li><li><code>querySelector</code>: بـ CSS selector (أول عنصر).</li><li><code>querySelectorAll</code>: كل العناصر.</li></ul><h3>تعديل المحتوى</h3><ul><li><code>textContent</code>: نص فقط (آمن).</li><li><code>innerHTML</code>: HTML (خطر لو من المستخدم).</li></ul><h3>classList</h3><p><code>add</code> / <code>remove</code> / <code>toggle</code> / <code>contains</code>.</p><h3>الإنشاء</h3><p><code>document.createElement("p")</code> + <code>appendChild</code>.</p><h3>الأحداث</h3><p><code>addEventListener("click", fn)</code> — يربط دالة بحدث.</p><div class="tip">💡 querySelector أكثر مرونة — استخدمه دايماً</div>`,
      questions: [
        { type: "mcq", q: "بالـ selector:", o: ["querySelector", "select", "get", "لا"], a: 0 },
        { type: "mcq", q: "كل العناصر:", o: ["querySelectorAll", "querySelector", "all", "لا"], a: 0 },
        { type: "mcq", q: "نص فقط (آمن):", o: ["textContent", "innerHTML", "innerText", "لا"], a: 0 },
        { type: "mcq", q: "إضافة class:", o: ["classList.add", "remove", "toggle", "لا"], a: 0 },
        { type: "mcq", q: "إنشاء عنصر:", o: ["createElement", "new", "element", "لا"], a: 0 },
        { type: "code", lang: "js", q: "اكتب querySelector لاختيار h1", keywords: ["querySelector"], hint: "document.querySelector(\"h1\");", starter: "document.querySelector();" },
        { type: "code", lang: "js", q: "اكتب addEventListener لـ click", keywords: ["addEventListener", "click"], hint: "el.addEventListener(\"click\", fn);", starter: "el.addEventListener(\"click\", () => { });" }
      ],
      altQuestions: [
        { type: "mcq", q: "إزالة class:", o: ["classList.remove", "add", "toggle", "لا"], a: 0 },
        { type: "mcq", q: "إضافة عنصر:", o: ["appendChild", "addChild", "push", "لا"], a: 0 },
        { type: "mcq", q: "HTML:", o: ["innerHTML", "textContent", "innerText", "لا"], a: 0 },
        { type: "mcq", q: "toggle:", o: ["يضيف/يشيل", "يضيف فقط", "يشيل فقط", "لا"], a: 0 },
        { type: "mcq", q: "getElementById:", o: ["بالـ id", "بالـ class", "بالـ tag", "لا"], a: 0 },
        { type: "code", lang: "js", q: "اكتب getElementById", keywords: ["getElementById"], hint: "document.getElementById(\"app\");", starter: "document.getElementById();" },
        { type: "code", lang: "js", q: "اكتب classList.add", keywords: ["classList.add"], hint: "el.classList.add(\"active\");", starter: "el.classList.add();" }
      ]
    },
    {
      title: "ES6+ الحديثة",
      explanation: `<h3>let / const</h3><p>بديل var — block scope.</p><h3>Template Literals</h3><p>نصوص تدعم متغيرات بـ <code>\${}</code> وأسطر متعددة.</p><h3>Destructuring</h3><p>استخراج في متغيرات: <code>const { name } = user;</code></p><h3>Spread / Rest</h3><p><code>...</code> — نسخ/دمج (spread) أو جمع (rest).</p><h3>Modules</h3><p><code>import</code> / <code>export</code> — تقسيم الكود لملفات.</p><h3>Optional Chaining <code>?.</code></h3><p>وصول آمن: <code>user?.address?.city</code>.</p><h3>Nullish Coalescing <code>??</code></h3><p>يرجع البديل فقط لو <code>null</code> أو <code>undefined</code>.</p><div class="tip">💡 ?. و ?? بيوفروا كود كتير للتحقق من null</div>`,
      questions: [
        { type: "mcq", q: "Template:", o: ["\`نص \${var}\`", "\"نص\"", "'نص'", "لا"], a: 0 },
        { type: "mcq", q: "Spread:", o: ["...", "..", "*", "لا"], a: 0 },
        { type: "mcq", q: "rest:", o: ["...", "..", "*", "لا"], a: 0 },
        { type: "mcq", q: "export:", o: ["تصدير", "استيراد", "حذف", "لا"], a: 0 },
        { type: "mcq", q: "optional:", o: ["?.", "??", "!!", "لا"], a: 0 },
        { type: "code", lang: "js", q: "اكتب spread لمصفوفة", keywords: ["..."], hint: "const copy = [...arr];", starter: "const copy = [...arr];" },
        { type: "code", lang: "js", q: "اكتب template literal", keywords: ["\`", "\${"], hint: "\`أهلاً \${name}\`", starter: "\`أهلاً \${name}\`" }
      ],
      altQuestions: [
        { type: "mcq", q: "import:", o: ["استيراد", "تصدير", "حذف", "لا"], a: 0 },
        { type: "mcq", q: "nullish:", o: ["??", "?.", "||", "لا"], a: 0 },
        { type: "mcq", q: "arrow:", o: ["=>", "->", "<-", "لا"], a: 0 },
        { type: "mcq", q: "destruct array:", o: ["[a,b]=", "{a}=", "a=", "لا"], a: 0 },
        { type: "mcq", q: "let scope:", o: ["block", "function", "global", "لا"], a: 0 },
        { type: "code", lang: "js", q: "اكتب destructuring لكائن", keywords: ["const", "{", "}"], hint: "const { name } = user;", starter: "const { name } = user;" },
        { type: "code", lang: "js", q: "اكتب optional chaining", keywords: ["?."], hint: "user?.name;", starter: "user?.name;" }
      ]
    },
    {
      title: "Promises و async/await",
      explanation: `<h3>ليه Async؟</h3><p>العمليات البطيئة (fetch، setTimeout) بتشتغل <strong>غير متزامن</strong> عشان ما توقفش الصفحة.</p><h3>Promise</h3><p>عملية async — ممكن تنجح أو تفشل.</p><ul><li><strong>pending</strong>: انتظار.</li><li><strong>fulfilled</strong>: نجح.</li><li><strong>rejected</strong>: فشل.</li></ul><h3>.then / .catch / .finally</h3><p>للنجاح / للفشل / دايماً.</p><h3>async / await</h3><p>يجعل الكود الـ async يبدو متزامن — أسهل في القراية.</p><h3>Promise.all</h3><p>ينتظر كل الـ promises بالتوازي.</p><div class="tip">💡 async/await أسهل قراية — استخدمه بدل .then المتداخلة</div>`,
      questions: [
        { type: "mcq", q: "Promise حالات:", o: ["3", "2", "4", "1"], a: 0 },
        { type: "mcq", q: "pending:", o: ["انتظار", "نجح", "فشل", "لا"], a: 0 },
        { type: "mcq", q: "fulfilled:", o: ["نجح", "فشل", "انتظار", "لا"], a: 0 },
        { type: "mcq", q: ".then:", o: ["نجاح", "فشل", "انتظار", "لا"], a: 0 },
        { type: "mcq", q: "await:", o: ["انتظار Promise", "تجاهل", "لا", "حذف"], a: 0 },
        { type: "code", lang: "js", q: "اكتب async function", keywords: ["async", "function"], hint: "async function f() { }", starter: "async function f() { }" },
        { type: "code", lang: "js", q: "اكتب await fetch", keywords: ["await", "fetch"], hint: "await fetch(url);", starter: "await fetch();" }
      ],
      altQuestions: [
        { type: "mcq", q: ".catch:", o: ["فشل", "نجاح", "انتظار", "لا"], a: 0 },
        { type: "mcq", q: ".finally:", o: ["دائماً", "نجاح", "فشل", "لا"], a: 0 },
        { type: "mcq", q: "async:", o: ["غير متزامنة", "متزامنة", "لا", "حذف"], a: 0 },
        { type: "mcq", q: "Promise.all:", o: ["ينتظر الكل", "بعض", "لا", "حذف"], a: 0 },
        { type: "mcq", q: "rejected:", o: ["فشل", "نجح", "انتظار", "لا"], a: 0 },
        { type: "code", lang: "js", q: "اكتب new Promise", keywords: ["new Promise"], hint: "new Promise((r) => {});", starter: "new Promise((r) => {});" },
        { type: "code", lang: "js", q: "اكتب .then", keywords: ["then"], hint: "p.then(r => {});", starter: "p.then(r => {});" }
      ]
    }
  ]
};
          