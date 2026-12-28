// Meta Pixel: بيقيس الزيارات اللي جاية من إعلاناتنا على فيسبوك وإنستجرام.
// ما بنبعتش فيه أي بيانات شخصية (لا إيميل ولا رقم ولا صور).
(function () {
  if (location.hostname !== 'yegibkam.com' && location.hostname !== 'www.yegibkam.com') return; // بس على الموقع الحقيقي
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', '1582567164938238');
  fbq('track', 'PageView');
})();
window.ykTrack = function (ev, data) { try { if (window.fbq) window.fbq('track', ev, data || {}); } catch (e) {} };
