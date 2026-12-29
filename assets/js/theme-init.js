// Early anti-FOUC theme bootstrap — Cẩm Nang Kỹ Năng Sống v14.0.0
(function(){
  try {
    var raw = localStorage.getItem('cam_nang_kns_state_v3') || localStorage.getItem('cam_nang_kns_state_v2') || localStorage.getItem('cam_nang_kns_state_v1');
    var st = raw ? JSON.parse(raw) : null;
    var t = st && st.theme ? st.theme : 'auto';
    var isOled = t === 'oled';
    var isSepia = t === 'sepia';
    var dark = isOled || t === 'dark' || (t !== 'light' && !isSepia && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
    var m = document.getElementById('meta-theme-color');
    if (dark) {
      document.documentElement.classList.add('dark');
      if (isOled) document.documentElement.classList.add('oled');
      var bg = isOled ? '#000000' : '#0B1220';
      document.documentElement.style.backgroundColor = bg;
      if (m) m.setAttribute('content', bg);
    } else if (isSepia) {
      document.documentElement.classList.add('sepia');
      document.documentElement.style.backgroundColor = '#F4ECD8';
      if (m) m.setAttribute('content', '#F4ECD8');
    }
  } catch(e) {}
})();
