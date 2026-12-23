(() => {
  if (location.hostname !== 'ps5launcher.com' || window.self !== window.top || navigator.globalPrivacyControl || navigator.doNotTrack === '1') return;
  const id = 'G-KBB1H222V2';
  if (document.querySelector('script[src*="' + id + '"]')) return;
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  gtag('js', new Date());
  gtag('config', id);
  const tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
  document.head.appendChild(tag);
})();
