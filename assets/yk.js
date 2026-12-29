// يجيب كام؟ - اتصال الموقع بالسيرفر
(function () {
  const KEY = 'yk_token', REF = 'yk_ref';
  const ls = {
    get(k) { try { return localStorage.getItem(k) || ''; } catch { return ''; } },
    set(k, v) { try { v ? localStorage.setItem(k, v) : localStorage.removeItem(k); } catch {} },
  };
  // نحفظ كود الدعوة من اللينك لحد ما الشخص يسجّل دخول
  const r0 = new URLSearchParams(location.search).get('r');
  if (r0 && /^[A-Za-z0-9]{6}$/.test(r0) && !ls.get(KEY)) ls.set(REF, r0.toUpperCase());
  // رجوع من صفحة جوجل (دخول الموبايل): السيرفر بيبعت التوكن في الـ # ومنمسحه من اللينك على طول
  let loginErr = '';
  {
    const h = location.hash;
    const t = /[#&]yk_login=([a-f0-9]{64})/.exec(h), er = /[#&]yk_login_err=([a-z_]+)/.exec(h);
    if (t) { ls.set(KEY, t[1]); ls.set(REF, ''); }
    if (er) loginErr = er[1];
    if (t || er) try { history.replaceState(null, '', location.pathname + location.search); } catch {}
  }
  const mobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);

  const MSG = {
    no_account: 'سجّل دخول بحساب جوجل الأول.',
    bad_login: 'مقدرتش أتأكد من حساب جوجل، جرّب تاني.',
    bad_image: 'الصورة مش واضحة أو كبيرة قوي، جرّب صورة تانية.',
    rate_limited: 'استخدمت التحليل كتير النهارده، جرّب بكرة.',
    too_many_accounts: 'اتعمل حسابات كتير من نفس الشبكة النهارده، جرّب بكرة أو من شبكة تانية.',
    free_tomorrow: 'استخدمت التحليل المجاني بتاع النهارده. ارجع بكرة، أو اشحن رصيد وكمّل دلوقتي.',
    free_limit_network: 'التحليلات المجانية من الشبكة دي خلصت النهارده. جرّب بكرة أو اشحن رصيد.',
    search_needs_credits: 'التحليل بالبحث على النت محتاج رصيد. تقدر تعمل تقدير سريع مجاني دلوقتي.',
    no_balance: 'التحليلات المجانية خلصت. اشحن رصيد عشان تكمّل، أو ادعي صحابك وخد تحليلات زيادة.',
    analysis_failed: 'حصلت مشكلة في التحليل، ورجّعنالك رصيدك. جرّب تاني أو صوّر صورة أوضح.',
    busy: 'فيه طلب تاني شغال، استنى ثانية وجرّب تاني.',
    bad_pack: 'اختار باقة.', bad_method: 'اختار طريقة الدفع.', bad_ref: 'اكتب رقم العملية.',
    bad_phone: 'رقم الموبايل مش صح، اكتبه زي 01012345678.',
    need_verify: 'فعّل رقمك بالواتساب الأول عشان تاخد تحليلاتك المجانية، أو اشحن رصيد.',
    need_phone: 'اكتب رقم موبايلك الأول (الرقم اللي هتحوّل منه لما تشحن).',
    phone_taken: 'الرقم ده متسجّل على حساب تاني. لو ده رقمك فعلاً كلّمنا على yegibkam@gmail.com.',
    phone_locked: 'رقم الحساب اتسجّل قبل كده. لو عايز تغيّره كلّمنا على yegibkam@gmail.com.',
    too_many_pending: 'عندك 3 طلبات شحن لسه بتتراجع، استنى لحد ما نأكدهم.',
    need_agree: 'لازم توافق على شروط الإعلان الأول.',
    bad_price: 'اكتب سعر صح بالجنيه.', bad_governorate: 'اختار المحافظة.',
    analysis_expired: 'التحليل ده قديم، صوّر الحاجة تاني واعمل الإعلان على طول.',
    already_listed: 'الحاجة دي اتعملها إعلان خلاص.', not_sellable: 'الحاجة دي مينفعش تتعرض للبيع.',
    too_many_listings: 'وصلت لأقصى عدد إعلانات شغالة. شيل إعلان اتباع عشان تضيف جديد.',
    paid_off: 'الميزة دي لسه مش متاحة.',
    not_allowed: 'الحاجة دي مينفعش تتعرض للبيع على «يجيب كام؟» (تبغ وسجاير إلكترونية، أسلحة، أدوية...).',
    too_soon: 'استنى شوية قبل ما تعمل كده تاني.',
    feature_renew_limit: 'جدّدت التمييز مرة قبل كده. التجديد مرة واحدة بس عشان غيرك ياخد دوره، وتقدر تميّزه تاني بعد ما المدة تخلص.',
    already_queued: 'الإعلان ده محجوزله دور في طابور التمييز فعلاً.',
    queue_one_per_cat: 'عندك حجز تمييز مستني في القسم ده. تقدر تحجز لإعلان واحد بس في كل قسم في نفس الوقت.',
    feature_full: 'الأماكن المميزة في القسم ده محجوزة دلوقتي. جرّب بعد كام يوم، وما اتخصمش منك حاجة.',
    extra_listing_needs_points: 'الإعلانات المجانية خلصت، والإعلان دلوقتي بـ 4 نقط (10 جنيه) وبيفضل 30 يوم.',
    network: 'مفيش اتصال بالسيرفر دلوقتي، اتأكد من النت وجرّب تاني.',
    server: 'حصلت مشكلة عندنا، جرّب كمان شوية.',
  };
  async function call(path, { method = 'GET', body, token } = {}) {
    const headers = {};
    const t = token === undefined ? ls.get(KEY) : token;
    if (t) headers.Authorization = 'Bearer ' + t;
    if (body) headers['Content-Type'] = 'application/json';
    let res;
    try { res = await fetch(window.YK_API + path, { method, headers, body: body ? JSON.stringify(body) : undefined }); }
    catch { const e = new Error('network'); e.code = 'network'; throw e; }
    let data = null; try { data = await res.json(); } catch {}
    if (!res.ok) {
      const e = new Error((data && data.error) || 'server'); e.code = (data && data.error) || 'server'; e.data = data;
      if (e.code === 'no_account') ls.set(KEY, '');
      throw e;
    }
    return data;
  }
  // يرجّع بيانات الحساب لو داخل، أو null لو محتاج يسجّل دخول
  async function ensure() {
    if (!ls.get(KEY)) return null;
    try { return (await call('/api/me')).me; }
    catch (e) { if (e.code === 'no_account') return null; throw e; }
  }
  async function login(credential) {
    const d = await call('/api/auth/google', { method: 'POST', body: { credential, ref: ls.get(REF) }, token: '' });
    ls.set(KEY, d.token); ls.set(REF, '');
    return d.me;
  }
  async function logout() {
    try { await call('/api/logout', { method: 'POST' }); } catch {}
    ls.set(KEY, '');
    try { window.google?.accounts?.id?.disableAutoSelect(); } catch {}
  }
  // متصفحات فيسبوك وتيك توك وانستجرام جوجل بيمنع تسجيل الدخول منها
  const inApp = /FBAN|FBAV|FB_IAB|Instagram|TikTok|musical_ly|BytedanceWebview|Snapchat|Line\//i.test(navigator.userAgent);
  function loadGIS() {
    return new Promise((ok, no) => {
      if (window.google?.accounts?.id) return ok();
      const s = document.createElement('script');
      s.src = 'https://accounts.google.com/gsi/client'; s.async = true;
      s.onload = () => ok(); s.onerror = () => no(new Error('gis'));
      document.head.append(s);
    });
  }
  async function signIn(el, onMe, onErr) {
    el.textContent = '';
    const done = async cred => { try { onMe(await login(cred)); } catch (e) { onErr && onErr(e); } };
    if (window.YK_DEV) {
      const i = document.createElement('input'); i.type = 'text'; i.placeholder = 'dev: اسم حساب تجريبي'; i.id = 'devsub';
      const b = document.createElement('button'); b.className = 'btn yellow'; b.textContent = 'دخول تجريبي'; b.id = 'devlogin';
      b.onclick = async () => { const r = await fetch(window.YK_API + '/dev/token?sub=' + encodeURIComponent(i.value || 'tester')); done(await r.text()); };
      el.append(i, b); return;
    }
    if (inApp) {
      const p = document.createElement('div');
      p.textContent = 'تسجيل الدخول بجوجل مش بيشتغل جوه فيسبوك أو تيك توك. افتح الصفحة في Chrome:';
      const a = document.createElement('a'); a.className = 'btn yellow'; a.style.marginTop = '10px'; a.textContent = 'افتح في Chrome';
      const url = location.href.replace(/^https?:\/\//, '');
      a.href = /Android/i.test(navigator.userAgent) ? `intent://${url}#Intent;scheme=https;package=com.android.chrome;end` : location.href;
      a.target = '_blank'; a.rel = 'noopener';
      el.append(p, a); return;
    }
    try { await loadGIS(); } catch { el.textContent = 'مقدرتش أحمّل زرار جوجل، اتأكد من النت واعمل تحديث للصفحة.'; return; }
    if (loginErr) { const c = loginErr; loginErr = ''; onErr && onErr(Object.assign(new Error(c), { code: c })); }
    if (mobile) {
      // على الموبايل: نفس الصفحة تروح لجوجل وترجع، عشان الموبايل ما يقفلش صفحتنا وهي في الخلفية
      const sec = location.protocol === 'https:' ? '; Secure' : '';
      document.cookie = 'yk_ret=' + encodeURIComponent(location.pathname) + '; Path=/; Max-Age=900; SameSite=Lax' + sec;
      document.cookie = 'yk_ref=' + encodeURIComponent(ls.get(REF)) + '; Path=/; Max-Age=900; SameSite=Lax' + sec;
      google.accounts.id.initialize({ client_id: window.YK_GOOGLE_CLIENT_ID, ux_mode: 'redirect', login_uri: location.origin + '/api/auth/google-redirect', context: 'signin', auto_select: false });
    } else
    google.accounts.id.initialize({ client_id: window.YK_GOOGLE_CLIENT_ID, callback: r => done(r.credential), ux_mode: 'popup', context: 'signin', auto_select: false });
    google.accounts.id.renderButton(el, { theme: 'filled_blue', size: 'large', shape: 'pill', text: 'continue_with', locale: EN ? 'en' : 'ar', width: Math.max(220, Math.min(360, el.clientWidth || 300)) });
  }
  const EN = window.YK_LANG === 'en', LOC = EN ? 'en-US' : 'ar-EG';
  const num = n => Number(n || 0).toLocaleString(LOC);
  const date = t => new Date(t).toLocaleDateString(LOC, { day: 'numeric', month: 'long', year: 'numeric' });
  function chip(me) {
    if (!me) return T('دخول');
    const parts = [];
    if (me.credits.points > 0) parts.push(EN ? `<b>${num(me.credits.points)}</b> pts` : `رصيدك <b>${num(me.credits.points)}</b> نقطة`);
    parts.push(EN ? `<b>${num(me.free.left)}</b> free` : `مجاني <b>${num(me.free.left)}</b>`);
    return parts.join(' · ');
  }
  // النقطة = 2.5 جنيه. pts(2) → «نقطتين (5 جنيه)»
  const egp = n => num(Math.round(n * 2.5 * 10) / 10);
  const pts = n => EN ? `${num(n)} point${n === 1 ? '' : 's'} (${egp(n)} EGP)` : `${n === 1 ? 'نقطة واحدة' : n === 2 ? 'نقطتين' : num(n) + (n <= 10 ? ' نقط' : ' نقطة')} (${egp(n)} جنيه)`;
  window.YK = { call, ensure, login, logout, signIn, msg: c => T(MSG[c] || MSG.server), num, date, chip, pts, egp };
})();
