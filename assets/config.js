// إعدادات الموقع: عنوان السيرفر و Google Client ID.
(function () {
  const dev = location.hostname === 'localhost' || location.hostname === '127.0.0.1';
  window.YK_DEV = dev;
  window.YK_API = dev ? 'http://localhost:8787' : 'https://yegibkam-api.yegibkam.workers.dev';
  window.YK_GOOGLE_CLIENT_ID = '212593536357-n8o9dqdm45vg9imag05q7css0lstjmje.apps.googleusercontent.com';
})();
