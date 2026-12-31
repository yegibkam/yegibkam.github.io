// يجيب كام؟ - اللغة (عربي / English)
// الموقع مكتوب بالعربي. لو الزائر اختار English:
//  - النصوص الثابتة بتتترجم من القاموس D (نفس النص العربي بالظبط → الإنجليزي)
//  - النصوص اللي فيها أرقام متغيرة مكتوبة في الكود نفسه بـ L('عربي', 'English')
//  - أي حاجة جوه [data-raw] (كلام كتبه المستخدم زي عنوان الإعلان) مبتتترجمش
//  - الصفحات الطويلة (الشروط والخصوصية) فيها نسختين: [data-lang="ar"] و [data-lang="en"]
(function () {
  let lang = '';
  try { lang = localStorage.getItem('yk_lang') || ''; } catch {}
  const qp = new URLSearchParams(location.search).get('lang');
  if (qp === 'en' || qp === 'ar') { lang = qp; try { localStorage.setItem('yk_lang', qp); } catch {} }
  if (lang !== 'en') lang = 'ar';
  try { document.cookie = 'yk_lang=' + lang + ';path=/;max-age=31536000;SameSite=Lax'; } catch {}
  const en = lang === 'en';
  window.YK_LANG = lang;
  window.L = (ar, e) => (en ? e : ar);
  const html = document.documentElement;
  html.lang = lang; html.dir = en ? 'ltr' : 'rtl';
  const st = document.createElement('style');
  st.textContent = `html[lang=en] [data-lang=ar],html[lang=ar] [data-lang=en]{display:none!important}
.yk-lang{border:1px solid rgba(255,255,255,.35);background:transparent;color:#fff;border-radius:99px;padding:4px 12px;font:600 13px Cairo,system-ui,sans-serif;cursor:pointer;white-space:nowrap}
.yk-lang.in-corner{position:absolute;top:10px;inset-inline-end:12px;z-index:5}
header:has(>.yk-lang.in-corner){padding-top:max(52px,1em)!important}`;
  document.head.append(st);

  const D = {
    // ---- عام ----
    'يجيب كام؟': 'Yegib Kam?', '© يجيب كام؟ ·': '© Yegib Kam? ·', 'التطبيق': 'App', 'معروض للبيع': 'For sale', 'الشحن': 'Top up',
    'الشروط': 'Terms', 'الاسترجاع': 'Refunds', 'الخصوصية': 'Privacy', 'جنيه': 'EGP', 'ج': 'EGP', 'جديد': 'New', 'مستعمل': 'Used',
    'دخول': 'Sign in', 'خروج': 'Sign out', 'انسخ': 'Copy', 'اتنسخ ✓': 'Copied ✓', 'واتساب': 'WhatsApp', 'فيسبوك': 'Facebook', 'اختار': 'Choose',
    'دخول تجريبي': 'Test sign-in', 'dev: اسم حساب تجريبي': 'dev: test account name',
    'افتح في Chrome': 'Open in Chrome',
    'تسجيل الدخول بجوجل مش بيشتغل جوه فيسبوك أو تيك توك. افتح الصفحة في Chrome:': 'Google sign-in doesn’t work inside Facebook or TikTok. Open this page in Chrome:',
    'مقدرتش أحمّل زرار جوجل، اتأكد من النت واعمل تحديث للصفحة.': 'Couldn’t load the Google button. Check your connection and refresh the page.',
    // ---- الرئيسية ----
    'يجيب كام؟ - صوّر أي حاجة واعرف سعرها': 'Yegib Kam? - Snap anything and know its price',
    'صوّر أي حاجة بالموبايل، والذكاء الاصطناعي يقولك هي إيه، وسعرها التقريبي في السوق المصري، وفين تبيعها. ولو نبات عيان، يقولك ماله.': 'Snap anything with your phone and AI tells you what it is, its approximate price in the Egyptian market, and where to sell it. If it’s a sick plant, it tells you what’s wrong.',
    'جرّبه دلوقتي ببلاش 📸': 'Try it free now 📸', '🛍️ اتفرّج على المعروض للبيع': '🛍️ Browse items for sale',
    '3 تحليلات مجانية · ادخل بحساب جوجل في ثانية ·': '3 free analyses · sign in with Google in a second ·',
    'عرّفني لما ينزل على Google Play': 'Tell me when it’s on Google Play', 'زائر للموقع': 'site visitors', 'مشترك في التطبيق': 'app sign-ups',
    'إزاي بيشتغل': 'How it works', '١. صوّر': '1. Snap', 'موبايل قديم، عفش، أنتيكة، أو أي حاجة عايز تعرف سعرها.': 'An old phone, furniture, an antique, or anything you want to price.',
    '٢. اعرف سعرها': '2. Know its price', 'سعر تقريبي بالجنيه حسب السوق المصري ودرجة التأكد.': 'An approximate price in EGP based on the Egyptian market, with a confidence score.',
    '٣. بيعها': '3. Sell it', 'اعرضها للبيع ببلاش، جديدة أو مستعملة (وده بيبان بوضوح على الإعلان)، وخد لينك تنشره على فيسبوك وواتساب.': 'List it for free, new or used (clearly shown on the listing), and get a link to share on Facebook and WhatsApp.',
    'شوف المعروض': 'See listings', 'أحدث المعروض للبيع': 'Latest items for sale', 'شوف الكل ←': 'See all →', 'دوّر': 'Search',
    'أول ما التطبيق ينزل هنبعتلك رسالة على الواتساب، ومعاها تحليلات مجانية.': 'As soon as the app launches we’ll message you on WhatsApp, with free analyses.',
    'جاري التحميل…': 'Loading…', 'الفورم مش ظاهر؟': 'Form not showing?', 'افتحه من هنا': 'Open it here',
    'بتدوّر على حاجة معينة؟ اكتبها هنا': 'Looking for something? Type it here', 'بحث في المعروض': 'Search listings', 'قايمة الانتظار': 'Waitlist',
    // ---- التطبيق ----
    'يجيب كام؟ - صوّر واعرف السعر': 'Yegib Kam? - Snap and know the price', '🛍️ المعروض': '🛍️ For sale',
    'صوّر أي حاجة، وأنا أقولك هي إيه، وتتباع بكام في مصر، وفين تبيعها.': 'Snap anything and I’ll tell you what it is, how much it sells for in Egypt, and where to sell it.',
    'ادخل بحساب جوجل وخد 3 تحليلات مجانية 🎁': 'Sign in with Google and get 3 free analyses 🎁',
    'من غير كلمة سر ولا تسجيل، ورصيدك بيفضل محفوظ لو غيّرت موبايلك.': 'No password, no sign-up form, and your balance stays safe if you change phones.',
    'اضغط وصوّر': 'Tap to snap', 'أو اختار صورة من الموبايل': 'or pick a photo from your phone', 'التقط الصورة': 'Take photo',
    '💡 للتقدير الأدق: صوّر في نور النهار، على خلفية سادة، والحاجة كلها باينة.': '💡 For a better estimate: shoot in daylight, on a plain background, with the whole item visible.',
    '🔍 بحث في الأسعار': '🔍 Price search', 'أدق، بيدور على أسعار النهارده · نقطتين (5 جنيه)': 'More accurate, checks today’s prices · 2 points (5 EGP)',
    '⚡ تقدير سريع': '⚡ Quick estimate', 'أسرع وأرخص · نقطة واحدة (2.5 جنيه)': 'Faster and cheaper · 1 point (2.5 EGP)',
    'الحاجة دي حالتها إيه؟': 'What condition is it in?', 'مش متأكد': 'Not sure', 'مستعملة': 'Used', 'جديدة (متبرشمة أو في علبتها)': 'New (sealed or in its box)',
    'حلّل الصورة': 'Analyze photo', 'تواصل معانا': 'Contact us', '💰 اعرف سعرها': '💰 Price it', '🌱 شخّص نباتك': '🌱 Diagnose a plant', '🌱 نباتك عيان؟ شخّصه': '🌱 Sick plant? Diagnose it', 'من المعرض': 'From gallery', 'حالة النبات': 'Plant health',
    'ده اقتراح مبدئي من صورة، وممكن يغلط. راجع مهندس زراعي قبل ما ترش أي مبيد، والتزم بالجرعة المكتوبة على العبوة.': 'This is an initial suggestion from a photo and may be wrong. Check with an agricultural engineer before spraying any pesticide, and follow the dose on the label.',
    'فين تبيعها': 'Where to sell', 'إعلان جاهز': 'Ready-made ad', 'انسخ الإعلان': 'Copy ad', 'نصايح تزوّد السعر': 'Tips to raise the price', 'مصادر الأسعار': 'Price sources',
    'الأسعار تقديرية من الذكاء الاصطناعي، والسعر الحقيقي بيتحدد بالحالة والتفاوض.': 'Prices are AI estimates; the real price depends on condition and negotiation.',
    'اعرضها للبيع 🏷️': 'List it for sale 🏷️', 'اعمل إعلان في دقيقة، وخد لينك تنشره على فيسبوك وواتساب. أول 3 إعلانات ببلاش لو نشرتها خلال 15 يوم من فتح حسابك، والإعلان المجاني بيفضل 30 يوم. بعد كده الإعلان بـ 4 نقط (10 جنيه) وبيفضل 30 يوم برضه.': 'Create a listing in a minute and get a link to share on Facebook and WhatsApp. Your first 3 listings are free if you post them within 15 days of opening your account, and a free listing stays up for 30 days. After that a listing costs 4 points (10 EGP) and also stays up for 30 days.',
    '📋 إعلانك يتباع أسرع لو…': '📋 Your listing sells faster if…', 'الصورة واضحة:': 'Clear photo:',
    'نور النهار، خلفية سادة، والحاجة كلها في الصورة. لو الصورة مش حلوة، صوّر تاني قبل ما تنشر.': 'Daylight, plain background, and the whole item in the frame. If the photo isn’t good, retake it before posting.',
    'الحاجة نضيفة:': 'It’s clean:', 'امسحها ونضّفها قبل التصوير، المشتري بيحكم من أول نظرة.': 'Wipe and clean it before shooting; buyers judge at first glance.',
    'البيانات دقيقة:': 'Accurate details:', 'الماركة والموديل بالظبط، ومدة الاستعمال، وإيه اللي معاها (العلبة، الشاحن، الفاتورة).': 'Exact brand and model, how long it’s been used, and what comes with it (box, charger, receipt).',
    'المقاسات:': 'Sizes:', 'الطول والعرض والارتفاع للعفش، والمقاس للهدوم والأحذية، والمساحة للموبايلات والأجهزة.': 'Dimensions for furniture, size for clothes and shoes, storage for phones and devices.',
    'العيوب بصراحة:': 'Honest about flaws:', 'أي خدش أو كسر اكتبه. الصراحة بتبني ثقة، والمشتري هيشوفه كده كده.': 'Mention any scratch or damage. Honesty builds trust, and the buyer will see it anyway.',
    'السعر معقول:': 'Fair price:', 'قريب من تقدير «يجيب كام؟». السعر العالي قوي بيخلّي الإعلان يقعد.': 'Close to the Yegib Kam? estimate. A very high price keeps a listing from selling.',
    'اسم الحاجة (الماركة والموديل)': 'Item name (brand and model)', 'الحاجة دي جديدة ولا مستعملة؟': 'Is it new or used?',
    'جديدة (متبرشمة أو في علبتها ومتستعملتش)': 'New (sealed or in its box, never used)',
    'هيتكتب بوضوح على إعلانك. لو كتبت جديد وهي مستعملة الإعلان بيتشال.': 'This is shown clearly on your listing. Listings marked new that are actually used get removed.',
    'السعر اللي عايزه (جنيه)': 'Your asking price (EGP)', 'القسم': 'Category', 'المحافظة': 'Governorate', 'رقم واتساب': 'WhatsApp number',
    'المقاسات (لو ليها مقاس)': 'Size (if it has one)', 'الحالة والتفاصيل': 'Condition and details',
    'موافق إن الصورة ورقم الواتساب يظهروا لأي حد يفتح الإعلان، وإن الحاجة دي ملكي ومسموح بيعها.': 'I agree that the photo and WhatsApp number are shown to anyone who opens the listing, and that this item is mine and legal to sell.',
    'انشر الإعلان': 'Post listing',
    'الحاجة دي مينفعش تتعرض للبيع على «يجيب كام؟». ممنوع التبغ والسجاير الإلكترونية والشيشة، والأسلحة، والأدوية، وأي حاجة ممنوع بيعها قانونًا.': 'This item can’t be listed on Yegib Kam?. Tobacco, e-cigarettes, shisha, weapons, medicines, and anything illegal to sell are not allowed.',
    'الإعلان اتنشر ✅': 'Listing posted ✅', 'انشر اللينك ده في جروبات البيع:': 'Share this link in selling groups:', 'انسخ اللينك': 'Copy link',
    'إعلاناتي': 'My listings', 'شوف كل المعروض للبيع ←': 'See all listings →', 'رصيدك': 'Your balance', 'اشحن رصيد': 'Top up',
    'ادعي صحابك وخد تحليلات مجانية': 'Invite friends, get free analyses', 'كل صاحبين يجرّبوا التطبيق = تحليل مجاني زيادة ليك (لحد تحليلين).': 'Every 2 friends who try the app = 1 extra free analysis for you (up to 2).',
    'ابعت اللينك': 'Send link', 'افتح الكاميرا': 'Open camera', 'نوع التحليل': 'Analysis type', 'حالة الحاجة قبل التحليل': 'Item condition before analysis',
    'تفاصيل تساعد (اختياري): استعمال سنة، فيه خدش، اللون...': 'Helpful details (optional): used for a year, has a scratch, color...',
    'اختار صورة من المعرض': 'Pick a photo from gallery', 'حالة الحاجة': 'Item condition', 'مثلاً: 180×90×75 سم · مقاس 42 · 256 جيجا': 'e.g. 180×90×75 cm · size 42 · 256 GB',
    'مثلاً: مستعمل سنة، فيه خدش صغير، معاه العلبة والشاحن · أو: جديد بالضمان': 'e.g. used for a year, small scratch, with box and charger · or: new with warranty',
    'لينك الإعلان': 'Listing link', 'لينك الدعوة': 'Invite link', 'أول تحليل ليك مجاني وبالبحث على النت 🎁': 'Your first analysis is free and includes a web price search 🎁',
    'البحث محتاج رصيد. اختار "تقدير سريع" ويبقى مجاني.': 'Price search needs credit. Choose "Quick estimate" and it’s free.',
    'البحث محتاج رصيد، والتقدير السريع المجاني الجاي بكرة.': 'Price search needs credit, and your next free quick estimate is tomorrow.',
    'محتاج تشحن رصيد عشان تكمّل.': 'You need to top up to continue.', 'التحليل المجاني الجاي بكرة، أو اشحن رصيد.': 'Your next free analysis is tomorrow, or top up.',
    '⚠️ قرّب يخلص': '⚠️ Running low', 'الصورة اللي هتتحلل': 'Photo to analyze', 'مقدرتش أفتح الصورة، جرّب صورة تانية.': 'Couldn’t open the photo, try another one.',
    'الكاميرا مش متاحة هنا. استخدم "من المعرض".': 'Camera isn’t available here. Use "From gallery".',
    'مقدرتش أفتح الكاميرا. اسمح للموقع يستخدم الكاميرا من إعدادات المتصفح، أو استخدم "من المعرض".': 'Couldn’t open the camera. Allow camera access in your browser settings, or use "From gallery".',
    'غير معروف': 'Unknown', 'مقدرتش أحدد سعر': 'Couldn’t determine a price', 'مش للبيع': 'Not for sale',
    'بحلل وبدور على الأسعار... (لحد دقيقة)': 'Analyzing and searching prices... (up to a minute)', 'بحلل...': 'Analyzing...',
    'اسم واضح بالماركة والموديل': 'a clear name with brand and model', 'التفاصيل والضمان': 'details and warranty', 'الحالة ومدة الاستعمال': 'condition and how long it’s been used',
    'سعر أقرب للتقدير': 'a price closer to the estimate', '👍 إعلانك كامل': '👍 Your listing is complete', 'اختار المحافظة.': 'Choose a governorate.', 'بننشر...': 'Posting...',
    '⭐ مميز لحد': '⭐ Featured until', 'اتباع / شيله': 'Sold / remove', 'تشيل الإعلان ده؟': 'Remove this listing?',
    'إلغاء الحجز (النقط ترجعلك)': 'Cancel booking (points refunded)', 'تلغي حجز التمييز؟ النقط هترجع لرصيدك كاملة.': 'Cancel the feature booking? Your points will be fully refunded.',
    'تمييز': 'Feature', '⬆️ رجّعه فوق': '⬆️ Bump to top', 'رفع': 'Bump', '⏳ مدّه 30 يوم': '⏳ Extend 30 days', 'تمديد': 'Extend',
    // ---- السوق ----
    'معروض للبيع - يجيب كام؟': 'For sale - Yegib Kam?', 'اعرض حاجتك 📸': 'List your item 📸',
    'حاجات جديدة ومستعملة. كل إعلان مكتوب عليه بوضوح هو جديد ولا مستعمل، ومعاه تقدير «يجيب كام؟» لسعره في السوق، عشان تعرف السعر عادل ولا لأ.': 'New and used items. Every listing clearly says whether it’s new or used, with a Yegib Kam? market price estimate so you know if the price is fair.',
    'كل المحافظات': 'All governorates', 'جديد ومستعمل': 'New and used', 'جديد بس': 'New only', 'مستعمل بس': 'Used only',
    'الأحدث': 'Newest', 'الأرخص': 'Cheapest', 'الأغلى': 'Most expensive', '⭐ إعلانات مميزة': '⭐ Featured listings', 'أحدث الإعلانات': 'Latest listings',
    'مفيش إعلانات هنا لسه': 'No listings here yet', 'كن أول واحد يعرض حاجة: صوّرها، اعرف تجيب كام، واعمل إعلان ببلاش.': 'Be the first to list something: snap it, find out its price, and post a free listing.',
    'صوّر واعرض حاجتك 📸': 'Snap and list your item 📸', 'اعرض أكتر': 'Show more',
    'قابل البايع في مكان عام وشوف الحاجة قبل ما تدفع، وما تحوّلش فلوس مقدّم. «يجيب كام؟» مش طرف في البيعة.': 'Meet the seller in a public place and check the item before paying. Never send money in advance. Yegib Kam? is not a party to the sale.',
    'بتدوّر على إيه؟ مثلاً: تلاجة، آيفون 13، كنبة': 'What are you looking for? e.g. fridge, iPhone 13, sofa', 'بحث': 'Search', 'الأقسام': 'Categories', 'الحالة': 'Condition',
    'السعر من (جنيه)': 'Min price (EGP)', 'السعر من': 'Min price', 'لحد (جنيه)': 'Max (EGP)', 'السعر لحد': 'Max price', 'الترتيب': 'Sort',
    '⭐ مميز': '⭐ Featured', '⭐ إعلان مميز': '⭐ Featured listing', 'تقدير:': 'Estimate:', 'الكل': 'All', 'مفيش إعلانات بالمواصفات دي لسه': 'No listings match these filters yet',
    // ---- الشحن ----
    'اشحن رصيد - يجيب كام؟': 'Top up - Yegib Kam?', 'ادفع بـ InstaPay أو فودافون كاش، والرصيد ينزل أول ما نتأكد من التحويل.': 'Pay with InstaPay or Vodafone Cash; credit is added once we confirm the transfer.', 'ادفع بـ InstaPay، والرصيد ينزل أول ما نتأكد من التحويل.': 'Pay with InstaPay; credit is added once we confirm the transfer.',
    'سجّل دخول الأول': 'Sign in first', 'ادخل بحساب جوجل عشان الرصيد يتحفظ على حسابك.': 'Sign in with Google so the credit is saved to your account.',
    'كود حسابك': 'Your account code', 'هتكتب الكود ده في ملاحظة التحويل عشان نعرف التحويل ده بتاع مين.': 'Write this code in the transfer note so we know whose transfer it is.',
    'داخل بـ': 'Signed in as', '١. اختار الباقة': '1. Choose a pack',
    'النقطة = 2.5 جنيه. التحليل بالبحث على النت = نقطتين (5 جنيه)، والتقدير السريع = نقطة واحدة (2.5 جنيه). عرض إعلان زيادة أو تمديده = نقطتين (5 جنيه).': '1 point = 2.5 EGP. Analysis with web price search = 2 points (5 EGP); quick estimate = 1 point (2.5 EGP). An extra listing or extending one = 2 points (5 EGP).',
    'الرصيد صالح 3 شهور من آخر شحنة، وأي شحنة جديدة بتجدد الرصيد كله 3 شهور.': 'Credit is valid for 3 months from your last top-up, and every new top-up renews your whole balance for 3 months.',
    '٢. اختار طريقة الدفع': '2. Choose payment method', 'فودافون كاش': 'Vodafone Cash', '٣. حوّل واكتب رقم العملية': '3. Transfer and enter the reference',
    'رقم العملية (Reference) أو آخر 4 أرقام من الموبايل اللي حوّلت منه': 'Transaction reference, or the last 4 digits of the phone you sent from',
    'استلمنا طلبك ✅ هنراجع التحويل وننزل الرصيد في أقرب وقت، غالبًا خلال ساعات.': 'Request received ✅ We’ll check the transfer and add your credit soon, usually within hours.',
    'بعت طلب الشحن': 'Send top-up request', 'طلبات الشحن بتاعتك': 'Your top-up requests', 'التاريخ': 'Date', 'الباقة': 'Pack',
    'بيتراجع ⏳': 'Under review ⏳', 'اتشحن ✅': 'Credited ✅', 'مرفوض ❌': 'Rejected ❌', 'طريقة الدفع دي لسه مش متاحة، جرّب التانية.': 'This payment method isn’t available yet, try the other one.',
    'على العنوان:': 'To the address:', 'على الرقم:': 'To the number:', 'اكتب في ملاحظة التحويل كود حسابك:': 'Write your account code in the transfer note:',
    'ارجع هنا واكتب رقم العملية ودوس "بعت طلب الشحن".': 'Come back here, enter the reference and tap "Send top-up request".', 'مفيش رصيد مدفوع دلوقتي.': 'No paid credit right now.',
    // ---- صفحة الإعلان (النسخة التجريبية) ----
    'كلّم البايع على واتساب': 'Message the seller on WhatsApp', 'بلّغ عن الإعلان ده': 'Report this listing', 'عندك حاجة عايز تبيعها؟': 'Got something to sell?',
    'صوّرها واعرف تجيب كام 📸': 'Snap it and see what it’s worth 📸', 'الإعلان ده خلص أو اتشال': 'This listing has ended or was removed',
    'شوف حاجات تانية معروضة، أو صوّر حاجتك واعرف تجيب كام.': 'See other listings, or snap your item and see what it’s worth.', 'شكرًا، هنراجع الإعلان.': 'Thanks, we’ll review this listing.',
    'نسخة تجريبية: الدخول والدفع وهميين، والبيانات متحفظة على جهازك بس.': 'Demo version: sign-in and payments are simulated, and data is stored on your device only.', 'ابدأ من الأول': 'Start over',
    'منتج': 'Product', 'جماد': 'Object', 'نبات': 'Plant', 'أكل': 'Food', 'حيوان': 'Animal', 'تحفة أو أنتيكة': 'Antique', 'أخرى': 'Other',
    'الشروط والأحكام - يجيب كام؟': 'Terms and Conditions - Yegib Kam?', 'سياسة الاسترجاع - يجيب كام؟': 'Refund Policy - Yegib Kam?', 'سياسة الخصوصية - يجيب كام؟': 'Privacy Policy - Yegib Kam?',
    'الرئيسية': 'Home', '← الرجوع للصفحة الرئيسية': '← Back to home',
    'آخر خطوة: رقم موبايلك 📱': 'Last step: your phone number 📱', 'حفظ': 'Save', 'رقم الموبايل': 'Phone number',
    'اكتب الرقم اللي هتحوّل منه لما تشحن رصيد. ده اللي بنتأكد بيه إن الحساب بتاعك، ومش بيظهر لحد.': 'Enter the number you’ll pay from when you top up. We use it to confirm the account is yours, and it’s never shown to anyone.',
    'رقم الموبايل اللي هتحوّل منه': 'The phone number you’ll pay from',
    'اكتب رقم موبايلك الأول (الرقم اللي هتحوّل منه لما تشحن).': 'Enter your phone number first (the one you’ll pay from when topping up).',
    'الرقم ده متسجّل على حساب تاني. لو ده رقمك فعلاً كلّمنا على yegibkam@gmail.com.': 'This number is registered to another account. If it’s really yours, contact us at yegibkam@gmail.com.',
    'رقم الحساب اتسجّل قبل كده. لو عايز تغيّره كلّمنا على yegibkam@gmail.com.': 'Your account number is already set. To change it, contact us at yegibkam@gmail.com.',
    'اكتب أي اسم (بدل حساب جوجل)': 'Type any name (instead of Google)', 'دخول تجريبي (بدل جوجل)': 'Test sign-in (instead of Google)',
    '💬 تواصل على فيسبوك': '💬 Contact us on Facebook', '📷 تواصل على انستجرام': '📷 Contact us on Instagram', '💬 فيسبوك': '💬 Facebook', '📷 انستجرام': '📷 Instagram',
    'محتاج مساعدة في الشحن؟ 💬': 'Need help with a top-up? 💬', '💬 ماسنجر': '💬 Messenger',
    'كلّمنا على فيسبوك أو انستجرام، واكتب في الرسالة كود حسابك': 'Message us on Facebook or Instagram and include your account code',
    'عشان نعرف حسابك على طول.': 'so we can find your account right away.',
    'فعّل رقمك بالواتساب عشان تاخد تحليلاتك المجانية ✅': 'Verify your number on WhatsApp to get your free analyses ✅',
    'دوس على الزرار، هيفتحلك الواتساب برسالة جاهزة، ابعتها بس من غير ما تغيّر فيها حاجة. التفعيل بيتم في ثواني.': 'Tap the button: WhatsApp opens with a ready message. Just send it without changing anything; verification takes seconds.',
    '💬 فعّل بالواتساب': '💬 Verify on WhatsApp', 'مستنيين رسالتك... أول ما توصل الصفحة هتتحدّث لوحدها.': 'Waiting for your message... this page updates by itself as soon as it arrives.',
    'فعّل رقمك بالواتساب الأول عشان تاخد تحليلاتك المجانية، أو اشحن رصيد.': 'Verify your number on WhatsApp first to get your free analyses, or top up.',
    // ---- الأقسام ----
    'موبايلات وتابلت': 'Phones & tablets', 'إلكترونيات وكمبيوتر': 'Electronics & computers', 'أجهزة منزلية': 'Home appliances', 'أثاث وديكور': 'Furniture & decor',
    'هدوم وشنط وأحذية': 'Clothes, bags & shoes', 'عربيات وموتوسيكلات وقطع غيار': 'Cars, motorcycles & parts', 'عطور وتجميل': 'Perfume & beauty', 'ورد وهدايا': 'Flowers & gifts',
    'أنتيكات وتحف': 'Antiques & collectibles', 'نباتات وزرع': 'Plants', 'حيوانات أليفة ومستلزماتها': 'Pets & supplies', 'أطفال ولعب': 'Kids & toys',
    'أدوات مدرسية ومكتبية': 'School & office supplies', 'كتب ورياضة وهوايات': 'Books, sports & hobbies', 'عدة ومعدات': 'Tools & equipment', 'حاجات تانية': 'Other',
    // ---- المحافظات ----
    'القاهرة': 'Cairo', 'الجيزة': 'Giza', 'الإسكندرية': 'Alexandria', 'القليوبية': 'Qalyubia', 'الشرقية': 'Sharqia', 'الدقهلية': 'Dakahlia', 'الغربية': 'Gharbia',
    'المنوفية': 'Monufia', 'البحيرة': 'Beheira', 'كفر الشيخ': 'Kafr El Sheikh', 'دمياط': 'Damietta', 'بورسعيد': 'Port Said', 'الإسماعيلية': 'Ismailia', 'السويس': 'Suez',
    'الفيوم': 'Faiyum', 'بني سويف': 'Beni Suef', 'المنيا': 'Minya', 'أسيوط': 'Assiut', 'سوهاج': 'Sohag', 'قنا': 'Qena', 'الأقصر': 'Luxor', 'أسوان': 'Aswan',
    'البحر الأحمر': 'Red Sea', 'الوادي الجديد': 'New Valley', 'مطروح': 'Matrouh', 'شمال سيناء': 'North Sinai', 'جنوب سيناء': 'South Sinai',
    // ---- رسايل الأخطاء ----
    'سجّل دخول بحساب جوجل الأول.': 'Sign in with Google first.', 'مقدرتش أتأكد من حساب جوجل، جرّب تاني.': 'Couldn’t verify your Google account, try again.',
    'الصورة مش واضحة أو كبيرة قوي، جرّب صورة تانية.': 'The photo is unclear or too large, try another one.', 'استخدمت التحليل كتير النهارده، جرّب بكرة.': 'You’ve used a lot of analyses today, try tomorrow.',
    'اتعمل حسابات كتير من نفس الشبكة النهارده، جرّب بكرة أو من شبكة تانية.': 'Too many accounts were created from this network today. Try tomorrow or from another network.',
    'استخدمت التحليل المجاني بتاع النهارده. ارجع بكرة، أو اشحن رصيد وكمّل دلوقتي.': 'You’ve used today’s free analysis. Come back tomorrow, or top up and continue now.',
    'التحليلات المجانية من الشبكة دي خلصت النهارده. جرّب بكرة أو اشحن رصيد.': 'Free analyses from this network are used up for today. Try tomorrow or top up.',
    'التحليل بالبحث على النت محتاج رصيد. تقدر تعمل تقدير سريع مجاني دلوقتي.': 'Analysis with web search needs credit. You can do a free quick estimate now.',
    'التحليلات المجانية خلصت. اشحن رصيد عشان تكمّل، أو ادعي صحابك وخد تحليلات زيادة.': 'Your free analyses are used up. Top up to continue, or invite friends for more.',
    'حصلت مشكلة في التحليل، ورجّعنالك رصيدك. جرّب تاني أو صوّر صورة أوضح.': 'The analysis failed and your credit was refunded. Try again or take a clearer photo.',
    'فيه طلب تاني شغال، استنى ثانية وجرّب تاني.': 'Another request is running, wait a second and try again.', 'اختار باقة.': 'Choose a pack.', 'اختار طريقة الدفع.': 'Choose a payment method.',
    'اكتب رقم العملية.': 'Enter the transaction reference.', 'رقم الموبايل مش صح، اكتبه زي 01012345678.': 'Invalid phone number, write it like 01012345678.',
    'عندك 3 طلبات شحن لسه بتتراجع، استنى لحد ما نأكدهم.': 'You have 3 top-up requests under review; wait until we confirm them.',
    'لازم توافق على شروط الإعلان الأول.': 'You need to accept the listing terms first.', 'اكتب سعر صح بالجنيه.': 'Enter a valid price in EGP.',
    'التحليل ده قديم، صوّر الحاجة تاني واعمل الإعلان على طول.': 'This analysis is too old; snap the item again and post right away.',
    'الحاجة دي اتعملها إعلان خلاص.': 'This item already has a listing.', 'الحاجة دي مينفعش تتعرض للبيع.': 'This item can’t be listed for sale.',
    'وصلت لأقصى عدد إعلانات شغالة. شيل إعلان اتباع عشان تضيف جديد.': 'You’ve reached the maximum active listings. Remove a sold one to add a new one.',
    'الميزة دي لسه مش متاحة.': 'This feature isn’t available yet.',
    'الحاجة دي مينفعش تتعرض للبيع على «يجيب كام؟» (تبغ وسجاير إلكترونية، أسلحة، أدوية...).': 'This item can’t be listed on Yegib Kam? (tobacco, e-cigarettes, weapons, medicines...).',
    'استنى شوية قبل ما تعمل كده تاني.': 'Wait a bit before doing that again.',
    'جدّدت التمييز مرة قبل كده. التجديد مرة واحدة بس عشان غيرك ياخد دوره، وتقدر تميّزه تاني بعد ما المدة تخلص.': 'You already renewed the feature once. Renewal is allowed only once so others get their turn; you can feature it again after it ends.',
    'الإعلان ده محجوزله دور في طابور التمييز فعلاً.': 'This listing is already in the feature queue.',
    'عندك حجز تمييز مستني في القسم ده. تقدر تحجز لإعلان واحد بس في كل قسم في نفس الوقت.': 'You already have a waiting feature booking in this category. You can book for one listing per category at a time.',
    'الأماكن المميزة في القسم ده محجوزة دلوقتي. جرّب بعد كام يوم، وما اتخصمش منك حاجة.': 'Featured spots in this category are full right now. Try again in a few days; nothing was charged.',
    'الإعلانات المجانية خلصت، والإعلان دلوقتي بـ 4 نقط (10 جنيه) وبيفضل 30 يوم.': 'Your free listings are used up; a listing now costs 4 points (10 EGP) and stays up for 30 days.',
    'مفيش اتصال بالسيرفر دلوقتي، اتأكد من النت وجرّب تاني.': 'Can’t reach the server right now. Check your connection and try again.', 'حصلت مشكلة عندنا، جرّب كمان شوية.': 'Something went wrong on our side, try again shortly.',
  };
  const norm = s => s.replace(/\s+/g, ' ').trim();
  window.T = s => (en ? (D[norm(String(s))] ?? s) : s);
  window.YK_DICT = D;

  const SKIP = 'script,style,noscript,textarea,[data-raw],[data-lang]';
  const ATTRS = ['placeholder', 'aria-label', 'title', 'alt'];
  function trText(n) {
    const v = n.nodeValue; if (!v || !/[\u0600-\u06FF]/.test(v)) return;
    const k = norm(v), t = D[k]; if (t === undefined) return;
    const p = n.parentElement; if (p && p.closest(SKIP)) return;
    n.nodeValue = v.match(/^\s*/)[0] + t + v.match(/\s*$/)[0];
  }
  function trEl(el) {
    if (el.closest && el.closest('[data-raw]')) return;
    for (const a of ATTRS) { const v = el.getAttribute && el.getAttribute(a); if (v && D[norm(v)] !== undefined) el.setAttribute(a, D[norm(v)]); }
  }
  function tr(root) {
    if (root.nodeType === 3) return trText(root);
    if (root.nodeType !== 1) return;
    trEl(root);
    root.querySelectorAll('[placeholder],[aria-label],[title],[alt]').forEach(trEl);
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n;
    while ((n = w.nextNode())) trText(n);
  }
  function addToggle() {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'yk-lang'; b.lang = en ? 'ar' : 'en';
    b.textContent = en ? 'عربي' : 'English'; b.setAttribute('aria-label', en ? 'التحويل للعربي' : 'Switch to English');
    b.onclick = () => {
      try { localStorage.setItem('yk_lang', en ? 'ar' : 'en'); } catch {}
      const u = new URL(location.href); u.searchParams.delete('lang'); location.href = u.toString();
    };
    // جوه شريط الهيدر لو موجود، وإلا في ركن الهيدر فوق
    const bar = document.querySelector('header .bar');
    if (bar) {
      b.classList.add('in-bar');
      const right = bar.children.length > 1 ? bar.lastElementChild : null;
      if (right && right.tagName === 'SPAN') right.prepend(b);
      else { const w = document.createElement('span'); w.style.cssText = 'display:flex;gap:6px;align-items:center'; if (right) bar.replaceChild(w, right); w.append(b); if (right) w.append(right); bar.append(w); }
      return;
    }
    const h = document.querySelector('header') || document.body;
    if (getComputedStyle(h).position === 'static') h.style.position = 'relative';
    b.classList.add('in-corner'); h.prepend(b);
  }
  function start() {
    addToggle();
    if (!en) return;
    if (D[norm(document.title)]) document.title = D[norm(document.title)];
    tr(document.body);
    new MutationObserver(ms => ms.forEach(m => {
      if (m.type === 'characterData') trText(m.target);
      else if (m.type === 'attributes') trEl(m.target);
      else m.addedNodes.forEach(tr);
    })).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
