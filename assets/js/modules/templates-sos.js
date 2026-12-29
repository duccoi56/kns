// Cẩm Nang Kỹ Năng Sống v16.2.0 — Templates Quick-Fill & SOS Medical Schematics Module
(function (global) {
  'use strict';

  function extractTemplateVars(body) {
    const seen = new Set();
    const vars = [];
    const re = /\[([^\[\]\n]{1,80})\]/g;
    let m;
    while ((m = re.exec(body || '')) !== null) {
      const key = m[1].trim();
      if (key && !seen.has(key)) {
        seen.add(key);
        vars.push(key);
        if (vars.length >= 12) break;
      }
    }
    return vars;
  }

  function applyTemplateVars(body, valuesMap) {
    let out = body || '';
    Object.entries(valuesMap || {}).forEach(([k, v]) => {
      const cleanVal = (v || '').trim();
      if (cleanVal) {
        out = out.split('[' + k + ']').join(cleanVal);
      }
    });
    return out;
  }

  function renderSosSchematic(cardId) {
    const wrap = (inner, label) => `
      <svg viewBox="0 0 320 76" class="w-full h-auto rounded-md border" style="background:var(--svg-bg);border-color:var(--border-default)" role="img" aria-label="${label}">
        <g fill="none" stroke="var(--svg-text)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${inner}</g>
      </svg>`;
    switch (cardId) {
      case 'stroke':
        return wrap(`
          <circle cx="42" cy="34" r="16"/>
          <circle cx="37" cy="30" r="1.5" fill="var(--svg-text)"/>
          <circle cx="47" cy="30" r="1.5" fill="var(--svg-text)"/>
          <path d="M36 40 Q42 43 49 36" stroke="#B42318" stroke-width="2"/>
          <text x="42" y="64" text-anchor="middle" fill="var(--svg-text)" stroke="none" font-size="9" font-weight="700">F · Mặt lệch</text>
          <path d="M118 22 L118 46 M118 28 L104 28 M118 28 L132 38" stroke-width="1.8"/>
          <path d="M132 38 L132 45" stroke="#B42318" stroke-dasharray="2 2"/>
          <text x="118" y="64" text-anchor="middle" fill="var(--svg-text)" stroke="none" font-size="9" font-weight="700">A · Tay yếu</text>
          <rect x="182" y="20" width="32" height="22" rx="4"/>
          <path d="M190 31 L206 31" stroke="#B42318" stroke-dasharray="3 3"/>
          <text x="198" y="64" text-anchor="middle" fill="var(--svg-text)" stroke="none" font-size="9" font-weight="700">S · Nói ngọng</text>
          <circle cx="276" cy="33" r="15" stroke="#B42318" stroke-width="2"/>
          <path d="M276 24 L276 33 L283 37" stroke="#B42318" stroke-width="2"/>
          <text x="276" y="64" text-anchor="middle" fill="#B42318" stroke="none" font-size="9" font-weight="700">T · Gọi 115</text>
        `, 'Minh họa nhận diện đột quỵ F.A.S.T');
      case 'choking':
        return wrap(`
          <circle cx="64" cy="22" r="7"/>
          <path d="M64 29 L56 49 M64 33 L74 42"/>
          <path d="M40 31 L53 36" stroke="#B42318" stroke-width="2.2"/>
          <path d="M49 32 L54 36 L48 39" stroke="#B42318" stroke-width="2"/>
          <text x="64" y="65" text-anchor="middle" fill="var(--svg-text)" stroke="none" font-size="9" font-weight="700">1. Vỗ 5 cái giữa vai</text>
          <line x1="160" y1="14" x2="160" y2="62" stroke="var(--border-default)" stroke-dasharray="3 3"/>
          <circle cx="236" cy="20" r="7"/>
          <path d="M236 27 L236 50 M220 38 L236 38 L242 35"/>
          <path d="M236 44 L236 34" stroke="#B42318" stroke-width="2.2"/>
          <path d="M232 37 L236 33 L240 37" stroke="#B42318" stroke-width="2"/>
          <text x="236" y="65" text-anchor="middle" fill="#B42318" stroke="none" font-size="9" font-weight="700">2. Ép bụng hướng lên</text>
        `, 'Minh họa sơ cứu hóc dị vật 5 vỗ lưng và 5 ép bụng');
      case 'fire':
        return wrap(`
          <path d="M20 20 Q60 12 100 20 T180 20 T260 20 T300 20" stroke="var(--svg-muted)" stroke-dasharray="4 3"/>
          <path d="M20 30 Q60 22 100 30 T180 30 T260 30 T300 30" stroke="var(--svg-muted)" stroke-dasharray="4 3"/>
          <text x="160" y="16" text-anchor="middle" fill="var(--svg-muted)" stroke="none" font-size="8.5">Tầng khói độc bốc cao</text>
          <line x1="20" y1="54" x2="255" y2="54" stroke-width="1.2"/>
          <circle cx="105" cy="44" r="5"/>
          <path d="M80 48 L100 46 L112 52 M85 48 L80 54 M96 47 L94 54"/>
          <path d="M128 46 L218 46" stroke="#B42318" stroke-width="2"/>
          <path d="M212 42 L220 46 L212 50" stroke="#B42318" stroke-width="2"/>
          <rect x="262" y="28" width="30" height="28" rx="3" stroke="#0F4C5C" stroke-width="1.8"/>
          <text x="277" y="45" text-anchor="middle" fill="#0F4C5C" stroke="none" font-size="8.5" font-weight="700">THOÁT</text>
          <text x="135" y="67" text-anchor="middle" fill="var(--svg-text)" stroke="none" font-size="9" font-weight="700">Cúi thấp sát sàn · Dùng thang bộ · Gọi 114</text>
        `, 'Minh họa cúi thấp thoát khói khi có cháy nổ');
      case 'burn':
        return wrap(`
          <path d="M44 16 L88 16 L88 24" stroke-width="2"/>
          <path d="M84 28 L84 44 M88 28 L88 46 M92 28 L92 44" stroke="#0F4C5C" stroke-width="1.6"/>
          <path d="M68 50 Q88 44 114 50" stroke="#B42318" stroke-width="2.2"/>
          <text x="88" y="66" text-anchor="middle" fill="var(--svg-text)" stroke="none" font-size="9" font-weight="700">Xả nước mát 15–20 phút</text>
          <line x1="172" y1="14" x2="172" y2="62" stroke="var(--border-default)" stroke-dasharray="3 3"/>
          <circle cx="246" cy="34" r="15" stroke="#B42318" stroke-width="1.8"/>
          <line x1="235" y1="23" x2="257" y2="45" stroke="#B42318" stroke-width="2"/>
          <text x="246" y="66" text-anchor="middle" fill="#B42318" stroke="none" font-size="9" font-weight="700">Không đá lạnh · Không kem đánh răng</text>
        `, 'Minh họa xả nước mát sơ cứu bỏng nhiệt');
      case 'bleeding':
        return wrap(`
          <path d="M36 48 L128 38" stroke-width="2.2"/>
          <rect x="72" y="34" width="24" height="10" rx="2" fill="var(--svg-card)" stroke="#B42318" stroke-width="1.8"/>
          <path d="M84 16 L84 31" stroke="#B42318" stroke-width="2.2"/>
          <path d="M79 26 L84 32 L89 26" stroke="#B42318" stroke-width="2"/>
          <text x="84" y="66" text-anchor="middle" fill="var(--svg-text)" stroke="none" font-size="9" font-weight="700">1. Ép chặt trực tiếp bằng gạc sạch</text>
          <line x1="176" y1="14" x2="176" y2="62" stroke="var(--border-default)" stroke-dasharray="3 3"/>
          <path d="M214 48 L272 28" stroke="#0F4C5C" stroke-width="2.2"/>
          <path d="M278 44 L278 24" stroke="#0F4C5C" stroke-width="1.8"/>
          <path d="M274 28 L278 23 L282 28" stroke="#0F4C5C" stroke-width="1.8"/>
          <text x="248" y="66" text-anchor="middle" fill="var(--svg-text)" stroke="none" font-size="9" font-weight="700">2. Kê cao &amp; chồng thêm gạc</text>
        `, 'Minh họa ép chặt trực tiếp cầm máu vết thương');
      case 'electric':
        return wrap(`
          <rect x="52" y="16" width="28" height="34" rx="3"/>
          <rect x="61" y="25" width="10" height="14" rx="1.5" stroke="#B42318" stroke-width="1.8"/>
          <path d="M66 28 L66 36" stroke="#B42318" stroke-width="2"/>
          <text x="66" y="66" text-anchor="middle" fill="#B42318" stroke="none" font-size="9" font-weight="700">1. Ngắt cầu dao trước</text>
          <line x1="148" y1="14" x2="148" y2="62" stroke="var(--border-default)" stroke-dasharray="3 3"/>
          <line x1="184" y1="46" x2="264" y2="26" stroke="#0F4C5C" stroke-width="2.4"/>
          <path d="M266 20 L274 30 L268 30 L275 40" stroke="#B42318" stroke-width="1.8"/>
          <text x="234" y="66" text-anchor="middle" fill="var(--svg-text)" stroke="none" font-size="9" font-weight="700">2. Gạt bằng gỗ khô · Không chạm tay trần</text>
        `, 'Minh họa ngắt điện và tách nguồn bằng vật cách điện khô');
      default:
        return '';
    }
  }


  function renderSosSchematic(cardId) {
    const ink = 'var(--svg-text, #14181F)';
    const muted = 'var(--svg-muted, #525B66)';
    const sig = '#B42318';
    const bg = 'var(--svg-bg, #F7F7F5)';
    const bdr = 'var(--border-default, #E2E2DC)';
    const wrap = (label, inner) => `<svg viewBox="0 0 280 64" class="w-full h-16 rounded-md border" style="background:${bg};border-color:${bdr}" role="img" aria-label="${label}">${inner}</svg>`;

    switch (cardId) {
      case 'stroke':
        return wrap('Sơ đồ F.A.S.T nhận diện đột quỵ', `
          <g stroke="${ink}" stroke-width="1.6" fill="none" stroke-linecap="round">
            <circle cx="36" cy="24" r="12"/><path d="M31 28 Q36 25 41 30" stroke="${sig}" stroke-width="2"/>
            <line x1="94" y1="22" x2="112" y2="22"/><line x1="94" y1="22" x2="110" y2="32" stroke="${sig}" stroke-width="2"/>
            <path d="M154 20 Q162 12 170 20 Q178 28 186 20" stroke="${sig}" stroke-width="1.8"/>
            <circle cx="238" cy="24" r="12" stroke="${sig}" stroke-width="1.8"/><path d="M238 17 V24 L243 27" stroke="${sig}" stroke-width="1.8"/>
          </g>
          <g font-size="9.5" font-weight="700" text-anchor="middle" fill="${muted}">
            <text x="36" y="52">F · Mặt</text><text x="103" y="52">A · Tay</text><text x="170" y="52">S · Nói</text><text x="238" y="52" fill="${sig}">T · Gọi 115</text>
          </g>`);
      case 'choking':
        return wrap('Sơ đồ sơ cứu hóc dị vật 5 vỗ lưng 5 ép bụng', `
          <g stroke="${ink}" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="48" cy="18" r="7"/><path d="M48 25 L56 44"/>
            <path d="M28 24 L42 30 M37 25 L42 30 L36 32" stroke="${sig}" stroke-width="2"/>
            <line x1="118" y1="32" x2="152" y2="32" stroke="${muted}" stroke-dasharray="3 3"/><path d="M148 28 L154 32 L148 36" stroke="${muted}"/>
            <circle cx="206" cy="16" r="7"/><path d="M206 23 V44"/>
            <path d="M188 34 L203 30 M198 27 L203 30 L199 34" stroke="${sig}" stroke-width="2"/>
          </g>
          <g font-size="9.5" font-weight="700" text-anchor="middle" fill="${muted}">
            <text x="48" y="58">5 lần vỗ lưng</text><text x="206" y="58" fill="${sig}">5 lần ép bụng</text>
          </g>`);
      case 'fire':
        return wrap('Sơ đồ thoát hiểm cúi thấp tránh khói', `
          <g stroke="${ink}" stroke-width="1.6" fill="none" stroke-linecap="round">
            <path d="M16 14 Q40 8 64 14 T112 14 T160 14 T208 14 T264 14" stroke="${muted}" stroke-dasharray="4 3"/>
            <line x1="16" y1="46" x2="264" y2="46" stroke="${ink}" stroke-opacity="0.3"/>
            <circle cx="72" cy="36" r="5"/><path d="M52 44 L67 39 L86 44"/>
            <path d="M104 38 H188 M182 33 L190 38 L182 43" stroke="${sig}" stroke-width="2"/>
            <rect x="218" y="18" width="26" height="28" rx="2" stroke="${sig}" stroke-width="1.8"/>
          </g>
          <g font-size="9.5" font-weight="700" fill="${muted}">
            <text x="20" y="58">Cúi thấp dưới tầng khói</text><text x="231" y="58" text-anchor="middle" fill="${sig}">Lối thoát</text>
          </g>`);
      case 'burn':
        return wrap('Sơ đồ sơ cứu bỏng nước mát 15-20 phút', `
          <g stroke="${ink}" stroke-width="1.6" fill="none" stroke-linecap="round">
            <path d="M26 16 H52 V24"/><path d="M46 28 Q44 36 46 42 M52 28 Q54 36 52 42 M58 28 Q56 36 58 42" stroke="#0F4C5C" stroke-width="1.8"/>
            <line x1="88" y1="32" x2="122" y2="32" stroke="${muted}" stroke-dasharray="3 3"/><path d="M118 28 L124 32 L118 36" stroke="${muted}"/>
            <rect x="142" y="20" width="44" height="22" rx="4"/><line x1="154" y1="20" x2="154" y2="42"/><line x1="174" y1="20" x2="174" y2="42"/>
            <circle cx="236" cy="30" r="11" stroke="${sig}" stroke-width="1.8"/><line x1="229" y1="23" x2="243" y2="37" stroke="${sig}" stroke-width="2"/>
          </g>
          <g font-size="9.5" font-weight="700" text-anchor="middle" fill="${muted}">
            <text x="52" y="58">Nước mát 15-20p</text><text x="164" y="58">Che phủ sạch</text><text x="236" y="58" fill="${sig}">Không bôi đá/kem</text>
          </g>`);
      case 'bleeding':
        return wrap('Sơ đồ cầm máu ép chặt trực tiếp', `
          <g stroke="${ink}" stroke-width="1.6" fill="none" stroke-linecap="round">
            <line x1="24" y1="40" x2="112" y2="40" stroke-width="2"/>
            <rect x="52" y="30" width="32" height="10" rx="2" fill="${sig}" fill-opacity="0.16" stroke="${sig}"/>
            <path d="M68 10 V26 M63 21 L68 26 L73 21" stroke="${sig}" stroke-width="2"/>
            <line x1="132" y1="32" x2="162" y2="32" stroke="${muted}" stroke-dasharray="3 3"/><path d="M158 28 L164 32 L158 36" stroke="${muted}"/>
            <path d="M188 42 L236 22" stroke-width="2"/><path d="M236 36 V16 M231 21 L236 16 L241 21" stroke="#0F4C5C" stroke-width="2"/>
          </g>
          <g font-size="9.5" font-weight="700" text-anchor="middle" fill="${muted}">
            <text x="68" y="58" fill="${sig}">Ép chặt gạc sạch</text><text x="214" y="58">Kê cao + Gọi 115</text>
          </g>`);
      case 'electric':
        return wrap('Sơ đồ sơ cứu điện giật ngắt nguồn trước', `
          <g stroke="${ink}" stroke-width="1.6" fill="none" stroke-linecap="round">
            <rect x="28" y="14" width="32" height="30" rx="3"/><line x1="44" y1="22" x2="44" y2="36" stroke="${sig}" stroke-width="2.4"/>
            <line x1="82" y1="30" x2="116" y2="30" stroke="${muted}" stroke-dasharray="3 3"/><path d="M112 26 L118 30 L112 34" stroke="${muted}"/>
            <line x1="136" y1="40" x2="176" y2="18" stroke="#0F4C5C" stroke-width="2.6"/>
            <circle cx="234" cy="28" r="11" stroke="${sig}" stroke-width="1.8"/><path d="M229 28 H239 M234 23 V33" stroke="${sig}" stroke-width="2"/>
          </g>
          <g font-size="9.5" font-weight="700" text-anchor="middle" fill="${muted}">
            <text x="44" y="58" fill="${sig}">1. Ngắt cầu dao</text><text x="156" y="58">2. Vật cách điện khô</text><text x="234" y="58">3. Kiểm tra thở</text>
          </g>`);
      default:
        return '';
    }
  }

  function renderSosIllustration(id) {
    const ink = 'var(--text-primary, #14181F)';
    const red = '#B42318';
    const wrap = (label, inner) => `<svg viewBox="0 0 280 76" class="w-full h-[76px] rounded-md border" style="background:var(--bg-page,#F7F7F5);border-color:var(--border-default,#E2E2DC)" role="img" aria-label="${label}" fill="none" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
    switch (id) {
      case 'stroke':
        return wrap('Minh họa nhận diện đột quỵ F.A.S.T', `
          <circle cx="42" cy="38" r="18" stroke="${ink}" stroke-width="1.8"/>
          <circle cx="36" cy="33" r="1.5" fill="${ink}"/><circle cx="48" cy="33" r="1.5" fill="${ink}"/>
          <path d="M35 45 Q42 42 49 48" stroke="${red}" stroke-width="2"/>
          <line x1="92" y1="22" x2="92" y2="54" stroke="${ink}" stroke-width="1.8"/>
          <path d="M92 32 L114 26 M92 32 L112 44" stroke="${red}" stroke-width="2"/>
          <circle cx="158" cy="38" r="15" stroke="${ink}" stroke-width="1.8"/>
          <path d="M150 38 H166 M154 33 L162 43" stroke="${red}" stroke-width="1.8"/>
          <circle cx="228" cy="38" r="17" stroke="${red}" stroke-width="2"/>
          <path d="M228 28 V38 L236 42" stroke="${red}" stroke-width="2"/>
          <text x="42" y="69" text-anchor="middle" font-size="9" font-weight="700" fill="${ink}">F · Mặt</text>
          <text x="102" y="69" text-anchor="middle" font-size="9" font-weight="700" fill="${ink}">A · Tay</text>
          <text x="158" y="69" text-anchor="middle" font-size="9" font-weight="700" fill="${ink}">S · Nói</text>
          <text x="228" y="69" text-anchor="middle" font-size="9" font-weight="700" fill="${red}">T · Gọi 115</text>
        `);
      case 'choking':
        return wrap('Minh họa thao tác Heimlich', `
          <circle cx="72" cy="18" r="8" stroke="${ink}" stroke-width="1.8"/>
          <path d="M72 26 V52 M72 34 L58 44 M72 34 L86 44" stroke="${ink}" stroke-width="1.8"/>
          <circle cx="52" cy="21" r="7" stroke="${ink}" stroke-width="1.5" stroke-dasharray="2 2"/>
          <path d="M52 28 V52 M52 36 Q66 42 78 39" stroke="${red}" stroke-width="2.2"/>
          <path d="M84 44 L96 34 M96 34 L89 33 M96 34 L95 41" stroke="${red}" stroke-width="2"/>
          <text x="188" y="34" text-anchor="middle" font-size="10.5" font-weight="700" fill="${ink}">Ép bụng vào trong &amp; hướng lên</text>
          <text x="188" y="50" text-anchor="middle" font-size="9.5" fill="${red}">Trên rốn · Dưới xương ức</text>
        `);
      case 'fire':
        return wrap('Minh họa thoát hiểm cháy nổ cúi thấp', `
          <path d="M16 20 Q42 12 68 20 T120 20 T172 20 T224 20 T266 20" stroke="${red}" stroke-width="1.8" stroke-dasharray="4 3"/>
          <path d="M16 30 Q42 22 68 30 T120 30 T172 30 T224 30" stroke="${red}" stroke-width="1.4" opacity="0.6"/>
          <line x1="16" y1="62" x2="264" y2="62" stroke="${ink}" stroke-width="1.8"/>
          <circle cx="88" cy="48" r="5" stroke="${ink}" stroke-width="1.8"/>
          <path d="M82 51 L62 56 L50 61 M84 53 L98 61" stroke="${ink}" stroke-width="1.8"/>
          <path d="M112 52 H154 M148 47 L154 52 L148 57" stroke="${ink}" stroke-width="2"/>
          <rect x="218" y="34" width="28" height="28" rx="2" stroke="${ink}" stroke-width="1.8"/>
          <text x="232" y="52" text-anchor="middle" font-size="8.5" font-weight="700" fill="${ink}">LỐI RA</text>
        `);
      case 'burn':
        return wrap('Minh họa làm mát bỏng bằng nước sạch 15-20 phút', `
          <path d="M44 14 H76 V24 H64 V30" stroke="${ink}" stroke-width="2"/>
          <path d="M64 34 V56 M58 38 V54 M70 38 V54" stroke="#0F4C5C" stroke-width="1.8" stroke-dasharray="3 3"/>
          <path d="M36 58 H96" stroke="${ink}" stroke-width="2.2"/>
          <circle cx="152" cy="38" r="16" stroke="#0F4C5C" stroke-width="1.8"/>
          <path d="M152 28 V38 L160 42" stroke="#0F4C5C" stroke-width="1.8"/>
          <text x="220" y="34" text-anchor="middle" font-size="10.5" font-weight="700" fill="${ink}">Nước mát 15–20 phút</text>
          <text x="220" y="50" text-anchor="middle" font-size="9.5" fill="${red}">Không chườm đá · Không bôi kem</text>
        `);
      case 'bleeding':
        return wrap('Minh họa ép trực tiếp cầm máu', `
          <rect x="28" y="38" width="96" height="18" rx="9" stroke="${ink}" stroke-width="1.8"/>
          <rect x="58" y="32" width="36" height="12" rx="2" stroke="${red}" stroke-width="2" fill="rgba(180,35,24,0.12)"/>
          <path d="M76 12 V28 M70 22 L76 28 L82 22" stroke="${red}" stroke-width="2.2"/>
          <text x="200" y="34" text-anchor="middle" font-size="10.5" font-weight="700" fill="${ink}">Ép chặt trực tiếp ≥ 10 phút</text>
          <text x="200" y="50" text-anchor="middle" font-size="9.5" fill="${red}">Đặt thêm gạc · Không gỡ lớp cũ</text>
        `);
      case 'electric':
        return wrap('Minh họa ngắt nguồn điện an toàn', `
          <rect x="30" y="18" width="34" height="40" rx="3" stroke="${ink}" stroke-width="1.8"/>
          <rect x="41" y="28" width="12" height="18" rx="1" stroke="${red}" stroke-width="1.8"/>
          <path d="M47 30 V42 M43 38 L47 42 L51 38" stroke="${red}" stroke-width="1.8"/>
          <line x1="92" y1="54" x2="146" y2="26" stroke="${ink}" stroke-width="2.4"/>
          <text x="206" y="34" text-anchor="middle" font-size="10.5" font-weight="700" fill="${ink}">Ngắt cầu dao trước tiên</text>
          <text x="206" y="50" text-anchor="middle" font-size="9.5" fill="${red}">Dùng vật cách điện khô tách dây</text>
        `);
      default:
        return '';
    }
  }

  function renderSosMarkup(sosData, escapeHtml) {
    if (!sosData) return '';
    const hotlineThemes = {
      rose: 'bg-rose-50 border-rose-200 text-rose-700',
      orange: 'bg-orange-50 border-orange-200 text-orange-700',
      blue: 'bg-blue-50 border-blue-200 text-blue-700',
      emerald: 'bg-emerald-50 border-emerald-200 text-emerald-700'
    };
    const badgeThemes = {
      rose: 'bg-rose-100 text-rose-700',
      amber: 'bg-amber-100 text-amber-700',
      orange: 'bg-orange-100 text-orange-700',
      sky: 'bg-sky-100 text-sky-700',
      yellow: 'bg-yellow-100 text-amber-800'
    };
    const hotlinesHtml = (sosData.hotlines || []).map(h => `
      <a href="tel:${escapeHtml(String(h.number || '').replace(/[^0-9+*#]/g, ''))}" class="block rounded-lg border p-4 text-center transition ${hotlineThemes[h.theme] || hotlineThemes.rose}">
        <div class="text-2xl font-extrabold">${escapeHtml(h.number)}</div>
        <div class="text-xs font-bold mt-1">${escapeHtml(h.label)}</div>
        <div class="text-[11px] opacity-80">${escapeHtml(h.desc)}</div>
      </a>
    `).join('');

    const cardsHtml = (sosData.cards || []).map(c => {
      const tag = c.listType === 'ul' ? 'ul' : 'ol';
      const listCls = c.listType === 'ul' ? 'list-disc' : 'list-decimal';
      const schematic = renderSosSchematic(c.id);
      return `
        <div data-sos-id="${escapeHtml(c.id || '')}" class="bg-white rounded-lg border border-[#E8E2D5] p-5 space-y-3">
          <div class="flex items-center gap-2.5">
            <div class="w-9 h-9 rounded-md ${badgeThemes[c.badgeTheme] || badgeThemes.rose} flex items-center justify-center font-extrabold shrink-0">${escapeHtml(c.badge)}</div>
            <div>
              <h3 class="font-bold text-tealDeep">${escapeHtml(c.title)}</h3>
              <p class="text-xs text-slate-500">${escapeHtml(c.subtitle)}</p>
            </div>
          </div>
          ${renderSosIllustration(c.id)}
          ${schematic}
          ${c.subhead ? `<div class="font-bold text-xs text-tealDeep">${escapeHtml(c.subhead)}</div>` : ''}
          <${tag} class="text-sm text-slate-700 space-y-1.5 ${listCls} pl-5">
            ${(c.items || []).map(it => `<li>${escapeHtml(it)}</li>`).join('')}
          </${tag}>
          ${c.warning ? `<div class="p-2.5 rounded-md bg-rose-50 border border-rose-200 text-xs text-rose-950 leading-relaxed">${escapeHtml(c.warning)}</div>` : ''}
        </div>
      `;
    }).join('');

    return `
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">${hotlinesHtml}</div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">${cardsHtml}</div>
      ${sosData.disclaimer ? `
        <div class="rounded-lg bg-amber-50 border border-amber-200 p-3.5 text-xs text-amber-950 leading-relaxed">
          <strong>Lưu ý y khoa:</strong> ${escapeHtml(sosData.disclaimer)}
        </div>
      ` : ''}
    `;
  }

  global.KNSModules = global.KNSModules || {};
  global.KNSModules.templatesSos = { extractTemplateVars, applyTemplateVars, renderSosSchematic, renderSosMarkup };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = global.KNSModules.templatesSos;
  }
})(typeof window !== 'undefined' ? window : globalThis);
