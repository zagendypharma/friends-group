# Friends Group — موقع بلح وتمور الواحات البحرية

موقع ثابت (Static) بالعربي واتجاه RTL لعرض منتجات **Friends Group**: بلح فاكيوم مختار بعناية من قلب الواحات البحرية، إدارة م/ سامي فايز وم/ مصطفى محمود.

المنتجات الأربعة، وكل عبوة 500 جم بتعبئة فاكيوم:

1. بلح سادة
2. بلح محشي باللوز
3. بلح محشي بالسوداني وزيت الزيتون
4. بلح محشي بزيت الزيتون

للطلب والاستفسار: 01062221147 — 01204767483

## بنية المشروع

```
friends-group/
├── firebase.json          إعدادات Firebase Hosting (المجلد العام public)
├── README.md
└── public/
    ├── index.html         الصفحة الرئيسية
    ├── 404.html           صفحة «غير موجودة» بالعربي
    ├── robots.txt
    ├── sitemap.xml
    └── assets/
        ├── css/style.css
        ├── js/main.js
        └── products/      صور المنتجات (jpg + webp، كل ملف أقل من 200KB)
            ├── sada.jpg / sada.webp
            ├── almond.jpg / almond.webp
            ├── peanut-olive.jpg / peanut-olive.webp
            └── olive.jpg / olive.webp
```

لا يوجد أي إطار عمل (Framework) ولا خطوة بناء (Build): HTML وCSS وملف JavaScript صغير واحد فقط، والخط Cairo من Google Fonts.

## المعاينة محليًا

من داخل مجلد `public/`:

```bash
cd public
python3 -m http.server 8000
```

ثم افتح في المتصفح: http://localhost:8000

## النشر على Firebase Hosting

الموقع مجهّز للاستضافة على خطة Spark المجانية، من غير تفعيل أي فوترة.

> ملحوظة: حقل `site` غير موجود في `firebase.json` عن قصد، لأن اسم موقع Firebase يُحدَّد وقت إنشاء المشروع. أضفه قبل النشر لو لزم، مثلًا: `"site": "friends"`.

```bash
firebase login
firebase deploy --only hosting
```

## تحسين الظهور في بحث Google (SEO)

- عنوان ووصف بالعربي يذكران المنتجات الأربعة والواحات البحرية ورقم الطلب.
- وسوم Open Graph وبطاقة Twitter للمشاركة.
- بيانات منظمة JSON-LD (منظمة + قائمة المنتجات الأربعة بأوزانها) من غير أسعار أو تقييمات.
- `robots.txt` و`sitemap.xml` في مجلد `public/`.

الرابط الأساسي المستخدم حاليًا هو `https://fgdates.web.app/`، ويظهر في: رأس `public/index.html` (canonical وOpen Graph وTwitter وJSON-LD)، و`public/robots.txt`، و`public/sitemap.xml`. لو تغيّر اسم موقع Firebase، عدّل الرابط في هذه الأماكن الثلاثة فقط.

## زر «اطلب دلوقتي» العائم (تجريبي)

فيه زر عائم تجريبي أسفل الشاشة بيفتح رابط واتساب فقط، وبيظهر بعد التمرير قليلًا. لو عمل أي مشكلة على الموبايل، حذفه سهل:

1. احذف عنصر `.float-order` من `public/index.html`.
2. احذف قسم `.float-order` من `public/assets/css/style.css`.
3. احذف `public/assets/js/main.js` ووسم `<script>` الخاص به في `index.html`.

كل جزء من الثلاثة معلَّم بتعليق «تجريبي (Experimental)».

## ملحوظات على المحتوى

- لا توجد أسعار أو عناوين أو شروط توصيل أو شهادات أو ادعاءات صحية في الموقع، لأنها لم تُسلَّم بعد.
- رابط «صفحة فيسبوك» في التذييل مؤقت (`href="#"`) لحين إنشاء الصفحة وإضافة رابطها الحقيقي.
- الصور هي صور الملصقات والعبوة المسلَّمة من صاحب المشروع فقط، صُغّرت من غير قصّ أي نص من الملصق.
