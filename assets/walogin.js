// يجيب كام؟ - الدخول برقم الواتساب (من غير إيميل)
// YKWA.button(el, onMe, onErr): بيحط زرار «ادخل بالواتساب» جوه el.
// العميل بيبعت رسالة جاهزة من الواتساب بتاعه لرقم الموقع، والصفحة بتسأل السيرفر لحد ما الحساب يفتح.
(function () {
  const K = 'yk_wa';
  const ls = {
    get(k) { try { return localStorage.getItem(k) || ''; } catch { return ''; } },
    set(k, v) { try { v ? localStorage.setItem(k, v) : localStorage.removeItem(k); } catch {} },
  };
  const L2 = (a, e) => (window.L ? window.L(a, e) : a);
  let timer = null, busy = false;
  async function check(onMe, onErr, note) {
    if (busy) return; const id = ls.get(K); if (!id) return;
    busy = true;
    try {
      const d = await YK.call('/api/auth/wa-status?id=' + id, { token: '' });
      if (d.token) {
        clearInterval(timer); ls.set(K, '');
        try { localStorage.setItem('yk_token', d.token); localStorage.removeItem('yk_ref'); } catch {}
        if (d.created && window.ykTrack) ykTrack('CompleteRegistration');
        onMe(d.me);
      }
    } catch (e) {
      if (e.code === 'login_expired' || e.code === 'bad_login') { clearInterval(timer); ls.set(K, ''); if (note) note.hidden = true; onErr && onErr(Object.assign(new Error('x'), { code: 'login_expired' })); }
    } finally { busy = false; }
  }
  function poll(onMe, onErr, note) {
    clearInterval(timer); let n = 0;
    timer = setInterval(() => { if (++n > 360) { clearInterval(timer); return; } check(onMe, onErr, note); }, 2500);
  }
  function button(el, onMe, onErr) {
    el.textContent = '';
    const b = document.createElement('button'); b.type = 'button'; b.className = 'btn';
    b.style.cssText = 'background:#25d366;color:#fff;width:100%;font-family:Cairo;font-size:19px;font-weight:800';
    b.textContent = L2('💬 ادخل برقم الواتساب', '💬 Continue with WhatsApp');
    const p = document.createElement('p'); p.className = 'mute'; p.style.margin = '6px 0 0';
    p.textContent = L2('هيفتحلك الواتساب برسالة جاهزة، ابعتها زي ما هي وارجع هنا، هتلاقي حسابك فتح لوحده.', 'WhatsApp opens with a ready message. Send it as is and come back here — you’ll be signed in automatically.');
    const w = document.createElement('p'); w.style.cssText = 'margin:8px 0 0;font-weight:700;color:#1f9d55'; w.hidden = true;
    w.textContent = L2('⏳ مستنيين رسالتك... أول ما توصل هتدخل على طول.', '⏳ Waiting for your message... you’ll be signed in as soon as it arrives.');
    el.append(b, p, w);
    const onE = e => { w.hidden = true; b.disabled = false; onErr && onErr(e); };
    b.onclick = async () => {
      b.disabled = true;
      try {
        const d = await YK.call('/api/auth/wa-start', { method: 'POST', body: { ref: ls.get('yk_ref') }, token: '' });
        ls.set(K, d.id); w.hidden = false; poll(onMe, onE, w);
        // الموبايل: الواتساب بيفتح كتطبيق والصفحة بتفضل. الكمبيوتر: نفتحه في تاب جديدة لو ينفع
        const mob = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
        let tab = null; if (!mob) { tab = window.open(d.link, '_blank'); if (tab) try { tab.opener = null; } catch {} }
        if (!tab) location.href = d.link;
      } catch (e) { if (e.code === 'paid_disabled') el.hidden = true; onE(e); }
      setTimeout(() => { b.disabled = false; }, 4000);
    };
    // رجع من الواتساب (أو الصفحة اتعملها تحديث) وفيه دخول مستني
    if (ls.get(K)) { w.hidden = false; poll(onMe, onE, w); check(onMe, onE, w); }
    document.addEventListener('visibilitychange', () => { if (!document.hidden && ls.get(K)) check(onMe, onE, w); });
  }
  window.YKWA = { button };
})();
