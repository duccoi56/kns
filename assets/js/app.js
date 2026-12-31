// Cẩm Nang Kỹ Năng Sống v7.2.0 — Modular Application Core
// ==================== DATA: 8 PILLARS ====================
    const PILLARS = [
      { id: 'eq', name: 'Tự nhận thức & Cảm xúc', shortName: 'Cảm xúc (EQ)', subtitle: 'Thấu hiểu bản thân, làm chủ cảm xúc, thói quen và phục hồi sau kiệt sức.', color: '#D96B43', badgeBg: 'bg-orange-50 text-orange-800', image: './assets/img/pillar-eq.webp' },
      { id: 'comm', name: 'Giao tiếp & Sự nghiệp', shortName: 'Giao tiếp', subtitle: 'Lắng nghe thấu cảm, NVC, đặt ranh giới, phỏng vấn STAR & đàm phán lương.', color: '#114B5F', badgeBg: 'bg-cyan-50 text-cyan-900', image: './assets/img/pillar-comm.webp' },
      { id: 'think', name: 'Tư duy & Giải quyết vấn đề', shortName: 'Tư duy', subtitle: 'Tư duy phản biện, truy tìm nguyên nhân gốc rễ và ra quyết định sáng suốt.', color: '#E09F3E', badgeBg: 'bg-amber-50 text-amber-800', image: './assets/img/pillar-think.webp' },
      { id: 'time', name: 'Quản lý thời gian & Hiệu suất', shortName: 'Thời gian', subtitle: 'Ưu tiên đúng việc, tập trung sâu và biến mục tiêu lớn thành hành động.', color: '#1A6B7C', badgeBg: 'bg-teal-50 text-teal-800', image: './assets/img/pillar-time.webp' },
      { id: 'finance', name: 'Tài chính cá nhân', shortName: 'Tài chính', subtitle: 'Dòng tiền 50/30/20, quỹ khẩn cấp, thoát nợ an toàn và đầu tư lãi kép.', color: '#6B9080', badgeBg: 'bg-emerald-50 text-emerald-800', image: './assets/img/pillar-finance.webp' },
      { id: 'health', name: 'Sức khỏe & Sinh tồn', shortName: 'Sức khỏe & SOS', subtitle: 'Thể chất khoa học, sơ cứu chảy máu/điện giật/đột quỵ và an toàn số.', color: '#B84A39', badgeBg: 'bg-rose-50 text-rose-800', image: './assets/img/pillar-health.webp' },
      { id: 'learn', name: 'Học tập suốt đời & Trí nhớ', shortName: 'Học tập & Trí nhớ', subtitle: 'Đọc chủ động SQ3R, ghi chép Cornell và kỹ thuật chống quên khoa học.', color: '#4F772D', badgeBg: 'bg-lime-50 text-lime-800', image: './assets/img/pillar-learn.webp' },
      { id: 'legal', name: 'Pháp lý Đời sống & Công dân số', shortName: 'Pháp lý & Số', subtitle: 'Hợp đồng lao động/thuê nhà, BHXH – Thuế TNCN 2026 và dùng AI an toàn.', color: '#3B5284', badgeBg: 'bg-indigo-50 text-indigo-800', image: './assets/img/pillar-legal.webp' }
    ];

    // ==================== DATA: LOADED DYNAMICALLY FROM assets/content.json ====================
    let APP_MANIFEST = null;
    let LESSONS = [];
    const DEFAULT_PILLAR_QUIZ_COUNTS = { eq: 17, comm: 17, think: 19, time: 17, finance: 17, health: 19, learn: 17, legal: 15 };
    function getTotalQuizCount() { return QUIZ_QUESTIONS.length || (APP_MANIFEST && APP_MANIFEST.stats && APP_MANIFEST.stats.quizzes) || 192; }
    let SCENARIOS = [];
    let QUIZ_QUESTIONS = [];
    let LESSON_DEPTH = {};
    let SITUATION_HUB = [];
    let TEMPLATES_DATA = [];
    let TEMPLATE_GROUPS = [];
    let SOS_DATA = null;
    let activeTemplateGroup = 'all';
    let GLOSSARY_TERMS = [];
    let PERSONA_PACKS = {};
    let GUIDED_TRACKS = [];
    let LEGAL_2026 = {
      baseReferenceSalary: 2530000,
      bhxhCapMultiplier: 20,
      bhtnCapMultiplier: 20,
      insuranceRates: { bhxh: 0.08, bhyt: 0.015, bhtn: 0.01 },
      deductions: { personal: 15500000, dependent: 6200000 },
      pitBrackets: [
        { upTo: 10000000, rate: 0.05, quickSub: 0 },
        { upTo: 30000000, rate: 0.10, quickSub: 500000 },
        { upTo: 60000000, rate: 0.20, quickSub: 3500000 },
        { upTo: 100000000, rate: 0.30, quickSub: 9500000 },
        { upTo: null, rate: 0.35, quickSub: 14500000 }
      ],
      mentalHealthHotlines: [
        { number: '115', name: 'Cấp cứu Y tế khẩn cấp 24/7 (toàn quốc — gọi ngay nếu có nguy cơ tự hại tức thì)' },
        { number: '111', name: 'Tổng đài Quốc gia Bảo vệ Trẻ em (miễn phí 24/7)' },
        { number: '117', name: 'Tổng đài Quốc gia Tiếp nhận tin báo Bạo lực gia đình (miễn phí 24/7)' },
        { number: '096 306 1414', name: 'Đường dây nóng Ngày Mai (hỗ trợ trầm cảm & khủng hoảng tâm lý · 13h00–20h30, Thứ 4–Chủ Nhật; ngoài giờ gọi 115)' },
        { number: '1900 1267', name: 'Tổng đài CSKH & đặt lịch khám BV Tâm thần TP.HCM (không phải đường dây khẩn cấp 24/7)' }
      ]
    };

    // ==================== v12.0 ENHANCEMENTS & LAZY LOADERS ====================
    const MOD_V12 = (window.KNSModules && window.KNSModules.v12) || {};
    const lessonScrollMemory = {};
    let libViewMode = 'list'; // 'list' | 'grouped'
    async function ensureChartLoaded() {
      if (typeof window.Chart !== 'undefined') return true;
      if (MOD_V12.loadScriptOnce) {
        try { await MOD_V12.loadScriptOnce('./vendor/chart.umd.min.js'); return typeof window.Chart !== 'undefined'; } catch (e) { return false; }
      }
      return false;
    }
    async function ensureDiagramsLoaded() {
      if (typeof window.renderDiagramSVG === 'function') return true;
      if (MOD_V12.loadScriptOnce) {
        try { await MOD_V12.loadScriptOnce('./assets/js/diagrams.js'); return typeof window.renderDiagramSVG === 'function'; } catch (e) { return false; }
      }
      return false;
    }

    function copyTextSafe(text, toastMsg) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast(toastMsg)).catch(() => { fallbackCopy(text, toastMsg); });
      } else {
        fallbackCopy(text, toastMsg);
      }
    }

    function shareTextSafe(title, text) {
      if (navigator.share) {
        navigator.share({ title: title || 'Cẩm Nang Kỹ Năng Sống', text: text || '' })
          .catch((e) => {
            if (!e || e.name !== 'AbortError') copyTextSafe(text, 'Đã sao chép nội dung để chia sẻ');
          });
      } else {
        copyTextSafe(text, 'Đã sao chép nội dung để gửi đi');
      }
    }

    let activeSituationId = null;
    let showAllSituations = false;
    function renderSituationHub() {
      const pillsEl = document.getElementById('situation-hub-pills');
      if (!pillsEl) return;
      pillsEl.innerHTML = SITUATION_HUB.map((sit, idx) => {
        const active = activeSituationId === sit.id;
        const mobHide = (!showAllSituations && idx >= 6) ? 'hidden sm:block' : '';
        return `
          <button type="button" data-sit-id="${sit.id}" class="${mobHide} sit-btn v12-btn-44 text-left p-3 sm:p-3.5 rounded-xl border transition ${active ? 'bg-tealDeep text-white border-tealDeep shadow-sm' : 'bg-cream/60 border-[#E8E2D5] hover:border-tealMid'}">
            <div class="flex items-start gap-2 font-bold text-xs sm:text-sm leading-snug ${active ? 'text-white' : 'text-tealDeep'}">
              <span class="shrink-0">${sit.icon}</span><span>${escapeHtml(sit.title)}</span>
            </div>
            <p class="hidden sm:block text-[11px] mt-1 ${active ? 'text-sky-100' : 'text-slate-500'}">${escapeHtml(sit.desc)}</p>
          </button>
        `;
      }).join('') + (SITUATION_HUB.length > 6 ? `
        <button type="button" id="sit-toggle-all-btn" class="sm:hidden col-span-2 v12-btn-44 w-full py-2.5 rounded-xl border border-[#E8E2D5] bg-transparent text-tealDeep text-xs font-bold hover:bg-sand transition">
          ${showAllSituations ? 'Thu gọn danh sách tình huống' : `Xem tất cả ${SITUATION_HUB.length} tình huống`}
        </button>
      ` : '');

      pillsEl.querySelectorAll('.sit-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          activeSituationId = activeSituationId === btn.dataset.sitId ? null : btn.dataset.sitId;
          renderSituationHub();
        });
      });
      const toggleBtn = document.getElementById('sit-toggle-all-btn');
      if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
          showAllSituations = !showAllSituations;
          renderSituationHub();
        });
      }

      const detailEl = document.getElementById('situation-hub-detail');
      const sit = SITUATION_HUB.find(x => x.id === activeSituationId);
      if (!sit) { detailEl.classList.add('hidden'); return; }

      const matchedLessons = sit.lessons.map(id => LESSONS.find(l => l.id === id)).filter(Boolean);
      detailEl.classList.remove('hidden');
      detailEl.innerHTML = `
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="text-xs font-extrabold text-tealDeep">${sit.icon} Bộ giải pháp gợi ý cho: ${escapeHtml(sit.title)}</div>
          ${sit.tool ? `<button id="sit-jump-tool" class="px-3 py-1.5 rounded-lg bg-terracotta text-white text-xs font-bold hover:opacity-90 transition">${escapeHtml(sit.toolLabel)} →</button>` : ''}
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          ${matchedLessons.map(l => `
            <button data-sit-lesson="${l.id}" class="sit-open-lesson text-left p-3 rounded-xl bg-white border border-[#E8E2D5] hover:border-tealDeep transition">
              <div class="text-xs font-bold text-tealDeep leading-snug">${escapeHtml(l.title)}</div>
              <div class="text-[11px] text-slate-500 mt-1 line-clamp-2">${escapeHtml(l.summary)}</div>
            </button>
          `).join('')}
        </div>
      `;
      detailEl.querySelectorAll('.sit-open-lesson').forEach(b => b.addEventListener('click', () => openLessonModal(b.dataset.sitLesson)));
      const jumpTool = document.getElementById('sit-jump-tool');
      if (jumpTool) jumpTool.addEventListener('click', () => { state.activeToolTab = sit.tool; switchView('tools', { openToolOnMobile: true }); });
    }

    const MOD_CALC = (window.KNSModules && window.KNSModules.calculators) || {};
    const MOD_DT = (window.KNSModules && window.KNSModules.decisionTrees) || {};
    const MOD_TPL_SOS = (window.KNSModules && window.KNSModules.templatesSos) || {};
    const MOD_SCEN = (window.KNSModules && window.KNSModules.scenarios) || {};
    const MOD_DIAG_MOB = (window.KNSModules && window.KNSModules.mobileDiagrams) || {};
    const MOD_GESTURES = (window.KNSModules && window.KNSModules.gestures) || {};
    const MOD_BKTHEME = (window.KNSModules && window.KNSModules.backupTheme) || {};
    const MOD_SEARCH = (window.KNSModules && window.KNSModules.searchSpotlight) || {};

    function extractTemplateVars(body) { return MOD_TPL_SOS.extractTemplateVars ? MOD_TPL_SOS.extractTemplateVars(body) : []; }
    function applyTemplateVars(body, valuesMap) { return MOD_TPL_SOS.applyTemplateVars ? MOD_TPL_SOS.applyTemplateVars(body, valuesMap) : (body || ''); }

    let tplVarValues = {};
    function getAutoFillValueForKey(varKey) {
      const af = state.userAutoFill || {};
      const k = normalizeVi(varKey);
      if (af.email && k.includes('email')) return af.email;
      if (af.phone && (k.includes('sdt') || k.includes('dien thoai') || k.includes('so dien thoai'))) return af.phone;
      if (af.role && (k.includes('chuc danh') || k.includes('vi tri') || k.includes('vai tro'))) return af.role;
      if (af.name && (k.includes('ten cua ban') || k === 'ho ten' || k === 'ho va ten' || k === 'ten ban' || k === 'ten toi')) return af.name;
      return '';
    }
    function buildMergedTemplateValues(idx, vars) {
      const merged = {};
      (vars || []).forEach(v => {
        const autoVal = getAutoFillValueForKey(v);
        if (autoVal) merged[v] = autoVal;
      });
      const manual = tplVarValues[idx] || {};
      Object.entries(manual).forEach(([k, val]) => {
        if (val !== undefined) merged[k] = val;
      });
      return merged;
    }
    function syncAutoFillUI() {
      const af = state.userAutoFill || {};
      const map = { 'af-name': af.name || '', 'af-phone': af.phone || '', 'af-email': af.email || '', 'af-role': af.role || '' };
      Object.entries(map).forEach(([id, v]) => {
        const el = document.getElementById(id);
        if (el && el.value !== v) el.value = v;
      });
      const filledCount = Object.values(map).filter(v => v.trim().length > 0).length;
      const st = document.getElementById('tpl-autofill-status');
      if (st) st.textContent = filledCount > 0 ? `Đã lưu ${filledCount}/4 mục` : 'Chưa đặt';
    }
    function renderTemplatesTool() {
      const grid = document.getElementById('templates-grid');
      if (!grid) return;
      if (!templatesLoaded) {
        grid.innerHTML = '<div class="col-span-full text-xs text-slate-500 py-6 text-center">Đang tải kho 32 mẫu biểu...</div>';
        ensureTemplatesLoaded().then(() => renderTemplatesTool()).catch(() => {
          grid.innerHTML = '<div class="col-span-full text-xs text-rose-600 py-6 text-center">Không thể tải kho mẫu biểu. Hãy kiểm tra kết nối.</div>';
        });
        return;
      }
      const filterBar = document.getElementById('templates-group-filters');
      const countBadge = document.getElementById('templates-count-badge');
      if (!grid) return;
      syncAutoFillUI();

      const pinnedSet = new Set(Array.isArray(state.pinnedTemplates) ? state.pinnedTemplates : []);
      const groups = TEMPLATE_GROUPS.length ? TEMPLATE_GROUPS : [...new Set(TEMPLATES_DATA.map(t => t.group || t.tag).filter(Boolean))];
      if (filterBar) {
        const allGroups = [{ key: 'all', label: `Tất cả (${TEMPLATES_DATA.length})` }].concat(
          pinnedSet.size ? [{ key: '__pinned__', label: `Đã ghim (${pinnedSet.size})` }] : [],
          groups.map(g => ({
            key: g,
            label: `${g} (${TEMPLATES_DATA.filter(t => (t.group || t.tag) === g).length})`
          }))
        );
        filterBar.innerHTML = allGroups.map(g => `
          <button type="button" data-tpl-group="${escapeHtml(g.key)}" class="tpl-group-pill shrink-0 px-3 py-1.5 rounded-xl text-xs font-bold transition ${activeTemplateGroup === g.key ? 'is-active' : 'bg-sand text-slate-700 hover:opacity-90'}">
            ${escapeHtml(g.label)}
          </button>
        `).join('');
        filterBar.querySelectorAll('.tpl-group-pill').forEach(btn => {
          btn.addEventListener('click', () => {
            activeTemplateGroup = btn.dataset.tplGroup || 'all';
            renderTemplatesTool();
          });
        });
      }

      const indexed = TEMPLATES_DATA.map((tpl, idx) => ({ tpl, idx, pinned: pinnedSet.has(idx) }))
        .filter(({ tpl, pinned }) => {
          if (activeTemplateGroup === '__pinned__') return pinned;
          return activeTemplateGroup === 'all' || (tpl.group || tpl.tag) === activeTemplateGroup;
        })
        .sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || a.idx - b.idx);

      if (countBadge) countBadge.textContent = `${indexed.length}/${TEMPLATES_DATA.length} mẫu`;

      grid.innerHTML = indexed.map(({ tpl, idx, pinned }) => {
        const vars = extractTemplateVars(tpl.body);
        const vals = buildMergedTemplateValues(idx, vars);
        const renderedBody = applyTemplateVars(tpl.body, vals);
        const groupLabel = tpl.group || tpl.tag;
        return `
        <div data-tpl-idx="${idx}" class="bg-white rounded-lg border ${pinned ? 'border-amber-300' : 'border-[#E8E2D5]'} p-5 flex flex-col justify-between space-y-3">
          <div class="space-y-2.5">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex flex-wrap items-center gap-1.5 min-w-0">
                <span class="text-[10px] font-bold tracking-normal px-2.5 py-0.5 rounded-full bg-sageLight text-tealDeep">${escapeHtml(groupLabel)}</span>
                ${pinned ? '<span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800">Đã ghim</span>' : ''}
                ${tpl.tag && tpl.tag !== groupLabel ? `<span class="text-[10px] font-medium px-2 py-0.5 rounded-full bg-sand text-slate-600">${escapeHtml(tpl.tag)}</span>` : ''}
              </div>
              <div class="flex items-center gap-1.5 shrink-0">
                <button type="button" data-pin-tpl="${idx}" class="pin-tpl-btn px-2 py-1.5 rounded-lg border ${pinned ? 'bg-amber-50 border-amber-300 text-amber-800' : 'border-slate-200 text-slate-500 hover:bg-sand'} text-xs font-bold transition" title="${pinned ? 'Bỏ ghim mẫu' : 'Ghim mẫu hay dùng'}" aria-label="Ghim mẫu">★</button>
                <button type="button" data-share-tpl="${idx}" class="share-tpl-btn px-2.5 py-1.5 rounded-lg bg-sand text-tealDeep text-xs font-bold hover:opacity-90 transition flex items-center gap-1" title="Chia sẻ qua iOS">
                  <i data-lucide="share-2" class="w-3.5 h-3.5"></i>
                </button>
                <button type="button" data-copy-tpl="${idx}" class="copy-tpl-btn px-3 py-1.5 rounded-lg bg-tealDeep text-white text-xs font-bold hover:bg-tealMid transition flex items-center gap-1">
                  <i data-lucide="copy" class="w-3.5 h-3.5"></i> Sao chép
                </button>
              </div>
            </div>
            <h3 class="font-extrabold text-tealDeep text-sm sm:text-base">${escapeHtml(tpl.title)}</h3>
            ${vars.length ? `
              <details class="rounded-xl bg-sand/50 border border-[#E8E2D5] px-3 py-2">
                <summary class="text-xs font-bold text-tealDeep cursor-pointer select-none min-h-[36px] flex items-center">Điền nhanh ${vars.length} trường thông tin [...]</summary>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-2">
                  ${vars.map((v, vIdx) => `
                    <label class="block space-y-1">
                      <span class="block text-[11px] font-bold text-slate-600 truncate">${escapeHtml(v)}</span>
                      <input type="text" data-tpl-var-idx="${idx}" data-tpl-var-key="${escapeHtml(v)}" aria-label="${escapeHtml(v)}" value="${escapeHtml(vals[v] || '')}" placeholder="Nhập ${escapeHtml(v)}..." class="tpl-var-input w-full px-3 py-2 min-h-[44px] rounded-xl border border-slate-200 bg-white text-xs focus:outline-none focus:ring-2 focus:ring-tealMid/30" />
                    </label>
                  `).join('')}
                </div>
              </details>
            ` : ''}
            ${(() => {
              const checkLines = (tpl.body || '').split('\n').filter(ln => ln.trim().startsWith('[ ]') || ln.trim().startsWith('☐'));
              if (!checkLines.length) return '';
              return `
                <div class="rounded-xl bg-sageLight/50 border border-sage/30 p-3 space-y-1.5">
                  <div class="text-[11px] font-extrabold tracking-normal text-tealDeep">✓ Đánh dấu kiểm tra trực tiếp (${checkLines.length} mục)</div>
                  ${checkLines.map((ln, ci) => {
                    const cleanText = ln.trim().replace(/^(\[ \]|☐)\s*/, '');
                    return `
                      <label class="flex items-start gap-2.5 py-1 cursor-pointer text-xs text-slate-700 leading-snug">
                        <input type="checkbox" class="tpl-inline-check mt-0.5 w-4 h-4 rounded accent-tealDeep shrink-0" aria-label="${escapeHtml(cleanText.slice(0, 60))}" />
                        <span>${escapeHtml(cleanText)}</span>
                      </label>`;
                  }).join('')}
                </div>`;
            })()}
            <pre data-tpl-preview="${idx}" class="whitespace-pre-wrap font-sans text-xs text-slate-600 bg-cream p-3.5 rounded-xl border border-[#E8E2D5] leading-relaxed">${escapeHtml(renderedBody)}</pre>
          </div>
        </div>
      `;
      }).join('');

      grid.querySelectorAll('.tpl-var-input').forEach(inp => {
        inp.addEventListener('input', () => {
          const idx = Number(inp.dataset.tplVarIdx);
          const key = inp.dataset.tplVarKey;
          if (!tplVarValues[idx]) tplVarValues[idx] = {};
          tplVarValues[idx][key] = inp.value;
          const pre = grid.querySelector(`[data-tpl-preview="${idx}"]`);
          if (pre && TEMPLATES_DATA[idx]) {
            const vars = extractTemplateVars(TEMPLATES_DATA[idx].body);
            pre.textContent = applyTemplateVars(TEMPLATES_DATA[idx].body, buildMergedTemplateValues(idx, vars));
          }
        });
      });

      grid.querySelectorAll('.pin-tpl-btn').forEach(b => {
        b.addEventListener('click', () => {
          const idx = Number(b.dataset.pinTpl);
          if (!Array.isArray(state.pinnedTemplates)) state.pinnedTemplates = [];
          const pos = state.pinnedTemplates.indexOf(idx);
          if (pos >= 0) {
            state.pinnedTemplates.splice(pos, 1);
            if (activeTemplateGroup === '__pinned__' && state.pinnedTemplates.length === 0) activeTemplateGroup = 'all';
            showToast('Đã bỏ ghim mẫu biểu');
          } else {
            state.pinnedTemplates.push(idx);
            showToast('Đã ghim mẫu biểu lên đầu danh sách');
          }
          saveState();
          renderTemplatesTool();
        });
      });

      grid.querySelectorAll('.copy-tpl-btn').forEach(b => {
        b.addEventListener('click', () => {
          const idx = Number(b.dataset.copyTpl);
          const vars = extractTemplateVars(TEMPLATES_DATA[idx].body);
          const textToCopy = applyTemplateVars(TEMPLATES_DATA[idx].body, buildMergedTemplateValues(idx, vars));
          copyTextSafe(textToCopy, 'Đã sao chép mẫu biểu (kèm thông tin đã điền)');
        });
      });
      grid.querySelectorAll('.share-tpl-btn').forEach(b => {
        b.addEventListener('click', () => {
          const idx = Number(b.dataset.shareTpl);
          const tpl = TEMPLATES_DATA[idx];
          if (!tpl) return;
          const vars = extractTemplateVars(tpl.body);
          const textToShare = applyTemplateVars(tpl.body, buildMergedTemplateValues(idx, vars));
          shareTextSafe(tpl.title, textToShare);
        });
      });
      refreshIcons();
    }

    function renderSosTool() {
      const root = document.getElementById('sos-dynamic-root');
      if (!root || !SOS_DATA || !MOD_TPL_SOS.renderSosMarkup) return;
      root.innerHTML = MOD_TPL_SOS.renderSosMarkup(SOS_DATA, escapeHtml);
    }

    // ==================== TIER 1, 2, 3 DATA: CASE STUDIES, EDGE CASES, LIFE-STAGES, BUILDER & DIAGNOSTIC ====================
    // LESSON_DEPTH populated from assets/content.json

    const { PILLAR_DEFAULT_DEPTH, getLessonStages, BUILDER_CONFIG, DIAGNOSTIC_QUESTIONS } = window.KNS_FRAMEWORK_DATA;

    let activeBuilderMode = 'nvc';
    function renderBuilder() {
      const cfg = BUILDER_CONFIG[activeBuilderMode];
      const fieldsEl = document.getElementById('builder-fields');
      if (!fieldsEl) return;
      fieldsEl.innerHTML = cfg.fields.map((f, i) => `
        <div>
          <label for="b-inp-${i}" class="block text-xs font-bold text-slate-700 mb-1">${escapeHtml(f.label)}</label>
          <textarea id="b-inp-${i}" rows="2" placeholder="${escapeHtml(f.ph)}" class="builder-inp w-full p-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-tealMid/30"></textarea>
        </div>
      `).join('');

      const updateOut = () => {
        const vals = cfg.fields.map((_, i) => (document.getElementById(`b-inp-${i}`)?.value || '').trim());
        document.getElementById('builder-output').textContent = cfg.compose(vals);
      };
      fieldsEl.querySelectorAll('.builder-inp').forEach(inp => inp.addEventListener('input', updateOut));
      document.getElementById('builder-fill-sample').onclick = () => {
        cfg.sample.forEach((txt, i) => { const el = document.getElementById(`b-inp-${i}`); if (el) el.value = txt; });
        updateOut();
      };
      document.getElementById('builder-copy-btn').onclick = () => copyTextSafe(document.getElementById('builder-output').textContent, 'Đã sao chép đoạn văn hoàn chỉnh');
      const builderShareBtn = document.getElementById('builder-share-btn');
      if (builderShareBtn) builderShareBtn.onclick = () => shareTextSafe('Khung thực hành — Cẩm Nang Kỹ Năng Sống', document.getElementById('builder-output').textContent);
      updateOut();
    }

    // 16-Question Objective Behavioral Diagnostic (2 per Pillar) (Tier 3)
    // DIAGNOSTIC_QUESTIONS loaded from ./assets/js/modules/framework-data.js

    function renderDiagnosticBox() {
      const box = document.getElementById('diagnostic-box');
      if (!box) return;
      box.innerHTML = `
        <div class="text-xs font-bold text-tealDeep">Chấm mức độ đúng với thói quen thực tế của bạn (1 = Hiếm khi · 5 = Luôn luôn):</div>
        <div class="space-y-2.5 max-h-72 overflow-y-auto pr-1">
          ${DIAGNOSTIC_QUESTIONS.map((dq, i) => `
            <div class="p-2.5 rounded-xl bg-white border border-[#E8E2D5] space-y-1.5">
              <div class="text-xs text-slate-700 font-medium">${i + 1}. ${escapeHtml(dq.q)}</div>
              <div class="flex items-center gap-2 text-[11px]">
                ${[1,2,3,4,5].map(v => `<label class="flex items-center gap-1 cursor-pointer px-2 py-0.5 rounded bg-sand/70 hover:bg-sageLight"><input type="radio" name="diag_${i}" value="${v}" ${v===3?'checked':''} class="accent-tealDeep" /><span>${v}</span></label>`).join('')}
              </div>
            </div>
          `).join('')}
        </div>
        <div class="flex justify-end gap-2 pt-1">
          <button id="diag-cancel-btn" class="px-3.5 py-2 rounded-xl bg-sand text-slate-700 text-xs font-bold">Đóng</button>
          <button id="diag-apply-btn" class="px-4 py-2 rounded-xl bg-tealDeep text-white text-xs font-bold hover:bg-tealMid">Tính điểm & Cập nhật Radar</button>
        </div>
      `;
      document.getElementById('diag-cancel-btn').addEventListener('click', () => box.classList.add('hidden'));
      document.getElementById('diag-apply-btn').addEventListener('click', () => {
        const sums = {};
        PILLARS.forEach(p => sums[p.id] = 0);
        DIAGNOSTIC_QUESTIONS.forEach((dq, i) => {
          const checked = box.querySelector(`input[name="diag_${i}"]:checked`);
          sums[dq.p] += checked ? Number(checked.value) : 3;
        });
        PILLARS.forEach(p => { state.wheelScores[p.id] = Math.max(1, Math.min(10, sums[p.id])); });
        saveState();
        box.classList.add('hidden');
        renderAssessment();
        showToast('Đã tính điểm Radar khách quan & cập nhật Lộ trình 7 ngày!');
      });
    }

    // ==================== GLOSSARY DATA (30 CORE TERMS) & BHTN 2026 CALC ====================
    // GLOSSARY_TERMS populated from assets/content.json

    function renderGlossary(query = '') {
      const grid = document.getElementById('glossary-grid');
      if (!grid) return;
      if (!glossaryLoaded) {
        grid.innerHTML = '<div class="col-span-full text-xs text-slate-500 py-4 text-center">Đang tải từ điển thuật ngữ...</div>';
        ensureGlossaryLoaded().then(() => renderGlossary(query)).catch(() => {
          grid.innerHTML = '<div class="col-span-full text-xs text-rose-600 py-4 text-center">Không thể tải từ điển thuật ngữ.</div>';
        });
        return;
      }
      const q = query.trim();
      const list = q ? GLOSSARY_TERMS.filter(g => matchesViQuery(g.term + ' ' + g.cat + ' ' + g.def, q)) : GLOSSARY_TERMS;
      if (list.length === 0) {
        grid.innerHTML = '<div class="col-span-full text-xs text-slate-500 py-4 text-center">Không tìm thấy thuật ngữ phù hợp.</div>';
        return;
      }
      grid.innerHTML = list.map(g => `
        <div class="p-3.5 rounded-xl bg-cream border border-[#E8E2D5] space-y-1">
          <div class="flex items-center justify-between gap-2">
            <strong class="text-xs sm:text-sm text-tealDeep">${escapeHtml(g.term)}</strong>
            <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-sageLight text-tealDeep shrink-0">${escapeHtml(g.cat)}</span>
          </div>
          <p class="text-xs text-slate-600 leading-relaxed">${escapeHtml(g.def)}</p>
        </div>
      `).join('');
    }

    function updateBHTN2026() {
      const avgSal = Math.max(0, Number(document.getElementById('bhtn-avg-sal')?.value) || 0);
      const paidMonths = Math.max(0, Math.round(Number(document.getElementById('bhtn-months-paid')?.value) || 0));
      const minRegion = Number(document.getElementById('bhtn-region')?.value) || ((MOD_CALC.getDefaultRegionMin ? MOD_CALC.getDefaultRegionMin(LEGAL_2026) : 5310000));
      const r = MOD_CALC.calcBHTN2026(avgSal, paidMonths, minRegion);
      document.getElementById('bhtn-monthly-val').textContent = formatVND(r.monthly);
      document.getElementById('bhtn-duration-val').textContent = r.duration > 0 ? `${r.duration} tháng` : 'Chưa đủ 12 tháng';
      document.getElementById('bhtn-total-val').textContent = formatVND(r.total);
      document.getElementById('bhtn-note').textContent = !r.eligible
        ? 'Cần đóng đủ tối thiểu 12 tháng BHTN trong 24 tháng trước khi nghỉ (hoặc 36 tháng với HĐ từ 1–dưới 12 tháng) để đủ điều kiện hưởng.'
        : `Trần trợ cấp vùng chọn là ${formatVND(r.cap)}/tháng. Tính hưởng từ ngày làm việc thứ 11 sau khi nộp đủ hồ sơ (nộp trong 3 tháng kể từ ngày nghỉ việc đúng luật), kèm hỗ trợ học phí & tiền ăn nếu tham gia đào tạo nghề.`;
    }

    // ==================== FINAL POLISH JS: WEEKLY REVIEW, NET->GROSS, DEBT CALC & DECISION TREES ====================
    let DECISION_TREES = {};

    function evaluateDecisionTree(tree, yesCount, ans) {
      return MOD_DT.evaluateDecisionTree ? MOD_DT.evaluateDecisionTree(tree, yesCount, ans, LEGAL_2026) : { verdict: '', color: 'blue', msg: '' };
    }

    let activeDTree = 'job';
    let dTreeAnswers = {};
    function renderDecisionTree() {
      if (!decisionTreesLoaded) {
        const stage = document.getElementById('decision-stage');
        if (stage) stage.innerHTML = '<div class="text-xs text-slate-500 py-6 text-center">Đang tải 12 cây quyết định...</div>';
        ensureDecisionTreesLoaded().then(() => renderDecisionTree()).catch(() => {
          if (stage) stage.innerHTML = '<div class="text-xs text-rose-600 py-6 text-center">Không thể tải cây quyết định.</div>';
        });
        return;
      }
      const tree = DECISION_TREES[activeDTree];
      if (!tree) return;
      if (!dTreeAnswers[activeDTree]) dTreeAnswers[activeDTree] = tree.questions.map(() => null);
      const ans = dTreeAnswers[activeDTree];
      const answeredCount = ans.filter(v => v !== null).length;
      const allAnswered = answeredCount === tree.questions.length;
      const yesCount = ans.filter(v => v === true).length;
      const res = allAnswered ? evaluateDecisionTree(tree, yesCount, ans) : null;
      const colorMap = {
        emerald: 'bg-emerald-50 border-emerald-300 text-emerald-950',
        amber: 'bg-amber-50 border-amber-300 text-amber-950',
        rose: 'bg-rose-50 border-rose-300 text-rose-950',
        blue: 'bg-blue-50 border-blue-300 text-blue-900'
      };
      const stage = document.getElementById('decision-stage');
      if (!stage) return;
      stage.innerHTML = `
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h3 class="text-base font-extrabold text-tealDeep">${escapeHtml(tree.title)}</h3>
          <span class="text-xs font-semibold text-slate-500">Đã trả lời: ${answeredCount}/${tree.questions.length}</span>
        </div>
        <div class="space-y-2.5">
          ${tree.questions.map((q, i) => `
            <div class="p-3 rounded-xl bg-white border border-[#E8E2D5] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <span class="text-xs sm:text-sm text-slate-700 font-medium flex-1 min-w-[200px]">${i + 1}. ${escapeHtml(q)}</span>
              <div class="flex gap-1.5 shrink-0">
                <button type="button" data-dt-q="${i}" data-dt-v="1" class="dt-ans-btn px-3.5 py-2 rounded-lg text-xs font-bold ${ans[i] === true ? 'bg-tealDeep text-white' : 'bg-sand text-slate-700'}">Có</button>
                <button type="button" data-dt-q="${i}" data-dt-v="0" class="dt-ans-btn px-3.5 py-2 rounded-lg text-xs font-bold ${ans[i] === false ? 'bg-terracotta text-white' : 'bg-sand text-slate-700'}">Không</button>
              </div>
            </div>
          `).join('')}
        </div>
        ${allAnswered ? `
          <div class="p-4 rounded-lg border-2 ${colorMap[res.color] || colorMap.blue} space-y-2">
            <div class="text-sm sm:text-base font-extrabold">${escapeHtml(res.verdict)}</div>
            <p class="text-xs sm:text-sm leading-relaxed">${escapeHtml(res.msg)}</p>
            ${activeDTree === 'mental' ? `
              <div class="flex flex-wrap gap-2 pt-1">
                <a href="tel:115" class="px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-bold">Gọi 115 (Cấp cứu 24/7)</a>
                <a href="tel:111" class="px-3 py-1.5 rounded-lg bg-white border border-rose-300 text-rose-800 text-xs font-bold">Gọi 111 (Trẻ em 24/7)</a>
                <a href="tel:117" class="px-3 py-1.5 rounded-lg bg-white border border-rose-300 text-rose-800 text-xs font-bold">Gọi 117 (Bạo lực GĐ 24/7)</a>
                <a href="tel:0963061414" class="px-3 py-1.5 rounded-lg bg-white border border-rose-300 text-rose-800 text-xs font-bold">Gọi 096 306 1414 (Ngày Mai · 13h–20h30 T4–CN)</a>
              </div>
            ` : ''}
            ${activeDTree === 'emergency_er' && res.color === 'rose' ? `
              <div class="flex flex-wrap gap-2 pt-1">
                <a href="tel:115" class="px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-bold">Gọi 115 ngay (Cấp cứu 24/7)</a>
              </div>
            ` : ''}
            <button id="dt-open-lesson" type="button" class="text-xs font-bold underline pt-1">Đọc chuyên đề nền tảng liên quan →</button>
          </div>
        ` : `
          <div class="p-4 rounded-lg border border-dashed border-slate-300 bg-white/70 text-xs sm:text-sm text-slate-600 text-center">
            Hãy chọn <strong>Có</strong> hoặc <strong>Không</strong> cho đủ cả ${tree.questions.length} câu hỏi trên để xem khuyến nghị phù hợp.
          </div>
        `}
      `;
      stage.querySelectorAll('.dt-ans-btn').forEach(b => b.addEventListener('click', () => {
        ans[Number(b.dataset.dtQ)] = b.dataset.dtV === '1';
        renderDecisionTree();
      }));
      const dtOpenBtn = document.getElementById('dt-open-lesson');
      if (dtOpenBtn) dtOpenBtn.addEventListener('click', () => openLessonModal(tree.lessonId));
    }

    // Debt Snowball vs. Avalanche Simulator
    function simulateDebt(debts, budget, strategy) {
      let items = debts.filter(d => d.bal > 0).map(d => ({ ...d }));
      if (!items.length) return { months: 0, interest: 0, impossible: false };
      if (budget <= 0) return { months: 360, interest: 0, impossible: true };
      let months = 0, totalInt = 0;
      while (items.some(d => d.bal > 0.5) && months < 360) {
        months += 1;
        let monthIntSum = 0;
        items.forEach(d => {
          if (d.bal > 0) { const mi = d.bal * (d.rate / 100 / 12); d.bal += mi; totalInt += mi; monthIntSum += mi; }
        });
        if (months === 1 && budget <= monthIntSum) return { months: 360, interest: totalInt, impossible: true };
        items.sort((a, b) => strategy === 'avalanche' ? b.rate - a.rate : a.bal - b.bal);
        let rem = budget;
        for (const d of items) {
          if (d.bal <= 0 || rem <= 0) continue;
          const pay = Math.min(d.bal, rem);
          d.bal -= pay; rem -= pay;
        }
      }
      return { months, interest: Math.round(totalInt), impossible: months >= 360 };
    }

    function updateDebtComparison() {
      const budget = Math.max(0, Number(document.getElementById('debt-monthly-budget')?.value) || 0);
      const rows = Array.from(document.querySelectorAll('.debt-row'));
      const debts = rows.map(r => ({
        name: r.querySelector('.d-name').value || 'Khoản nợ',
        bal: Math.max(0, Number(r.querySelector('.d-bal').value) || 0),
        rate: Math.max(0, Number(r.querySelector('.d-rate').value) || 0)
      }));
      const av = simulateDebt(debts, budget, 'avalanche');
      const sb = simulateDebt(debts, budget, 'snowball');
      if (av.impossible && sb.impossible) {
        document.getElementById('debt-av-months').textContent = 'Quá hạn (>30 năm)';
        document.getElementById('debt-av-int').textContent = '—';
        document.getElementById('debt-sb-months').textContent = 'Quá hạn (>30 năm)';
        document.getElementById('debt-sb-int').textContent = '—';
        document.getElementById('debt-summary-note').textContent = 'Tiền trả nợ hàng tháng đang quá thấp so với lãi phát sinh — cần tăng ngân sách trả nợ hoặc đàm phán giảm lãi suất ngay.';
        return;
      }
      document.getElementById('debt-av-months').textContent = av.impossible ? 'Quá hạn (>30 năm)' : `${av.months} tháng`;
      document.getElementById('debt-av-int').textContent = av.impossible ? '—' : formatVND(av.interest);
      document.getElementById('debt-sb-months').textContent = sb.impossible ? 'Quá hạn (>30 năm)' : `${sb.months} tháng`;
      document.getElementById('debt-sb-int').textContent = sb.impossible ? '—' : formatVND(sb.interest);
      if (sb.impossible && !av.impossible) {
        document.getElementById('debt-summary-note').textContent = 'Với mức trả này, Snowball vượt quá 30 năm trong khi Avalanche vẫn xóa được nợ. Hãy ưu tiên Avalanche hoặc tăng tiền trả hàng tháng.';
        return;
      }
      if (av.impossible && !sb.impossible) {
        document.getElementById('debt-summary-note').textContent = 'Với mức trả này, Avalanche vượt quá 30 năm trong khi Snowball xóa được nợ trước. Hãy cân nhắc tăng tiền trả hàng tháng.';
        return;
      }
      const saved = Math.max(0, sb.interest - av.interest);
      document.getElementById('debt-summary-note').textContent = saved > 0
        ? `Chiến lược Avalanche giúp bạn tiết kiệm được ${formatVND(saved)} tiền lãi so với Snowball. Nếu cần động lực xóa nhanh từng khoản nhỏ, chọn Snowball. (Mô hình minh họa chưa tách khoản trả tối thiểu từng thẻ.)`
        : 'Cả hai chiến lược cho kết quả tương đương với cấu trúc nợ hiện tại — hãy duy trì đều đặn mức trả hàng tháng!';
    }

    // Centralized Notes & Micro-Action Journal (v8.1)
    function renderProfileJournal() {
      const listEl = document.getElementById('profile-journal-list');
      const countEl = document.getElementById('profile-journal-count');
      if (!listEl) return;
      const entries = [];
      LESSONS.forEach(l => {
        const note = (state.lessonNotes && state.lessonNotes[l.id] || '').trim();
        const ma = state.microActions && state.microActions[l.id];
        const maLog = (ma && ma.log || '').trim();
        const maDone = Boolean(ma && ma.done);
        if (note || maLog || maDone) {
          entries.push({ lesson: l, note, maLog, maDone });
        }
      });
      if (countEl) countEl.textContent = `${entries.length} mục`;
      if (!entries.length) {
        listEl.innerHTML = '<div class="text-xs text-slate-500 italic p-3 rounded-xl bg-cream border border-[#E8E2D5]">Chưa có ghi chú hay bài tập 2 phút nào. Hãy mở 1 chuyên đề và chuyển sang tab Thực hành để lưu đúc kết đầu tiên!</div>';
        return;
      }
      listEl.innerHTML = entries.map(e => `
        <div class="p-3.5 rounded-xl bg-cream border border-[#E8E2D5] space-y-1.5">
          <div class="flex items-center justify-between gap-2">
            <div class="text-xs sm:text-sm font-extrabold text-tealDeep">${escapeHtml(e.lesson.title)}</div>
            <button type="button" data-journal-open="${escapeHtml(e.lesson.id)}" class="shrink-0 text-xs font-bold text-terracotta hover:underline">Mở bài →</button>
          </div>
          ${e.maDone || e.maLog ? `<div class="text-xs text-emerald-800"><strong>${e.maDone ? '✓ Bài tập 2 phút:' : '• Nháp bài tập:'}</strong> ${escapeHtml(e.maLog || 'Đã hoàn thành')}</div>` : ''}
          ${e.note ? `<div class="text-xs text-slate-700 leading-relaxed"><strong>Ghi chú:</strong> ${escapeHtml(e.note)}</div>` : ''}
        </div>
      `).join('');
      listEl.querySelectorAll('[data-journal-open]').forEach(btn => {
        btn.addEventListener('click', () => openLessonModal(btn.dataset.journalOpen));
      });
    }

    // Sub-tab switchers for Library, Assess & Budget (iPhone 13 Pro Max UX)
    let activeLibTab = 'lessons';
    function setLibrarySubTab(tab) {
      activeLibTab = ['lessons', 'personas', 'glossary'].includes(tab) ? tab : 'lessons';
      document.querySelectorAll('[data-lib-pane]').forEach(p => p.classList.toggle('hidden', p.dataset.libPane !== activeLibTab));
      document.querySelectorAll('.lib-subtab-btn').forEach(b => {
        const act = b.dataset.libTab === activeLibTab;
        b.classList.toggle('is-active', act);
        b.classList.toggle('text-slate-600', !act);
        b.setAttribute('aria-selected', act ? 'true' : 'false');
      });
    }

    let activeAssessTab = 'flashcards';
    function setAssessSubTab(tab) {
      activeAssessTab = ['flashcards', 'scenarios', 'quiz', 'radar'].includes(tab) ? tab : 'flashcards';
      document.querySelectorAll('[data-assess-pane]').forEach(p => p.classList.toggle('hidden', p.dataset.assessPane !== activeAssessTab));
      document.querySelectorAll('.assess-subtab-btn').forEach(b => {
        const act = b.dataset.assessTab === activeAssessTab;
        b.classList.toggle('is-active', act);
        b.classList.toggle('text-slate-600', !act);
        b.setAttribute('aria-selected', act ? 'true' : 'false');
      });
      if (activeAssessTab === 'radar' && assessRadarChart) {
        assessRadarChart.resize();
        assessRadarChart.update();
      }
    }

    let activeProfileTab = 'roadmap';
    function setProfileSubTab(tab) {
      activeProfileTab = ['roadmap', 'journal', 'badges'].includes(tab) ? tab : 'roadmap';
      document.querySelectorAll('[data-profile-pane]').forEach(p => p.classList.toggle('hidden', p.dataset.profilePane !== activeProfileTab));
      document.querySelectorAll('.profile-subtab-btn').forEach(b => {
        const act = b.dataset.profileTab === activeProfileTab;
        b.classList.toggle('is-active', act);
        b.classList.toggle('text-slate-600', !act);
        b.setAttribute('aria-selected', act ? 'true' : 'false');
      });
      if (activeProfileTab === 'roadmap' && state.activeView === 'profile') {
        renderRadarChart('homeRadarChart', 'home');
      }
    }

    let activeBudgetSub = 'alloc';
    function setBudgetSubTab(sub) {
      activeBudgetSub = ['alloc', 'grossnet', 'compound', 'bhtn', 'debt'].includes(sub) ? sub : 'alloc';
      document.querySelectorAll('[data-budget-pane]').forEach(p => p.classList.toggle('hidden', p.dataset.budgetPane !== activeBudgetSub));
      document.querySelectorAll('.budget-sub-btn').forEach(b => {
        const act = b.dataset.budgetSub === activeBudgetSub;
        b.classList.toggle('is-active', act);
        b.classList.toggle('bg-sand', !act);
        b.classList.toggle('text-slate-700', !act);
        b.setAttribute('aria-selected', act ? 'true' : 'false');
      });
      if (activeBudgetSub === 'alloc') updateBudgetCalc();
      if (activeBudgetSub === 'grossnet') updateGrossNet2026();
      if (activeBudgetSub === 'compound') updateCompoundCalc();
      if (activeBudgetSub === 'bhtn') updateBHTN2026();
      if (activeBudgetSub === 'debt') updateDebtComparison();
    }

    function syncMoneyReadoutHints() {
      ['budget-income-input', 'gn-gross', 'gn-ins-custom', 'gn-exempt-allowance', 'ci-principal', 'ci-monthly', 'bhtn-avg-sal', 'debt-monthly-budget'].forEach(id => {
        const inp = document.getElementById(id);
        if (!inp) return;
        let hint = document.getElementById(`${id}-hint`);
        if (!hint) {
          hint = document.createElement('div');
          hint.id = `${id}-hint`;
          hint.className = 'money-readout-hint whitespace-nowrap';
          inp.insertAdjacentElement('afterend', hint);
        }
        const v = Number(inp.value) || 0;
        hint.textContent = v > 0 ? `= ${formatVND(v)}` : '';
      });
    }

    function checkAnnualLegalFreshness() {
      const alertEl = document.getElementById('legal-freshness-alert');
      if (!alertEl || !APP_MANIFEST || !APP_MANIFEST.nextAnnualReviewDate) return;
      const today = getTodayISO();
      const reviewDate = APP_MANIFEST.nextAnnualReviewDate;
      if (today > reviewDate) {
        alertEl.innerHTML = `<strong>Lưu ý đối chiếu định kỳ:</strong> Thông số Thuế TNCN, lương tối thiểu vùng &amp; BHTN hiện đang theo mốc 2026 (đã quá hạn rà soát từ ${escapeHtml(reviewDate)}). Hãy kiểm tra văn bản 2027 mới nhất khi áp dụng thực tế.`;
        alertEl.classList.remove('hidden');
      } else {
        const msPerDay = 86400000;
        const diffDays = Math.ceil((new Date(reviewDate + 'T00:00:00') - new Date(today + 'T00:00:00')) / msPerDay);
        if (diffDays >= 0 && diffDays <= 30) {
          alertEl.innerHTML = `<strong>Sắp đến kỳ rà soát pháp lý (${escapeHtml(reviewDate)}):</strong> Thông số Thuế TNCN, lương tối thiểu vùng &amp; BHTN hiện theo mốc 2026 (còn ${diffDays} ngày tới lịch cập nhật định kỳ năm 2027).`;
          alertEl.classList.remove('hidden');
        }
      }
    }

    // Weekly Review Persistence
    function renderWeeklyReviewHistory() {
      const list = state.weeklyReviews || [];
      const cntEl = document.getElementById('wr-count');
      if (cntEl) cntEl.textContent = list.length;
      const box = document.getElementById('wr-history-list');
      if (!box) return;
      if (list.length === 0) {
        box.innerHTML = '<div class="text-xs text-slate-500 italic">Chưa có bản tổng kết tuần nào được lưu.</div>';
        return;
      }
      box.innerHTML = list.slice(0, 8).map(item => `
        <div class="p-3.5 rounded-xl bg-cream border border-[#E8E2D5] text-xs space-y-1">
          <div class="font-extrabold text-tealDeep">Tuần lưu ngày ${escapeHtml(item.date)}</div>
          ${item.win ? `<div><strong>Điểm sáng:</strong> ${escapeHtml(item.win)}</div>` : ''}
          ${item.trap ? `<div><strong>Cần điều chỉnh:</strong> ${escapeHtml(item.trap)}</div>` : ''}
          ${item.lesson ? `<div><strong>Kỹ năng áp dụng:</strong> ${escapeHtml(item.lesson)}</div>` : ''}
          ${item.next ? `<div><strong>Ưu tiên tuần tới:</strong> ${escapeHtml(item.next)}</div>` : ''}
        </div>
      `).join('');
    }

    // ==================== NEXT-GEN JS: AUDIO READER, MASTERY BADGES, FRESHNESS & PERSONA PACKS ====================
    const FRESHNESS_2026_IDS = ['legal-1', 'legal-2', 'legal-4', 'legal-5', 'legal-6', 'legal-7', 'legal-8', 'health-2', 'health-4', 'health-5', 'health-6', 'health-7', 'health-8', 'fin-5', 'fin-6', 'fin-7', 'fin-8', 'eq-8', 'comm-8', 'think-8', 'time-8', 'learn-8'];

    // TTS Audio Reader removed in v15.1.0

    // v7.1: Fullscreen Diagram Lightbox Zoom/Pan Viewer for iPhone readability
    let diagramZoomPct = 175;
    function setDiagramZoom(pct) {
      diagramZoomPct = Math.max(100, Math.min(260, Math.round(pct)));
      const canvas = document.getElementById('diagram-lightbox-canvas');
      const pctLabel = document.getElementById('diagram-zoom-pct');
      if (canvas) {
        canvas.style.width = diagramZoomPct + '%';
        canvas.style.minWidth = Math.round(640 * (diagramZoomPct / 150)) + 'px';
      }
      if (pctLabel) pctLabel.textContent = diagramZoomPct + '%';
    }
    async function openDiagramLightbox(lesson) {
      const lb = document.getElementById('diagram-lightbox');
      const canvas = document.getElementById('diagram-lightbox-canvas');
      const titleEl = document.getElementById('diagram-lightbox-title');
      const capEl = document.getElementById('diagram-lightbox-caption');
      if (!lb || !canvas || !lesson) return;
      await ensureDiagramsLoaded();
      canvas.innerHTML = renderDiagramSVG(lesson.diagramType);
      if (titleEl) titleEl.textContent = lesson.title || 'Sơ đồ minh họa';
      if (capEl) capEl.textContent = lesson.diagramCaption || '';
      const defaultZoom = window.innerWidth < 640 ? 175 : 120;
      setDiagramZoom(defaultZoom);
      lb.classList.remove('hidden');
      const vp = document.getElementById('diagram-lightbox-viewport');
      if (vp) {
        vp.scrollLeft = 0; vp.scrollTop = 0;
        if (MOD_DIAG_MOB.bindLightboxTouchGestures) {
          MOD_DIAG_MOB.bindLightboxTouchGestures(vp, () => diagramZoomPct, setDiagramZoom);
        }
      }
      refreshIcons();
    }
    function closeDiagramLightbox() {
      const lb = document.getElementById('diagram-lightbox');
      if (lb) lb.classList.add('hidden');
    }

    // v7.2: Map 135 references to verified official portals or direct lookup links
    function resolveRefLink(refText) {
      const raw = String(refText || '');
      const low = raw.toLowerCase();
      if (low.includes('who') || low.includes('tổ chức y tế thế giới') || low.includes('icd-11')) {
        return { url: 'https://www.who.int/', label: 'WHO' };
      }
      if (low.includes('aha') || low.includes('american heart') || low.includes('hiệp hội tim mạch')) {
        return { url: 'https://cpr.heart.org/', label: 'AHA' };
      }
      if (low.includes('chữ thập đỏ') || low.includes('red cross')) {
        return { url: 'https://www.redcross.org/', label: 'Red Cross' };
      }
      if (low.includes('bộ y tế')) {
        return { url: 'https://moh.gov.vn/', label: 'Bộ Y tế' };
      }
      if (low.includes('luật ') || low.includes('nghị định') || low.includes('bộ luật') || low.includes('qh15') || low.includes('nđ-cp') || low.includes('bhxh') || low.includes('bhtn')) {
        return { url: 'https://vbpl.vn/', label: 'CSDL Pháp luật' };
      }
      if (low.includes('harvard business review') || low.includes('(hbr)')) {
        return { url: 'https://hbr.org/', label: 'HBR' };
      }
      if (low.includes('gitlab')) {
        return { url: 'https://handbook.gitlab.com/', label: 'GitLab Handbook' };
      }
      return { url: 'https://www.google.com/search?q=' + encodeURIComponent(raw), label: 'Tra cứu nguồn' };
    }

    function renderMasteryBadges() {
      const grid = document.getElementById('mastery-badges-grid');
      if (!grid) return;
      let unlocked = 0;
      const html = PILLARS.map(p => {
        const pLessons = LESSONS.filter(l => l.pillarId === p.id);
        const lDone = pLessons.filter(l => state.completedLessons.includes(l.id)).length;
        const fDone = pLessons.filter(l => state.flashStatus[l.id] === 'known').length;
        const qBest = (state.pillarQuizBest && state.pillarQuizBest[p.id]) ? state.pillarQuizBest[p.id] : 0;
        const pTotal = pLessons.length;
        const qTotal = QUIZ_QUESTIONS.length ? QUIZ_QUESTIONS.filter(q => q.pillarId === p.id).length : (DEFAULT_PILLAR_QUIZ_COUNTS[p.id] || 15);
        const qNeed = Math.ceil(qTotal * 0.8);
        const isMaster = lDone >= pTotal && fDone >= pTotal && qBest >= qNeed;
        if (isMaster) unlocked += 1;
        return `
          <div class="p-3.5 rounded-xl border ${isMaster ? 'bg-amber-50 border-amber-300 shadow-sm' : 'bg-cream border-[#E8E2D5]'} space-y-2">
            <div class="flex items-center justify-between gap-1.5">
              <span class="text-xs font-extrabold text-tealDeep truncate">${escapeHtml(p.shortName)}</span>
              <span class="text-sm">${isMaster ? 'Đạt' : 'Khóa'}</span>
            </div>
            <div class="space-y-1 text-[11px] text-slate-600">
              <div class="flex justify-between"><span>Bài học</span><strong class="${lDone>=pTotal?'text-emerald-700':''}">${lDone}/${pTotal}</strong></div>
              <div class="flex justify-between"><span>Flashcards</span><strong class="${fDone>=pTotal?'text-emerald-700':''}">${fDone}/${pTotal}</strong></div>
              <div class="flex justify-between"><span>Trắc nghiệm</span><strong class="${qBest>=qNeed?'text-emerald-700':''}">${qBest}/${qTotal}</strong></div>
            </div>
            ${isMaster
              ? '<div class="text-[10px] font-extrabold text-amber-800 tracking-normal pt-0.5">✓ Đã đạt Thành thạo</div>'
              : `<button data-mb-quiz="${p.id}" class="mb-quiz-btn text-[11px] font-bold text-terracotta hover:underline pt-0.5">Thi trắc nghiệm trụ cột →</button>`
            }
          </div>
        `;
      }).join('');
      grid.innerHTML = html;
      document.getElementById('mastery-unlocked-count').textContent = `${unlocked}/${PILLARS.length}`;
      grid.querySelectorAll('.mb-quiz-btn').forEach(b => b.addEventListener('click', () => {
        const pid = b.dataset.mbQuiz;
        quizState.pillarFilter = pid;
        const sel = document.getElementById('quiz-pillar-filter');
        if (sel) sel.value = pid;
        switchView('assess');
        setAssessSubTab('quiz');
        ensureAssessDataLoaded().then(() => {
          quizState.pillarFilter = pid;
          if (sel) sel.value = pid;
          resetQuiz();
        }).catch(() => {});
      }));
    }

    // PERSONA_PACKS populated from assets/content.json

    let activePersona = 'freelancer';
    function syncPersonaButtons() {
      document.querySelectorAll('.persona-btn').forEach(pb => {
        const act = pb.dataset.persona === activePersona;
        pb.classList.toggle('bg-tealDeep', act);
        pb.classList.toggle('text-white', act);
        pb.classList.toggle('bg-sand', !act);
        pb.classList.toggle('text-slate-700', !act);
      });
    }
    function renderHomePersonaBanner() {
      const banner = document.getElementById('home-persona-banner');
      if (!banner) return;
      const pack = state.userPersona && PERSONA_PACKS[state.userPersona];
      if (!pack) { banner.classList.add('hidden'); return; }
      const titleEl = document.getElementById('home-persona-title');
      const descEl = document.getElementById('home-persona-desc');
      if (titleEl) titleEl.textContent = pack.title || state.userPersona;
      if (descEl) descEl.textContent = pack.summary || '';
      banner.classList.remove('hidden');
    }
    function renderPersonaPack() {
      const stage = document.getElementById('persona-stage');
      if (!stage) return;
      const pack = PERSONA_PACKS[activePersona] || Object.values(PERSONA_PACKS)[0];
      if (!pack) return;
      syncPersonaButtons();
      const matched = pack.lessons.map(id => LESSONS.find(l => l.id === id)).filter(Boolean);
      stage.innerHTML = `
        <div>
          <h3 class="text-base font-extrabold text-tealDeep">${escapeHtml(pack.title)}</h3>
          <p class="text-xs text-slate-600 mt-0.5">${escapeHtml(pack.summary)}</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
          ${pack.points.map((pt, i) => `
            <div class="p-3.5 rounded-xl bg-white border border-[#E8E2D5] space-y-1">
              <div class="text-xs font-extrabold text-tealDeep">${i + 1}. ${escapeHtml(pt.t)}</div>
              <p class="text-xs text-slate-600 leading-relaxed">${escapeHtml(pt.d)}</p>
            </div>
          `).join('')}
        </div>
        <div class="flex flex-wrap items-center gap-2 pt-1">
          <span class="text-[11px] font-bold text-slate-500">Bài học khuyên đọc ngay:</span>
          ${matched.map(l => `<button data-per-lesson="${l.id}" class="per-open-lesson px-2.5 py-1 rounded-lg bg-white border border-[#E8E2D5] text-xs font-bold text-tealDeep hover:border-tealDeep transition">${escapeHtml(l.title)}</button>`).join('')}
        </div>
      `;
      stage.querySelectorAll('.per-open-lesson').forEach(b => b.addEventListener('click', () => openLessonModal(b.dataset.perLesson)));
    }

    // ==================== SPACED REPETITION 1-3-7-21 & CMS EXPORT (PRODUCTION) ====================
    const SR_INTERVALS = [1, 3, 7, 21];
    // Date helpers (localDateISO, getTodayISO, addDaysISO, getCurrentWeekKey) loaded from ./assets/js/utils.js
    function isCardNew(lessonId) {
      const st = state.flashStatus && state.flashStatus[lessonId];
      const sch = state.flashSchedule && state.flashSchedule[lessonId];
      return !st && (!sch || !sch.nextDate);
    }
    function isCardDueToday(lessonId) {
      const st = state.flashStatus && state.flashStatus[lessonId];
      const sch = state.flashSchedule && state.flashSchedule[lessonId];
      if (st === 'review') return true;
      if (sch && sch.nextDate) return sch.nextDate <= getTodayISO();
      return false;
    }
    function getAllSRSCardIds(pool = LESSONS, cardType = 'all') {
      const ids = [];
      for (const l of pool) {
        if (cardType === 'all' || cardType === 'core') ids.push(l.id);
        if ((cardType === 'all' || cardType === 'limit') && l.whenNotToUse) ids.push(`${l.id}::limit`);
        if ((cardType === 'all' || cardType === 'apply') && l.applyQ) ids.push(`${l.id}::apply`);
      }
      return ids;
    }
    function getSRSCounts(pool = LESSONS) {
      const cardIds = getAllSRSCardIds(pool, 'all');
      let newCount = 0, dueCount = 0, knownCount = 0, reviewCount = 0;
      for (const cid of cardIds) {
        if (isCardNew(cid)) newCount++;
        else if (isCardDueToday(cid)) dueCount++;
        if (state.flashStatus[cid] === 'known') knownCount++;
        if (state.flashStatus[cid] === 'review') reviewCount++;
      }
      return { newCount, dueCount, knownCount, reviewCount, total: cardIds.length };
    }
    // ==================== PHASE 3 : GUIDED PRACTICE TRACKS (14-30 DAYS) ====================
    // GUIDED_TRACKS populated from assets/content.json
    let activeTrackId = "";

    function getTrackState(trackId) {
      if (!state.trackProgress) state.trackProgress = {};
      if (!state.trackProgress[trackId]) {
        state.trackProgress[trackId] = { preScore: 5, postScore: 5, doneIndices: [] };
      }
      return state.trackProgress[trackId];
    }

    function renderGuidedTracks() {
      const tabsEl = document.getElementById('guided-tracks-tabs');
      const stageEl = document.getElementById('guided-track-stage');
      if (!tabsEl || !stageEl) return;

      tabsEl.innerHTML = GUIDED_TRACKS.map(tr => {
        const ts = getTrackState(tr.id);
        const pct = Math.round((ts.doneIndices.length / tr.milestones.length) * 100);
        const active = tr.id === activeTrackId;
        return `<button data-track-id="${tr.id}" class="track-tab-btn px-3.5 py-2 rounded-xl text-xs font-bold transition ${active ? 'bg-tealDeep text-white' : 'bg-sand text-slate-700 hover:opacity-90'}">${tr.icon} ${escapeHtml(tr.duration)} · ${pct}%</button>`;
      }).join('');
      tabsEl.querySelectorAll('.track-tab-btn').forEach(b => b.addEventListener('click', () => {
        activeTrackId = b.dataset.trackId;
        renderGuidedTracks();
      }));

      const tr = GUIDED_TRACKS.find(t => t.id === activeTrackId) || GUIDED_TRACKS[0];
      if (!tr) return;
      const ts = getTrackState(tr.id);
      const doneCnt = ts.doneIndices.length;
      const totalCnt = tr.milestones.length;
      const pct = Math.round((doneCnt / totalCnt) * 100);
      const delta = (Number(ts.postScore) || 5) - (Number(ts.preScore) || 5);
      const deltaText = delta > 0 ? `+${delta} điểm` : (delta < 0 ? `${delta} điểm` : '0 điểm');

      stageEl.innerHTML = `
        <div class="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div class="text-sm sm:text-base font-extrabold text-tealDeep">${tr.icon} ${escapeHtml(tr.title)}</div>
            <p class="text-xs text-slate-600 mt-0.5">${escapeHtml(tr.summary)}</p>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <span class="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-xs font-extrabold text-tealDeep">${doneCnt}/${totalCnt} mốc (${pct}%)</span>
            <span id="tr-delta-badge" class="px-2.5 py-1 rounded-lg ${delta > 0 ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-700'} text-xs font-extrabold">Tiến bộ: ${escapeHtml(deltaText)}</span>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-white rounded-xl p-3.5 border border-[#E8E2D5] text-xs">
          <div>
            <div class="flex justify-between font-bold text-slate-700 mb-1"><span>Điểm Đầu vào (Ngày 1)</span><strong class="text-tealDeep" id="tr-pre-val">${ts.preScore}/10</strong></div>
            <input id="tr-pre-slider" type="range" min="1" max="10" value="${ts.preScore}" class="w-full accent-tealDeep" />
          </div>
          <div>
            <div class="flex justify-between font-bold text-slate-700 mb-1"><span>Điểm Đầu ra (Sau ${escapeHtml(tr.duration)})</span><strong class="text-emerald-700" id="tr-post-val">${ts.postScore}/10</strong></div>
            <input id="tr-post-slider" type="range" min="1" max="10" value="${ts.postScore}" class="w-full accent-emerald-600" />
          </div>
          <div class="sm:col-span-2 text-[11px] text-slate-500">Chỉ số đo: <strong>${escapeHtml(tr.kpiLabel)}</strong></div>
        </div>

        <div class="space-y-2">
          ${tr.milestones.map((m, idx) => {
            const checked = ts.doneIndices.includes(idx);
            return `
              <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-3 p-3 rounded-xl bg-white border ${checked ? 'border-emerald-300 bg-emerald-50/40' : 'border-slate-200'}">
                <label class="flex items-start gap-2.5 cursor-pointer flex-1 min-w-0">
                  <input type="checkbox" data-tr-idx="${idx}" ${checked ? 'checked' : ''} class="track-ms-chk mt-1 w-4 h-4 accent-tealDeep rounded" />
                  <div class="text-xs sm:text-sm">
                    <div class="font-extrabold text-tealDeep ${checked ? 'line-through text-slate-400' : ''}">${escapeHtml(m.day)} · ${escapeHtml(m.title)}</div>
                    <p class="text-xs text-slate-600 mt-0.5 leading-relaxed">${escapeHtml(m.task)}</p>
                  </div>
                </label>
                <div class="flex items-center gap-1.5 shrink-0 pl-6 sm:pl-0">
                  <button data-tr-lesson="${m.lessonId}" class="track-open-lesson px-2.5 py-1.5 rounded-lg bg-sand text-tealDeep text-[11px] font-bold hover:opacity-90">Bài học →</button>
                  ${m.tool ? `<button data-tr-tool="${m.tool}" class="track-open-tool px-2.5 py-1.5 rounded-lg bg-tealDeep text-white text-[11px] font-bold hover:bg-tealMid">Công cụ</button>` : ''}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;

      const preSl = document.getElementById('tr-pre-slider');
      const postSl = document.getElementById('tr-post-slider');
      const syncTrackDeltaInPlace = () => {
        const preV = Math.max(1, Math.min(10, Number(preSl ? preSl.value : ts.preScore) || 5));
        const postV = Math.max(1, Math.min(10, Number(postSl ? postSl.value : ts.postScore) || 5));
        ts.preScore = preV; ts.postScore = postV;
        const preLbl = document.getElementById('tr-pre-val');
        const postLbl = document.getElementById('tr-post-val');
        const dBadge = document.getElementById('tr-delta-badge');
        if (preLbl) preLbl.textContent = `${preV}/10`;
        if (postLbl) postLbl.textContent = `${postV}/10`;
        const d = postV - preV;
        if (dBadge) {
          dBadge.textContent = `Tiến bộ: ${d > 0 ? '+' + d + ' điểm' : (d < 0 ? d + ' điểm' : '0 điểm')}`;
          dBadge.className = `px-2.5 py-1 rounded-lg ${d > 0 ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-700'} text-xs font-extrabold`;
        }
      };
      if (preSl) {
        preSl.addEventListener('input', syncTrackDeltaInPlace);
        preSl.addEventListener('change', () => { syncTrackDeltaInPlace(); saveState(); });
      }
      if (postSl) {
        postSl.addEventListener('input', syncTrackDeltaInPlace);
        postSl.addEventListener('change', () => { syncTrackDeltaInPlace(); saveState(); });
      }
      stageEl.querySelectorAll('.track-ms-chk').forEach(chk => {
        chk.addEventListener('change', () => {
          const i = Number(chk.dataset.trIdx);
          if (chk.checked && !ts.doneIndices.includes(i)) ts.doneIndices.push(i);
          if (!chk.checked) { const p = ts.doneIndices.indexOf(i); if (p >= 0) ts.doneIndices.splice(p, 1); }
          saveState();
          renderGuidedTracks();
        });
      });
      stageEl.querySelectorAll('.track-open-lesson').forEach(b => b.addEventListener('click', () => openLessonModal(b.dataset.trLesson)));
      stageEl.querySelectorAll('.track-open-tool').forEach(b => b.addEventListener('click', () => { state.activeToolTab = b.dataset.trTool; switchView('tools', { openToolOnMobile: true }); }));
    }

    async function exportContentCMS() {
      try {
        await Promise.all([...PILLARS.map(p => ensurePillarLoaded(p.id)), ensureAssessDataLoaded(), ensureAllScenariosLoaded()]);
      } catch (e) {
        showToast('Không thể tải đủ dữ liệu để xuất CMS');
        return;
      }
      const cmsVer = (APP_MANIFEST && APP_MANIFEST.appVersion) || '8.0.0';
      const payload = {
        schemaVersion: (APP_MANIFEST && APP_MANIFEST.schemaVersion) || '2026.7',
        appVersion: cmsVer,
        exportedAt: new Date().toISOString(),
        pillars: PILLARS.map(p => { const rest = { ...p }; delete rest.image; return rest; }),
        lessons: LESSONS.map(l => ({ ...l, depth: LESSON_DEPTH[l.id] || PILLAR_DEFAULT_DEPTH[l.pillarId], stages: getLessonStages(l) })),
        glossary: GLOSSARY_TERMS,
        templates: TEMPLATES_DATA,
        situationHub: SITUATION_HUB,
        scenarios: SCENARIOS,
        quiz: QUIZ_QUESTIONS,
        personaPacks: PERSONA_PACKS,
        guidedTracks: GUIDED_TRACKS
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a'); a.href = url; a.download = `cam_nang_cms_${LESSONS.length}_chuyen_de_v${cmsVer}.json`;
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 10000);
      state.lastBackupAt = new Date().toISOString(); saveState(); renderBackupNudge();
      showToast(`Đã xuất tệp dữ liệu ${LESSONS.length} chuyên đề chuẩn CMS (.json)`);
    }

    // ==================== STATE MANAGEMENT & STREAK ====================
    const { STORAGE_KEY, DEFAULT_STATE, isPlainObject, clampInt } = window.KNS_STATE_STORE;
    function sanitizeState(raw) { return window.KNS_STATE_STORE.sanitizeState(raw, { lessons: LESSONS, personaPacks: PERSONA_PACKS }); }
    function loadState() { return window.KNS_STATE_STORE.loadState({ lessons: LESSONS, personaPacks: PERSONA_PACKS }); }

    let storageWarnedThisSession = false;
    let tabPagerController = null;
    let modalPullController = null;
    let modalSwipeController = null;
    let lastModalScrollTop = 0;
    let multiTabSyncCtrl = null;
    let isApplyingExternalSync = false;
    function saveState() {
      if (tabPagerController && typeof tabPagerController.invalidatePeekCache === 'function') {
        tabPagerController.invalidatePeekCache();
      }
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch (e) {
        if (!storageWarnedThisSession) {
          storageWarnedThisSession = true;
          try { showToast('Không thể lưu tiến độ (Chế độ riêng tư hoặc bộ nhớ đầy). Hãy sao lưu JSON trong mục Sao lưu.'); } catch (_) {}
        }
      }
      if (window.KNS_IDB_SYNC && typeof window.KNS_IDB_SYNC.saveStateToIDB === 'function') {
        window.KNS_IDB_SYNC.saveStateToIDB(state);
      }
      if (!isApplyingExternalSync && multiTabSyncCtrl && typeof multiTabSyncCtrl.notifyStateUpdated === 'function') {
        multiTabSyncCtrl.notifyStateUpdated();
      }
    }

    function updateDailyStreak() {
      const today = localDateISO(0);
      if (state.streak.lastDate === today) return;
      const yesterday = localDateISO(-1);
      if (state.streak.lastDate === yesterday) state.streak.count = (state.streak.count || 0) + 1;
      else state.streak.count = 1;
      state.streak.lastDate = today;
      // Auto-reset 7-day plan when entering a new ISO week
      const wk = getCurrentWeekKey();
      if (state.planWeekKey && state.planWeekKey !== wk) {
        state.planDoneDays = [];
      }
      state.planWeekKey = wk;
      saveState();
    }

    let state = loadState();
    let filterState = { pillar: 'all', stage: 'all', level: 'all', status: 'all', bookmarkOnly: false, notesOnly: false, query: '' };
    let currentModalLessonId = null;

    // Multi-step Scenario Runtime
    let activeScenarioId = "";
    let activeScenarioPillar = "all";
    let activeScenarioStatus = "all";
    let activeScenarioQuery = "";
    let scenarioRenderSeq = 0;
    let scenarioProgress = {}; // { scId: { stepIdx: 0, picks: [choiceIdx0, choiceIdx1] } }

    // Flashcards Runtime
    let fcState = { deck: [], idx: 0, flipped: false, filter: 'all', pillar: 'all', cardType: 'all', isShuffled: false };

    // Charts
    let homeRadarChart = null, assessRadarChart = null, budgetChart = null, compoundChart = null;

    // Quiz runtime
    let quizState = { idx: 0, score: 0, answered: false, selected: null, finished: false, pillarFilter: 'all' };

    // Pomodoro & Breathing runtime
    const POMO_MODES = { quick: 15 * 60, work: 25 * 60, deep: 45 * 60, short: 5 * 60, long: 15 * 60 };
    let pomoState = { mode: 'work', remaining: 25 * 60, running: false, intervalId: null };
    let breathState = { running: false, cycle: 0, stepIdx: 0, secLeft: 0, intervalId: null };
    const BREATH_STEPS = [
      { label: 'Hít vào', secs: 4, color: '#1A6B7C', freq: 440 },
      { label: 'Giữ hơi', secs: 7, color: '#E09F3E', freq: 523.25 },
      { label: 'Thở ra chậm', secs: 8, color: '#6B9080', freq: 392 }
    ];

    // ==================== WEB AUDIO & UTILITIES ====================
    let sharedAudioCtx = null;
    function getSharedAudioContext() {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!sharedAudioCtx || sharedAudioCtx.state === 'closed') sharedAudioCtx = new AudioCtx();
      if (sharedAudioCtx.state === 'suspended') sharedAudioCtx.resume().catch(() => {});
      return sharedAudioCtx;
    }
    function playChime(freq = 528, duration = 0.45) {
      if (!state.soundEnabled) return;
      try {
        const ctx = getSharedAudioContext();
        if (!ctx) return;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        gain.gain.setValueAtTime(0.001, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.14, ctx.currentTime + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
        osc.connect(gain); gain.connect(ctx.destination);
        osc.start(); osc.stop(ctx.currentTime + duration + 0.05);
      } catch (e) {}
    }

    function showToast(msg) {
      const container = document.getElementById('toast-container');
      if (!container) return;
      while (container.children.length >= 1) {
        container.firstElementChild.remove();
      }
      const el = document.createElement('div');
      el.setAttribute('role', 'status');
      el.className = 'bg-tealDeep text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-xl shadow-lg flex items-center gap-2 pointer-events-auto transition-opacity duration-300';
      el.innerHTML = `<span>✓</span><span>${escapeHtml(msg)}</span>`;
      container.appendChild(el);
      setTimeout(() => { el.style.opacity = '0'; setTimeout(() => el.remove(), 300); }, 2200);
    }

    // normalizeVi, matchesViQuery, scoreLessonMatch, escapeHtml, formatVND loaded from ./assets/js/utils.js
    function refreshIcons() { if (window.lucide && typeof window.lucide.createIcons === 'function') window.lucide.createIcons(); }

    // ==================== THEME, CHART THEME SYNC & FONT SCALE ====================
    function getChartColors() {
      const dark = isDarkTheme();
      const sepia = !dark && document.documentElement.classList.contains('sepia');
      return {
        text: dark ? '#CBD5E1' : (sepia ? '#3B3022' : '#334155'),
        grid: dark ? 'rgba(148,163,184,0.2)' : (sepia ? 'rgba(139,115,85,0.22)' : 'rgba(148,163,184,0.28)'),
        border: dark ? '#38BDF8' : (sepia ? '#1A4B56' : '#114B5F'),
        fill: dark ? 'rgba(56,189,248,0.22)' : (sepia ? 'rgba(26,75,86,0.16)' : 'rgba(17,75,95,0.18)'),
        cardBg: dark ? '#162033' : (sepia ? '#FBF6EA' : '#FFFFFF')
      };
    }

    function updateAllChartsTheme() {
      const c = getChartColors();
      [homeRadarChart, assessRadarChart].forEach(ch => {
        if (!ch) return;
        ch.options.scales.r.pointLabels.color = c.text;
        ch.options.scales.r.ticks.color = c.text;
        ch.options.scales.r.grid.color = c.grid;
        ch.options.scales.r.angleLines.color = c.grid;
        ch.data.datasets[0].borderColor = c.border;
        ch.data.datasets[0].backgroundColor = c.fill;
        ch.update();
      });
      if (budgetChart) {
        budgetChart.options.plugins.legend.labels.color = c.text;
        budgetChart.data.datasets[0].borderColor = c.cardBg;
        budgetChart.update();
      }
      if (compoundChart) {
        compoundChart.options.plugins.legend.labels.color = c.text;
        compoundChart.options.scales.x.ticks.color = c.text;
        compoundChart.options.scales.y.ticks.color = c.text;
        compoundChart.options.scales.y.grid.color = c.grid;
        compoundChart.data.datasets[1].borderColor = c.border;
        compoundChart.data.datasets[1].backgroundColor = c.fill;
        compoundChart.update();
      }
    }

    function isDarkTheme() {
      return MOD_BKTHEME.isDarkTheme ? MOD_BKTHEME.isDarkTheme(state.theme) : false;
    }
    function applyTheme() {
      if (MOD_BKTHEME.applyThemeDom) {
        MOD_BKTHEME.applyThemeDom({
          theme: state.theme,
          onChartsUpdate: updateAllChartsTheme,
          onIconsRefresh: refreshIcons
        });
      }
    }

    function applyFontScale(scale) {
      state.fontScale = scale;
      saveState();
      const body = document.getElementById('modal-body');
      body.classList.remove('reader-scale-sm', 'reader-scale-md', 'reader-scale-lg');
      body.classList.add(`reader-scale-${scale}`);
      document.querySelectorAll('.fscale-btn').forEach(b => {
        const active = b.dataset.fscale === scale;
        b.classList.toggle('bg-white', active);
        b.classList.toggle('text-tealDeep', active);
        b.classList.toggle('shadow-sm', active);
        b.classList.toggle('text-slate-600', !active);
      });
    }

    // ==================== NAVIGATION ====================

    // ==================== P1: LAZY DATA LOADERS (PILLARS + ASSESS) ====================

    // ==================== v14.0: LAZY DATA LOADERS (TEMPLATES, DECISION TREES, GLOSSARY) ====================
    let templatesLoaded = false;
    let templatesPromise = null;
    async function ensureTemplatesLoaded() {
      if (templatesLoaded) return;
      if (templatesPromise) return templatesPromise;
      templatesPromise = (async () => {
        const res = await fetch('./assets/data/templates.json');
        if (!res.ok) throw new Error('Không thể tải kho mẫu biểu');
        const doc = await res.json();
        TEMPLATES_DATA = Array.isArray(doc.templates) ? doc.templates : [];
        TEMPLATE_GROUPS = Array.isArray(doc.templateGroups) ? doc.templateGroups : [];
        templatesLoaded = true;
      })().finally(() => { templatesPromise = null; });
      return templatesPromise;
    }

    let decisionTreesLoaded = false;
    let decisionTreesPromise = null;
    async function ensureDecisionTreesLoaded() {
      if (decisionTreesLoaded) return;
      if (decisionTreesPromise) return decisionTreesPromise;
      decisionTreesPromise = (async () => {
        const res = await fetch('./assets/data/decision-trees.json');
        if (!res.ok) throw new Error('Không thể tải cây quyết định');
        const doc = await res.json();
        if (doc && typeof doc === 'object') DECISION_TREES = doc;
        decisionTreesLoaded = true;
      })().finally(() => { decisionTreesPromise = null; });
      return decisionTreesPromise;
    }

    let glossaryLoaded = false;
    let glossaryPromise = null;
    async function ensureGlossaryLoaded() {
      if (glossaryLoaded) return;
      if (glossaryPromise) return glossaryPromise;
      glossaryPromise = (async () => {
        const res = await fetch('./assets/data/glossary.json');
        if (!res.ok) throw new Error('Không thể tải từ điển thuật ngữ');
        const doc = await res.json();
        GLOSSARY_TERMS = Array.isArray(doc) ? doc : [];
        glossaryLoaded = true;
      })().finally(() => { glossaryPromise = null; });
      return glossaryPromise;
    }

    const loadedPillars = new Set();
    const pendingPillarPromises = new Map();
    let assessDataLoaded = false;
    let assessDataPromise = null;

    async function ensurePillarLoaded(pillarId) {
      if (!pillarId || loadedPillars.has(pillarId)) return;
      if (pendingPillarPromises.has(pillarId)) return pendingPillarPromises.get(pillarId);
      const p = (async () => {
        const res = await fetch(`./assets/data/pillars/${encodeURIComponent(pillarId)}.json`);
        if (!res.ok) throw new Error('Không thể tải dữ liệu trụ cột ' + pillarId);
        const doc = await res.json();
        const byId = new Map((doc.lessons || []).map(l => [l.id, l]));
        for (let i = 0; i < LESSONS.length; i++) {
          const full = byId.get(LESSONS[i].id);
          if (full) { const dObj = doc.lessonDepth && doc.lessonDepth[full.id]; LESSONS[i] = { ...full, whenNotToUse: LESSONS[i].whenNotToUse || (dObj && dObj.whenNotToUse) || '', applyQ: LESSONS[i].applyQ || full.applyQ || (dObj && dObj.applyQ) || '', applyA: LESSONS[i].applyA || full.applyA || (dObj && dObj.applyA) || '', _loaded: true }; }
        }
        Object.assign(LESSON_DEPTH, doc.lessonDepth || {});
        loadedPillars.add(pillarId);
      })().finally(() => pendingPillarPromises.delete(pillarId));
      pendingPillarPromises.set(pillarId, p);
      return p;
    }

    let scenarioIndexLoaded = false;
    let scenarioIndexPromise = null;
    const scenarioPillarLoaded = new Set();
    const scenarioPillarPromises = new Map();

    async function ensureScenarioIndexLoaded() {
      if (scenarioIndexLoaded) return;
      if (scenarioIndexPromise) return scenarioIndexPromise;
      scenarioIndexPromise = (async () => {
        const res = await fetch('./assets/data/scenarios/index.json');
        if (!res.ok) throw new Error('Không thể tải danh mục kịch bản');
        const idxData = await res.json();
        const existingById = new Map(SCENARIOS.map(s => [s.id, s]));
        SCENARIOS = (Array.isArray(idxData) ? idxData : []).map(item => {
          const prev = existingById.get(item.id);
          return prev && prev.nodes ? { ...item, nodes: prev.nodes } : item;
        });
        if (!activeScenarioId && SCENARIOS[0]) activeScenarioId = SCENARIOS[0].id;
        scenarioIndexLoaded = true;
      })().finally(() => { scenarioIndexPromise = null; });
      return scenarioIndexPromise;
    }

    async function ensureScenarioPillarLoaded(pillarId) {
      if (!pillarId) return;
      if (scenarioPillarLoaded.has(pillarId)) return;
      if (scenarioPillarPromises.has(pillarId)) return scenarioPillarPromises.get(pillarId);
      const p = (async () => {
        await ensureScenarioIndexLoaded();
        const res = await fetch(`./assets/data/scenarios/${encodeURIComponent(pillarId)}.json`);
        if (!res.ok) throw new Error(`Không thể tải kịch bản trụ cột ${pillarId}`);
        const fullList = await res.json();
        const fullMap = new Map((Array.isArray(fullList) ? fullList : []).map(s => [s.id, s]));
        SCENARIOS = SCENARIOS.map(item => fullMap.has(item.id) ? fullMap.get(item.id) : item);
        scenarioPillarLoaded.add(pillarId);
      })().finally(() => { scenarioPillarPromises.delete(pillarId); });
      scenarioPillarPromises.set(pillarId, p);
      return p;
    }

    async function ensureAllScenariosLoaded() {
      await ensureScenarioIndexLoaded();
      await Promise.all(PILLARS.map(p => ensureScenarioPillarLoaded(p.id)));
    }

    async function ensureAssessDataLoaded() {
      if (assessDataLoaded) return;
      if (assessDataPromise) return assessDataPromise;
      assessDataPromise = (async () => {
        const [, qRes] = await Promise.all([
          ensureScenarioIndexLoaded(),
          fetch('./assets/data/quizzes.json')
        ]);
        if (!qRes.ok) throw new Error('Không thể tải dữ liệu trắc nghiệm');
        const qData = await qRes.json();
        QUIZ_QUESTIONS = Array.isArray(qData) ? qData : [];
        const qFilter = document.getElementById('quiz-pillar-filter');
        if (qFilter) {
          Array.from(qFilter.options).forEach(opt => {
            if (opt.value === 'all') {
              opt.textContent = `Tất cả 8 trụ cột (${QUIZ_QUESTIONS.length} câu)`;
            } else {
              const pObj = PILLARS.find(p => p.id === opt.value);
              if (pObj) {
                const cnt = QUIZ_QUESTIONS.filter(q => q.pillarId === pObj.id).length;
                opt.textContent = `${pObj.shortName} (${cnt} câu)`;
              }
            }
          });
        }
        assessDataLoaded = true;
      })().finally(() => { assessDataPromise = null; });
      return assessDataPromise;
    }

    function isBackupNudgeDue() {
      return MOD_BKTHEME.isBackupNudgeDue ? MOD_BKTHEME.isBackupNudgeDue(state) : false;
    }

    function renderBackupNudge() {
      const banner = document.getElementById('backup-nudge-banner');
      if (!banner) return;
      const due = isBackupNudgeDue();
      banner.classList.toggle('hidden', !due);
      if (!due) return;
      const msgEl = document.getElementById('backup-nudge-msg');
      if (msgEl && MOD_BKTHEME.formatBackupNudgeMessage) {
        msgEl.textContent = MOD_BKTHEME.formatBackupNudgeMessage(state);
      }
    }

    function renderProfile() {
      renderBackupNudge();
      renderHome();
    }

    let isApplyingHashRoute = false;
    let lastAppliedHash = null;
    function safeDecodeURIComponent(s) {
      try { return decodeURIComponent(s); } catch (e) { return s; }
    }
    function syncHashRoute(hashStr, replace = false) {
      if (isApplyingHashRoute) return;
      const target = hashStr.startsWith('#') ? hashStr : '#' + hashStr;
      lastAppliedHash = target;
      if (window.location.hash === target) return;
      try {
        if (replace) history.replaceState(null, '', target);
        else history.pushState(null, '', target);
      } catch (e) {
        window.location.hash = target;
      }
    }

    function applyRouteFromHash() {
      const currentHash = window.location.hash || '';
      if (currentHash === lastAppliedHash) return;
      lastAppliedHash = currentHash;
      const raw = currentHash.replace(/^#/, '').trim();
      if (!raw) {
        if (currentModalLessonId) {
          isApplyingHashRoute = true;
          closeLessonModal({ skipHashSync: true });
          isApplyingHashRoute = false;
        }
        return;
      }
      const parts = raw.split('/').map(safeDecodeURIComponent);
      const validViews = ['home', 'library', 'tools', 'assess', 'profile'];
      const v = validViews.includes(parts[0]) ? parts[0] : 'home';
      const sub = parts[1] || '';

      isApplyingHashRoute = true;
      try {
        if (v === 'library' && sub && LESSONS.some(l => l.id === sub)) {
          if (state.activeView !== 'library') switchView('library', { skipHashSync: true });
          if (currentModalLessonId !== sub) openLessonModal(sub, { skipHashSync: true });
        } else {
          if (currentModalLessonId) closeLessonModal({ skipHashSync: true });
          if (v === 'tools') {
            switchView('tools', { skipHashSync: true, openToolOnMobile: Boolean(sub) });
            if (sub && document.getElementById(`tool-panel-${sub}`)) {
              switchToolTab(sub, { skipHashSync: true, openToolOnMobile: true });
            }
          } else {
            switchView(v, { skipHashSync: true });
          }
        }
      } finally {
        isApplyingHashRoute = false;
      }
    }

    function switchView(viewName, opts = {}) {
      if (tabPagerController && !opts.fromTabSwipe && typeof tabPagerController.cancelPendingSwipe === 'function') {
        tabPagerController.cancelPendingSwipe();
      }
      state.activeView = viewName;
      saveState();
      if (!opts.skipHashSync) {
        syncHashRoute(viewName === 'tools' && opts.openToolOnMobile && state.activeToolTab ? `#tools/${state.activeToolTab}` : `#${viewName}`);
      }
      document.querySelectorAll('.view-section').forEach(sec => sec.classList.toggle('hidden', sec.id !== `view-${viewName}`));
      document.querySelectorAll('.nav-btn').forEach(btn => {
        const active = btn.dataset.nav === viewName;
        btn.classList.toggle('tab-active', active);
        btn.classList.toggle('text-slate-600', !active);
      });

      document.querySelectorAll('.bottom-tab-btn').forEach(btn => {
        const active = btn.dataset.nav === viewName;
        btn.classList.toggle('is-active', active);
        btn.classList.toggle('text-slate-500', !active);
        btn.setAttribute('aria-selected', active ? 'true' : 'false');
        if (active) btn.setAttribute('aria-current', 'page');
        else btn.removeAttribute('aria-current');
      });
      window.scrollTo({ top: 0, behavior: opts.instantScroll ? 'auto' : 'smooth' });

      if (viewName === 'home') renderHome();
      else if (viewName === 'library') renderLibrary();
      else if (viewName === 'tools') {
        const vt = document.getElementById('view-tools');
        if (vt) vt.classList.toggle('is-tool-open', Boolean(opts.openToolOnMobile));
        switchToolTab(state.activeToolTab, { skipHashSync: true, openToolOnMobile: Boolean(opts.openToolOnMobile) });
      }
      else if (viewName === 'assess') {
        ensureAssessDataLoaded().then(() => { renderAssessment(); refreshIcons(); }).catch(() => showToast('Không thể tải dữ liệu Ôn tập & Đánh giá'));
      }
      else if (viewName === 'profile') renderProfile();
      refreshIcons();
    }

    // ==================== RENDER HOME & 7-DAY PERSONALIZED PLAN ====================
    function updateHeaderProgress() {
      const progStr = `${state.completedLessons.length}/${LESSONS.length} bài`;
      const streakStr = `${state.streak.count || 1} ngày`;
      document.getElementById('header-progress-text').textContent = progStr;
      document.getElementById('header-streak-text').textContent = streakStr;
      const cpProg = document.getElementById('cockpit-progress-pill');
      const cpStreak = document.getElementById('cockpit-streak-pill');
      if (cpProg) cpProg.textContent = progStr;
      if (cpStreak) cpStreak.textContent = `${streakStr}`;
      const iosHomeProg = document.getElementById('ios-home-progress');
      const iosHomeStreak = document.getElementById('ios-home-streak');
      if (iosHomeProg) iosHomeProg.textContent = `${state.completedLessons.length}/${LESSONS.length}`;
      if (iosHomeStreak) iosHomeStreak.textContent = `${streakStr}`;
    }

    function renderSevenDayPlan() {
      const sorted = [...PILLARS].sort((a, b) => (state.wheelScores[a.id] || 5) - (state.wheelScores[b.id] || 5));
      const p1 = sorted[0], p2 = sorted[1];
      const l1 = LESSONS.filter(l => l.pillarId === p1.id);
      const l2 = LESSONS.filter(l => l.pillarId === p2.id);

      document.getElementById('plan-subtitle').innerHTML = `Tự động tối ưu cho 2 trụ cột cần ưu tiên nhất: <strong>${escapeHtml(p1.shortName)} (${state.wheelScores[p1.id]}/10)</strong> & <strong>${escapeHtml(p2.shortName)} (${state.wheelScores[p2.id]}/10)</strong>.`;

      const shortTitle1 = (l1[0]?.title || p1.shortName).split('—')[0].split(':')[0].trim();
      const days = [
        { day: 'Ngày 1', task: `Học: ${l1[0]?.title || p1.name}`, lessonId: l1[0]?.id },
        { day: 'Ngày 2', task: `Thực hành checklist bài "${shortTitle1}" & viết ghi chú`, lessonId: l1[0]?.id },
        { day: 'Ngày 3', task: `Học: ${l2[0]?.title || p2.name}`, lessonId: l2[0]?.id },
        { day: 'Ngày 4', task: `Học tiếp: ${l1[1]?.title || l1[0]?.title}`, lessonId: (l1[1] || l1[0])?.id },
        { day: 'Ngày 5', task: `Ôn 10 thẻ Flashcards & thử 1 mô phỏng tình huống`, nav: 'assess' },
        { day: 'Ngày 6', task: `Học: ${l2[1]?.title || l2[0]?.title}`, lessonId: (l2[1] || l2[0])?.id },
        { day: 'Ngày 7', task: `Làm bài Trắc nghiệm nhanh (15/${getTotalQuizCount()} câu) & cập nhật Radar`, nav: 'assess' }
      ];

      // Sync Today's Focus Action Card in "Hôm nay làm gì?"
      const nextDayIdx = days.findIndex((_, i) => !state.planDoneDays.includes(i));
      const todayItem = days[nextDayIdx >= 0 ? nextDayIdx : 6];
      const kickerEl = document.getElementById('home-today-kicker');
      const taskEl = document.getElementById('home-today-task');
      const goBtn = document.getElementById('home-today-go-btn');
      if (kickerEl) kickerEl.textContent = nextDayIdx >= 0 ? `${todayItem.day} · Lộ trình 7 ngày (${state.planDoneDays.length}/7 xong)` : 'Bạn đã hoàn thành cả 7 ngày tuần này!';
      if (taskEl) taskEl.textContent = todayItem.task;
      if (goBtn) goBtn.onclick = () => {
        if (todayItem.lessonId) openLessonModal(todayItem.lessonId);
        else switchView(todayItem.nav || 'assess');
      };

      const doneCount = state.planDoneDays.length;
      document.getElementById('plan-progress-label').textContent = `${doneCount}/7 ngày`;

      const grid = document.getElementById('seven-day-plan-grid');
      grid.innerHTML = days.map((d, idx) => {
        const isDone = state.planDoneDays.includes(idx);
        return `
          <div class="p-3 rounded-xl border ${isDone ? 'bg-emerald-50 border-emerald-300' : 'bg-cream border-[#E8E2D5]'} flex flex-col justify-between gap-2.5">
            <div>
              <div class="flex items-center justify-between">
                <span class="text-[11px] font-extrabold text-tealDeep">${d.day}</span>
                <input type="checkbox" data-plan-day="${idx}" ${isDone ? 'checked' : ''} class="plan-day-chk w-4 h-4 accent-tealDeep cursor-pointer" title="Đánh dấu xong" />
              </div>
              <p class="text-[11px] mt-1.5 leading-snug ${isDone ? 'line-through text-slate-400' : 'text-slate-700 font-medium'}">${escapeHtml(d.task)}</p>
            </div>
            <button data-plan-go="${d.lessonId ? 'lesson:' + d.lessonId : 'nav:' + d.nav}" class="plan-go-btn text-[11px] font-bold text-terracotta hover:underline text-left">
              Thực hiện →
            </button>
          </div>
        `;
      }).join('');

      grid.querySelectorAll('.plan-day-chk').forEach(chk => {
        chk.addEventListener('change', () => {
          const i = Number(chk.dataset.planDay);
          if (chk.checked && !state.planDoneDays.includes(i)) state.planDoneDays.push(i);
          if (!chk.checked) state.planDoneDays = state.planDoneDays.filter(x => x !== i);
          saveState();
          renderSevenDayPlan();
        });
      });
      grid.querySelectorAll('.plan-go-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const [kind, val] = btn.dataset.planGo.split(':');
          if (kind === 'lesson') openLessonModal(val);
          else switchView(val);
        });
      });
    }

    function renderHomeSRSBanner() {
      const banner = document.getElementById('home-srs-banner');
      if (!banner) return;
      const { newCount, dueCount } = getSRSCounts(LESSONS);
      if (newCount > 0 || dueCount > 0) {
        banner.classList.remove('hidden');
        const titleEl = document.getElementById('home-srs-title');
        if (titleEl) titleEl.textContent = `Ôn thẻ SRS hôm nay: ${newCount} thẻ mới · ${dueCount} thẻ đến hạn`;
      } else {
        banner.classList.add('hidden');
      }
    }

    function renderHome() {
      renderHomeSRSBanner();
      renderHomePersonaBanner();
      updateHeaderProgress();
      const done = state.completedLessons.length;
      const total = LESSONS.length;
      const pct = total > 0 ? Math.round((done / total) * 100) : 0;
      const notesCount = Object.values(state.lessonNotes).filter(v => v && v.trim().length > 0).length;

      document.getElementById('home-percent-badge').textContent = `${pct}%`;
      document.getElementById('home-progress-bar').style.width = `${pct}%`;
      /* #ios-home-progress & #ios-home-streak synced via updateHeaderProgress() */
      const pwaHint = document.getElementById('ios-pwa-install-hint');
      if (pwaHint) {
        const isStandalone = MOD_GESTURES.isStandalonePwa ? MOD_GESTURES.isStandalonePwa() : false;
        const hasData = done >= 1 || notesCount >= 1 || (state.bookmarkedLessons && state.bookmarkedLessons.length >= 1);
        pwaHint.classList.toggle('hidden', isStandalone || !hasData);
      }
      document.getElementById('stat-completed').textContent = done;
      document.getElementById('stat-bookmarked').textContent = state.bookmarkedLessons.length;
      document.getElementById('stat-notes').textContent = notesCount;
      document.getElementById('stat-quiz-best').textContent = state.quizBestScore !== null ? `${state.quizBestScore}/${getTotalQuizCount()}` : (state.quizQuickBest !== null ? `${state.quizQuickBest}/15` : '—');

      const nextLesson = LESSONS.find(l => !state.completedLessons.includes(l.id)) || LESSONS[0];
      if (nextLesson) {
        const nextSpan = document.getElementById('next-lesson-suggestion')?.querySelector('span');
        if (nextSpan) nextSpan.textContent = nextLesson.title;
        const openNextBtn = document.getElementById('open-suggested-lesson-btn');
        if (openNextBtn) openNextBtn.onclick = () => openLessonModal(nextLesson.id);
      }

      renderSituationHub();
      renderSevenDayPlan();
      renderGuidedTracks();
      renderWeeklyReviewHistory();
      renderProfileJournal();
      renderMasteryBadges();
      if (window.KNS_PROGRESS_INSIGHTS && typeof window.KNS_PROGRESS_INSIGHTS.renderPillarInsights === 'function') {
        const insEl = document.getElementById('profile-insights-card');
        if (insEl) {
          window.KNS_PROGRESS_INSIGHTS.renderPillarInsights(insEl, {
            pillars: PILLARS,
            lessons: LESSONS,
            state,
            todayISO: getTodayISO(),
            escapeHtml,
            onSelectPillar: (pid) => {
              filterState.pillar = pid;
              switchView('library');
              renderLibrary();
            }
          });
        }
      }

      const grid = document.getElementById('pillars-grid');
      if (grid && grid.dataset.built !== '1') {
        const mobileListHtml = `
          <div class="sm:hidden col-span-full ios-grouped-list">
            ${PILLARS.map(p => {
              const pLessons = LESSONS.filter(l => l.pillarId === p.id);
              return `
                <button type="button" data-open-pillar="${p.id}" class="open-pillar-btn ios-pillar-row">
                  <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background:${p.color}" aria-hidden="true"></span>
                  <div class="flex-1 min-w-0">
                    <div class="font-bold text-tealDeep text-[15px] leading-snug truncate">${escapeHtml(p.name)}</div>
                    <div class="text-xs text-slate-500 mt-0.5 truncate">${escapeHtml(p.subtitle)}</div>
                    <div class="w-full h-1 bg-sand rounded-full overflow-hidden mt-2"><div data-pillar-bar="${p.id}" class="h-full rounded-full transition-all duration-300" style="width:0%; background:${p.color}"></div></div>
                  </div>
                  <div class="flex items-center gap-1.5 shrink-0">
                    <span class="text-xs font-semibold tabular-nums text-slate-500" data-pillar-count="${p.id}">0/${pLessons.length}</span>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-slate-400" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>
                  </div>
                </button>
              `;
            }).join('')}
          </div>
        `;
        const desktopCardsHtml = PILLARS.map(p => {
          const pLessons = LESSONS.filter(l => l.pillarId === p.id);
          return `
            <article data-pillar-card="${p.id}" class="hidden sm:flex bg-white rounded-lg border border-[#E8E2D5] overflow-hidden card-hover flex-col items-stretch">
              <div class="bg-[#FAF3E3] w-full aspect-[4/3] overflow-hidden relative shrink-0">
                <img src="${p.image}" alt="${escapeHtml(p.name)}" loading="lazy" class="w-full h-full object-cover" />
                <span class="inline-block absolute top-2.5 left-2.5 text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/90 text-tealDeep shadow-sm">${pLessons.length} bài</span>
              </div>
              <div class="p-4 flex-1 min-w-0 flex flex-col justify-between space-y-3">
                <div>
                  <h3 class="font-bold text-tealDeep text-base leading-snug">${escapeHtml(p.name)}</h3>
                  <p class="text-xs text-slate-600 mt-0.5 leading-relaxed line-clamp-2">${escapeHtml(p.subtitle)}</p>
                </div>
                <div class="space-y-1.5">
                  <div class="flex items-center justify-between text-[11px] font-semibold text-slate-500"><span>Tiến độ</span><span class="text-tealDeep tabular-nums" data-pillar-count="${p.id}">0/${pLessons.length}</span></div>
                  <div class="w-full h-1.5 bg-sand rounded-full overflow-hidden"><div data-pillar-bar="${p.id}" class="h-full rounded-full transition-all duration-300" style="width:0%; background:${p.color}"></div></div>
                  <button type="button" data-open-pillar="${p.id}" class="open-pillar-btn v12-btn-44 w-full py-2.5 rounded-xl bg-cream border border-[#E8E2D5] text-tealDeep text-xs font-bold hover:bg-tealDeep hover:text-white transition">Xem chuyên đề →</button>
                </div>
              </div>
            </article>
          `;
        }).join('');
        grid.innerHTML = mobileListHtml + desktopCardsHtml;
        grid.querySelectorAll('.open-pillar-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            filterState.pillar = btn.dataset.openPillar;
            filterState.query = ''; filterState.bookmarkOnly = false; filterState.notesOnly = false;
            document.getElementById('library-search').value = '';
            switchView('library');
          });
        });
        grid.dataset.built = '1';
      }
      // Targeted in-place progress update for both mobile list & desktop cards
      PILLARS.forEach(p => {
        const pLessons = LESSONS.filter(l => l.pillarId === p.id);
        const pDone = pLessons.filter(l => state.completedLessons.includes(l.id)).length;
        const pPct = pLessons.length ? Math.round((pDone / pLessons.length) * 100) : 0;
        if (grid) {
          grid.querySelectorAll(`[data-pillar-count="${p.id}"]`).forEach(cEl => { cEl.textContent = `${pDone}/${pLessons.length}`; });
          grid.querySelectorAll(`[data-pillar-bar="${p.id}"]`).forEach(bEl => { bEl.style.width = `${pPct}%`; });
        }
      });

      if (state.activeView === 'profile') renderRadarChart('homeRadarChart', 'home');
    }

    function renderRadarChart(canvasId, instanceKey) {
      const ctx = document.getElementById(canvasId);
      if (!ctx) return;
      if (typeof Chart === 'undefined') {
        ensureChartLoaded().then((ok) => { if (ok) renderRadarChart(canvasId, instanceKey); });
        return;
      }
      const labels = PILLARS.map(p => p.shortName);
      const data = PILLARS.map(p => state.wheelScores[p.id] || 5);
      const c = getChartColors();
      const snaps = Array.isArray(state.wheelSnapshots) ? state.wheelSnapshots : [];
      const prevSnap = snaps.length ? snaps[snaps.length - 1] : null;
      const snapLbl = document.getElementById('wheel-snapshot-label');
      if (snapLbl && instanceKey === 'assess') {
        snapLbl.textContent = prevSnap
          ? `Đang so sánh với mốc đã lưu ngày ${prevSnap.date} (đường nét đứt).`
          : 'Lưu mốc định kỳ để so sánh sự tiến bộ (nét đứt vs nét liền).';
      }

      const datasets = [{
        label: 'Hiện tại',
        data,
        backgroundColor: c.fill,
        borderColor: c.border,
        borderWidth: 2.5,
        pointBackgroundColor: '#D96B43',
        pointBorderColor: '#FFFFFF',
        pointBorderWidth: 2,
        pointRadius: 4
      }];
      if (prevSnap && prevSnap.scores) {
        datasets.push({
          label: `Mốc ${prevSnap.date}`,
          data: PILLARS.map(p => prevSnap.scores[p.id] || 5),
          backgroundColor: 'rgba(148, 163, 184, 0.08)',
          borderColor: '#94A3B8',
          borderWidth: 2,
          borderDash: [5, 4],
          pointRadius: 2.5,
          pointBackgroundColor: '#94A3B8'
        });
      }

      if (instanceKey === 'home' && homeRadarChart) {
        homeRadarChart.data.labels = labels; homeRadarChart.data.datasets = datasets; homeRadarChart.options.plugins.legend.display = Boolean(prevSnap); homeRadarChart.resize(); homeRadarChart.update(); return;
      }
      if (instanceKey === 'assess' && assessRadarChart) {
        assessRadarChart.data.labels = labels; assessRadarChart.data.datasets = datasets; assessRadarChart.options.plugins.legend.display = Boolean(prevSnap); assessRadarChart.resize(); assessRadarChart.update(); return;
      }

      const chart = new Chart(ctx, {
        type: 'radar',
        data: { labels, datasets },
        options: {
          responsive: true, maintainAspectRatio: false,
          scales: { r: { min: 0, max: 10, ticks: { stepSize: 2, backdropColor: 'transparent', font: { size: 10 }, color: c.text }, grid: { color: c.grid }, angleLines: { color: c.grid }, pointLabels: { font: { size: 10.5, weight: '600' }, color: c.text } } },
          plugins: { legend: { display: Boolean(prevSnap), position: 'bottom', labels: { color: c.text, font: { size: 11, weight: '600' } } } }
        }
      });
      if (instanceKey === 'home') homeRadarChart = chart;
      if (instanceKey === 'assess') assessRadarChart = chart;
    }

    // ==================== LIBRARY ====================
    function renderLibrary() {
      const pillsEl = document.getElementById('pillar-filter-pills');
      const allPill = [{ id: 'all', shortName: `Tất cả (${LESSONS.length})` }, ...PILLARS];
      pillsEl.innerHTML = allPill.map(p => {
        const active = filterState.pillar === p.id;
        return `<button data-fpillar="${p.id}" class="fpillar-btn shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold transition ${active ? 'bg-tealDeep text-white' : 'bg-sand/80 text-slate-700 hover:opacity-90'}">${escapeHtml(p.shortName)}</button>`;
      }).join('');
      pillsEl.querySelectorAll('.fpillar-btn').forEach(btn => btn.addEventListener('click', () => { filterState.pillar = btn.dataset.fpillar; renderLibrary(); }));

      const bmBtn = document.getElementById('filter-bookmark-btn');
      bmBtn.classList.toggle('bg-amber-50', filterState.bookmarkOnly);
      bmBtn.classList.toggle('border-amber-300', filterState.bookmarkOnly);
      bmBtn.classList.toggle('text-amber-800', filterState.bookmarkOnly);

      const nBtn = document.getElementById('filter-notes-btn');
      nBtn.classList.toggle('bg-sageLight', filterState.notesOnly);
      nBtn.classList.toggle('border-sage', filterState.notesOnly);
      nBtn.classList.toggle('text-tealDeep', filterState.notesOnly);

      const q = filterState.query.trim();
      if (q && loadedPillars.size < PILLARS.length && !renderLibrary._loadingAll) {
        renderLibrary._loadingAll = true;
        Promise.all(PILLARS.map(p => ensurePillarLoaded(p.id).catch(() => {}))).finally(() => {
          renderLibrary._loadingAll = false;
          if (state.activeView === 'library' && filterState.query.trim()) renderLibrary();
        });
      }
      const filtered = LESSONS.filter(l => {
        if (filterState.pillar !== 'all' && l.pillarId !== filterState.pillar) return false;
        if (filterState.stage !== 'all' && !getLessonStages(l).includes(filterState.stage)) return false;
        if (filterState.level !== 'all' && l.level !== filterState.level) return false;
        const isDone = state.completedLessons.includes(l.id);
        if (filterState.status === 'done' && !isDone) return false;
        if (filterState.status === 'todo' && isDone) return false;
        if (filterState.bookmarkOnly && !state.bookmarkedLessons.includes(l.id)) return false;
        const hasNote = !!(state.lessonNotes[l.id] && state.lessonNotes[l.id].trim());
        if (filterState.notesOnly && !hasNote) return false;
        if (q) {
          const hay = l.title + ' ' + l.summary + ' ' + (l.searchText || '') + ' ' + (l.mechanism || '') + ' ' + (l.flashQ || '') + ' ' + (l.script || '') + ' ' + (l.steps || []).map(s => s.title + ' ' + s.desc).join(' ');
          if (!matchesViQuery(hay, q)) return false;
        }
        return true;
      });
      if (q) filtered.sort((a, b) => scoreLessonMatch(b, q) - scoreLessonMatch(a, q));

      const activeExtraFilters = (filterState.level !== 'all' ? 1 : 0)
        + (filterState.status !== 'all' ? 1 : 0)
        + (filterState.stage !== 'all' ? 1 : 0)
        + (filterState.bookmarkOnly ? 1 : 0)
        + (filterState.notesOnly ? 1 : 0);
      const afBadge = document.getElementById('lib-active-filter-badge');
      if (afBadge) {
        afBadge.textContent = String(activeExtraFilters);
        afBadge.classList.toggle('hidden', activeExtraFilters === 0);
      }
      document.getElementById('library-count-label').textContent = `Hiển thị ${filtered.length} / ${LESSONS.length} chuyên đề`;
      const grid = document.getElementById('lessons-grid');
      if (filtered.length === 0) {
        grid.innerHTML = `<div class="col-span-full bg-white rounded-lg border border-[#E8E2D5] p-10 text-center space-y-2"><div class="text-base font-bold text-tealDeep">Không tìm thấy chuyên đề phù hợp</div><p class="text-xs text-slate-500">Thử xóa từ khóa hoặc đặt lại bộ lọc để xem toàn bộ ${LESSONS.length} chuyên đề.</p></div>`;
        return;
      }

      const personaPrioritySet = new Set((state.userPersona && PERSONA_PACKS[state.userPersona] && PERSONA_PACKS[state.userPersona].lessons) || []);
      const renderOneCard = (l) => {
        const pillar = PILLARS.find(p => p.id === l.pillarId);
        const isDone = state.completedLessons.includes(l.id);
        const isSaved = state.bookmarkedLessons.includes(l.id);
        const isPriority = personaPrioritySet.has(l.id);
        const hasNote = !!(state.lessonNotes[l.id] && state.lessonNotes[l.id].trim());
        return `
          <article class="bg-white rounded-lg border ${isDone ? 'border-sage/60' : 'border-[#E8E2D5]'} p-4 sm:p-5 card-hover flex flex-col justify-between space-y-3.5">
            <div class="space-y-2">
              <div class="flex items-center justify-between gap-2">
                <div class="flex flex-wrap items-center gap-1.5">
                  <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full ${pillar.badgeBg}">${escapeHtml(pillar.shortName)}</span>
                  ${isPriority ? '<span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800">★ Ưu tiên</span>' : ''}
                </div>
                <div class="flex items-center gap-1">
                  ${hasNote ? '<span class="text-[10px] font-bold text-tealDeep bg-sageLight px-2 py-0.5 rounded-full" title="Có ghi chú cá nhân">📝</span>' : ''}
                  ${isDone ? '<span class="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">✓ Đã học</span>' : ''}
                  <button data-bm-id="${l.id}" class="card-bm-btn lesson-card-bm-btn p-2 rounded-xl hover:bg-sand transition ${isSaved ? 'text-amberWarm' : 'text-slate-400'}" title="Lưu yêu thích" aria-label="Lưu yêu thích"><i data-lucide="bookmark" class="w-4 h-4 ${isSaved ? 'fill-current' : ''}"></i></button>
                </div>
              </div>
              <h3 class="font-extrabold text-tealDeep text-base leading-snug">${escapeHtml(l.title)}</h3>
              <p class="text-xs text-slate-600 leading-relaxed">${escapeHtml(l.summary)}</p>
            </div>
            <div class="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
              <div class="flex items-center gap-2 text-[11px] text-slate-500 font-medium"><span>${escapeHtml(l.level)}</span><span>·</span><span>${escapeHtml(l.readTime)}</span></div>
              <button data-open-lesson="${l.id}" class="open-lesson-btn lesson-card-open-btn px-4 py-2 rounded-xl bg-tealDeep text-white text-xs font-bold hover:bg-tealMid transition">Học ngay</button>
            </div>
          </article>
        `;
      };

      const viewModeLbl = document.getElementById('lib-view-mode-label');
      if (viewModeLbl) viewModeLbl.textContent = libViewMode === 'grouped' ? 'Xem danh sách' : 'Nhóm 8 trụ cột';

      if (libViewMode === 'grouped') {
        grid.className = 'space-y-3';
        grid.innerHTML = PILLARS.map((p, pIdx) => {
          const items = filtered.filter(l => l.pillarId === p.id);
          if (!items.length) return '';
          const doneCnt = items.filter(l => state.completedLessons.includes(l.id)).length;
          return `
            <details class="lib-accordion-group" ${pIdx === 0 || filterState.pillar !== 'all' || filterState.search ? 'open' : ''}>
              <summary class="lib-accordion-summary text-tealDeep">
                <span class="flex items-center gap-2 min-w-0">
                  <span class="text-xs font-bold px-2.5 py-1 rounded-full ${p.badgeBg} shrink-0">${escapeHtml(p.shortName)}</span>
                  <span class="text-xs sm:text-sm font-extrabold truncate">${escapeHtml(p.name)}</span>
                </span>
                <span class="flex items-center gap-2 shrink-0 text-xs font-bold text-slate-500">
                  <span>${doneCnt}/${items.length}</span>
                  <svg class="w-4 h-4 lib-accordion-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
                </span>
              </summary>
              <div class="p-3 sm:p-4 pt-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 border-t border-[#E8E2D5]">
                ${items.map(renderOneCard).join('')}
              </div>
            </details>
          `;
        }).join('');
      } else {
        grid.className = 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5';
        grid.innerHTML = filtered.map(renderOneCard).join('');
      }

      grid.querySelectorAll('.open-lesson-btn').forEach(btn => btn.addEventListener('click', () => openLessonModal(btn.dataset.openLesson)));
      grid.querySelectorAll('.card-bm-btn').forEach(btn => btn.addEventListener('click', (e) => { e.stopPropagation(); toggleBookmark(btn.dataset.bmId); }));
      renderPersonaPack();
      renderGlossary(document.getElementById('glossary-search')?.value || '');
      refreshIcons();
    }

    function toggleBookmark(lessonId) {
      const idx = state.bookmarkedLessons.indexOf(lessonId);
      if (idx >= 0) { state.bookmarkedLessons.splice(idx, 1); showToast('Đã bỏ khỏi danh sách lưu'); }
      else { state.bookmarkedLessons.push(lessonId); showToast('Đã lưu chuyên đề yêu thích'); }
      saveState();
      if (state.activeView === 'library') renderLibrary();
      if (state.activeView === 'home') renderHome();
      if (state.activeView === 'profile') renderProfile();
      if (currentModalLessonId === lessonId) updateModalHeaderButtons(lessonId);
    }

    function toggleCompleteLesson(lessonId) {
      const idx = state.completedLessons.indexOf(lessonId);
      let justCompleted = false;
      if (idx >= 0) { state.completedLessons.splice(idx, 1); showToast('Đã chuyển về trạng thái chưa hoàn thành'); }
      else { state.completedLessons.push(lessonId); justCompleted = true; showToast('Chúc mừng! Bạn đã hoàn thành chuyên đề này'); }
      saveState(); updateHeaderProgress(); updateModalHeaderButtons(lessonId);
      const nextStepEl = document.getElementById('modal-completed-next-step');
      if (nextStepEl && currentModalLessonId === lessonId) {
        nextStepEl.classList.toggle('hidden', !justCompleted);
        if (justCompleted) {
          const lesson = LESSONS.find(l => l.id === lessonId);
          const badgeProgEl = document.getElementById('modal-pillar-mastery-progress');
          if (badgeProgEl && lesson) {
            const pInfo = PILLARS.find(p => p.id === lesson.pillarId);
            const pLessons = LESSONS.filter(l => l.pillarId === lesson.pillarId);
            const pDone = pLessons.filter(l => state.completedLessons.includes(l.id)).length;
            const rem = Math.max(0, pLessons.length - pDone);
            const pName = pInfo ? pInfo.shortName : lesson.pillarId;
            badgeProgEl.textContent = rem === 0
              ? `Đạt Tuyệt đỉnh! Bạn đã mở khóa Huy hiệu trụ cột ${pName} (${pDone}/${pLessons.length} bài)!`
              : `🏅 Huy hiệu ${pName}: ${pDone}/${pLessons.length} bài — còn ${rem} bài để mở khóa.`;
            badgeProgEl.classList.remove('hidden');
          }
          const fcBtn = document.getElementById('modal-next-flashcard-btn');
          const scBtn = document.getElementById('modal-next-scenario-btn');
          const toolBtn = document.getElementById('modal-next-tool-btn');
          if (scBtn) {
            scBtn.onclick = async () => {
              closeLessonModal({ skipHashSync: true });
              setAssessSubTab('scenarios');
              switchView('assess');
              try {
                await ensureAssessDataLoaded();
                const matched = SCENARIOS.find(s => s.lessonId === lessonId);
                if (matched) {
                  activeScenarioPillar = (lesson && lesson.pillarId) ? lesson.pillarId : 'all';
                  activeScenarioStatus = 'all';
                  activeScenarioQuery = '';
                  const scSearch = document.getElementById('scenario-search-input');
                  if (scSearch) scSearch.value = '';
                  activeScenarioId = matched.id;
                  renderScenarios();
                }
              } catch (e) {
                showToast('Không thể tải dữ liệu kịch bản mô phỏng');
              }
            };
          }
          if (fcBtn) {
            fcBtn.onclick = () => {
              closeLessonModal({ skipHashSync: true });
              fcState.pillar = 'all';
              fcState.filter = 'all';
              fcState.cardType = 'all';
              setAssessSubTab('flashcards');
              switchView('assess');
              setTimeout(() => {
                const fIdx = fcState.deck.indexOf(lessonId);
                if (fIdx >= 0) { fcState.idx = fIdx; fcState.flipped = false; renderFlashcard(); }
              }, 120);
            };
          }
          if (toolBtn) {
            const hasTool = Boolean(lesson && lesson.relatedTool && lesson.relatedTool !== 'none' && document.getElementById(`tool-panel-${lesson.relatedTool}`));
            toolBtn.classList.toggle('hidden', !hasTool);
            if (hasTool) {
              toolBtn.onclick = () => {
                closeLessonModal({ skipHashSync: true });
                state.activeToolTab = lesson.relatedTool;
                switchView('tools', { openToolOnMobile: true });
              };
            }
          }
        }
      }
      if (state.activeView === 'library') renderLibrary();
      if (state.activeView === 'home') renderHome();
      if (state.activeView === 'profile') renderProfile();
    }

    // ==================== ENHANCED LESSON MODAL ====================
    let lastFocusedBeforeModal = null;
    let openModalRequestSeq = 0;
    async function openLessonModal(lessonId, opts = {}) {
      if (modalPullController && typeof modalPullController.cancelPending === 'function') modalPullController.cancelPending();
      if (modalSwipeController && typeof modalSwipeController.cancelPending === 'function') modalSwipeController.cancelPending();
      const reqSeq = ++openModalRequestSeq;
      if (!currentModalLessonId) lastFocusedBeforeModal = document.activeElement;
      let lesson = LESSONS.find(l => l.id === lessonId);
      if (!lesson) return;
      if (!lesson._loaded && !Array.isArray(lesson.steps)) {
        try {
          await ensurePillarLoaded(lesson.pillarId);
          if (reqSeq !== openModalRequestSeq) return;
          lesson = LESSONS.find(l => l.id === lessonId);
          if (!lesson) return;
        } catch (e) {
          if (reqSeq === openModalRequestSeq) showToast('Không thể tải chi tiết chuyên đề này khi ngoại tuyến');
          return;
        }
      }
      if (reqSeq !== openModalRequestSeq) return;
      await ensureDiagramsLoaded();
      if (reqSeq !== openModalRequestSeq) return;
      currentModalLessonId = lessonId;
      if (!opts.skipHashSync) syncHashRoute(`#library/${encodeURIComponent(lessonId)}`);

      const pillar = PILLARS.find(p => p.id === lesson.pillarId);
      document.getElementById('modal-pillar-badge').textContent = pillar.shortName;
      const tbTitle = document.getElementById('modal-toolbar-title'); if (tbTitle) tbTitle.textContent = lesson.title;
      document.getElementById('modal-level-badge').textContent = `${lesson.level} · ${lesson.readTime}`;
      document.getElementById('modal-freshness-badge').classList.toggle('hidden', !FRESHNESS_2026_IDS.includes(lessonId));

      const jumpBtn = document.getElementById('modal-tool-jump-btn');
      if (lesson.relatedTool && lesson.relatedTool !== 'none' && document.getElementById(`tool-panel-${lesson.relatedTool}`)) {
        jumpBtn.classList.remove('hidden'); jumpBtn.classList.add('inline-flex');
        jumpBtn.onclick = () => { closeLessonModal({ skipHashSync: true }); state.activeToolTab = lesson.relatedTool; switchView('tools', { openToolOnMobile: true }); };
      } else {
        jumpBtn.classList.add('hidden'); jumpBtn.classList.remove('inline-flex');
      }

      const checkedIndices = state.lessonChecklists[lessonId] || [];
      const savedNote = state.lessonNotes[lessonId] || '';
      if (!state.microActions || typeof state.microActions !== 'object') state.microActions = {};
      const microSaved = state.microActions[lessonId] || { done: false, log: '' };
      const depth = LESSON_DEPTH[lesson.id] || PILLAR_DEFAULT_DEPTH[lesson.pillarId];
      const toolLabelMap = {
        eisenhower: 'Ma trận Eisenhower',
        focus: 'Pomodoro & Hơi thở 4-7-8',
        budget: '50/30/20 · Gross/Net & BHTN 2026',
        sos: 'Thẻ SOS Khẩn cấp',
        templates: 'Kho 32 Mẫu văn bản',
        builder: 'Xưởng Ghép Khung (NVC · STAR · SMART)',
        decision: 'Cây Quyết định Tương tác'
      };

      const microPrompt = (lesson.microAction && typeof lesson.microAction === 'object') ? (lesson.microAction.prompt || '') : (lesson.microAction || '');
      document.getElementById('modal-body').innerHTML = `
        <div class="space-y-3">
          <h2 class="text-2xl sm:text-3xl font-extrabold text-tealDeep leading-tight">${escapeHtml(lesson.title)}</h2>
          <div class="quick-read-60s rounded-lg border border-[#E8E2D5] p-4 space-y-2.5">
            <div class="flex items-center justify-between gap-2">
              <span class="text-[11px] font-extrabold tracking-normal text-tealDeep flex items-center gap-1.5">
                <i data-lucide="zap" class="w-3.5 h-3.5 text-terracotta"></i> Đọc nhanh 60 giây
              </span>
              <span class="text-[11px] font-semibold text-slate-500">3 điểm nắm ngay</span>
            </div>
            <div class="space-y-1.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
              <div><strong class="text-tealDeep">1. Khi nào dùng:</strong> ${escapeHtml(lesson.summary)}</div>
              ${lesson.flashA ? `<div><strong class="text-tealDeep">2. Nguyên tắc cốt lõi:</strong> ${escapeHtml(lesson.flashA)}</div>` : ''}
              ${microPrompt ? `<div><strong class="text-terracotta">3. Làm ngay (2 phút):</strong> ${escapeHtml(microPrompt)}</div>` : ''}
            </div>
          </div>
        </div>

        <!-- Reader 3-Tab Segmented Navigation (Quiet iOS UISegmentedControl) -->
        <div class="no-print">
          <div class="ios-reader-segmented grid grid-cols-3 gap-1" role="tablist" aria-label="Phân tầng bài học">
            <button type="button" role="tab" data-reader-tab="core" aria-selected="true" class="reader-tab-btn is-active px-2.5 py-2 text-xs sm:text-sm font-bold transition flex items-center justify-center gap-1.5">
              <i data-lucide="sparkles" class="w-3.5 h-3.5"></i> Cốt lõi
            </button>
            <button type="button" role="tab" data-reader-tab="deep" aria-selected="false" class="reader-tab-btn px-2.5 py-2 text-xs sm:text-sm font-bold text-slate-600 transition flex items-center justify-center gap-1.5">
              <i data-lucide="layers" class="w-3.5 h-3.5"></i> Chuyên sâu
            </button>
            <button type="button" role="tab" data-reader-tab="practice" aria-selected="false" class="reader-tab-btn px-2.5 py-2 text-xs sm:text-sm font-bold text-slate-600 transition flex items-center justify-center gap-1.5">
              <i data-lucide="zap" class="w-3.5 h-3.5"></i> Thực hành
            </button>
          </div>
        </div>

        <!-- TAB 1: CỐT LÕI (Quiet iOS Surface & Vertical Timeline) -->
        <div data-reader-pane="core" class="space-y-5">
          <div id="sec-diagram" class="space-y-2.5 scroll-mt-28">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="text-xs font-bold text-slate-500 flex items-center gap-1.5">
                <i data-lucide="git-branch" class="w-4 h-4 text-tealDeep"></i> Sơ đồ minh họa trực quan
              </div>
              <div class="flex items-center gap-1.5 no-print">
                <div class="sm:hidden inline-flex items-center bg-sand rounded-lg p-0.5 text-[11px] font-bold">
                  <button type="button" data-diag-mode="svg" class="diagram-mode-btn is-active px-2 py-1 rounded-md transition">Sơ đồ SVG</button>
                  <button type="button" data-diag-mode="cards" class="diagram-mode-btn px-2 py-1 rounded-md text-slate-600 transition">Thẻ dễ đọc</button>
                </div>
              </div>
            </div>
            <div id="diagram-mobile-cards-pane" class="hidden sm:hidden">
              ${MOD_DIAG_MOB.buildMobileDiagramCardsHtml ? MOD_DIAG_MOB.buildMobileDiagramCardsHtml(lesson, escapeHtml) : ''}
            </div>
            <div id="diagram-svg-pane" class="block">
              <div data-open-diagram-zoom="1" role="button" tabindex="0" aria-label="Chạm để phóng to sơ đồ minh họa" class="diagram-trigger-wrap">
                ${renderDiagramSVG(lesson.diagramType)}
              </div>
            </div>
            <div class="text-xs text-center text-slate-500 italic">${escapeHtml(lesson.diagramCaption)}</div>
          </div>

          <div id="sec-steps" class="ios-reader-card space-y-3 scroll-mt-28">
            <h3 class="text-base font-extrabold text-tealDeep flex items-center gap-2">
              <i data-lucide="list-ordered" class="w-4 h-4 text-tealMid"></i> Quy trình thực hành khoa học
            </h3>
            <div class="ios-timeline">
              ${lesson.steps.map((s, idx) => `
                <div class="ios-timeline-item">
                  <div class="ios-timeline-num">${idx + 1}</div>
                  <div class="flex-1 min-w-0">
                    <div class="font-bold text-slate-800 leading-snug">${escapeHtml(s.title)}</div>
                    <p class="text-slate-600 mt-1 leading-relaxed">${escapeHtml(s.desc)}</p>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <div id="sec-dodont" class="grid grid-cols-1 md:grid-cols-2 gap-3.5 scroll-mt-28">
            <div class="ios-reader-card is-accent-emerald space-y-2">
              <div class="text-xs font-extrabold text-emerald-700">✓ Nên làm (Hiệu quả)</div>
              <ul class="text-slate-700 space-y-2 list-disc pl-4 leading-relaxed">${lesson.doList.map(d => `<li>${escapeHtml(d)}</li>`).join('')}</ul>
            </div>
            <div class="ios-reader-card is-accent-rose space-y-2">
              <div class="text-xs font-extrabold text-rose-700">✕ Nên tránh (Sai lầm phổ biến)</div>
              <ul class="text-slate-700 space-y-2 list-disc pl-4 leading-relaxed">${lesson.dontList.map(d => `<li>${escapeHtml(d)}</li>`).join('')}</ul>
            </div>
          </div>

          <div id="sec-script" class="ios-reader-card is-accent-amber space-y-2.5 scroll-mt-28">
            <div class="flex items-center justify-between gap-2">
              <div class="text-xs font-extrabold text-amber-800 flex items-center gap-1.5">
                <i data-lucide="message-square-quote" class="w-4 h-4"></i> Kịch bản / Mẫu áp dụng thực chiến
              </div>
              <div class="flex items-center gap-1.5 no-print">
                <button id="modal-share-script-btn" type="button" class="px-2.5 py-1 rounded-lg bg-sand text-tealDeep text-[11px] font-bold hover:opacity-90 transition">Chia sẻ</button>
                <button id="modal-copy-script-btn" type="button" class="px-2.5 py-1 rounded-lg bg-tealDeep text-white text-[11px] font-bold hover:opacity-90 transition">Sao chép mẫu</button>
              </div>
            </div>
            <p class="text-slate-700 leading-relaxed italic">${escapeHtml(lesson.script || '')}</p>
          </div>
        </div>

        <!-- TAB 2: CHUYÊN SÂU (Quiet iOS + Progressive Disclosure, 100% Content Preserved) -->
        <div data-reader-pane="deep" class="hidden space-y-4">
          <div class="flex items-center justify-between gap-2 no-print">
            <span class="text-xs font-semibold text-slate-500">3 mục cốt lõi mở sẵn · chạm mục bên dưới để xem thêm</span>
            <button type="button" id="deep-toggle-all-btn" class="px-3 py-1.5 rounded-lg bg-sand text-tealDeep text-xs font-bold hover:opacity-90 transition shrink-0">Mở tất cả</button>
          </div>

          ${lesson.mechanism ? `
          <div id="sec-mechanism" class="ios-reader-card is-accent-indigo space-y-1.5 scroll-mt-28">
            <div class="text-xs font-extrabold text-indigo-700 flex items-center gap-1.5">
              <i data-lucide="cpu" class="w-4 h-4"></i> Bản chất &amp; Cơ chế (Vì sao cách cũ dễ thất bại)
            </div>
            <p class="text-slate-700 leading-relaxed">${escapeHtml(lesson.mechanism)}</p>
          </div>
          ` : ''}

          ${depth.vnCase ? `
          <div id="sec-vncase" class="ios-reader-card is-accent-teal space-y-2 scroll-mt-28">
            <div class="text-xs font-extrabold text-tealDeep flex items-center gap-1.5">
              <i data-lucide="map" class="w-4 h-4"></i> Tình huống thực tế Việt Nam &amp; Cách xử lý
            </div>
            <p class="text-slate-700 leading-relaxed">${escapeHtml(depth.vnCase)}</p>
          </div>
          ` : ''}

          ${depth.quickFormula ? `
          <div id="sec-formula" class="ios-reader-card is-accent-amber space-y-2 scroll-mt-28">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="text-xs font-extrabold text-amber-800 flex items-center gap-1.5">
                <i data-lucide="lightbulb" class="w-4 h-4 text-terracotta"></i> Công thức bỏ túi &amp; Chỉ số 7 ngày
              </div>
              <button type="button" id="modal-export-formula-btn" class="v12-btn-44 px-3 py-1.5 rounded-xl bg-sand text-tealDeep text-[11px] font-bold hover:opacity-90 transition flex items-center gap-1.5 no-print">
                <i data-lucide="download" class="w-3.5 h-3.5"></i> Lưu ảnh thẻ (.png)
              </button>
            </div>
            <p class="text-slate-800 font-medium leading-relaxed">${escapeHtml(depth.quickFormula)}</p>
          </div>
          ` : ''}

          ${lesson.contrast ? `
          <details id="sec-contrast" class="ios-disclosure scroll-mt-28">
            <summary>
              <div class="flex items-center gap-2 min-w-0">
                <i data-lucide="scale" class="w-4 h-4 text-sage shrink-0"></i>
                <span class="text-sm font-bold text-tealDeep">Đối chiếu thực chiến: Cách làm yếu vs. Cách làm chuẩn</span>
              </div>
              <svg class="ios-disclosure-chevron" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
            </summary>
            <div class="ios-disclosure-body grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
              <div class="ios-reader-card is-accent-amber">
                <div class="font-bold text-xs text-amber-800 mb-1">✕ Cách làm yếu / Phản xạ thường gặp</div>
                <p class="text-slate-700 leading-relaxed">${escapeHtml(lesson.contrast.weak)}</p>
              </div>
              <div class="ios-reader-card is-accent-teal">
                <div class="font-bold text-xs text-tealDeep mb-1">✓ Cách làm chuẩn (Tối ưu)</div>
                <p class="text-slate-700 leading-relaxed">${escapeHtml(lesson.contrast.strong)}</p>
              </div>
            </div>
          </details>
          ` : ''}

          <details id="sec-case" class="ios-disclosure scroll-mt-28">
            <summary>
              <div class="flex items-center gap-2 min-w-0">
                <i data-lucide="arrow-left-right" class="w-4 h-4 text-terracotta shrink-0"></i>
                <span class="text-sm font-bold text-tealDeep">Case Study đối chiếu: Trước → Sau</span>
              </div>
              <svg class="ios-disclosure-chevron" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
            </summary>
            <div class="ios-disclosure-body grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
              <div class="ios-reader-card is-accent-rose">
                <div class="font-bold text-xs text-rose-700 mb-1">Trước (Cách làm dễ lỗi)</div>
                <p class="text-slate-700 leading-relaxed">${escapeHtml(depth.before)}</p>
              </div>
              <div class="ios-reader-card is-accent-emerald">
                <div class="font-bold text-xs text-emerald-700 mb-1">Sau (Áp dụng đúng phương pháp)</div>
                <p class="text-slate-700 leading-relaxed">${escapeHtml(depth.after)}</p>
              </div>
            </div>
          </details>

          <details id="sec-edge" class="ios-disclosure scroll-mt-28">
            <summary>
              <div class="flex items-center gap-2 min-w-0">
                <i data-lucide="shield-alert" class="w-4 h-4 text-rose-700 shrink-0"></i>
                <span class="text-sm font-bold text-tealDeep">Ngoại lệ &amp; Khi nào KHÔNG áp dụng</span>
              </div>
              <svg class="ios-disclosure-chevron" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
            </summary>
            <div class="ios-disclosure-body space-y-3 text-sm">
              <div class="ios-reader-card is-accent-blue">
                <div class="font-bold text-xs text-blue-700">Ngoại lệ &amp; Khi nào cần điều chỉnh</div>
                <p class="text-slate-700 leading-relaxed mt-1">${escapeHtml(depth.edge)}</p>
              </div>
              ${depth.whenNotToUse ? `<div class="rounded-xl bg-rose-50/70 border border-rose-200 p-3.5"><div class="font-bold text-xs text-rose-700">⛔ Khi nào KHÔNG áp dụng / Ngưỡng chuyên môn</div><p class="leading-relaxed mt-1 text-slate-800">${escapeHtml(depth.whenNotToUse)}</p></div>` : ''}
            </div>
          </details>

          <details class="ios-disclosure">
            <summary>
              <div class="flex items-center gap-2 min-w-0">
                <i data-lucide="book-open" class="w-4 h-4 text-slate-500 shrink-0"></i>
                <span class="text-sm font-bold text-tealDeep">Bài liên quan, Kiểm định &amp; Nguồn tham khảo</span>
              </div>
              <svg class="ios-disclosure-chevron" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
            </summary>
            <div class="ios-disclosure-body space-y-4">
              ${(lesson.prerequisites && lesson.prerequisites.length) || (lesson.related && lesson.related.length) ? `
              <div class="space-y-3 no-print">
                ${lesson.prerequisites && lesson.prerequisites.length ? `
                  <div class="space-y-1.5">
                    <div class="text-xs font-bold text-tealDeep">Nên đọc trước</div>
                    <div class="flex flex-wrap gap-2">
                      ${lesson.prerequisites.map(pid => {
                        const pl = LESSONS.find(x => x.id === pid);
                        return pl ? `<button type="button" data-jump-lesson="${pl.id}" class="modal-prereq-btn px-3 py-1.5 rounded-xl bg-sageLight border border-sage/30 hover:border-tealMid text-xs font-bold text-tealDeep transition">${escapeHtml(pl.title)} →</button>` : '';
                      }).join('')}
                    </div>
                  </div>
                ` : ''}
                ${lesson.related && lesson.related.length ? `
                  <div class="space-y-1.5">
                    <div class="text-xs font-bold text-tealDeep">Chuyên đề liên quan nên kết hợp</div>
                    <div class="flex flex-wrap gap-2">
                      ${lesson.related.map(pid => {
                        const pl = LESSONS.find(x => x.id === pid);
                        return pl ? `<button type="button" data-jump-lesson="${pl.id}" class="modal-prereq-btn px-3 py-1.5 rounded-xl bg-sand hover:border-tealMid text-xs font-bold text-tealDeep transition">${escapeHtml(pl.title)} →</button>` : '';
                      }).join('')}
                    </div>
                  </div>
                ` : ''}
              </div>
              ` : ''}

              ${lesson.meta ? `
              <div class="ios-reader-card text-xs space-y-1 ${(lesson.meta.riskTier || '').startsWith('high-') ? 'is-accent-amber' : ''}">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <span class="font-bold text-tealDeep">${escapeHtml(lesson.meta.qaLabel || "Rà soát nội bộ · Chưa kiểm định chuyên môn độc lập")}</span>
                  <span class="text-[11px] font-semibold text-slate-500">Rà soát: ${escapeHtml(lesson.meta.lastVerifiedDate)} · Chu kỳ: ${lesson.meta.reviewCycle === 'annual-jan' ? 'Tháng 1 hàng năm' : 'Định kỳ 2 năm'}</span>
                </div>
                <p class="text-slate-600 leading-relaxed">${escapeHtml(lesson.meta.qaNote)}</p>
              </div>
              ` : ''}

              ${lesson.refs && lesson.refs.length ? `<div class="text-xs text-slate-500 space-y-1.5"><div class="flex flex-wrap items-center justify-between gap-2"><span class="font-bold text-slate-600">Nguồn kiểm chứng &amp; Tài liệu đọc thêm:</span>${lesson.meta && typeof lesson.meta.riskTier === 'string' && lesson.meta.riskTier.startsWith('high-') ? '<span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-sageLight text-tealDeep">Đã đối chiếu 2026</span>' : ''}</div><ul class="list-disc pl-5 space-y-1">${lesson.refs.map(r => { const info = resolveRefLink(r); return `<li><span>${escapeHtml(r)}</span> <a href="${escapeHtml(info.url)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center font-semibold text-tealDeep underline hover:opacity-80 ml-1">${escapeHtml(info.label)} ↗</a></li>`; }).join('')}</ul></div>` : ''}
            </div>
          </details>
        </div>

        <!-- TAB 3: THỰC HÀNH (Quiet iOS Grouped Surfaces) -->
        <div data-reader-pane="practice" class="hidden space-y-4">
          ${lesson.microAction ? `
          <div id="sec-micro-action" class="ios-reader-card is-accent-teal space-y-3">
            <div class="flex items-center justify-between gap-2">
              <div class="text-xs font-extrabold text-tealDeep flex items-center gap-1.5">
                <i data-lucide="zap" class="w-4 h-4 text-terracotta"></i> Bài tập vi mô (${escapeHtml(lesson.microAction.duration || '2 phút')})
              </div>
              <label class="inline-flex items-center gap-1.5 text-xs font-bold text-tealDeep cursor-pointer">
                <input id="micro-action-done" type="checkbox" ${microSaved.done ? 'checked' : ''} class="w-4 h-4 accent-tealDeep rounded" />
                Đã làm xong
              </label>
            </div>
            <p class="text-slate-700 leading-relaxed font-medium">${escapeHtml(lesson.microAction.prompt)}</p>
            <input id="micro-action-log" type="text" value="${escapeHtml(microSaved.log || '')}" placeholder="Đầu ra cần chốt: ${escapeHtml(lesson.microAction.deliverable)}" class="w-full px-3 py-2 rounded-xl bg-cream/60 border border-[#E8E2D5] text-sm focus:outline-none focus:ring-2 focus:ring-tealMid/30" />
          </div>
          ` : ''}

          ${lesson.relatedTool && lesson.relatedTool !== 'none' ? `
          <div class="ios-reader-card flex flex-wrap items-center justify-between gap-3 no-print">
            <div>
              <div class="text-xs font-semibold text-slate-500">Công cụ đi kèm chuyên đề này</div>
              <div class="text-sm font-bold text-tealDeep mt-0.5">${escapeHtml(toolLabelMap[lesson.relatedTool] || lesson.relatedTool)}</div>
            </div>
            <button type="button" id="practice-tool-jump-btn" class="px-4 py-2 rounded-xl bg-tealDeep text-white text-xs font-bold hover:bg-tealMid transition">Mở công cụ →</button>
          </div>
          ` : ''}

          <div id="sec-checklist" class="ios-reader-card space-y-3 scroll-mt-28">
            <h3 class="text-sm font-extrabold text-tealDeep flex items-center gap-2"><i data-lucide="check-square" class="w-4 h-4 text-sage"></i> Checklist 3 mốc chuyển hóa</h3>
            <div class="space-y-2">
              ${lesson.checklist.map((item, i) => {
                const checked = checkedIndices.includes(i);
                return `<label class="flex items-start gap-2.5 p-2.5 rounded-xl bg-cream/50 border border-[#E8E2D5] cursor-pointer hover:border-tealMid transition"><input type="checkbox" data-chk-idx="${i}" ${checked ? 'checked' : ''} class="lesson-chk mt-0.5 w-4 h-4 accent-tealDeep rounded" /><span class="${checked ? 'line-through text-slate-400' : 'text-slate-700'}">${escapeHtml(item)}</span></label>`;
              }).join('')}
            </div>
          </div>

          <div id="sec-note" class="ios-reader-card space-y-2 no-print scroll-mt-28">
            <div class="flex items-center justify-between">
              <label for="lesson-note-input" class="text-sm font-extrabold text-tealDeep flex items-center gap-1.5"><i data-lucide="notebook-pen" class="w-4 h-4 text-terracotta"></i> Ghi chú cá nhân của bạn</label>
              <span id="note-saved-badge" class="text-[11px] font-semibold text-sage">Tự động lưu</span>
            </div>
            <textarea id="lesson-note-input" rows="3" placeholder="Viết lại bài học tâm đắc hoặc cách bạn sẽ áp dụng..." class="w-full p-3 rounded-xl border border-[#E8E2D5] bg-cream/50 text-sm focus:outline-none focus:ring-2 focus:ring-tealMid/30">${escapeHtml(savedNote)}</textarea>
          </div>
        </div>
      `;

      // v13.0 Deep tab Expand/Collapse All toggle (0% content hidden from users who want full view)
      const deepToggleAllBtn = document.getElementById('deep-toggle-all-btn');
      if (deepToggleAllBtn) {
        deepToggleAllBtn.addEventListener('click', () => {
          const disclosures = Array.from(document.querySelectorAll('[data-reader-pane="deep"] details.ios-disclosure'));
          const allOpen = disclosures.length > 0 && disclosures.every(d => d.open);
          disclosures.forEach(d => { d.open = !allOpen; });
          deepToggleAllBtn.textContent = allOpen ? 'Mở tất cả' : 'Thu gọn';
        });
      }

      // Reader 3-tab switching
      function setReaderTab(tabName) {
        document.querySelectorAll('[data-reader-pane]').forEach(p => {
          p.classList.toggle('hidden', p.dataset.readerPane !== tabName);
        });
        document.querySelectorAll('.reader-tab-btn').forEach(b => {
          const active = b.dataset.readerTab === tabName;
          b.classList.toggle('is-active', active);
          b.classList.toggle('text-slate-600', !active);
          b.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        const lModalEl = document.getElementById('lesson-modal');
        const pBar = document.getElementById('reader-progress-bar');
        if (lModalEl && pBar) {
          const maxS = lModalEl.scrollHeight - lModalEl.clientHeight;
          pBar.style.width = `${maxS > 0 ? Math.min(100, Math.round((lModalEl.scrollTop / maxS) * 100)) : 0}%`;
        }
        refreshIcons();
      }
      document.querySelectorAll('.reader-tab-btn').forEach(b => {
        b.addEventListener('click', () => setReaderTab(b.dataset.readerTab));
      });

      const microChk = document.getElementById('micro-action-done');
      const microLog = document.getElementById('micro-action-log');
      if (microChk) {
        microChk.addEventListener('change', () => {
          state.microActions[lessonId] = { done: microChk.checked, log: microLog ? microLog.value : '' };
          saveState();
          if (microChk.checked) showToast('Tuyệt vời! Đã hoàn thành bài tập vi mô 2 phút');
        });
      }
      if (microLog) {
        microLog.addEventListener('input', () => {
          state.microActions[lessonId] = { done: microChk ? microChk.checked : false, log: microLog.value };
          saveState();
        });
      }
      const practiceJump = document.getElementById('practice-tool-jump-btn');
      if (practiceJump && lesson.relatedTool) {
        practiceJump.addEventListener('click', () => {
          closeLessonModal({ skipHashSync: true });
          state.activeToolTab = lesson.relatedTool;
          switchView('tools', { openToolOnMobile: true });
        });
      }

      document.querySelectorAll('.lesson-chk').forEach(chk => {
        chk.addEventListener('change', () => {
          const i = Number(chk.dataset.chkIdx);
          const arr = state.lessonChecklists[lessonId] ? [...state.lessonChecklists[lessonId]] : [];
          if (chk.checked && !arr.includes(i)) arr.push(i);
          if (!chk.checked) { const pos = arr.indexOf(i); if (pos >= 0) arr.splice(pos, 1); }
          state.lessonChecklists[lessonId] = arr; saveState();
          const span = chk.parentElement.querySelector('span');
          span.classList.toggle('line-through', chk.checked);
          span.classList.toggle('text-slate-400', chk.checked);
          span.classList.toggle('text-slate-700', !chk.checked);
        });
      });

      const copyScriptBtn = document.getElementById('modal-copy-script-btn');
      if (copyScriptBtn) copyScriptBtn.addEventListener('click', () => copyTextSafe(lesson.script || '', 'Đã sao chép kịch bản mẫu'));
      const shareScriptBtn = document.getElementById('modal-share-script-btn');
      if (shareScriptBtn) shareScriptBtn.addEventListener('click', () => shareTextSafe(lesson.title, lesson.script || ''));
      document.querySelectorAll('.modal-prereq-btn').forEach(btn => {
        btn.addEventListener('click', () => openLessonModal(btn.dataset.jumpLesson));
      });
      const noteInput = document.getElementById('lesson-note-input');
      if (noteInput) {
        noteInput.addEventListener('input', () => {
          state.lessonNotes[lessonId] = noteInput.value; saveState();
          document.getElementById('note-saved-badge').textContent = 'Đã lưu ✓';
        });
      }

            applyFontScale(state.fontScale || 'md');
      updateModalHeaderButtons(lessonId);

      const curIdx = LESSONS.findIndex(l => l.id === lessonId);
      const prevBtn = document.getElementById('modal-prev-btn');
      const nextBtn = document.getElementById('modal-next-btn');
      prevBtn.disabled = curIdx <= 0; prevBtn.classList.toggle('opacity-40', curIdx <= 0);
      nextBtn.disabled = curIdx >= LESSONS.length - 1; nextBtn.classList.toggle('opacity-40', curIdx >= LESSONS.length - 1);

      const exportFormulaBtn = document.getElementById('modal-export-formula-btn');
      if (exportFormulaBtn && MOD_V12.exportFormulaCardPng) {
        exportFormulaBtn.addEventListener('click', async () => {
          try {
            const mode = await MOD_V12.exportFormulaCardPng({
              title: lesson.title,
              pillarName: pillar ? pillar.shortName : 'Kỹ năng Sống',
              formula: depth.quickFormula || lesson.flashA || lesson.summary,
              microAction: (lesson.microAction && lesson.microAction.prompt) || '',
              filename: `cong-thuc-${lesson.id}.png`
            });
            if (mode !== 'canceled') showToast(mode === 'shared' ? 'Đã mở bảng chia sẻ thẻ công thức!' : 'Đã tải ảnh thẻ công thức (.png)');
          } catch (e) {
            showToast('Không thể xuất ảnh thẻ công thức trên thiết bị này');
          }
        });
      }

      const nextStepBox = document.getElementById('modal-completed-next-step');
      if (nextStepBox) nextStepBox.classList.add('hidden');
      const modal = document.getElementById('lesson-modal');
      modal.classList.remove('hidden');
      const savedScroll = lessonScrollMemory[lessonId] || 0;
      modal.scrollTop = savedScroll;
      lastModalScrollTop = savedScroll;
      const topbarEl = document.getElementById('lesson-modal-drag-handle');
      if (topbarEl) topbarEl.classList.remove('is-topbar-hidden');
      document.getElementById('reader-progress-bar').style.width = '0%';
      document.body.classList.add('overflow-hidden');
      refreshIcons();
    }

    function updateModalHeaderButtons(lessonId) {
      const isDone = state.completedLessons.includes(lessonId);
      const isSaved = state.bookmarkedLessons.includes(lessonId);
      const bmBtn = document.getElementById('modal-bookmark-btn');
      bmBtn.classList.toggle('text-amberWarm', isSaved);
      bmBtn.classList.toggle('bg-amber-50', isSaved);
      const compBtn = document.getElementById('modal-complete-btn');
      if (isDone) {
        compBtn.className = 'v12-btn-44 flex-1 sm:flex-none justify-center whitespace-nowrap px-3.5 sm:px-5 py-2 rounded-xl bg-emerald-600 text-white text-xs sm:text-sm font-bold hover:bg-emerald-700 transition flex items-center gap-1.5 shadow-sm';
        compBtn.innerHTML = '<i data-lucide="check-circle-2" class="w-4 h-4 shrink-0"></i> <span><span class="sm:hidden">Đã hoàn thành</span><span class="hidden sm:inline">Đã hoàn thành bài học</span></span>';
      } else {
        compBtn.className = 'v12-btn-44 flex-1 sm:flex-none justify-center whitespace-nowrap px-3.5 sm:px-5 py-2 rounded-xl bg-tealDeep text-white text-xs sm:text-sm font-bold hover:bg-tealMid transition flex items-center gap-1.5 shadow-sm';
        compBtn.innerHTML = '<i data-lucide="check-circle" class="w-4 h-4 shrink-0"></i> <span><span class="sm:hidden">Hoàn thành bài</span><span class="hidden sm:inline">Đánh dấu đã hoàn thành</span></span>';
      }
      refreshIcons();
    }

    function closeLessonModal(opts = {}) {
      if (currentModalLessonId) {
        const modalEl = document.getElementById('lesson-modal');
        if (modalEl) lessonScrollMemory[currentModalLessonId] = modalEl.scrollTop || 0;
      }
      if (modalPullController && typeof modalPullController.cancelPending === 'function') modalPullController.cancelPending();
      if (modalSwipeController && typeof modalSwipeController.cancelPending === 'function') modalSwipeController.cancelPending();
      openModalRequestSeq += 1;
      const mm = document.getElementById('modal-more-menu'); if (mm) mm.classList.add('hidden');
      lastModalScrollTop = 0;
      const topbarEl = document.getElementById('lesson-modal-drag-handle');
      if (topbarEl) topbarEl.classList.remove('is-topbar-hidden');
      const sheetEl = document.getElementById('lesson-modal-sheet');
      if (sheetEl) { sheetEl.classList.remove('is-dragging'); sheetEl.style.transform = ''; }
      document.getElementById('lesson-modal').classList.add('hidden');
      document.body.classList.remove('overflow-hidden');
      if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function') { try { lastFocusedBeforeModal.focus(); } catch (e) {} }
      currentModalLessonId = null;
      if (!opts.skipHashSync) syncHashRoute(`#${state.activeView || 'home'}`, true);
      if (state.activeView === 'library') renderLibrary();
      if (state.activeView === 'home') renderHome();
      if (state.activeView === 'profile') renderProfile();
    }

    // ==================== TOOLS SECTION ====================
    const TOOL_LABELS_VI = {
      eisenhower: 'Ma trận Eisenhower',
      focus: 'Pomodoro & Thở 4-7-8',
      budget: 'Tài chính & Gross/Net 2026',
      sos: 'Sơ cứu & Khẩn cấp SOS',
      templates: 'Kho 32 Mẫu biểu',
      builder: 'Xưởng Ghép Khung',
      decision: '12 Cây Quyết định'
    };

    function switchToolTab(tab, opts = {}) {
      if (!tab || tab === 'none' || !document.getElementById(`tool-panel-${tab}`)) tab = 'eisenhower';
      state.activeToolTab = tab; saveState();
      const vt = document.getElementById('view-tools');
      if (vt && opts.openToolOnMobile) vt.classList.add('is-tool-open');
      const mobLbl = document.getElementById('tool-active-mobile-label');
      if (mobLbl) mobLbl.textContent = TOOL_LABELS_VI[tab] || 'Công cụ';
      if (!opts.skipHashSync && state.activeView === 'tools') {
        syncHashRoute(`#tools/${tab}`);
      }
      document.querySelectorAll('.tool-panel').forEach(p => p.classList.toggle('hidden', p.id !== `tool-panel-${tab}`));
      document.querySelectorAll('.tool-tab-btn').forEach(btn => {
        const active = btn.dataset.toolTab === tab;
        btn.classList.toggle('bg-tealDeep', active); btn.classList.toggle('text-white', active);
        btn.classList.toggle('bg-sand', !active); btn.classList.toggle('text-slate-700', !active);
      });
      document.querySelectorAll('.tool-hub-card').forEach(card => {
        card.classList.toggle('is-selected', card.dataset.launchTool === tab);
      });
      if (tab === 'eisenhower') renderEisenhower();
      if (tab === 'budget') { setBudgetSubTab(activeBudgetSub); syncMoneyReadoutHints(); checkAnnualLegalFreshness(); }
      if (tab === 'focus') updatePomodoroUI();
      if (tab === 'sos') renderSosTool();
      if (tab === 'templates') renderTemplatesTool();
      if (tab === 'builder') renderBuilder();
      if (tab === 'decision') renderDecisionTree();
      refreshIcons();
    }

    // Eisenhower
    function renderEisenhower() {
      const total = state.eisenhowerTasks.length;
      const done = state.eisenhowerTasks.filter(t => t.done).length;
      document.getElementById('eis-overall-progress').textContent = total > 0 ? `${Math.round((done / total) * 100)}% (${done}/${total})` : '0%';
      ['q1', 'q2', 'q3', 'q4'].forEach(q => {
        const items = state.eisenhowerTasks.filter(t => t.quad === q);
        document.getElementById(`eis-count-${q}`).textContent = items.length;
        const ul = document.getElementById(`eis-list-${q}`);
        if (items.length === 0) { ul.innerHTML = '<li class="text-xs text-slate-400 italic py-2">Chạm Q1–Q4 trên thẻ việc để chuyển nhanh, hoặc thêm việc mới ở trên.</li>'; return; }
        ul.innerHTML = items.map(t => `
          <li draggable="true" data-drag-id="${escapeHtml(t.id)}" class="eis-item flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-cream/70 border border-[#E8E2D5] px-3 py-2.5 rounded-xl cursor-grab active:cursor-grabbing">
            <label class="flex items-center gap-2.5 cursor-pointer flex-1 min-w-0">
              <input type="checkbox" data-eis-toggle="${escapeHtml(t.id)}" ${t.done ? 'checked' : ''} class="w-4 h-4 accent-tealDeep shrink-0" />
              <span class="text-xs sm:text-sm leading-snug ${t.done ? 'line-through text-slate-400' : 'text-slate-800 font-medium'}">${escapeHtml(t.text)}</span>
            </label>
            <div class="flex items-center justify-between sm:justify-end gap-1 shrink-0 pt-1 sm:pt-0 border-t sm:border-t-0 border-[#E8E2D5]/60">
              <div class="inline-flex items-center gap-1" role="group" aria-label="Chuyển góc phần tư">
                ${['q1','q2','q3','q4'].map(targetQ => `<button type="button" data-eis-quick-move="${escapeHtml(t.id)}" data-target-quad="${targetQ}" aria-label="Chuyển sang ${targetQ.toUpperCase()}" class="eis-q-btn px-1.5 py-0.5 rounded-md text-[11px] font-bold border transition ${t.quad===targetQ ? 'bg-tealDeep text-white border-tealDeep' : 'bg-white text-slate-600 border-slate-200 hover:border-tealDeep'}">${targetQ.toUpperCase()}</button>`).join('')}
              </div>
              <button type="button" data-eis-del="${escapeHtml(t.id)}" aria-label="Xóa công việc" class="eis-q-btn text-slate-400 hover:text-rose-600 px-1.5 transition" title="Xóa">✕</button>
            </div>
          </li>`).join('');
      });
      document.querySelectorAll('.eis-item').forEach(item => {
        item.addEventListener('dragstart', (e) => { e.dataTransfer.setData('text/plain', item.dataset.dragId); item.classList.add('opacity-50'); });
        item.addEventListener('dragend', () => item.classList.remove('opacity-50'));
      });
      document.querySelectorAll('[data-eis-toggle]').forEach(el => el.addEventListener('change', () => { const t = state.eisenhowerTasks.find(x => x.id === el.dataset.eisToggle); if (t) { t.done = el.checked; saveState(); renderEisenhower(); } }));
      document.querySelectorAll('[data-eis-quick-move]').forEach(el => el.addEventListener('click', () => { const t = state.eisenhowerTasks.find(x => x.id === el.dataset.eisQuickMove); const targetQ = el.dataset.targetQuad; if (t && targetQ && t.quad !== targetQ) { t.quad = targetQ; saveState(); renderEisenhower(); showToast(`Đã chuyển việc sang ${targetQ.toUpperCase()}`); } }));
      document.querySelectorAll('[data-eis-del]').forEach(el => el.addEventListener('click', () => { state.eisenhowerTasks = state.eisenhowerTasks.filter(x => x.id !== el.dataset.eisDel); saveState(); renderEisenhower(); }));
    }
    function initEisenhowerDropzones() {
      document.querySelectorAll('.eis-dropzone').forEach(zone => {
        zone.addEventListener('dragover', (e) => { e.preventDefault(); zone.classList.add('drag-over'); });
        zone.addEventListener('dragleave', () => zone.classList.remove('drag-over'));
        zone.addEventListener('drop', (e) => {
          e.preventDefault(); zone.classList.remove('drag-over');
          const t = state.eisenhowerTasks.find(x => x.id === e.dataTransfer.getData('text/plain'));
          if (t && t.quad !== zone.dataset.dropQuad) { t.quad = zone.dataset.dropQuad; saveState(); renderEisenhower(); showToast(`Đã chuyển sang ${t.quad.toUpperCase()}`); }
        });
      });
    }

    // Screen Wake Lock API for Pomodoro & 4-7-8 Breathing on iPhone (v9.0)
    let appWakeLockSentinel = null;
    async function syncWakeLock() {
      const needLock = Boolean(pomoState.running || breathState.running);
      if (!navigator.wakeLock || typeof navigator.wakeLock.request !== 'function') return;
      if (needLock && !appWakeLockSentinel && !document.hidden) {
        try {
          appWakeLockSentinel = await navigator.wakeLock.request('screen');
          appWakeLockSentinel.addEventListener('release', () => { appWakeLockSentinel = null; });
        } catch (e) { appWakeLockSentinel = null; }
      } else if (!needLock && appWakeLockSentinel) {
        try { await appWakeLockSentinel.release(); } catch (e) {}
        appWakeLockSentinel = null;
      }
    }

    // Pomodoro & Breathing (Clock-accurate via endAt + visibilitychange + shared AudioContext)
    function updateSoundBtnUI() { document.getElementById('sound-toggle-label').textContent = state.soundEnabled ? 'Âm báo: Bật' : 'Âm báo: Tắt'; }
    function updatePomodoroUI() {
      const total = POMO_MODES[pomoState.mode];
      const rem = Math.max(0, Math.ceil(pomoState.remaining));
      const mins = Math.floor(rem / 60), secs = rem % 60;
      document.getElementById('pomo-display').textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
      document.getElementById('pomo-sessions-count').textContent = state.pomoSessions;
      document.getElementById('pomo-ring').style.strokeDashoffset = (326.73 * (total > 0 ? (total - rem) / total : 0)).toFixed(2);
      const toggleBtn = document.getElementById('pomo-toggle-btn');
      const runKey = pomoState.running ? '1' : '0';
      if (toggleBtn && toggleBtn.dataset.runState !== runKey) {
        toggleBtn.dataset.runState = runKey;
        toggleBtn.innerHTML = pomoState.running ? '<i data-lucide="pause" class="w-4 h-4"></i> Tạm dừng' : '<i data-lucide="play" class="w-4 h-4"></i> Bắt đầu';
        refreshIcons();
      }
      const isBreak = pomoState.mode === 'short' || pomoState.mode === 'long';
      document.getElementById('pomo-status-label').textContent = pomoState.running ? (isBreak ? 'Đang nghỉ ngơi...' : 'Đang tập trung...') : 'Sẵn sàng';
      updateSoundBtnUI();
    }
    function stopPomodoro() {
      if (pomoState.intervalId) { clearInterval(pomoState.intervalId); pomoState.intervalId = null; }
      if (pomoState.running && pomoState.endAt) {
        pomoState.remaining = Math.max(0, Math.ceil((pomoState.endAt - Date.now()) / 1000));
      }
      pomoState.running = false;
      pomoState.endAt = null;
      syncWakeLock();
    }
    function tickPomodoro() {
      if (!pomoState.running || !pomoState.endAt) return;
      pomoState.remaining = Math.max(0, Math.ceil((pomoState.endAt - Date.now()) / 1000));
      if (pomoState.remaining <= 0) {
        stopPomodoro(); playChime(587.33, 0.7);
        const isBreak = pomoState.mode === 'short' || pomoState.mode === 'long';
        if (!isBreak) { state.pomoSessions += 1; saveState(); showToast('Hoàn thành phiên tập trung! Hãy nghỉ 5 phút nhé.'); }
        else showToast('Hết giờ nghỉ! Sẵn sàng quay lại tập trung.');
        pomoState.remaining = POMO_MODES[pomoState.mode];
      }
      updatePomodoroUI();
    }
    function togglePomodoro() {
      getSharedAudioContext();
      if (pomoState.running) { stopPomodoro(); updatePomodoroUI(); return; }
      if (pomoState.remaining <= 0) pomoState.remaining = POMO_MODES[pomoState.mode];
      pomoState.running = true;
      pomoState.endAt = Date.now() + pomoState.remaining * 1000;
      updatePomodoroUI();
      pomoState.intervalId = setInterval(tickPomodoro, 500);
      syncWakeLock();
    }
    function stopBreathing() {
      if (breathState.intervalId) { clearInterval(breathState.intervalId); breathState.intervalId = null; }
      breathState.running = false;
      breathState.stepEndAt = null;
      syncWakeLock();
      document.getElementById('breath-phase').textContent = 'Sẵn sàng';
      document.getElementById('breath-timer').textContent = '—';
      document.getElementById('breath-cycle-count').textContent = '0 / 4';
      const inner = document.getElementById('breath-inner');
      inner.style.transform = 'scale(1)'; inner.style.backgroundColor = '#114B5F';
      document.getElementById('breath-toggle-btn').innerHTML = '<i data-lucide="wind" class="w-4 h-4"></i> Bắt đầu tập thở';
      refreshIcons();
    }
    function applyBreathStep(withSound) {
      const step = BREATH_STEPS[breathState.stepIdx];
      document.getElementById('breath-phase').textContent = step.label;
      document.getElementById('breath-timer').textContent = `${Math.max(0, Math.ceil(breathState.secLeft))}s`;
      document.getElementById('breath-cycle-count').textContent = `${breathState.cycle + 1} / 4`;
      const inner = document.getElementById('breath-inner');
      inner.style.backgroundColor = step.color;
      inner.style.transform = step.label === 'Thở ra chậm' ? 'scale(0.85)' : 'scale(1.16)';
      if (withSound) playChime(step.freq, 0.35);
    }
    function tickBreathing() {
      if (!breathState.running || !breathState.stepEndAt) return;
      const now = Date.now();
      let changed = false;
      while (breathState.running && now >= breathState.stepEndAt) {
        breathState.stepIdx += 1; changed = true;
        if (breathState.stepIdx >= BREATH_STEPS.length) {
          breathState.stepIdx = 0; breathState.cycle += 1;
          if (breathState.cycle >= 4) {
            stopBreathing(); playChime(659.25, 0.7);
            showToast('Hoàn thành 4 chu kỳ thở 4-7-8! Nhịp tim đã dịu lại.');
            return;
          }
        }
        breathState.stepEndAt += BREATH_STEPS[breathState.stepIdx].secs * 1000;
      }
      breathState.secLeft = Math.max(0, Math.ceil((breathState.stepEndAt - now) / 1000));
      applyBreathStep(changed);
    }
    function toggleBreathing() {
      getSharedAudioContext();
      if (breathState.running) { stopBreathing(); return; }
      breathState.running = true; breathState.cycle = 0; breathState.stepIdx = 0;
      breathState.secLeft = BREATH_STEPS[0].secs;
      breathState.stepEndAt = Date.now() + BREATH_STEPS[0].secs * 1000;
      document.getElementById('breath-toggle-btn').innerHTML = '<i data-lucide="square" class="w-4 h-4"></i> Dừng bài tập';
      refreshIcons(); applyBreathStep(true);
      breathState.intervalId = setInterval(tickBreathing, 250);
      syncWakeLock();
    }
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) { tickPomodoro(); tickBreathing(); syncWakeLock(); }
    });

    // Budget + Gross/Net 2026 + Compound Interest
    function updateBudgetCalc() {
      const income = Math.max(0, Number(document.getElementById('budget-income-input').value) || 0);
      const [pNeeds, pWants, pSav] = state.budgetRatios || [50, 30, 20];
      const ratioKey = `${pNeeds},${pWants},${pSav}`;
      document.querySelectorAll('.ratio-preset-btn').forEach(b => {
        const active = b.dataset.ratio === ratioKey;
        b.classList.toggle('bg-tealDeep', active);
        b.classList.toggle('text-white', active);
        b.classList.toggle('bg-sand', !active);
        b.classList.toggle('text-slate-700', !active);
      });
      document.getElementById('lbl-needs-pct').textContent = pNeeds;
      document.getElementById('lbl-wants-pct').textContent = pWants;
      document.getElementById('lbl-savings-pct').textContent = pSav;
      const needs = income * (pNeeds / 100), wants = income * (pWants / 100), savings = income * (pSav / 100);
      const emergency = needs * 6, monthsNeeded = savings > 0 ? Math.ceil(emergency / savings) : 0;

      document.getElementById('budget-needs-val').textContent = formatVND(needs);
      document.getElementById('budget-wants-val').textContent = formatVND(wants);
      document.getElementById('budget-savings-val').textContent = formatVND(savings);
      document.getElementById('budget-emergency-val').textContent = formatVND(emergency);
      document.getElementById('budget-emergency-months').textContent = monthsNeeded > 0 ? `Đạt được sau ${monthsNeeded} tháng tích lũy đều ${pSav}%` : 'Nhập thu nhập để tính lộ trình';

      const ctx = document.getElementById('budgetChart');
      if (!ctx) return;
      if (typeof Chart === 'undefined') {
        ensureChartLoaded().then((ok) => { if (ok) updateBudgetCalc(); });
        return;
      }
      const values = income > 0 ? [needs, wants, savings] : [pNeeds, pWants, pSav];
      const labels = [`Thiết yếu (${pNeeds}%)`, `Mong muốn (${pWants}%)`, `Tiết kiệm & Đầu tư (${pSav}%)`];
      const c = getChartColors();
      if (budgetChart) { budgetChart.data.labels = labels; budgetChart.data.datasets[0].data = values; budgetChart.resize(); budgetChart.update(); return; }
      budgetChart = new Chart(ctx, {
        type: 'doughnut',
        data: { labels, datasets: [{ data: values, backgroundColor: ['#114B5F', '#E09F3E', '#6B9080'], borderWidth: 3, borderColor: c.cardBg }] },
        options: { responsive: true, maintainAspectRatio: false, cutout: '62%', plugins: { legend: { position: 'bottom', labels: { color: c.text, font: { size: 12, weight: '600' }, padding: 14 } } } }
      });
    }

    let lastComputedNet = 0;
    let gnDirection = 'g2n'; // 'g2n' or 'n2g'
    function updateOfferComparison() {
      const outEl = document.getElementById('offer-compare-result');
      if (!outEl || !MOD_V12.calcOfferComparison || !MOD_CALC.calcFromGross2026) return;
      const deps = Math.max(0, Math.min(20, Math.round(Number(document.getElementById('gn-dependents')?.value) || 0)));
      const regionMin = Number(document.getElementById('gn-region')?.value) || ((MOD_CALC.getDefaultRegionMin ? MOD_CALC.getDefaultRegionMin(LEGAL_2026) : 5310000));
      const offerA = {
        gross: Number(document.getElementById('cmp-a-gross')?.value) || 0,
        months: Number(document.getElementById('cmp-a-months')?.value) || 12,
        insMode: document.getElementById('cmp-a-ins')?.value || 'full',
        deps, regionMin
      };
      const offerB = {
        gross: Number(document.getElementById('cmp-b-gross')?.value) || 0,
        months: Number(document.getElementById('cmp-b-months')?.value) || 12,
        insMode: document.getElementById('cmp-b-ins')?.value || 'full',
        deps, regionMin
      };
      const cmp = MOD_V12.calcOfferComparison(MOD_CALC.calcFromGross2026, LEGAL_2026, offerA, offerB);
      if (!cmp) return;
      const diffCls = cmp.diffAnnualNet >= 0 ? 'offer-diff-positive' : 'offer-diff-negative';
      const diffSign = cmp.diffAnnualNet >= 0 ? '+' : '−';
      const winner = cmp.diffAnnualNet > 0 ? 'Offer B cao hơn' : (cmp.diffAnnualNet < 0 ? 'Offer A cao hơn' : 'Hai Offer tương đương');
      outEl.innerHTML = `
        <div class="grid grid-cols-2 gap-2.5">
          <div class="p-2.5 rounded-xl bg-cream border border-[#E8E2D5]">
            <div class="text-[11px] font-bold text-slate-500">Offer A · Net / tháng</div>
            <div class="text-xs sm:text-sm font-extrabold text-tealDeep whitespace-nowrap">${formatVND(cmp.a.monthlyNet)}</div>
            <div class="text-[11px] text-slate-600 mt-1">Tổng năm (${cmp.a.bonusMonths} th): <strong class="whitespace-nowrap">${formatVND(cmp.a.annualNet)}</strong></div>
          </div>
          <div class="p-2.5 rounded-xl bg-cream border border-[#E8E2D5]">
            <div class="text-[11px] font-bold text-slate-500">Offer B · Net / tháng</div>
            <div class="text-xs sm:text-sm font-extrabold text-terracotta whitespace-nowrap">${formatVND(cmp.b.monthlyNet)}</div>
            <div class="text-[11px] text-slate-600 mt-1">Tổng năm (${cmp.b.bonusMonths} th): <strong class="whitespace-nowrap">${formatVND(cmp.b.annualNet)}</strong></div>
          </div>
        </div>
        <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#E8E2D5]">
          <span class="font-bold text-slate-700">Chênh lệch thực nhận cả năm (B so với A):</span>
          <span class="text-sm font-extrabold ${diffCls}">${diffSign}${formatVND(Math.abs(cmp.diffAnnualNet))} (${winner})</span>
        </div>
      `;
    }

    function updateGrossNet2026() {
      const val = Math.max(0, Number(document.getElementById('gn-gross').value) || 0);
      const deps = Math.max(0, Math.min(20, Math.round(Number(document.getElementById('gn-dependents').value) || 0)));
      const insMode = document.getElementById('gn-ins-cap').value;
      const regionMin = Number(document.getElementById('gn-region')?.value) || ((MOD_CALC.getDefaultRegionMin ? MOD_CALC.getDefaultRegionMin(LEGAL_2026) : 5310000));
      const customInsBase = Math.max(0, Number(document.getElementById('gn-ins-custom')?.value) || 0);
      const exemptAllowance = Math.max(0, Number(document.getElementById('gn-exempt-allowance')?.value) || 0);
      const customWrap = document.getElementById('gn-custom-ins-wrap');
      if (customWrap) customWrap.classList.toggle('hidden', insMode !== 'custom');
      let res;
      if (gnDirection === 'g2n') {
        res = MOD_CALC.calcFromGross2026(LEGAL_2026, val, deps, insMode, regionMin, customInsBase, exemptAllowance);
        document.getElementById('gn-input-label').textContent = 'Lương Gross hàng tháng (VNĐ)';
        document.getElementById('gn-result-label').textContent = 'Lương Net thực nhận ước tính';
        document.getElementById('gn-net-val').textContent = formatVND(res.net);
      } else {
        res = MOD_CALC.calcNetToGross2026(LEGAL_2026, val, deps, insMode, regionMin, customInsBase, exemptAllowance);
        document.getElementById('gn-input-label').textContent = 'Lương Net mong muốn thực nhận (VNĐ)';
        document.getElementById('gn-result-label').textContent = 'Lương Gross tương đương cần đàm phán';
        document.getElementById('gn-net-val').textContent = formatVND(res.gross);
      }
      lastComputedNet = Math.round(res.net);
      document.getElementById('gn-bhxh').textContent = formatVND(res.bhxh);
      document.getElementById('gn-bhyt').textContent = formatVND(res.bhyt);
      document.getElementById('gn-bhtn').textContent = formatVND(res.bhtn);
      document.getElementById('gn-pit').textContent = formatVND(res.pit);
      document.getElementById('gn-taxable').textContent = formatVND(res.taxable);
      document.getElementById('gn-deduct').textContent = formatVND(res.deduct);
      updateOfferComparison();
    }

    function updateCompoundCalc() {
      const principal = Math.max(0, Number(document.getElementById('ci-principal').value) || 0);
      const monthly = Math.max(0, Number(document.getElementById('ci-monthly').value) || 0);
      const rate = Math.max(0, Math.min(40, Number(document.getElementById('ci-rate').value) || 0));
      const years = Math.max(1, Math.min(40, Math.round(Number(document.getElementById('ci-years').value) || 10)));
      const ci = MOD_CALC.calcCompoundSeries(principal, monthly, rate, years);
      document.getElementById('ci-total-contrib').textContent = formatVND(ci.totalContrib);
      document.getElementById('ci-total-interest').textContent = '+' + formatVND(ci.totalInterest);
      document.getElementById('ci-final-val').textContent = formatVND(ci.finalBalance);

      const ctx = document.getElementById('compoundChart');
      if (!ctx) return;
      if (typeof Chart === 'undefined') {
        ensureChartLoaded().then((ok) => { if (ok) updateCompoundCalc(); });
        return;
      }
      const c = getChartColors();
      if (compoundChart) { compoundChart.data.labels = ci.labels; compoundChart.data.datasets[0].data = ci.contribSeries; compoundChart.data.datasets[1].data = ci.totalSeries; compoundChart.resize(); compoundChart.update(); return; }
      compoundChart = new Chart(ctx, {
        type: 'line',
        data: {
          labels: ci.labels,
          datasets: [
            { label: 'Tổng vốn góp (Triệu đ)', data: ci.contribSeries, borderColor: '#94A3B8', backgroundColor: 'rgba(148,163,184,0.12)', fill: true, tension: 0.25, borderDash: [5, 4] },
            { label: 'Tổng tài sản có lãi kép (Triệu đ)', data: ci.totalSeries, borderColor: c.border, backgroundColor: c.fill, fill: true, tension: 0.3, borderWidth: 3 }
          ]
        },
        options: {
          responsive: true, maintainAspectRatio: false,
          plugins: { legend: { position: 'bottom', labels: { color: c.text, font: { size: 11, weight: '600' } } } },
          scales: { x: { ticks: { color: c.text } }, y: { beginAtZero: true, grid: { color: c.grid }, ticks: { color: c.text, callback: v => v + ' tr' } } }
        }
      });
    }

    // ==================== FLASHCARDS (192 CARDS · SM-2 ADAPTIVE) ====================
    function rebuildFlashDeck() {
      const baseLessons = fcState.pillar === 'all' ? LESSONS : LESSONS.filter(l => l.pillarId === fcState.pillar);
      const baseCardIds = getAllSRSCardIds(baseLessons, fcState.cardType || 'all');
      const allCardIds = getAllSRSCardIds(LESSONS, 'all');
      const reviewIds = baseCardIds.filter(cid => state.flashStatus[cid] === 'review');
      const dueIds = baseCardIds.filter(cid => isCardDueToday(cid));
      const newIds = baseCardIds.filter(cid => isCardNew(cid));

      const totalEl = document.getElementById('fc-total-count');
      if (totalEl) totalEl.textContent = baseCardIds.length;
      document.getElementById('fc-review-count').textContent = reviewIds.length;
      const dueEl = document.getElementById('fc-due-count');
      if (dueEl) dueEl.textContent = dueIds.length;
      document.getElementById('fc-mastered-count').textContent = allCardIds.filter(cid => state.flashStatus[cid] === 'known').length;
      const masteredTotalEl = document.getElementById('fc-mastered-total');
      if (masteredTotalEl) masteredTotalEl.textContent = allCardIds.length;

      let nextPool;
      if (fcState.filter === 'review') {
        nextPool = reviewIds.length > 0 ? reviewIds : baseCardIds;
        if (reviewIds.length === 0) { fcState.filter = 'all'; fcState.isShuffled = false; showToast('Không có thẻ nào cần ôn lại trong nhóm này'); }
      } else if (fcState.filter === 'due') {
        nextPool = dueIds.length > 0 ? dueIds : baseCardIds;
        if (dueIds.length === 0) { fcState.filter = 'all'; fcState.isShuffled = false; showToast('Tuyệt vời! Chưa có thẻ nào đến hạn ôn hôm nay'); }
      } else if (fcState.filter === 'daily') {
        const dailySet = [...dueIds, ...newIds.slice(0, Math.max(0, 10 - dueIds.length))];
        nextPool = dailySet.length > 0 ? dailySet.slice(0, 15) : baseCardIds.slice(0, 10);
      } else {
        nextPool = baseCardIds;
      }
      if (fcState.isShuffled && fcState.deck.length > 0) {
        const allowed = new Set(nextPool);
        const kept = fcState.deck.filter(cid => allowed.has(cid));
        const keptSet = new Set(kept);
        const added = nextPool.filter(cid => !keptSet.has(cid));
        fcState.deck = [...kept, ...added];
      } else {
        fcState.deck = [...nextPool];
      }
      if (fcState.idx >= fcState.deck.length) fcState.idx = 0;
      updateFlashcardFilterUI();
      renderFlashcard();
    }

    function updateFlashcardFilterUI() {
      const allBtn = document.getElementById('fc-filter-all');
      const revBtn = document.getElementById('fc-filter-review');
      const dueBtn = document.getElementById('fc-filter-due');
      const dailyBtn = document.getElementById('fc-filter-daily');
      if (allBtn) allBtn.className = `fc-filter-btn px-3 py-1.5 rounded-xl text-xs font-bold ${fcState.filter === 'all' ? 'bg-tealDeep text-white' : 'bg-sand text-slate-700'}`;
      if (revBtn) revBtn.className = `fc-filter-btn px-3 py-1.5 rounded-xl text-xs font-bold ${fcState.filter === 'review' ? 'bg-tealDeep text-white' : 'bg-sand text-slate-700'}`;
      if (dueBtn) dueBtn.className = `fc-filter-btn px-3 py-1.5 rounded-xl text-xs font-bold ${fcState.filter === 'due' ? 'bg-tealDeep text-white' : 'bg-amber-50 border border-amber-200 text-amber-800'}`;
      if (dailyBtn) dailyBtn.className = `fc-filter-btn px-3 py-1.5 rounded-xl text-xs font-bold ${fcState.filter === 'daily' ? 'bg-tealDeep text-white' : 'bg-sageLight text-tealDeep'}`;
    }

    function renderFlashcard() {
      const id = fcState.deck[fcState.idx] || (LESSONS[0] && LESSONS[0].id);
      if (!id) return;
      const isLimit = id.endsWith('::limit');
      const isApply = id.endsWith('::apply');
      const baseId = (isLimit || isApply) ? id.slice(0, -7) : id;
      const lesson = LESSONS.find(l => l.id === baseId) || LESSONS[0];
      const pillar = PILLARS.find(p => p.id === lesson.pillarId);

      document.getElementById('fc-counter').textContent = `Thẻ ${fcState.idx + 1} / ${fcState.deck.length}`;
      const typePrefix = isLimit ? '⚠️ Ranh giới · ' : (isApply ? '🎯 Thực chiến · ' : '');
      document.getElementById('fc-front-pillar').textContent = `${typePrefix}${pillar.shortName} · ${lesson.title}`;
      document.getElementById('fc-front-title').textContent = isLimit
        ? `Khi nào KHÔNG nên áp dụng kỹ thuật "${lesson.title}"?`
        : (isApply ? (lesson.applyQ || lesson.flashQ) : lesson.flashQ);
      document.getElementById('fc-back-answer').textContent = isLimit
        ? (lesson.whenNotToUse || 'Luôn đánh giá bối cảnh thực tế trước khi áp dụng.')
        : (isApply ? (lesson.applyA || lesson.flashA) : lesson.flashA);
      document.getElementById('fc-back-tip').textContent = (isLimit || isApply)
        ? `Gợi nhớ cốt lõi: ${lesson.flashA}`
        : (lesson.summary ? lesson.summary.slice(0, 140) + (lesson.summary.length > 140 ? '…' : '') : '');
      document.getElementById('fc-card-inner').classList.toggle('is-flipped', fcState.flipped);
      const sch = state.flashSchedule && state.flashSchedule[id];
      const badge = document.getElementById('fc-next-due-badge');
      const intervalDays = (sch && sch.interval) || (sch && sch.level ? SR_INTERVALS[Math.max(0, Math.min(sch.level - 1, 3))] : 1);
      if (badge) badge.textContent = sch && sch.nextDate ? `Ôn tiếp: ${sch.nextDate} (${intervalDays} ngày)` : 'SM-2 thích ứng';
      if (MOD_V12.previewSM2Intervals) {
        const ints = MOD_V12.previewSM2Intervals(sch);
        ints.forEach((d, i) => {
          const el = document.getElementById(`fc-int-${i}`);
          if (el) el.textContent = `${d} ngày`;
        });
      }
    }

    // ==================== ASSESSMENT, MULTI-STEP SCENARIOS & QUIZ ====================
    function renderAssessment() {
      rebuildFlashDeck();

      const slidersEl = document.getElementById('wheel-sliders');
      slidersEl.innerHTML = PILLARS.map(p => {
        const val = state.wheelScores[p.id] || 5;
        return `<div class="space-y-0.5"><div class="flex items-center justify-between text-xs font-bold"><span class="text-slate-700">${escapeHtml(p.name)}</span><span id="slider-val-${p.id}" class="text-tealDeep bg-sand px-2 py-0.5 rounded-md">${val} / 10</span></div><input type="range" min="1" max="10" value="${val}" data-wheel-id="${p.id}" class="wheel-slider w-full accent-tealDeep cursor-pointer" /></div>`;
      }).join('');
      slidersEl.querySelectorAll('.wheel-slider').forEach(inp => {
        inp.addEventListener('input', () => {
          const pid = inp.dataset.wheelId, v = Number(inp.value);
          state.wheelScores[pid] = v;
          document.getElementById(`slider-val-${pid}`).textContent = `${v} / 10`;
          saveState(); updateWheelRecommendation(); renderRadarChart('assessRadarChart', 'assess');
        });
      });
      updateWheelRecommendation();
      renderRadarChart('assessRadarChart', 'assess');
      renderScenarios();
      renderQuiz();
    }

    function updateWheelRecommendation() {
      const scores = PILLARS.map(p => ({ pillar: p, score: state.wheelScores[p.id] || 5 }));
      document.getElementById('wheel-avg-score').textContent = `${(scores.reduce((a, b) => a + b.score, 0) / scores.length).toFixed(1)} / 10`;
      const lowest = [...scores].sort((a, b) => a.score - b.score).slice(0, 2);
      document.getElementById('wheel-recommendation').innerHTML = `
        <div class="font-bold text-tealDeep">🎯 Lộ trình ưu tiên đề xuất cho bạn:</div>
        <p class="leading-relaxed">Hai trụ cột nên tập trung trước là <strong>${escapeHtml(lowest[0].pillar.name)} (${lowest[0].score}/10)</strong> và <strong>${escapeHtml(lowest[1].pillar.name)} (${lowest[1].score}/10)</strong>. Lộ trình 7 ngày ở Trang chủ đã tự động cập nhật theo 2 trụ cột này.</p>
        <button id="go-lowest-pillar-btn" class="mt-1 inline-flex items-center gap-1 font-bold text-terracotta underline hover:text-tealDeep">Mở ngay chuyên đề ${escapeHtml(lowest[0].pillar.shortName)} →</button>
      `;
      const goLowBtn = document.getElementById('go-lowest-pillar-btn'); if (goLowBtn) goLowBtn.addEventListener('click', () => { filterState.pillar = lowest[0].pillar.id; switchView('library'); });
    }

    function getScenarioPillarId(sc) {
      if (!sc) return '';
      if (sc.pillarId) return sc.pillarId;
      const lesson = LESSONS.find(l => l.id === sc.lessonId);
      return lesson ? lesson.pillarId : '';
    }

    function renderScenarios() {
      const selEl = document.getElementById('scenario-selector');
      const pillarFilterEl = document.getElementById('scenario-pillar-filter');
      const statusFilterEl = document.getElementById('scenario-status-filter');
      const searchInputEl = document.getElementById('scenario-search-input');
      const stage = document.getElementById('scenario-stage');
      const bestMap = state.scenarioBest || {};
      const doneScCount = SCENARIOS.filter(s => bestMap[s.id]).length;
      const progBadge = document.getElementById('scenario-progress-badge');
      if (progBadge) progBadge.textContent = `Đã chinh phục: ${doneScCount}/${SCENARIOS.length}`;

      if (pillarFilterEl) {
        const optsHtml = [
          `<option value="all">Tất cả 8 trụ cột (${SCENARIOS.length} kịch bản)</option>`
        ].concat(PILLARS.map(p => {
          const pScens = SCENARIOS.filter(s => getScenarioPillarId(s) === p.id);
          const pDone = pScens.filter(s => bestMap[s.id]).length;
          return `<option value="${p.id}">${escapeHtml(p.shortName)} (${pDone}/${pScens.length})</option>`;
        })).join('');
        pillarFilterEl.innerHTML = optsHtml;
        pillarFilterEl.value = activeScenarioPillar;
        pillarFilterEl.onchange = () => {
          activeScenarioPillar = pillarFilterEl.value;
          renderScenarios();
        };
      }
      if (statusFilterEl) {
        statusFilterEl.value = activeScenarioStatus;
        statusFilterEl.onchange = () => {
          activeScenarioStatus = statusFilterEl.value;
          renderScenarios();
        };
      }
      if (searchInputEl && !searchInputEl.dataset.boundScSearch) {
        searchInputEl.dataset.boundScSearch = '1';
        searchInputEl.addEventListener('input', () => {
          activeScenarioQuery = searchInputEl.value.trim();
          renderScenarios();
        });
      }

      if (!SCENARIOS.length) {
        selEl.innerHTML = '';
        if (stage) stage.innerHTML = '<div class="text-center py-8 text-xs font-bold text-slate-500">Đang tải danh mục 64 kịch bản mô phỏng...</div>';
        ensureScenarioIndexLoaded().then(() => { if (SCENARIOS.length) renderScenarios(); }).catch(() => {});
        return;
      }

      const filteredScenarios = SCENARIOS.filter(sc => {
        if (activeScenarioPillar !== 'all' && getScenarioPillarId(sc) !== activeScenarioPillar) return false;
        const isDone = Boolean(bestMap[sc.id]);
        if (activeScenarioStatus === 'done' && !isDone) return false;
        if (activeScenarioStatus === 'todo' && isDone) return false;
        if (activeScenarioQuery) {
          const lesson = LESSONS.find(l => l.id === sc.lessonId);
          const hay = `${sc.title} ${sc.tag} ${lesson ? lesson.title : ''}`;
          if (!matchesViQuery(hay, activeScenarioQuery)) return false;
        }
        return true;
      });

      if (!filteredScenarios.length) {
        selEl.innerHTML = '';
        if (stage) {
          stage.innerHTML = `
            <div class="text-center py-8 space-y-3">
              <p class="text-sm font-bold text-slate-600">Không có kịch bản nào khớp bộ lọc hiện tại.</p>
              <button id="sc-clear-filters-btn" type="button" class="px-4 py-2 rounded-xl bg-tealDeep text-white text-xs font-bold hover:bg-tealMid transition">Xóa bộ lọc &amp; Xem lại 64 kịch bản</button>
            </div>`;
          const clrBtn = document.getElementById('sc-clear-filters-btn');
          if (clrBtn) clrBtn.addEventListener('click', () => {
            activeScenarioPillar = 'all';
            activeScenarioStatus = 'all';
            activeScenarioQuery = '';
            if (searchInputEl) searchInputEl.value = '';
            renderScenarios();
          });
        }
        return;
      }

      if (!filteredScenarios.some(s => s.id === activeScenarioId)) {
        activeScenarioId = filteredScenarios[0].id;
      }

      selEl.innerHTML = filteredScenarios.map(sc => {
        const best = bestMap[sc.id];
        const badge = best ? ` ✓${best.pct}%` : '';
        return `<button data-sc-id="${sc.id}" class="sc-tab-btn shrink-0 px-3 py-1.5 rounded-xl text-xs font-bold transition ${sc.id === activeScenarioId ? 'bg-tealDeep text-white' : 'bg-sand text-slate-700 hover:opacity-90'}">${escapeHtml(sc.title)}${escapeHtml(badge)}</button>`;
      }).join('');
      selEl.querySelectorAll('.sc-tab-btn').forEach(btn => btn.addEventListener('click', () => { activeScenarioId = btn.dataset.scId; renderScenarios(); }));

      const sc = filteredScenarios.find(s => s.id === activeScenarioId) || filteredScenarios[0];
      if (!sc) return;
      if (!sc.nodes) {
        const reqSeq = ++scenarioRenderSeq;
        if (stage) stage.innerHTML = '<div class="text-center py-8 text-xs font-bold text-slate-500">Đang tải chi tiết kịch bản 3 vòng...</div>';
        const pid = getScenarioPillarId(sc);
        ensureScenarioPillarLoaded(pid).then(() => {
          if (reqSeq === scenarioRenderSeq) renderScenarios();
        }).catch(() => {
          if (reqSeq === scenarioRenderSeq && stage) stage.innerHTML = '<div class="text-center py-8 text-xs font-bold text-terracotta">Không thể tải kịch bản này. Vui lòng thử lại.</div>';
        });
        return;
      }
      if (!scenarioProgress[sc.id] || !scenarioProgress[sc.id].currentNodeId) {
        scenarioProgress[sc.id] = { currentNodeId: sc.startNodeId, history: [], pickedChoiceIdx: undefined, seed: Math.floor(Math.random() * 1e9) };
      }
      const prog = scenarioProgress[sc.id];
      const node = sc.nodes[prog.currentNodeId] || sc.nodes[sc.startNodeId];
      const roundNum = prog.history.length + 1;
      const pickedInCurrent = prog.pickedChoiceIdx;
      const currentChosen = pickedInCurrent !== undefined ? node.choices[pickedInCurrent] : null;
      const liveMeters = MOD_SCEN.computeScenarioMeters
        ? MOD_SCEN.computeScenarioMeters(prog.history, currentChosen)
        : { eff: 50, rel: 50, safe: 50, lastDelta: null };
      const choiceOrder = MOD_SCEN.getShuffledOrder
        ? MOD_SCEN.getShuffledOrder(node.choices.length, `${sc.id}:${prog.currentNodeId}:${prog.seed || 1}`)
        : node.choices.map((_, i) => i);
      const choiceLetters = ['A', 'B', 'C', 'D'];

      stage.innerHTML = `
        <div class="space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex flex-wrap items-center gap-2">
              <span class="text-[11px] font-bold tracking-normal px-2.5 py-0.5 rounded-full bg-sageLight text-tealDeep">${escapeHtml(sc.tag)}</span>
              <span class="text-xs font-bold text-slate-500">${escapeHtml(node.roundLabel || ('Vòng ' + roundNum + ' / ' + sc.totalRounds))}</span>
            </div>
            <button id="sc-reset-btn" class="v12-btn-44 px-2 text-xs font-bold text-terracotta underline">Chơi lại / Thử nhánh khác</button>
          </div>

          ${MOD_SCEN.buildConsequenceHudHtml ? MOD_SCEN.buildConsequenceHudHtml(liveMeters) : ''}

          <p class="text-sm sm:text-base font-semibold text-slate-800 leading-relaxed">${escapeHtml(node.situation)}</p>

          <div class="space-y-2.5">
            ${choiceOrder.map((origIdx, dispPos) => {
              const c = node.choices[origIdx];
              const isPicked = pickedInCurrent === origIdx;
              let cls = 'bg-white border-slate-200 hover:border-tealMid text-slate-700';
              if (pickedInCurrent !== undefined) {
                if (isPicked) cls = c.score >= 8 ? 'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold' : 'bg-amber-50 border-amber-400 text-amber-950 font-semibold';
                else cls = 'bg-white/60 border-slate-200 text-slate-400';
              }
              const lbl = choiceLetters[dispPos] || String(dispPos + 1);
              return `<button data-sc-choice="${origIdx}" ${pickedInCurrent !== undefined ? 'disabled' : ''} class="sc-choice-btn w-full text-left p-3.5 rounded-xl border-2 text-xs sm:text-sm transition ${cls}"><strong class="text-tealDeep">${lbl}.</strong> ${escapeHtml(c.text)}</button>`;
            }).join('')}
          </div>

          ${pickedInCurrent !== undefined ? (() => {
            const chosen = node.choices[pickedInCurrent];
            const hasNext = Boolean(chosen.nextNodeId && sc.nodes[chosen.nextNodeId]);
            const prevScore = prog.history.reduce((s, h) => s + h.score, 0);
            const totalScore = prevScore + chosen.score;
            const maxScore = sc.totalRounds * 10;
            return `
              <div class="p-4 rounded-lg ${chosen.score >= 8 ? 'bg-emerald-50 border border-emerald-200 text-emerald-950' : 'bg-amber-50 border border-amber-200 text-amber-950'} space-y-3 text-xs sm:text-sm">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <span class="font-extrabold">${chosen.score >= 8 ? '🌟 Phản xạ rất tốt!' : 'Hệ quả nhánh này'}</span>
                  <span class="shrink-0 whitespace-nowrap font-extrabold px-2.5 py-0.5 rounded-full bg-white/80 text-slate-800">${chosen.score}/10 điểm</span>
                </div>
                <p class="leading-relaxed">${escapeHtml(chosen.reply)}</p>
                ${!hasNext && MOD_SCEN.buildDebriefHtml ? MOD_SCEN.buildDebriefHtml(sc, prog, chosen, liveMeters, totalScore, maxScore, escapeHtml) : ''}
                <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
                  ${hasNext
                    ? `<button id="sc-next-step-btn" class="v12-btn-44 px-4 py-2 rounded-xl bg-tealDeep text-white text-xs font-bold hover:bg-tealMid transition">Đi tiếp (Vòng ${roundNum + 1}) →</button>`
                    : `<div class="flex flex-wrap items-center gap-3 w-full justify-between">
                        <span class="font-extrabold text-tealDeep">Tổng điểm: ${totalScore} / ${maxScore}</span>
                        <div class="flex flex-wrap items-center gap-3">
                          <button id="sc-queue-srs-btn" type="button" class="v12-btn-44 px-3 py-1.5 rounded-lg bg-tealDeep text-white text-xs font-bold hover:bg-tealMid transition">+ Ôn SRS ngày mai</button>
                          <button id="sc-replay-inline-btn" type="button" class="v12-btn-44 text-xs font-bold text-terracotta underline">Thử nhánh khác</button>
                          <button id="sc-open-lesson-btn" type="button" class="v12-btn-44 font-bold text-tealDeep underline">Đọc bài liên quan →</button>
                        </div>
                       </div>`
                  }
                </div>
              </div>
            `;
          })() : ''}
        </div>
      `;

      stage.querySelectorAll('.sc-choice-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const cIdx = Number(btn.dataset.scChoice);
          prog.pickedChoiceIdx = cIdx;
          const chosen = node.choices[cIdx];
          if (chosen && !(chosen.nextNodeId && sc.nodes[chosen.nextNodeId])) {
            const prevScore = prog.history.reduce((s, h) => s + h.score, 0);
            const totalScore = prevScore + chosen.score;
            const maxScore = sc.totalRounds * 10;
            const pct = Math.round((totalScore / maxScore) * 100);
            if (!state.scenarioBest) state.scenarioBest = {};
            const prev = state.scenarioBest[sc.id];
            if (!prev || totalScore > prev.score) {
              state.scenarioBest[sc.id] = { score: totalScore, maxScore, pct };
              saveState();
            }
          }
          renderScenarios();
        });
      });
      const resetAction = () => { scenarioProgress[sc.id] = { currentNodeId: sc.startNodeId, history: [], pickedChoiceIdx: undefined, seed: Math.floor(Math.random() * 1e9) }; renderScenarios(); };
      const scResetBtn = document.getElementById('sc-reset-btn'); if (scResetBtn) scResetBtn.addEventListener('click', resetAction);
      const replayInline = document.getElementById('sc-replay-inline-btn');
      if (replayInline) replayInline.addEventListener('click', resetAction);
      const nextStepBtn = document.getElementById('sc-next-step-btn');
      if (nextStepBtn) nextStepBtn.addEventListener('click', () => {
        const chosen = node.choices[prog.pickedChoiceIdx];
        prog.history.push({ nodeId: prog.currentNodeId, choiceIdx: prog.pickedChoiceIdx, choiceText: chosen.text, score: chosen.score, metrics: chosen.metrics });
        prog.currentNodeId = chosen.nextNodeId;
        prog.pickedChoiceIdx = undefined;
        renderScenarios();
      });
      const openLBtn = document.getElementById('sc-open-lesson-btn');
      if (openLBtn) openLBtn.addEventListener('click', () => openLessonModal(sc.lessonId));
      const queueSrsBtn = document.getElementById('sc-queue-srs-btn');
      if (queueSrsBtn && sc.lessonId) {
        queueSrsBtn.addEventListener('click', () => {
          if (!state.flashSchedule) state.flashSchedule = {};
          if (!state.flashStatus) state.flashStatus = {};
          const tomorrow = addDaysISO(1);
          [sc.lessonId, `${sc.lessonId}::limit`, `${sc.lessonId}::apply`].forEach(cid => {
            state.flashStatus[cid] = 'review';
            state.flashSchedule[cid] = { level: 0, nextDate: tomorrow };
          });
          saveState();
          renderHomeSRSBanner();
          showToast('Đã đưa 2 thẻ SRS (Cốt lõi + Ngoại lệ) vào hàng đợi ôn tập ngày mai');
        });
      }
    }

    function shuffleArr(arr) {
      const a = [...arr];
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    }
    function ensureQuizSession(forceNew = false) {
      if (!forceNew && state.quizSession && Array.isArray(state.quizSession.items) && state.quizSession.items.length > 0) {
        const valid = state.quizSession.items.every(it => Number.isInteger(it.qIdx) && it.qIdx >= 0 && it.qIdx < QUIZ_QUESTIONS.length);
        if (valid) return state.quizSession;
      }
      const modeSel = document.getElementById('quiz-mode-select');
      const pfSel = document.getElementById('quiz-pillar-filter');
      const mode = modeSel ? modeSel.value : (quizState.mode || 'quick15');
      const pf = (pfSel && pfSel.value) ? pfSel.value : (quizState.pillarFilter || 'all');
      quizState.mode = mode;
      quizState.pillarFilter = pf;
      let indices = [];
      QUIZ_QUESTIONS.forEach((q, idx) => {
        if (pf === 'all' || q.pillarId === pf) indices.push(idx);
      });
      if (indices.length === 0) indices = QUIZ_QUESTIONS.map((_, idx) => idx);
      indices = shuffleArr(indices);
      if (mode === 'quick15' && pf === 'all') indices = indices.slice(0, 15);
      const items = indices.map(qIdx => ({ qIdx, optOrder: shuffleArr([0, 1, 2, 3]) }));
      state.quizSession = { mode, pillarFilter: pf, items, idx: 0, score: 0, answered: false, selected: null, finished: false, missedLessonIds: [], missedQIndices: [] };
      saveState();
      return state.quizSession;
    }
    function renderQuiz() {
      const container = document.getElementById('quiz-container');
      if (!container || !QUIZ_QUESTIONS.length) return;
      const qs = ensureQuizSession(false);
      const modeSel = document.getElementById('quiz-mode-select');
      const pfSel = document.getElementById('quiz-pillar-filter');
      quizState.mode = qs.mode;
      quizState.pillarFilter = qs.pillarFilter;
      if (modeSel) modeSel.value = qs.mode;
      if (pfSel) pfSel.value = qs.pillarFilter;
      const total = qs.items.length;
      if (qs.finished) {
        const pct = Math.round((qs.score / total) * 100);
        let msg = 'Bạn đã nắm rất vững nền tảng kỹ năng sống toàn diện!';
        if (pct < 60) msg = 'Hãy ôn thêm bằng Kho Flashcards và các chuyên đề trong Thư viện nhé.';
        else if (pct < 80) msg = 'Nền tảng của bạn khá tốt! Củng cố thêm vài tình huống chuyên sâu là hoàn hảo.';
        const missedIds = Array.from(new Set(qs.missedLessonIds || [])).filter(id => LESSONS.some(l => l.id === id));
        const missedQList = Array.from(new Set(qs.missedQIndices || [])).filter(qi => Number.isInteger(qi) && qi >= 0 && qi < QUIZ_QUESTIONS.length);
        const fallbackMissedQ = missedQList.length ? missedQList : QUIZ_QUESTIONS.map((q, qi) => (q.lessonId && missedIds.includes(q.lessonId) ? qi : -1)).filter(qi => qi >= 0);
        const retryMissedBtnHtml = fallbackMissedQ.length
          ? `<button id="quiz-retry-missed-btn" type="button" class="px-5 py-2.5 rounded-xl bg-terracotta text-white text-sm font-bold hover:opacity-90 transition shadow-sm">Làm lại ${fallbackMissedQ.length} câu vừa sai</button>`
          : '';
        const missedHtml = missedIds.length ? `
          <div class="max-w-xl mx-auto text-left p-4 rounded-xl bg-amber-50 border border-amber-200 space-y-2">
            <div class="text-xs font-extrabold text-amber-900">Chuyên đề cần củng cố (đã tự động thêm vào hàng đợi ôn SRS):</div>
            <div class="flex flex-wrap gap-2">
              ${missedIds.map(lid => {
                const lObj = LESSONS.find(l => l.id === lid);
                return `<button type="button" data-quiz-open-lesson="${escapeHtml(lid)}" class="px-3 py-1.5 rounded-lg bg-white border border-amber-300 text-xs font-bold text-tealDeep hover:bg-cream transition">${escapeHtml(lObj ? lObj.title : lid)} →</button>`;
              }).join('')}
            </div>
          </div>` : '';
        container.innerHTML = `<div class="text-center py-6 space-y-4"><div class="inline-flex items-center justify-center w-24 h-24 rounded-full bg-tealDeep text-white text-2xl font-extrabold shadow-md">${qs.score}/${total}</div><h3 class="text-xl font-extrabold text-tealDeep">Kết quả: ${pct}% chính xác</h3><p class="text-sm text-slate-600 max-w-md mx-auto">${msg}</p>${missedHtml}<div class="flex flex-wrap justify-center gap-3 pt-2">${retryMissedBtnHtml}<button id="quiz-retry-inline" type="button" class="px-5 py-2.5 rounded-xl bg-tealDeep text-white text-sm font-bold hover:bg-tealMid transition">Làm lại trắc nghiệm</button><button id="quiz-go-lib" type="button" class="px-5 py-2.5 rounded-xl bg-sand text-tealDeep text-sm font-bold hover:opacity-90 transition">Xem Thư viện ${LESSONS.length} chuyên đề</button></div></div>`;
        const retryMissedBtn = document.getElementById('quiz-retry-missed-btn');
        if (retryMissedBtn) retryMissedBtn.addEventListener('click', () => startRetryMissedQuiz(fallbackMissedQ));
        document.getElementById('quiz-retry-inline').addEventListener('click', resetQuiz);
        document.getElementById('quiz-go-lib').addEventListener('click', () => switchView('library'));
        container.querySelectorAll('[data-quiz-open-lesson]').forEach(b => b.addEventListener('click', () => openLessonModal(b.dataset.quizOpenLesson)));
        return;
      }
      const item = qs.items[qs.idx] || qs.items[0];
      const qObj = QUIZ_QUESTIONS[item.qIdx] || QUIZ_QUESTIONS[0];
      const pInfo = PILLARS.find(p => p.id === qObj.pillarId);
      const correctDisplayIdx = item.optOrder.indexOf(qObj.correct);
      container.innerHTML = `
        <div class="space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-500"><span class="flex items-center gap-1.5">Câu ${qs.idx + 1} / ${total} · <strong class="text-tealDeep">${escapeHtml(pInfo ? pInfo.shortName : '')}</strong>${qObj.level ? ` <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold ${qObj.level === 'Nâng cao' ? 'bg-rose-100 text-rose-800' : qObj.level === 'Trung cấp' ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'}">${escapeHtml(qObj.level)}</span>` : ''}</span><span class="text-tealDeep">Điểm hiện tại: ${qs.score}</span></div>
          <div class="w-full h-2 bg-sand rounded-full overflow-hidden"><div class="h-full bg-terracotta transition-all duration-300" style="width:${((qs.idx + 1) / total) * 100}%"></div></div>
          <h3 class="text-base sm:text-lg font-bold text-tealDeep leading-snug pt-1">${escapeHtml(qObj.q)}</h3>
          <div class="space-y-2.5">
            ${item.optOrder.map((origIdx, dispIdx) => {
              const opt = qObj.options[origIdx] || '';
              let cls = 'bg-white border-slate-200 hover:border-tealMid text-slate-700';
              if (qs.answered) {
                if (dispIdx === correctDisplayIdx) cls = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold';
                else if (dispIdx === qs.selected) cls = 'bg-rose-50 border-rose-400 text-rose-900';
                else cls = 'bg-white/60 border-slate-200 text-slate-400';
              }
              return `<button type="button" data-qopt="${dispIdx}" ${qs.answered ? 'disabled' : ''} class="quiz-opt-btn w-full text-left p-3.5 rounded-xl border-2 text-xs sm:text-sm transition ${cls}"><span class="font-extrabold mr-2">${String.fromCharCode(65 + dispIdx)}.</span>${escapeHtml(opt)}</button>`;
            }).join('')}
          </div>
          ${(() => {
            if (!qs.answered) return '';
            const relLesson = qObj.lessonId ? LESSONS.find(l => l.id === qObj.lessonId) : null;
            const isCorrect = qs.selected === correctDisplayIdx;
            return `<div class="p-4 rounded-xl ${isCorrect ? 'bg-emerald-50 border border-emerald-200 text-emerald-950' : 'bg-amber-50 border border-amber-200 text-amber-950'} text-xs sm:text-sm space-y-2"><div class="font-extrabold">${isCorrect ? '✓ Chính xác!' : '✕ Chưa chính xác — Giải thích:'}</div><p class="leading-relaxed">${escapeHtml(qObj.explain)}</p>${relLesson ? `<div class="pt-1 flex flex-wrap items-center justify-between gap-2 border-t ${isCorrect ? 'border-emerald-200' : 'border-amber-200'}">${!isCorrect ? '<span class="text-[11px] font-semibold text-amber-800">Đã thêm thẻ chuyên đề vào hàng đợi ôn SRS hôm nay.</span>' : '<span class="text-[11px] font-semibold text-emerald-800">Chuyên đề liên quan:</span>'}<button type="button" data-quiz-open-lesson="${escapeHtml(relLesson.id)}" class="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-bold text-tealDeep hover:bg-cream transition">Ôn lại: ${escapeHtml(relLesson.title)} →</button></div>` : ''}</div><div class="flex justify-end"><button id="quiz-next-btn" type="button" class="px-5 py-2.5 rounded-xl bg-tealDeep text-white text-sm font-bold hover:bg-tealMid transition">${qs.idx < total - 1 ? 'Câu tiếp theo →' : 'Xem tổng kết'}</button></div>`;
          })()}
        </div>
      `;
      container.querySelectorAll('[data-quiz-open-lesson]').forEach(b => b.addEventListener('click', () => openLessonModal(b.dataset.quizOpenLesson)));
      container.querySelectorAll('.quiz-opt-btn').forEach(btn => btn.addEventListener('click', () => {
        if (qs.answered) return;
        const chosen = Number(btn.dataset.qopt);
        qs.answered = true; qs.selected = chosen;
        if (chosen === correctDisplayIdx) {
          qs.score += 1;
        } else {
          if (!Array.isArray(qs.missedQIndices)) qs.missedQIndices = [];
          if (!qs.missedQIndices.includes(item.qIdx)) qs.missedQIndices.push(item.qIdx);
          if (qObj.lessonId) {
            if (!Array.isArray(qs.missedLessonIds)) qs.missedLessonIds = [];
            if (!qs.missedLessonIds.includes(qObj.lessonId)) qs.missedLessonIds.push(qObj.lessonId);
            if (!state.flashStatus) state.flashStatus = {};
            if (!state.flashSchedule) state.flashSchedule = {};
            state.flashStatus[qObj.lessonId] = 'review';
            state.flashSchedule[qObj.lessonId] = { level: 0, nextDate: getTodayISO() };
            renderHomeSRSBanner();
          }
        }
        saveState();
        renderQuiz();
      }));
      const nextBtn = document.getElementById('quiz-next-btn');
      if (nextBtn) nextBtn.addEventListener('click', () => {
        if (qs.idx < total - 1) { qs.idx += 1; qs.answered = false; qs.selected = null; }
        else {
          qs.finished = true;
          if (qs.pillarFilter === 'all' && qs.mode === 'full') {
            if (state.quizBestScore === null || qs.score > state.quizBestScore) state.quizBestScore = qs.score;
          } else if (qs.pillarFilter === 'all' && qs.mode === 'quick15') {
            if (state.quizQuickBest === null || qs.score > state.quizQuickBest) state.quizQuickBest = qs.score;
          } else if (qs.pillarFilter !== 'all') {
            if (!state.pillarQuizBest) state.pillarQuizBest = {};
            if ((state.pillarQuizBest[qs.pillarFilter] || 0) < qs.score) state.pillarQuizBest[qs.pillarFilter] = qs.score;
          }
        }
        saveState();
        renderQuiz();
      });
    }
    function startRetryMissedQuiz(qIndices) {
      const valid = Array.from(new Set(qIndices || [])).filter(qi => Number.isInteger(qi) && qi >= 0 && qi < QUIZ_QUESTIONS.length);
      if (!valid.length) { resetQuiz(); return; }
      const items = valid.map(qi => ({
        qIdx: qi,
        optOrder: shuffleArray(QUIZ_QUESTIONS[qi].options.map((_, i) => i))
      }));
      state.quizSession = {
        mode: 'missed',
        pillarFilter: state.quizSession ? state.quizSession.pillarFilter : 'all',
        items,
        idx: 0,
        score: 0,
        answered: false,
        selected: null,
        finished: false,
        missedLessonIds: [],
        missedQIndices: []
      };
      saveState();
      renderQuiz();
      showToast(`Đang luyện lại ${items.length} câu vừa sai`);
    }
    function resetQuiz() { ensureQuizSession(true); renderQuiz(); }

    // ==================== BACKUP / RESTORE ====================
    function openBackupModal() {
      document.getElementById('backup-modal').classList.remove('hidden');
      document.getElementById('backup-import-text').value = '';
      const passEl = document.getElementById('backup-passphrase');
      if (passEl) passEl.value = '';
      refreshIcons();
    }
    function closeBackupModal() { document.getElementById('backup-modal').classList.add('hidden'); }
    async function buildBackupPayload() {
      const pass = (document.getElementById('backup-passphrase')?.value || '').trim();
      if (pass && window.KNS_CRYPTO_BACKUP && window.KNS_CRYPTO_BACKUP.isSupported()) {
        const enc = await window.KNS_CRYPTO_BACKUP.encryptBackupPayload(state, pass);
        return { payload: enc, encrypted: true };
      }
      return { payload: state, encrypted: false };
    }
    async function exportBackupFile() {
      try {
        const { payload, encrypted } = await buildBackupPayload();
        const fname = encrypted ? 'cam_nang_ky_nang_song_backup_encrypted.json' : 'cam_nang_ky_nang_song_backup.json';
        if (MOD_BKTHEME.downloadJsonFile) MOD_BKTHEME.downloadJsonFile(payload, fname);
        state.lastBackupAt = new Date().toISOString(); saveState(); renderBackupNudge();
        showToast(encrypted ? 'Đã tải tệp sao lưu mã hóa AES-256-GCM' : 'Đã tải tệp sao lưu JSON');
      } catch (e) {
        showToast(e && e.message ? e.message : 'Không thể xuất tệp sao lưu');
      }
    }
    async function copyBackupJSON() {
      try {
        const { payload, encrypted } = await buildBackupPayload();
        const json = JSON.stringify(payload);
        state.lastBackupAt = new Date().toISOString(); saveState(); renderBackupNudge();
        const msg = encrypted ? 'Đã sao chép mã JSON mã hóa AES-256-GCM' : 'Đã sao chép mã JSON';
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(json).then(() => showToast(msg)).catch(() => fallbackCopy(json, msg));
        else fallbackCopy(json, msg);
      } catch (e) {
        showToast(e && e.message ? e.message : 'Không thể sao chép mã sao lưu');
      }
    }
    function fallbackCopy(text, toastMsg = 'Đã sao chép mã JSON') {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;pointer-events:none;';
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, text.length);
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      ta.remove();
      showToast(ok ? toastMsg : 'Không thể tự sao chép — hãy chọn và sao chép thủ công');
    }
    async function restoreFromRawJsonText(rawText) {
      const raw = String(rawText || '').trim();
      if (!raw) { showToast('Vui lòng dán chuỗi JSON hoặc chọn tệp .json trước'); return; }
      try {
        let parsed = JSON.parse(raw);
        if (window.KNS_CRYPTO_BACKUP && window.KNS_CRYPTO_BACKUP.isEncryptedEnvelope(parsed)) {
          const pass = (document.getElementById('backup-passphrase')?.value || '').trim();
          parsed = await window.KNS_CRYPTO_BACKUP.decryptBackupPayload(parsed, pass);
        }
        if (!isPlainObject(parsed)) throw new Error('Định dạng gốc JSON không hợp lệ.');
        state = sanitizeState(parsed);
        saveState();
        applyTheme();
        renderBackupNudge();
        closeBackupModal();
        switchView(state.activeView || 'home');
        showToast('Đã khôi phục và kiểm định dữ liệu thành công!');
      } catch (e) {
        showToast(e && e.message && /mật khẩu|mã hóa|giải mã/i.test(e.message) ? e.message : 'Mã JSON không hợp lệ hoặc sai định dạng — vui lòng kiểm tra lại');
      }
    }
    async function importBackupJSON() {
      const raw = document.getElementById('backup-import-text').value.trim();
      await restoreFromRawJsonText(raw);
    }

    // ==================== EVENT WIRING & INIT ====================
    function initApp() {
      updateDailyStreak();
      applyTheme();
      initEisenhowerDropzones();

      // Nav
      document.querySelectorAll('[data-nav]').forEach(btn => btn.addEventListener('click', () => switchView(btn.dataset.nav)));
      document.getElementById('brand-btn').addEventListener('click', () => { if (state.activeView === 'home') window.scrollTo({ top: 0, behavior: 'smooth' }); else switchView('home'); });
      document.querySelector('header.sticky')?.addEventListener('click', (e) => { if (e.target && e.target.closest && e.target.closest('button, a, input, nav')) return; window.scrollTo({ top: 0, behavior: 'smooth' }); });
      document.getElementById('header-progress-btn').addEventListener('click', () => switchView('library'));
      document.getElementById('header-sos-btn')?.addEventListener('click', () => {
        state.activeToolTab = 'sos';
        switchView('tools', { openToolOnMobile: true });
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });

      // v12.0: 5-Mode Theme Switcher (Auto / Light / Sepia / Dark / OLED)
      const THEME_TOASTS = {
        light: 'Đã chuyển sang Chế độ Sáng',
        sepia: 'Đã bật Chế độ Giấy ấm (Sepia) dịu mắt',
        dark: 'Đã chuyển sang Chế độ Tối',
        oled: 'Đã bật Chế độ Đen OLED tiết kiệm pin',
        auto: 'Giao diện tự động theo hệ thống'
      };
      document.getElementById('theme-toggle-btn').addEventListener('click', () => {
        state.theme = MOD_BKTHEME.getNextTheme ? MOD_BKTHEME.getNextTheme(state.theme) : (isDarkTheme() ? 'light' : 'dark');
        saveState();
        applyTheme();
        showToast(THEME_TOASTS[state.theme] || 'Đã đổi giao diện');
      });
      document.querySelectorAll('.profile-theme-btn').forEach(tb => {
        tb.addEventListener('click', () => {
          const ch = tb.dataset.themeChoice;
          if (!ch) return;
          state.theme = ch;
          saveState();
          applyTheme();
          showToast(THEME_TOASTS[ch] || 'Đã đổi giao diện');
        });
      });

      // v12.0: Live Audio Bar controls

      // v12.0: Library View Mode Toggle (Grouped 8 Pillars Accordion vs Flat List)
      document.getElementById('lib-view-mode-btn')?.addEventListener('click', () => {
        libViewMode = libViewMode === 'grouped' ? 'list' : 'grouped';
        renderLibrary();
      });

      // v12.0: Offer A vs Offer B Comparator inputs
      ['cmp-a-gross', 'cmp-a-months', 'cmp-a-ins', 'cmp-b-gross', 'cmp-b-months', 'cmp-b-ins'].forEach(id => {
        const el = document.getElementById(id);
        if (el) { el.addEventListener('input', updateOfferComparison); el.addEventListener('change', updateOfferComparison); }
      });

      // v12.0: Wheel of Life Snapshot Save
      document.getElementById('wheel-save-snapshot-btn')?.addEventListener('click', () => {
        if (!Array.isArray(state.wheelSnapshots)) state.wheelSnapshots = [];
        const today = getTodayISO();
        const snap = { date: today, scores: { ...state.wheelScores } };
        const existingIdx = state.wheelSnapshots.findIndex(s => s.date === today);
        if (existingIdx >= 0) state.wheelSnapshots[existingIdx] = snap;
        else state.wheelSnapshots.push(snap);
        if (state.wheelSnapshots.length > 12) state.wheelSnapshots = state.wheelSnapshots.slice(-12);
        saveState();
        renderRadarChart('assessRadarChart', 'assess');
        renderRadarChart('homeRadarChart', 'home');
        showToast(`Đã lưu mốc Bánh xe Cuộc đời (${today}) để so sánh tiến bộ!`);
      });

      // v12.5: Floating Back-to-Top FAB (auto-hides near page bottom so it never overlaps primary bottom actions)
      const backTopBtn = document.getElementById('back-to-top-fab');
      if (backTopBtn) {
        const syncBackTop = () => {
          const nearBottom = (window.innerHeight + window.scrollY) >= (document.documentElement.scrollHeight - 180);
          backTopBtn.classList.toggle('is-visible', window.scrollY > 520 && !nearBottom);
        };
        window.addEventListener('scroll', syncBackTop, { passive: true });
        window.addEventListener('resize', syncBackTop, { passive: true });
        backTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
      }

      // v12.5: Dynamic scroll-end fade toggle for all .h-scroll-wrap horizontal strips
      function syncHScrollWraps() {
        document.querySelectorAll('.h-scroll-wrap').forEach(wrap => {
          const scroller = wrap.firstElementChild;
          if (!scroller) return;
          const atEnd = (scroller.scrollWidth - scroller.clientWidth) <= 6 || (scroller.scrollLeft + scroller.clientWidth) >= (scroller.scrollWidth - 8);
          wrap.classList.toggle('is-scrolled-end', atEnd);
        });
      }
      document.querySelectorAll('.h-scroll-wrap').forEach(wrap => {
        const scroller = wrap.firstElementChild;
        if (scroller) scroller.addEventListener('scroll', syncHScrollWraps, { passive: true });
      });
      document.addEventListener('click', () => requestAnimationFrame(syncHScrollWraps), { passive: true });
      window.addEventListener('resize', syncHScrollWraps, { passive: true });
      setTimeout(syncHScrollWraps, 120);

      // v12.0: Request persistent storage where supported (helps prevent Safari/browser storage eviction)
      try { if (navigator.storage && typeof navigator.storage.persist === 'function') navigator.storage.persist().catch(() => {}); } catch (e) {}

      document.getElementById('backup-nudge-now-btn')?.addEventListener('click', exportBackupFile);
      document.getElementById('backup-nudge-snooze-btn')?.addEventListener('click', () => {
        state.backupNudgeSnoozedUntil = new Date(Date.now() + 3 * 86400000).toISOString();
        saveState();
        renderBackupNudge();
        showToast('Sẽ nhắc lại sao lưu sau 3 ngày');
      });
      if (window.matchMedia) {
        const mq = window.matchMedia('(prefers-color-scheme: dark)');
        if (mq.addEventListener) mq.addEventListener('change', () => { if (state.theme === 'auto') applyTheme(); });
      }
      document.getElementById('backup-open-btn').addEventListener('click', openBackupModal);
      document.getElementById('backup-close-btn').addEventListener('click', closeBackupModal);
      document.getElementById('backup-modal').addEventListener('click', (e) => { if (e.target.id === 'backup-modal') closeBackupModal(); });
      document.getElementById('backup-export-btn').addEventListener('click', exportBackupFile);
      document.getElementById('backup-copy-btn').addEventListener('click', copyBackupJSON);
      document.getElementById('backup-import-btn').addEventListener('click', importBackupJSON);
      const bkFileInp = document.getElementById('backup-import-file');
      if (bkFileInp) {
        bkFileInp.addEventListener('change', async (ev) => {
          const file = ev.target && ev.target.files && ev.target.files[0];
          if (!file) return;
          try {
            const text = await file.text();
            document.getElementById('backup-import-text').value = text;
            await restoreFromRawJsonText(text);
          } catch (e) {
            showToast('Không thể đọc tệp sao lưu — vui lòng thử lại');
          } finally {
            ev.target.value = '';
          }
        });
      }
      if (window.KNS_IDB_SYNC && typeof window.KNS_IDB_SYNC.initMultiTabSync === 'function') {
        multiTabSyncCtrl = window.KNS_IDB_SYNC.initMultiTabSync({
          storageKey: STORAGE_KEY,
          onExternalUpdate: () => {
            isApplyingExternalSync = true;
            try {
              state = loadState();
              applyTheme();
              renderBackupNudge();
              switchView(state.activeView || 'home', { skipHashSync: true });
            } finally {
              isApplyingExternalSync = false;
            }
          }
        });
      }

      // Home CTAs & Instant Search Dropdown
      document.getElementById('hero-start-btn').addEventListener('click', () => switchView('library'));
      document.getElementById('hero-assess-btn').addEventListener('click', () => switchView('assess'));
      document.getElementById('home-edit-wheel-btn').addEventListener('click', () => { setAssessSubTab('radar'); switchView('assess'); });

      // v7.1: Diagram Lightbox controls & delegated trigger inside #modal-body
      const modalBodyEl = document.getElementById('modal-body');
      if (modalBodyEl) {
        const handleDiagramTrigger = (e) => {
          const modeBtn = e.target && e.target.closest ? e.target.closest('.diagram-mode-btn') : null;
          if (modeBtn) {
            const mode = modeBtn.dataset.diagMode;
            document.querySelectorAll('#modal-body .diagram-mode-btn').forEach(b => {
              const active = b.dataset.diagMode === mode;
              b.classList.toggle('is-active', active);
              b.classList.toggle('text-slate-600', !active);
            });
            const cardsPane = document.getElementById('diagram-mobile-cards-pane');
            const svgPane = document.getElementById('diagram-svg-pane');
            if (cardsPane) cardsPane.classList.toggle('hidden', mode !== 'cards');
            if (svgPane) svgPane.classList.toggle('hidden', mode !== 'svg');
            return;
          }
          const trigger = e.target && e.target.closest ? e.target.closest('[data-open-diagram-zoom]') : null;
          if (!trigger) return;
          const lesson = LESSONS.find(l => l.id === currentModalLessonId);
          if (lesson) openDiagramLightbox(lesson);
        };
        modalBodyEl.addEventListener('click', handleDiagramTrigger);
        modalBodyEl.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            const trigger = e.target && e.target.closest ? e.target.closest('[data-open-diagram-zoom]') : null;
            if (trigger) { e.preventDefault(); handleDiagramTrigger(e); }
          }
        });
      }
      document.getElementById('diagram-zoom-in')?.addEventListener('click', () => setDiagramZoom(diagramZoomPct + 25));
      document.getElementById('diagram-zoom-out')?.addEventListener('click', () => setDiagramZoom(diagramZoomPct - 25));
      document.getElementById('diagram-zoom-reset')?.addEventListener('click', () => setDiagramZoom(window.innerWidth < 640 ? 175 : 120));
      document.getElementById('diagram-lightbox-close')?.addEventListener('click', closeDiagramLightbox);
      document.getElementById('diagram-lightbox')?.addEventListener('click', (e) => {
        if (e.target.id === 'diagram-lightbox') closeDiagramLightbox();
      });

      // v11.0: Shared Unified Search Engine & Global Spotlight delegated to MOD_SEARCH
      const unifiedSearchCtrl = MOD_SEARCH.initUnifiedSearch
        ? MOD_SEARCH.initUnifiedSearch({
            getData: () => ({
              lessons: LESSONS,
              pillars: PILLARS,
              situations: SITUATION_HUB,
              templates: TEMPLATES_DATA,
              glossary: GLOSSARY_TERMS,
              scenarios: SCENARIOS
            }),
            escapeHtml,
            matchesViQuery,
            scoreLessonMatch,
            preloadScenarios: (onLoaded) => {
              const jobs = [];
              if (!scenarioIndexLoaded) jobs.push(ensureScenarioIndexLoaded());
              if (!templatesLoaded) jobs.push(ensureTemplatesLoaded());
              if (!glossaryLoaded) jobs.push(ensureGlossaryLoaded());
              if (!jobs.length) return;
              Promise.allSettled(jobs).then(() => { if (typeof onLoaded === 'function') onLoaded(); });
            },
            onIconsRefresh: refreshIcons,
            onSelect: (qt, qid) => {
              if (qt === 'lesson') {
                openLessonModal(qid);
              } else if (qt === 'sit') {
                activeSituationId = qid;
                switchView('home');
                renderSituationHub();
                setTimeout(() => document.getElementById('situation-hub-detail')?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 80);
              } else if (qt === 'tpl') {
                activeTemplateGroup = 'all';
                state.activeToolTab = 'templates';
                switchView('tools', { openToolOnMobile: true });
                setTimeout(() => {
                  const card = document.querySelector(`[data-tpl-idx="${qid}"]`);
                  if (card) {
                    card.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    card.classList.add('search-jump-highlight');
                    setTimeout(() => card.classList.remove('search-jump-highlight'), 2200);
                  }
                }, 80);
              } else if (qt === 'scenario') {
                setAssessSubTab('scenarios');
                switchView('assess');
                ensureAssessDataLoaded().then(() => {
                  const matched = SCENARIOS.find(s => s.id === qid);
                  if (matched) {
                    activeScenarioPillar = getScenarioPillarId(matched) || 'all';
                    activeScenarioStatus = 'all';
                    activeScenarioQuery = '';
                    const scSearch = document.getElementById('scenario-search-input');
                    if (scSearch) scSearch.value = '';
                    activeScenarioId = matched.id;
                    renderScenarios();
                  }
                }).catch(() => {});
              } else if (qt === 'gloss') {
                setLibrarySubTab('glossary');
                switchView('library');
                const gs = document.getElementById('glossary-search');
                if (gs) gs.value = qid;
                renderGlossary(qid);
                setTimeout(() => document.getElementById('glossary-grid')?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 80);
              }
            }
          })
        : { openGlobalSearch: () => {}, closeGlobalSearch: () => {} };
      const openGlobalSearch = unifiedSearchCtrl.openGlobalSearch;
      const closeGlobalSearch = unifiedSearchCtrl.closeGlobalSearch;
      const quickInput = document.getElementById('home-quick-search');
      const quickDrop = document.getElementById('home-search-dropdown');
      if (quickInput && quickDrop) {
        quickInput.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') {
            quickDrop.classList.add('hidden');
            filterState.query = quickInput.value; filterState.pillar = 'all';
            document.getElementById('library-search').value = quickInput.value;
            switchView('library');
          }
        });
        document.addEventListener('click', (e) => {
          if (!quickInput.contains(e.target) && !quickDrop.contains(e.target)) quickDrop.classList.add('hidden');
        });
      }

      // Library filters
      document.getElementById('library-search').addEventListener('input', (e) => { filterState.query = e.target.value; renderLibrary(); });
      document.getElementById('library-level-filter').addEventListener('change', (e) => { filterState.level = e.target.value; renderLibrary(); });
      document.getElementById('library-status-filter').addEventListener('change', (e) => { filterState.status = e.target.value; renderLibrary(); });
      document.getElementById('filter-bookmark-btn').addEventListener('click', () => { filterState.bookmarkOnly = !filterState.bookmarkOnly; renderLibrary(); });
      document.getElementById('filter-notes-btn').addEventListener('click', () => { filterState.notesOnly = !filterState.notesOnly; renderLibrary(); });
      document.querySelectorAll('.fstage-btn').forEach(btn => btn.addEventListener('click', () => {
        filterState.stage = btn.dataset.fstage;
        document.querySelectorAll('.fstage-btn').forEach(b => {
          const a = b.dataset.fstage === filterState.stage;
          b.classList.toggle('bg-tealDeep', a); b.classList.toggle('text-white', a);
          b.classList.toggle('bg-sand', !a); b.classList.toggle('text-slate-700', !a);
        });
        renderLibrary();
      }));
      document.querySelectorAll('.builder-mode-btn').forEach(btn => btn.addEventListener('click', () => {
        activeBuilderMode = btn.dataset.bmode;
        document.querySelectorAll('.builder-mode-btn').forEach(b => {
          const a = b.dataset.bmode === activeBuilderMode;
          b.classList.toggle('bg-tealDeep', a); b.classList.toggle('text-white', a);
          b.classList.toggle('bg-sand', !a); b.classList.toggle('text-slate-700', !a);
        });
        renderBuilder();
      }));
      document.getElementById('diag-toggle-btn').addEventListener('click', () => {
        const box = document.getElementById('diagnostic-box');
        if (box.classList.contains('hidden')) { renderDiagnosticBox(); box.classList.remove('hidden'); }
        else box.classList.add('hidden');
      });
      document.getElementById('filter-reset-btn').addEventListener('click', () => {
        filterState = { pillar: 'all', stage: 'all', level: 'all', status: 'all', bookmarkOnly: false, notesOnly: false, query: '' };
        document.querySelectorAll('.fstage-btn').forEach(b => { const a = b.dataset.fstage==='all'; b.classList.toggle('bg-tealDeep', a); b.classList.toggle('text-white', a); b.classList.toggle('bg-sand', !a); b.classList.toggle('text-slate-700', !a); });
        document.getElementById('library-search').value = '';
        document.getElementById('library-level-filter').value = 'all';
        document.getElementById('library-status-filter').value = 'all';
        renderLibrary();
      });

      // Modal controls + Reading progress bar + Quick TOC jump
      const modalEl = document.getElementById('lesson-modal');
      modalEl.addEventListener('scroll', () => {
        const st = modalEl.scrollTop;
        const maxScroll = modalEl.scrollHeight - modalEl.clientHeight;
        const pct = maxScroll > 0 ? Math.min(100, Math.round((st / maxScroll) * 100)) : 0;
        document.getElementById('reader-progress-bar').style.width = `${pct}%`;
        const topbar = document.getElementById('lesson-modal-drag-handle');
        const moreMenu = document.getElementById('modal-more-menu');
        const menuOpen = moreMenu && !moreMenu.classList.contains('hidden');
        if (topbar) {
          if (menuOpen || st <= 56) {
            topbar.classList.remove('is-topbar-hidden');
          } else if (st - lastModalScrollTop > 14 && st > 72) {
            topbar.classList.add('is-topbar-hidden');
          } else if (lastModalScrollTop - st > 10) {
            topbar.classList.remove('is-topbar-hidden');
          }
        }
        lastModalScrollTop = st;
      }, { passive: true });

      document.getElementById('modal-close-btn').addEventListener('click', closeLessonModal);
      modalEl.addEventListener('click', (e) => { if (e.target.id === 'lesson-modal') closeLessonModal(); });
      document.getElementById('modal-bookmark-btn').addEventListener('click', () => { if (currentModalLessonId) toggleBookmark(currentModalLessonId); });
      document.getElementById('modal-complete-btn').addEventListener('click', () => { if (currentModalLessonId) toggleCompleteLesson(currentModalLessonId); });
      document.querySelectorAll('.persona-btn').forEach(btn => btn.addEventListener('click', () => {
        activePersona = btn.dataset.persona;
        document.querySelectorAll('.persona-btn').forEach(b => {
          const a = b.dataset.persona === activePersona;
          b.classList.toggle('bg-tealDeep', a); b.classList.toggle('text-white', a);
          b.classList.toggle('bg-sand', !a); b.classList.toggle('text-slate-700', !a);
        });
        renderPersonaPack();
      }));
      document.getElementById('modal-print-btn').addEventListener('click', () => {
        document.querySelectorAll('#modal-body details.ios-disclosure').forEach(d => { d.open = true; });
        const moreMenu = document.getElementById('modal-more-menu');
        if (moreMenu) moreMenu.classList.add('hidden');
        document.body.classList.add('printing-lesson');
        let cleaned = false;
        const cleanup = () => {
          if (cleaned) return;
          cleaned = true;
          document.body.classList.remove('printing-lesson');
        };
        window.addEventListener('afterprint', cleanup, { once: true });
        setTimeout(cleanup, 5000);
        window.print();
      });
      document.querySelectorAll('.fscale-btn').forEach(b => b.addEventListener('click', () => applyFontScale(b.dataset.fscale)));
      document.getElementById('modal-prev-btn').addEventListener('click', () => { const idx = LESSONS.findIndex(l => l.id === currentModalLessonId); if (idx > 0) openLessonModal(LESSONS[idx - 1].id); });
      document.getElementById('modal-next-btn').addEventListener('click', () => { const idx = LESSONS.findIndex(l => l.id === currentModalLessonId); if (idx >= 0 && idx < LESSONS.length - 1) openLessonModal(LESSONS[idx + 1].id); });

      // Tool tabs
      document.querySelectorAll('.tool-tab-btn').forEach(btn => btn.addEventListener('click', () => switchToolTab(btn.dataset.toolTab)));

      // Eisenhower form
      document.getElementById('eisenhower-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const inp = document.getElementById('eis-task-input'), quad = document.getElementById('eis-quadrant-select').value, txt = inp.value.trim();
        if (!txt) return;
        state.eisenhowerTasks.unshift({ id: 't_' + Date.now(), text: txt, quad, done: false });
        saveState(); inp.value = ''; renderEisenhower(); showToast('Đã thêm việc vào Ma trận Eisenhower');
      });

      // Pomodoro & Breathing
      document.getElementById('sound-toggle-btn').addEventListener('click', () => { state.soundEnabled = !state.soundEnabled; saveState(); updateSoundBtnUI(); if (state.soundEnabled) playChime(528, 0.25); });
      document.querySelectorAll('.pomo-mode-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          stopPomodoro(); pomoState.mode = btn.dataset.pomoMode; pomoState.remaining = POMO_MODES[pomoState.mode];
          document.querySelectorAll('.pomo-mode-btn').forEach(b => {
            const active = b.dataset.pomoMode === pomoState.mode;
            b.classList.toggle('bg-tealDeep', active); b.classList.toggle('text-white', active); b.classList.toggle('text-slate-600', !active);
          });
          updatePomodoroUI();
        });
      });
      document.getElementById('pomo-toggle-btn').addEventListener('click', togglePomodoro);
      document.getElementById('pomo-reset-btn').addEventListener('click', () => { stopPomodoro(); pomoState.remaining = POMO_MODES[pomoState.mode]; updatePomodoroUI(); });
      document.getElementById('breath-toggle-btn').addEventListener('click', toggleBreathing);

      // Budget + Gross/Net 2026 + Compound Interest
      document.getElementById('budget-income-input').addEventListener('input', updateBudgetCalc);
      document.querySelectorAll('.income-preset-btn').forEach(btn => btn.addEventListener('click', () => { document.getElementById('budget-income-input').value = btn.dataset.presetIncome; updateBudgetCalc(); }));
      document.querySelectorAll('.ratio-preset-btn').forEach(btn => btn.addEventListener('click', () => {
        state.budgetRatios = btn.dataset.ratio.split(',').map(Number); saveState();
        document.querySelectorAll('.ratio-preset-btn').forEach(b => {
          const active = b === btn;
          b.classList.toggle('bg-tealDeep', active); b.classList.toggle('text-white', active); b.classList.toggle('bg-sand', !active); b.classList.toggle('text-slate-700', !active);
        });
        updateBudgetCalc();
      }));
      ['gn-gross', 'gn-dependents', 'gn-ins-cap', 'gn-region', 'gn-ins-custom', 'gn-exempt-allowance'].forEach(id => {
        const el = document.getElementById(id);
        if (el) { el.addEventListener('input', updateGrossNet2026); el.addEventListener('change', updateGrossNet2026); }
      });
      document.getElementById('gn-apply-budget-btn').addEventListener('click', () => {
        if (lastComputedNet > 0) {
          document.getElementById('budget-income-input').value = lastComputedNet;
          setBudgetSubTab('alloc');
          syncMoneyReadoutHints();
          showToast('Đã đưa lương Net thực nhận lên Máy tính Ngân sách');
        }
      });
      document.getElementById('gn-save-task-btn')?.addEventListener('click', () => {
        if (lastComputedNet > 0) {
          const taskTitle = `Rà soát lương Net (${formatVND(lastComputedNet)}) & trích Quỹ Khẩn Cấp`;
          const exists = state.eisenhowerTasks.some(t => t.text === taskTitle && !t.done);
          if (!exists) {
            state.eisenhowerTasks.unshift({ id: 't_' + Date.now(), text: taskTitle, quad: 'q2', done: false });
            saveState();
            renderEisenhower();
          }
          showToast('Đã lưu hành động vào Ma trận Eisenhower (Góc Q2)');
        }
      });
      ['ci-principal', 'ci-monthly', 'ci-rate', 'ci-years'].forEach(id => document.getElementById(id).addEventListener('input', updateCompoundCalc));

      // iOS Segmented Controls & Mobile Filter Toggle (v8.1)
      document.querySelectorAll('.lib-subtab-btn').forEach(btn => btn.addEventListener('click', () => setLibrarySubTab(btn.dataset.libTab)));
      document.querySelectorAll('.assess-subtab-btn').forEach(btn => btn.addEventListener('click', () => setAssessSubTab(btn.dataset.assessTab)));
      document.querySelectorAll('.budget-sub-btn').forEach(btn => btn.addEventListener('click', () => setBudgetSubTab(btn.dataset.budgetSub)));
      document.querySelectorAll('.profile-subtab-btn').forEach(btn => btn.addEventListener('click', () => setProfileSubTab(btn.dataset.profileTab)));
      [['af-name', 'name'], ['af-phone', 'phone'], ['af-email', 'email'], ['af-role', 'role']].forEach(([id, key]) => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('input', () => {
          if (!state.userAutoFill) state.userAutoFill = { name: '', phone: '', email: '', role: '' };
          state.userAutoFill[key] = el.value.slice(0, 120);
          saveState();
          renderTemplatesTool();
        });
      });
      const libFilterToggle = document.getElementById('lib-filter-toggle-btn');
      const libAdvFilters = document.getElementById('lib-advanced-filters');
      if (libFilterToggle && libAdvFilters) {
        libFilterToggle.addEventListener('click', () => {
          const isHidden = libAdvFilters.classList.toggle('hidden');
          libFilterToggle.setAttribute('aria-expanded', isHidden ? 'false' : 'true');
        });
      }
      ['budget-income-input', 'gn-gross', 'gn-ins-custom', 'gn-exempt-allowance', 'ci-principal', 'ci-monthly', 'bhtn-avg-sal', 'debt-monthly-budget'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('input', syncMoneyReadoutHints);
      });
      syncMoneyReadoutHints();

      // Flashcards controls + v12.0 Live Touch Swipe & SM-2 4-Level Adaptive Scheduling
      const fcArea = document.getElementById('fc-click-area');
      const fcCardInner = document.getElementById('fc-card-inner');
      const applyFlashcardSM2 = (quality) => {
        const id = fcState.deck[fcState.idx];
        if (!id) return;
        if (!state.flashSchedule) state.flashSchedule = {};
        const prev = state.flashSchedule[id];
        const nextSch = MOD_V12.scheduleSM2
          ? MOD_V12.scheduleSM2(prev, quality, addDaysISO)
          : { step: quality <= 0 ? 0 : 1, reps: quality <= 0 ? 0 : 1, interval: quality <= 0 ? 1 : 3, ef: 2.5, nextDate: quality <= 0 ? getTodayISO() : addDaysISO(3), status: quality <= 0 ? 'review' : 'known' };
        state.flashStatus[id] = nextSch.status;
        state.flashSchedule[id] = {
          level: Math.min(4, nextSch.reps || 0),
          reps: nextSch.reps,
          interval: nextSch.interval,
          ef: nextSch.ef,
          nextDate: quality <= 0 ? getTodayISO() : nextSch.nextDate
        };
        saveState();
        fcState.flipped = false;
        if (fcState.filter === 'all' || fcState.filter === 'daily') {
          fcState.idx = (fcState.idx + 1) % Math.max(1, fcState.deck.length);
        }
        rebuildFlashDeck();
        const msgMap = [
          'Đặt lại ôn hôm nay (Quên)',
          `Ôn lại sau ${nextSch.interval} ngày (Khó)`,
          `Đã nhớ ✓ Ôn tiếp sau ${nextSch.interval} ngày`,
          `Thuộc chắc ★ Ôn tiếp sau ${nextSch.interval} ngày`
        ];
        showToast(msgMap[quality] || 'Đã cập nhật lịch ôn SM-2');
      };

      const fcSwipeCtrl = MOD_V12.initFlashcardSwipe
        ? MOD_V12.initFlashcardSwipe({
            sceneEl: fcArea,
            cardEl: fcCardInner,
            onSwipeRight: () => applyFlashcardSM2(2),
            onSwipeLeft: () => applyFlashcardSM2(0)
          })
        : null;
      fcArea.addEventListener('click', () => {
        if (fcSwipeCtrl && fcSwipeCtrl.wasJustSwiped()) return;
        fcState.flipped = !fcState.flipped;
        renderFlashcard();
      });
      document.getElementById('fc-prev-btn').addEventListener('click', () => { if (!fcState.deck.length) return; fcState.idx = (fcState.idx - 1 + fcState.deck.length) % fcState.deck.length; fcState.flipped = false; renderFlashcard(); });
      document.getElementById('fc-next-btn').addEventListener('click', () => { if (!fcState.deck.length) return; fcState.idx = (fcState.idx + 1) % fcState.deck.length; fcState.flipped = false; renderFlashcard(); });
      document.querySelectorAll('[data-sm2-q]').forEach(btn => {
        btn.addEventListener('click', () => applyFlashcardSM2(Number(btn.dataset.sm2Q)));
      });
      const fcFilterToggle = document.getElementById('fc-filter-toggle-btn');
      const fcFilterDrawer = document.getElementById('fc-filter-drawer');
      if (fcFilterToggle && fcFilterDrawer) {
        fcFilterToggle.addEventListener('click', () => {
          const isHidden = fcFilterDrawer.classList.toggle('hidden');
          fcFilterDrawer.classList.toggle('flex', !isHidden);
          fcFilterToggle.setAttribute('aria-expanded', String(!isHidden));
        });
      }
      document.getElementById('fc-filter-daily')?.addEventListener('click', () => { fcState.filter = 'daily'; fcState.isShuffled = false; fcState.idx = 0; fcState.flipped = false; rebuildFlashDeck(); });
      document.getElementById('fc-filter-all').addEventListener('click', () => { fcState.filter = 'all'; fcState.isShuffled = false; fcState.idx = 0; fcState.flipped = false; rebuildFlashDeck(); });
      document.getElementById('fc-filter-review').addEventListener('click', () => { fcState.filter = 'review'; fcState.isShuffled = false; fcState.idx = 0; fcState.flipped = false; rebuildFlashDeck(); });
      const fcDueBtn = document.getElementById('fc-filter-due');
      if (fcDueBtn) fcDueBtn.addEventListener('click', () => { fcState.filter = 'due'; fcState.isShuffled = false; fcState.idx = 0; fcState.flipped = false; rebuildFlashDeck(); });
      const sosPrint = document.getElementById('sos-print-btn');
      if (sosPrint) sosPrint.addEventListener('click', () => window.print());
      const cmsBtn = document.getElementById('backup-export-cms-btn');
      if (cmsBtn) cmsBtn.addEventListener('click', exportContentCMS);
      document.getElementById('fc-shuffle-btn').addEventListener('click', () => {
        for (let i = fcState.deck.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [fcState.deck[i], fcState.deck[j]] = [fcState.deck[j], fcState.deck[i]]; }
        fcState.isShuffled = true;
        fcState.idx = 0; fcState.flipped = false; renderFlashcard(); showToast('Đã xáo trộn bộ thẻ Flashcards');
      });

      // Glossary search, BHTN inputs & Flashcards pillar filter
      const glossInp = document.getElementById('glossary-search');
      if (glossInp) glossInp.addEventListener('input', () => renderGlossary(glossInp.value));
      ['bhtn-avg-sal', 'bhtn-months-paid', 'bhtn-region'].forEach(id => {
        const el = document.getElementById(id);
        if (el) { el.addEventListener('input', updateBHTN2026); el.addEventListener('change', updateBHTN2026); }
      });
      const fcPillarSel = document.getElementById('fc-pillar-filter');
      const syncFcPillarOptionCounts = () => {
        if (!fcPillarSel) return;
        Array.from(fcPillarSel.options).forEach(opt => {
          if (opt.value === 'all') return;
          const pObj = PILLARS.find(p => p.id === opt.value);
          if (pObj) {
            const pCnt = getAllSRSCardIds(LESSONS.filter(l => l.pillarId === pObj.id), fcState.cardType || 'all').length;
            opt.textContent = `${pObj.shortName} (${pCnt} thẻ)`;
          }
        });
      };
      if (fcPillarSel) {
        PILLARS.forEach(p => {
          const opt = document.createElement('option');
          opt.value = p.id;
          const pCnt = getAllSRSCardIds(LESSONS.filter(l => l.pillarId === p.id), fcState.cardType || 'all').length;
          opt.textContent = `${p.shortName} (${pCnt} thẻ)`;
          fcPillarSel.appendChild(opt);
        });
        fcPillarSel.addEventListener('change', () => { fcState.pillar = fcPillarSel.value; fcState.isShuffled = false; fcState.idx = 0; fcState.flipped = false; rebuildFlashDeck(); });
      }
      // Wire Net<->Gross toggle, Debt Calc, Decision Trees & Weekly Review
      const g2nBtn = document.getElementById('gn-mode-g2n');
      const n2gBtn = document.getElementById('gn-mode-n2g');
      const syncGnBtns = () => {
        g2nBtn.className = `px-2.5 py-1 rounded-md ${gnDirection==='g2n' ? 'bg-tealDeep text-white' : 'text-slate-700'}`;
        n2gBtn.className = `px-2.5 py-1 rounded-md ${gnDirection==='n2g' ? 'bg-tealDeep text-white' : 'text-slate-700'}`;
        updateGrossNet2026();
      };
      if (g2nBtn) g2nBtn.addEventListener('click', () => { gnDirection = 'g2n'; syncGnBtns(); });
      if (n2gBtn) n2gBtn.addEventListener('click', () => { gnDirection = 'n2g'; syncGnBtns(); });

      const debtBud = document.getElementById('debt-monthly-budget');
      if (debtBud) debtBud.addEventListener('input', updateDebtComparison);
      document.querySelectorAll('.debt-row input').forEach(inp => inp.addEventListener('input', updateDebtComparison));

      document.querySelectorAll('.dtree-btn').forEach(btn => btn.addEventListener('click', () => {
        activeDTree = btn.dataset.dtree;
        document.querySelectorAll('.dtree-btn').forEach(b => {
          const a = b.dataset.dtree === activeDTree;
          b.classList.toggle('bg-tealDeep', a); b.classList.toggle('text-white', a);
          b.classList.toggle('bg-sand', !a); b.classList.toggle('text-slate-700', !a);
        });
        renderDecisionTree();
      }));

      const wrToggle = document.getElementById('wr-toggle-history');
      if (wrToggle) wrToggle.addEventListener('click', () => document.getElementById('wr-history-list').classList.toggle('hidden'));
      const wrSave = document.getElementById('wr-save-btn');
      if (wrSave) wrSave.addEventListener('click', () => {
        const win = document.getElementById('wr-win').value.trim();
        const trap = document.getElementById('wr-trap').value.trim();
        const lesson = document.getElementById('wr-lesson').value.trim();
        const next = document.getElementById('wr-next').value.trim();
        if (!win && !trap && !lesson && !next) { showToast('Hãy điền ít nhất 1 mục trước khi lưu'); return; }
        if (!Array.isArray(state.weeklyReviews)) state.weeklyReviews = [];
        state.weeklyReviews.unshift({ date: new Date().toLocaleDateString('vi-VN'), win, trap, lesson, next });
        saveState();
        ['wr-win', 'wr-trap', 'wr-lesson', 'wr-next'].forEach(id => document.getElementById(id).value = '');
        renderWeeklyReviewHistory();
        document.getElementById('wr-history-list').classList.remove('hidden');
        showToast('Đã lưu bản Tổng kết tuần thành công!');
      });

      // Quiz pillar filter & restart
      const qFilter = document.getElementById('quiz-pillar-filter');
      if (qFilter) {
        const defaultPerPillar = Math.round(getTotalQuizCount() / PILLARS.length);
        PILLARS.forEach(p => {
          const cnt = QUIZ_QUESTIONS.length ? QUIZ_QUESTIONS.filter(q => q.pillarId === p.id).length : defaultPerPillar;
          const opt = document.createElement('option');
          opt.value = p.id;
          opt.textContent = `${p.shortName} (${cnt} câu)`;
          qFilter.appendChild(opt);
        });
        qFilter.addEventListener('change', () => { quizState.pillarFilter = qFilter.value; resetQuiz(); });
        const qModeSel = document.getElementById('quiz-mode-select');
        if (qModeSel) qModeSel.addEventListener('change', () => { quizState.mode = qModeSel.value; resetQuiz(); });
      }
      document.getElementById('quiz-restart-btn').addEventListener('click', resetQuiz);

      // Home Mode Switcher (persisted in state.homeMode)
      const todayAllBtn = document.getElementById('home-today-all-btn');
      if (todayAllBtn) todayAllBtn.addEventListener('click', () => {
        setProfileSubTab('roadmap');
        switchView('profile');
        setTimeout(() => {
          const g = document.getElementById('seven-day-plan-grid');
          if (g) g.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 120);
      });
      const profileBackupBtn = document.getElementById('profile-open-backup-btn');
      if (profileBackupBtn) profileBackupBtn.addEventListener('click', openBackupModal);

      // Reader overflow menu toggle
      const moreBtn = document.getElementById('modal-more-btn');
      const moreMenu = document.getElementById('modal-more-menu');
      if (moreBtn && moreMenu) {
        moreBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          const open = moreMenu.classList.toggle('hidden');
          moreBtn.setAttribute('aria-expanded', open ? 'false' : 'true');
        });
        document.addEventListener('click', (e) => {
          if (!moreMenu.classList.contains('hidden') && !moreMenu.contains(e.target) && !moreBtn.contains(e.target)) {
            moreMenu.classList.add('hidden');
            moreBtn.setAttribute('aria-expanded', 'false');
          }
        });
      }

      // SRS Banner Jump
      const srsJumpBtn = document.getElementById('home-srs-jump-btn');
      if (srsJumpBtn) {
        srsJumpBtn.addEventListener('click', () => {
          setAssessSubTab('flashcards');
          switchView('assess');
        });
      }

      // iOS Share Sheet / iCloud Backup Export
      const shareBackupBtn = document.getElementById('backup-share-btn');
      if (shareBackupBtn) {
        shareBackupBtn.addEventListener('click', async () => {
          let backupObj = state;
          let isEnc = false;
          try {
            const built = await buildBackupPayload();
            backupObj = built.payload;
            isEnc = built.encrypted;
          } catch (e) {
            showToast(e && e.message ? e.message : 'Không thể mã hóa bản sao lưu');
            return;
          }
          const jsonStr = JSON.stringify(backupObj, null, 2);
          const fileName = isEnc ? `cam-nang-kns-backup-encrypted-${localDateISO(0)}.json` : `cam-nang-kns-backup-${localDateISO(0)}.json`;
          try {
            const file = new File([jsonStr], fileName, { type: 'application/json' });
            if (navigator.canShare && navigator.canShare({ files: [file] })) {
              await navigator.share({
                title: 'Sao lưu Cẩm Nang Kỹ Năng Sống',
                text: 'Tệp sao lưu tiến độ học tập & ghi chú cá nhân.',
                files: [file]
              });
              showToast('Đã mở bảng Chia sẻ iOS / iCloud!');
              return;
            }
          } catch (e) {
            if (e && e.name === 'AbortError') return;
          }
          const blob = new Blob([jsonStr], { type: 'application/json' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url; a.download = fileName;
          document.body.appendChild(a); a.click(); a.remove();
          setTimeout(() => URL.revokeObjectURL(url), 10000);
          showToast('Đã tải tệp sao lưu JSON về thiết bị!');
        });
      }

      // v11.0: Native iOS Touch Gestures delegated to MOD_GESTURES
      const dragHandle = document.getElementById('lesson-modal-drag-handle');
      const modalSheet = document.getElementById('lesson-modal-sheet');
      const lModal = document.getElementById('lesson-modal');
      if (MOD_GESTURES.initModalPullToDismiss) {
        modalPullController = MOD_GESTURES.initModalPullToDismiss({
          dragHandle,
          modalSheet,
          modalEl: lModal,
          onClose: closeLessonModal
        });
      }
      if (MOD_GESTURES.initLessonModalSwipe) {
        modalSwipeController = MOD_GESTURES.initLessonModalSwipe({
          modalEl: lModal,
          modalSheet,
          onClose: closeLessonModal
        });
      }
      if (MOD_GESTURES.initMainTabLivePager) {
        tabPagerController = MOD_GESTURES.initMainTabLivePager({
          mainContentEl: document.getElementById('main-content'),
          tabOrder: ['home', 'library', 'tools', 'assess', 'profile'],
          getActiveView: () => state.activeView || 'home',
          hasOpenOverlay: () => {
            if (currentModalLessonId) return true;
            const overlayIds = ['lesson-modal', 'global-search-modal', 'diagram-lightbox', 'backup-modal', 'onboarding-modal'];
            return overlayIds.some(oid => {
              const el = document.getElementById(oid);
              return el && !el.classList.contains('hidden');
            });
          },
          onPreparePeek: (vName) => {
            if (vName === 'home') renderHome();
            else if (vName === 'library') renderLibrary();
            else if (vName === 'tools') switchToolTab(state.activeToolTab, { skipHashSync: true, openToolOnMobile: false });
            else if (vName === 'assess') ensureAssessDataLoaded().then(() => { renderAssessment(); refreshIcons(); }).catch(() => {});
            else if (vName === 'profile') renderProfile();
            refreshIcons();
          },
          onCommitView: (targetView) => switchView(targetView, { instantScroll: true, fromTabSwipe: true })
        });
      }

      // Modal focus trap, Cmd/Ctrl+K Spotlight & Escape handling
      document.addEventListener('keydown', (e) => {
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
          e.preventDefault();
          openGlobalSearch();
          return;
        }
        if (e.key === 'Escape') {
          const gsm = document.getElementById('global-search-modal');
          if (gsm && !gsm.classList.contains('hidden')) { closeGlobalSearch(); return; }
          const dl = document.getElementById('diagram-lightbox');
          if (dl && !dl.classList.contains('hidden')) { closeDiagramLightbox(); return; }
          const om = document.getElementById('onboarding-modal');
          if (om && !om.classList.contains('hidden')) { closeOnboardingModal(true); return; }
          const bm = document.getElementById('backup-modal');
          if (bm && !bm.classList.contains('hidden')) { closeBackupModal(); return; }
          const mm = document.getElementById('modal-more-menu');
          if (mm && !mm.classList.contains('hidden')) {
            mm.classList.add('hidden');
            const mb = document.getElementById('modal-more-btn');
            if (mb) { mb.setAttribute('aria-expanded', 'false'); mb.focus(); }
            return;
          }
          if (currentModalLessonId) { closeLessonModal(); return; }
        }
        if (e.key === 'Tab') {
          const gsm = document.getElementById('global-search-modal');
          const dl = document.getElementById('diagram-lightbox');
          const om = document.getElementById('onboarding-modal');
          const bm = document.getElementById('backup-modal');
          const lm = document.getElementById('lesson-modal');
          const activeModal = (gsm && !gsm.classList.contains('hidden')) ? gsm
            : ((dl && !dl.classList.contains('hidden')) ? dl
              : ((om && !om.classList.contains('hidden')) ? om
                : ((bm && !bm.classList.contains('hidden')) ? bm
                  : ((lm && !lm.classList.contains('hidden')) ? lm : null))));
          if (activeModal) {
            const focusables = Array.from(activeModal.querySelectorAll('button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'))
              .filter(el => el.offsetParent !== null);
            if (focusables.length) {
              const first = focusables[0], last = focusables[focusables.length - 1];
              if (e.shiftKey && (document.activeElement === first || !activeModal.contains(document.activeElement))) { e.preventDefault(); last.focus(); }
              else if (!e.shiftKey && (document.activeElement === last || !activeModal.contains(document.activeElement))) { e.preventDefault(); first.focus(); }
            }
          }
        }
      });

      // Service Worker registration with update notification banner
      if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
        navigator.serviceWorker.register('./sw.js').then((reg) => {
          const showUpdate = (sw) => {
            const banner = document.getElementById('sw-update-banner');
            const btn = document.getElementById('sw-update-reload-btn');
            if (!banner || !btn) return;
            banner.classList.remove('hidden');
            btn.onclick = () => { sw.postMessage({ type: 'SKIP_WAITING' }); };
          };
          if (reg.waiting) showUpdate(reg.waiting);
          reg.addEventListener('updatefound', () => {
            const nw = reg.installing;
            if (!nw) return;
            nw.addEventListener('statechange', () => {
              if (nw.state === 'installed' && navigator.serviceWorker.controller) showUpdate(nw);
            });
          });
          navigator.serviceWorker.addEventListener('controllerchange', () => window.location.reload());
        }).catch(() => {});
      }


      // ==================== P2: ONBOARDING, PERSONA BANNER, 128-CARD SRS & .ICS REMINDERS ====================

      function openOnboardingModal() {
        const modal = document.getElementById('onboarding-modal');
        const grid = document.getElementById('onboarding-persona-grid');
        if (!modal || !grid) return;
        const PERSONA_SHORT = {
          freelancer: { icon: '💻', name: 'Freelancer & Tự do', tag: 'Thuế · Hợp đồng · Dòng tiền' },
          manager: { icon: '👥', name: 'Quản lý Mới', tag: 'Giao việc · Họp · Managing Up' },
          parent: { icon: '👶', name: 'Phụ huynh Con nhỏ', tag: 'Sơ cứu · An toàn số · Quỹ dự phòng' },
          student: { icon: '🎓', name: 'Sinh viên / Fresher', tag: 'Phỏng vấn STAR · Học nhanh' },
          midcareer: { icon: '🚀', name: 'Tăng tốc 25–35', tag: 'Đàm phán lương · Mua nhà · AI' },
          preretire: { icon: '🏡', name: 'Gia đình Đa thế hệ', tag: 'Hưu trí · Bảo hiểm · Cân bằng' }
        };
        const entries = Object.entries(PERSONA_PACKS);
        grid.innerHTML = entries.map(([key, pack]) => {
          const active = state.userPersona === key;
          const info = PERSONA_SHORT[key] || { icon: '✨', name: (pack.title || key).replace(/^Bộ Cẩm nang Bỏ túi:\s*/i, ''), tag: (pack.summary || '').slice(0, 42) };
          return `
            <button type="button" data-pick-persona="${escapeHtml(key)}" class="text-left p-3 rounded-lg border-2 transition ${active ? 'border-tealDeep bg-sageLight' : 'border-[#E8E2D5] bg-cream/60 hover:border-tealMid'} space-y-1 flex flex-col justify-between">
              <div class="flex items-center justify-between gap-1">
                <span class="text-lg leading-none">${info.icon}</span>
                ${active ? '<span class="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-tealDeep text-white">Đang chọn</span>' : ''}
              </div>
              <div class="text-xs sm:text-sm font-extrabold text-tealDeep leading-snug">${escapeHtml(info.name)}</div>
              <p class="text-[11px] text-slate-600 leading-snug line-clamp-2">${escapeHtml(info.tag)}</p>
            </button>`;
        }).join('');
        grid.querySelectorAll('[data-pick-persona]').forEach(btn => {
          btn.addEventListener('click', () => {
            state.userPersona = btn.dataset.pickPersona;
            state.onboardingDone = true;
            if (typeof activePersona !== 'undefined') { activePersona = state.userPersona; document.querySelectorAll('.persona-btn').forEach(pb => { const act = pb.dataset.persona === activePersona; pb.classList.toggle('bg-tealDeep', act); pb.classList.toggle('text-white', act); pb.classList.toggle('bg-sand', !act); pb.classList.toggle('text-slate-700', !act); }); }
            saveState();
            renderHomePersonaBanner();
            if (typeof renderPersonaPack === 'function') renderPersonaPack();
            modal.classList.add('hidden');
            showToast('Đã cá nhân hóa lộ trình theo chân dung của bạn');
          });
        });
        modal.classList.remove('hidden');
        refreshIcons();
      }

      function closeOnboardingModal(markDone = true) {
        const modal = document.getElementById('onboarding-modal');
        if (modal) modal.classList.add('hidden');
        if (markDone && !state.onboardingDone) {
          state.onboardingDone = true;
          saveState();
        }
      }

      const obClose = document.getElementById('onboarding-close-btn');
      const obSkip = document.getElementById('onboarding-skip-btn');
      const obModal = document.getElementById('onboarding-modal');
      if (obClose) obClose.addEventListener('click', () => closeOnboardingModal(true));
      if (obSkip) obSkip.addEventListener('click', () => closeOnboardingModal(true));
      if (obModal) obModal.addEventListener('click', (e) => { if (e.target === obModal) closeOnboardingModal(true); });

      const homePOpen = document.getElementById('home-persona-open-btn');
      const homePChange = document.getElementById('home-persona-change-btn');
      const profPChange = document.getElementById('profile-change-persona-btn');
      if (homePOpen) homePOpen.addEventListener('click', () => {
        if (state.userPersona && typeof activePersona !== 'undefined') { activePersona = state.userPersona; syncPersonaButtons(); }
        setLibrarySubTab('personas');
        switchView('library');
        setTimeout(() => {
          const ps = document.getElementById('persona-stage');
          if (ps) ps.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 120);
      });
      if (homePChange) homePChange.addEventListener('click', openOnboardingModal);
      if (profPChange) profPChange.addEventListener('click', openOnboardingModal);

      if (state.userPersona && PERSONA_PACKS[state.userPersona]) {
        if (typeof activePersona !== 'undefined') { activePersona = state.userPersona; document.querySelectorAll('.persona-btn').forEach(pb => { const act = pb.dataset.persona === activePersona; pb.classList.toggle('bg-tealDeep', act); pb.classList.toggle('text-white', act); pb.classList.toggle('bg-sand', !act); pb.classList.toggle('text-slate-700', !act); }); }
      }
      renderHomePersonaBanner();
      if (!state.onboardingDone && Object.keys(PERSONA_PACKS).length) {
        setTimeout(openOnboardingModal, 350);
      }

      // 128-card SRS type filter listener
      const fcTypeSel = document.getElementById('fc-type-filter');
      if (fcTypeSel) {
        fcTypeSel.addEventListener('change', (e) => {
          fcState.cardType = e.target.value || 'all';
          fcState.isShuffled = false;
          fcState.idx = 0;
          fcState.flipped = false;
          syncFcPillarOptionCounts();
          rebuildFlashDeck();
        });
      }

      // Apple Calendar (.ics) Offline Reminders (P2.3)
      const ics7Btn = document.getElementById('ics-7day-btn');
      if (ics7Btn) {
        ics7Btn.addEventListener('click', () => {
          const start = new Date();
          start.setDate(start.getDate() + 1);
          start.setHours(20, 0, 0, 0);
          downloadICSReminder({
            filename: 'thu-thach-7-ngay-ky-nang-song.ics',
            summary: 'Thực hành 15 phút — Cẩm nang Kỹ năng Sống',
            description: 'Mở ứng dụng Cẩm nang Kỹ năng Sống để hoàn thành bài tập vi mô hôm nay và ôn nhanh thẻ SRS.',
            rrule: 'FREQ=DAILY;COUNT=7',
            startDate: start,
            durationMin: 15,
            alarmMin: 10
          });
          showToast('Đã tạo tệp nhắc lịch 7 ngày (.ics) cho Lịch iPhone');
        });
      }
      const icsWeeklyBtn = document.getElementById('ics-weekly-btn');
      if (icsWeeklyBtn) {
        icsWeeklyBtn.addEventListener('click', () => {
          const start = new Date();
          const daysUntilSun = (7 - start.getDay()) % 7 || 7;
          start.setDate(start.getDate() + daysUntilSun);
          start.setHours(20, 0, 0, 0);
          downloadICSReminder({
            filename: 'tong-ket-tuan-ky-nang-song.ics',
            summary: 'Sổ Tổng kết Tuần (5 phút) — Kỹ năng Sống',
            description: 'Ghi lại 1 điểm sáng, 1 bẫy cần tránh và 3 ưu tiên Góc 2 cho tuần mới trong tab Hồ sơ.',
            rrule: 'FREQ=WEEKLY;BYDAY=SU',
            startDate: start,
            durationMin: 15,
            alarmMin: 15
          });
          showToast('Đã tạo lịch nhắc Chủ nhật hàng tuần (.ics)');
        });
      }

      // v7.5.0: Wire Mobile Tools Launcher Hub & Back Bar
      document.querySelectorAll('[data-launch-tool]').forEach(btn => {
        btn.addEventListener('click', () => {
          const toolKey = btn.dataset.launchTool;
          switchToolTab(toolKey, { openToolOnMobile: true });
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      });
      const backToHubBtn = document.getElementById('tool-back-to-hub-btn');
      if (backToHubBtn) {
        backToHubBtn.addEventListener('click', () => {
          const vt = document.getElementById('view-tools');
          if (vt) vt.classList.remove('is-tool-open');
          syncHashRoute('#tools');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      }

      // v13.2.0: Query-string deep linking (?lesson=, ?tool=, ?sos=, ?view=, ?q=) for PWA Shortcuts & direct shares
      function applyRouteFromQuery() {
        if (!window.location.search) return false;
        let params;
        try { params = new URLSearchParams(window.location.search); } catch (e) { return false; }
        const lessonParam = (params.get('lesson') || '').trim();
        const toolParam = (params.get('tool') || '').trim();
        const sosParam = (params.get('sos') || '').trim();
        const viewParam = (params.get('view') || '').trim();
        const queryParam = (params.get('q') || '').trim();
        if (!lessonParam && !toolParam && !sosParam && !viewParam && !queryParam) return false;

        const cleanBase = window.location.pathname;
        const validViews = ['home', 'library', 'tools', 'assess', 'profile'];
        let targetHash = `#${state.activeView || 'home'}`;

        isApplyingHashRoute = true;
        try {
          if (lessonParam && LESSONS.some(l => l.id === lessonParam)) {
            switchView('library', { skipHashSync: true });
            openLessonModal(lessonParam, { skipHashSync: true });
            targetHash = `#library/${encodeURIComponent(lessonParam)}`;
          } else if (sosParam) {
            switchView('tools', { skipHashSync: true, openToolOnMobile: true });
            switchToolTab('sos', { skipHashSync: true, openToolOnMobile: true });
            targetHash = '#tools/sos';
            setTimeout(() => {
              const card = document.querySelector(`[data-sos-id="${CSS.escape ? CSS.escape(sosParam) : sosParam}"]`);
              if (card && card.scrollIntoView) card.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 180);
          } else if (toolParam && document.getElementById(`tool-panel-${toolParam}`)) {
            switchView('tools', { skipHashSync: true, openToolOnMobile: true });
            switchToolTab(toolParam, { skipHashSync: true, openToolOnMobile: true });
            targetHash = `#tools/${encodeURIComponent(toolParam)}`;
          } else if (viewParam && validViews.includes(viewParam)) {
            switchView(viewParam, { skipHashSync: true });
            targetHash = `#${viewParam}`;
          } else {
            switchView(state.activeView || 'home', { skipHashSync: true });
          }
        } finally {
          isApplyingHashRoute = false;
        }

        lastAppliedHash = targetHash;
        try { history.replaceState(null, '', cleanBase + targetHash); } catch (e) {}

        if (queryParam) {
          setTimeout(() => {
            const spotBtn = document.getElementById('header-search-btn');
            if (spotBtn) spotBtn.click();
            const spotInput = document.getElementById('global-search-input') || document.getElementById('home-quick-search');
            if (spotInput) {
              spotInput.value = queryParam;
              spotInput.dispatchEvent(new Event('input', { bubbles: true }));
            }
          }, 150);
        }
        return true;
      }

      // v7.5.0 + v13.2.0: Query & Hash / History routing for iPhone back-swipe & deep linking
      window.addEventListener('hashchange', applyRouteFromHash);
      window.addEventListener('popstate', applyRouteFromHash);

      if (applyRouteFromQuery()) {
        // Deep-link query handled and normalized to canonical hash
      } else if (window.location.hash && window.location.hash.length > 1) {
        applyRouteFromHash();
      } else {
        switchView(state.activeView || 'home', { skipHashSync: true });
        syncHashRoute(`#${state.activeView || 'home'}`, true);
      }
    }

    async function bootstrapApp() {
      try {
        const res = await fetch('./assets/data/core.json');
        if (!res.ok) throw new Error('Không thể tải dữ liệu khởi động (HTTP ' + res.status + ')');
        const data = await res.json();
        APP_MANIFEST = data.manifest || null;
        LESSONS = Array.isArray(data.lessonIndex) ? data.lessonIndex : [];
        LESSON_DEPTH = {};
        SCENARIOS = [];
        scenarioIndexLoaded = false;
        scenarioPillarLoaded.clear();
        QUIZ_QUESTIONS = [];
        SITUATION_HUB = Array.isArray(data.situationHub) ? data.situationHub : [];
        if (Array.isArray(data.templates)) { TEMPLATES_DATA = data.templates; templatesLoaded = true; }
        if (Array.isArray(data.templateGroups)) TEMPLATE_GROUPS = data.templateGroups;
        if (data.decisionTrees && typeof data.decisionTrees === 'object') { DECISION_TREES = data.decisionTrees; decisionTreesLoaded = true; }
        if (data.sosData && typeof data.sosData === 'object') SOS_DATA = data.sosData;
        if (Array.isArray(data.glossary)) { GLOSSARY_TERMS = data.glossary; glossaryLoaded = true; }
        PERSONA_PACKS = data.personaPacks || {};
        GUIDED_TRACKS = Array.isArray(data.guidedTracks) ? data.guidedTracks : [];
        if (data.legal2026) LEGAL_2026 = data.legal2026;
        (function syncRegionalWageSelects() {
          const effDate = LEGAL_2026.regionalMinWages2027EffectiveDate || '2027-01-01';
          if (Date.now() < Date.parse(effDate + 'T00:00:00+07:00')) return;
          const w27 = LEGAL_2026.regionalMinWages2027;
          if (!Array.isArray(w27) || w27.length < 4) return;
          const fmtTr = (n) => (n / 1e6).toFixed(2).replace('.', ',') + 'tr';
          const fmtTr1 = (n) => (n / 1e6).toFixed(1).replace('.', ',') + 'tr';
          const gnSel = document.getElementById('gn-region');
          if (gnSel) {
            const idx = Math.max(0, gnSel.selectedIndex);
            gnSel.innerHTML = w27.map(w => `<option value="${w.amount}">${w.region} (${fmtTr(w.amount)} · Trần BHTN ${fmtTr1(w.bhtnCap)})</option>`).join('');
            gnSel.selectedIndex = Math.min(idx, w27.length - 1);
          }
          const bhtnSel = document.getElementById('bhtn-region');
          if (bhtnSel) {
            const idx = Math.max(0, bhtnSel.selectedIndex);
            bhtnSel.innerHTML = w27.map(w => `<option value="${w.amount}">${w.region} (${fmtTr(w.amount)} · Trần ${fmtTr(w.unempCap)})</option>`).join('');
            bhtnSel.selectedIndex = Math.min(idx, w27.length - 1);
          }
        })();

        activeTrackId = GUIDED_TRACKS[0] ? GUIDED_TRACKS[0].id : '';
        activeScenarioId = '';
        activeScenarioPillar = 'all';
        activeScenarioStatus = 'all';
        activeScenarioQuery = '';
        fcState.deck = getAllSRSCardIds(LESSONS, 'all');
        // v14.5.0: Automatic recovery from IndexedDB if Safari cleared localStorage
        let hasLocalProgress = false;
        try { hasLocalProgress = Boolean(localStorage.getItem(STORAGE_KEY)); } catch (e) {}
        if (!hasLocalProgress && window.KNS_IDB_SYNC && typeof window.KNS_IDB_SYNC.loadStateFromIDB === 'function') {
          try {
            const snap = await window.KNS_IDB_SYNC.loadStateFromIDB();
            if (snap && snap.state && isPlainObject(snap.state)) {
              state = snap.state;
            }
          } catch (e) {}
        }
        // Re-sanitize state now that valid LESSONS IDs are known
        state = sanitizeState(state);
        saveState();
        initApp();
      } catch (err) {
        console.error('Bootstrap error:', err);
        const main = document.getElementById('main-content');
        if (main) {
          main.innerHTML = `
            <div class="max-w-lg mx-auto my-12 bg-white rounded-xl border border-[#E8E2D5] p-6 sm:p-8 text-center space-y-4 shadow-sm">
              <h2 class="text-xl font-extrabold text-tealDeep">Không thể khởi động ứng dụng</h2>
              <p class="text-sm text-slate-600">${escapeHtml(err && err.message ? err.message : 'Dữ liệu cục bộ có thể bị lỗi hoặc thiếu tệp assets/data/core.json.')}</p>
              <div class="flex flex-wrap justify-center gap-3 pt-2">
                <button type="button" id="recover-reset-btn" class="px-5 py-2.5 rounded-xl bg-tealDeep text-white text-sm font-bold">Khôi phục mặc định & tải lại</button>
              </div>
            </div>`;
          const rb = document.getElementById('recover-reset-btn');
          if (rb) rb.addEventListener('click', () => {
            try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
            window.location.reload();
          });
        }
      }
    }

    document.addEventListener('DOMContentLoaded', bootstrapApp);
