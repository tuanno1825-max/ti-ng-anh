// Ứng dụng Ôn Thi Tiếng Anh CNTT — Trọn bộ Unit 1 - Unit 8

const ALL_UNITS = [1, 2, 3, 4, 5, 6, 7, 8];
const STORAGE_KEY = 'it_english_exam2_progress_v1';

const defaultProgress = {
  masteredVocab: [],
  mcCorrect: [],
  mcAttempts: {},
  matchedPairs: [],
  clozeSolved: [],
  readChecked: [],
  masteredTrans: [],
  darkMode: false,
  showTranslation: false,
  autoHideMigrated: true
};

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...defaultProgress };
    const loaded = { ...defaultProgress, ...JSON.parse(raw), autoHideMigrated: false };
    const parsed = JSON.parse(raw);
    if (!parsed.autoHideMigrated) {
      loaded.showTranslation = false;
      loaded.autoHideMigrated = true;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(loaded));
    } else {
      loaded.autoHideMigrated = true;
    }
    return loaded;
  } catch {
    return { ...defaultProgress };
  }
}

let progress = loadProgress();

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore quota errors
  }
}

const state = {
  tab: 'overview',
  vocabUnit: 1,
  vocabMode: 'flashcard', // 'flashcard' | 'list'
  vocabSearch: '',
  flashIndex: 0,
  flashFlipped: false,
  part1Mode: 'mc', // 'mc' | 'matching'
  part1Unit: 'all', // 'all' | 1..8
  mcOnlyRevision: false,
  mcOrder: null,
  mcLocalShowVi: {},
  matchUnit: 1,
  matchSelectedTerm: null,
  matchMatchedIds: {},
  matchShuffledDefs: {},
  matchShowVi: {},
  matchLastFeedback: null,
  part2Mode: 'cloze', // 'cloze' | 'read'
  clozeId: CLOZE_DATA[0].id,
  clozeUserInputs: {},
  clozeChecked: {},
  clozeShowVi: {},
  clozeActiveBankWord: null,
  readId: READ_ANSWER_DATA[0].id,
  readShowVi: {},
  readQShowVi: {},
  readUserAnswers: {},
  readReveal: {},
  transUnit: 'all', // 'all' | 1..8
  transDir: 'all', // 'all' | 'en-vi' | 'vi-en'
  transOnlyRevision: false,
  transUserInputs: {},
  transShowHint: {},
  transShowAnswer: {},
  revMode: 'cloze', // 'cloze' | 'matching'
  revClozeId: 'cloze-u1-main',
  revMatchKey: 'rev1', // 'rev1' | 'rev2' | 'rev3'
  revMatchSelectedTerm: null,
  revMatchMatchedIds: {},
  revMatchShuffledDefs: {},
  revMatchShowVi: {},
  revMatchLastFeedback: null,
  mockScope: 'all', // 'all' | '1-3' | '4-6' | '7-8'
  mock: null,
  mockTimerId: null
};

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function speakText(text) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = 'en-US';
  utter.rate = 0.95;
  window.speechSynthesis.speak(utter);
}

function updateCountdown() {
  const el = document.getElementById('countdownPill');
  if (!el) return;
  const examDate = new Date('2026-12-04T07:30:00+07:00');
  const now = new Date();
  const diffMs = examDate - now;
  if (diffMs <= 0) {
    el.textContent = '🔥 Đã đến ngày thi (04/12/2026)!';
    return;
  }
  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diffMs / (1000 * 60 * 60)) % 24);
  el.textContent = `⏳ Còn ${days} ngày ${hours} giờ tới 04/12/2026`;
}

function applyThemeAndTranslateUI() {
  document.body.classList.toggle('dark', Boolean(progress.darkMode));
  const themeBtn = document.getElementById('themeBtn');
  if (themeBtn) {
    themeBtn.textContent = progress.darkMode ? '☀️ Giao diện sáng' : '🌙 Giao diện tối';
  }
  const trBtn = document.getElementById('globalTranslateBtn');
  if (trBtn) {
    trBtn.classList.toggle('active', Boolean(progress.showTranslation));
    trBtn.textContent = progress.showTranslation ? '🌐 Dịch TV: BẬT' : '🌐 Dịch TV: TẮT';
  }
}

function setActiveTab(tab) {
  state.tab = tab;
  document.querySelectorAll('.nav-tab').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tab === tab);
  });
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderFeedbackBlock({ isCorrect, statusHtml, viFull, explain }) {
  return `
    <div class="feedback-block ${isCorrect ? 'is-correct' : 'is-wrong'}">
      <div class="feedback-status">${statusHtml}</div>
      ${viFull ? `<div class="feedback-vi">🇻🇳 <strong>Dịch đủ câu:</strong> ${esc(viFull)}</div>` : ''}
      ${explain ? `<div class="feedback-explain">💡 <strong>Giải thích:</strong> ${esc(explain)}</div>` : ''}
    </div>
  `;
}

// ==================== RENDER OVERVIEW ====================
function renderOverview() {
  const totalVocab = Object.values(VOCAB_DATA).reduce((s, list) => s + list.length, 0);
  const totalMatching = Object.values(MATCHING_DATA).reduce((s, m) => s + m.pairs.length, 0);
  const vocabPct = totalVocab ? Math.round((progress.masteredVocab.length / totalVocab) * 100) : 0;
  const mcPct = MC_DATA.length ? Math.round((progress.mcCorrect.length / MC_DATA.length) * 100) : 0;
  const transPct = TRANSLATION_DATA.length ? Math.round((progress.masteredTrans.length / TRANSLATION_DATA.length) * 100) : 0;
  const clozePct = CLOZE_DATA.length ? Math.round((progress.clozeSolved.length / CLOZE_DATA.length) * 100) : 0;

  return `
    <section class="hero-banner">
      <div>
        <h2>🎯 Chinh Phục Trọn Bộ Tiếng Anh CNTT (Unit 1 – Unit 8)</h2>
        <p>Đầy đủ cả quyển Self-study: <strong>${totalVocab} Từ vựng</strong>, <strong>${MC_DATA.length} Trắc nghiệm</strong>, <strong>${totalMatching} cặp Nối từ</strong>, <strong>${CLOZE_DATA.length} bài Điền từ</strong>, <strong>${READ_ANSWER_DATA.length} bài Đọc hiểu</strong> và <strong>${TRANSLATION_DATA.length} câu Dịch</strong> — sau khi trả lời luôn hiện đủ câu dịch và giải thích chi tiết.</p>
      </div>
      <div style="display:flex; gap:10px; flex-wrap:wrap;">
        <button class="btn" style="background:#fff;color:#4f46e5;border:none;" onclick="setActiveTab('part1')">Bắt đầu ôn ngay →</button>
        <button class="btn" style="background:rgba(255,255,255,0.2);color:#fff;border-color:rgba(255,255,255,0.4);" onclick="setActiveTab('mock')">⏱️ Làm đề thi thử</button>
      </div>
    </section>

    <section class="stats-grid">
      <div class="stat-card">
        <div class="stat-top"><span>🗂️ Từ vựng đã thuộc</span><span>${progress.masteredVocab.length}/${totalVocab}</span></div>
        <div class="stat-val">${vocabPct}%</div>
        <div class="progress-track"><div class="progress-fill" style="width:${vocabPct}%"></div></div>
      </div>
      <div class="stat-card">
        <div class="stat-top"><span>📝 Trắc nghiệm đúng</span><span>${progress.mcCorrect.length}/${MC_DATA.length}</span></div>
        <div class="stat-val">${mcPct}%</div>
        <div class="progress-track"><div class="progress-fill" style="width:${mcPct}%"></div></div>
      </div>
      <div class="stat-card">
        <div class="stat-top"><span>📖 Cloze Test hoàn thành</span><span>${progress.clozeSolved.length}/${CLOZE_DATA.length}</span></div>
        <div class="stat-val">${clozePct}%</div>
        <div class="progress-track"><div class="progress-fill" style="width:${clozePct}%"></div></div>
      </div>
      <div class="stat-card">
        <div class="stat-top"><span>🔄 Câu dịch đã thuộc</span><span>${progress.masteredTrans.length}/${TRANSLATION_DATA.length}</span></div>
        <div class="stat-val">${transPct}%</div>
        <div class="progress-track"><div class="progress-fill" style="width:${transPct}%"></div></div>
      </div>
    </section>

    <div class="card">
      <div class="card-header">
        <div>
          <h3 class="section-title">📋 Cấu trúc Ôn tập Toàn bộ Giáo trình (Unit 1 – Unit 8)</h3>
          <p class="muted">Bấm vào từng phần để luyện tập trực tiếp theo từng Unit</p>
        </div>
        <button class="btn" onclick="resetAllProgress()">🗑️ Đặt lại tiến độ</button>
      </div>
      <div class="exam-blueprint">
        <div class="blueprint-card" onclick="setActiveTab('part1')">
          <div>
            <span class="badge badge-indigo">PART 1</span>
            <h4 style="margin:8px 0 6px;font-size:1.1rem;">Grammar &amp; Vocabulary (Unit 1 – Unit 8)</h4>
            <p class="muted">${MC_DATA.length} câu Trắc nghiệm + ${totalMatching} cặp Nối từ (Matching) từ Self-study, hiện dịch đủ câu &amp; giải thích lý do ngay sau khi chọn.</p>
          </div>
          <span class="badge badge-green">Vào ôn Part 1 →</span>
        </div>

        <div class="blueprint-card" onclick="setActiveTab('part2')">
          <div>
            <span class="badge badge-amber">PART 2</span>
            <h4 style="margin:8px 0 6px;font-size:1.1rem;">Reading: Cloze Test &amp; Read and Answer</h4>
            <p class="muted">${CLOZE_DATA.length} bài điền từ Cloze Test (đủ Unit 1–8) kèm dịch từng đoạn &amp; giải thích từng ô trống, cộng ${READ_ANSWER_DATA.length} bài Đọc hiểu U4–U6.</p>
          </div>
          <span class="badge badge-green">Vào ôn Part 2 →</span>
        </div>

        <div class="blueprint-card" onclick="setActiveTab('part3')">
          <div>
            <span class="badge badge-sky">PART 3</span>
            <h4 style="margin:8px 0 6px;font-size:1.1rem;">Translation (Unit 1 – Unit 8)</h4>
            <p class="muted">Trọn bộ ${TRANSLATION_DATA.length} câu dịch nguyên văn (40 câu Anh → Việt, 40 câu Việt → Anh) kèm gợi ý từ khóa và đáp án chuẩn.</p>
          </div>
          <span class="badge badge-green">Vào ôn Part 3 →</span>
        </div>
      </div>
    </div>
  `;
}

// ==================== RENDER VOCAB ====================
function getVocabList() {
  const list = VOCAB_DATA[state.vocabUnit] || [];
  if (!state.vocabSearch.trim()) return list;
  const q = state.vocabSearch.trim().toLowerCase();
  return list.filter((v) => v.en.toLowerCase().includes(q) || v.vi.toLowerCase().includes(q) || (v.note || '').toLowerCase().includes(q));
}

function renderVocab() {
  const fullList = VOCAB_DATA[state.vocabUnit] || [];
  const filtered = getVocabList();
  const safeIdx = fullList.length ? ((state.flashIndex % fullList.length) + fullList.length) % fullList.length : 0;
  const card = fullList[safeIdx];
  const isMastered = card && progress.masteredVocab.includes(card.id);

  return `
    <div class="card">
      <div class="toolbar">
        <div class="pill-group">
          ${ALL_UNITS.map((u) => `
            <button class="pill-btn ${state.vocabUnit === u ? 'active' : ''}" onclick="switchVocabUnit(${u})">
              Unit ${u} (${(VOCAB_DATA[u] || []).length} từ)
            </button>
          `).join('')}
        </div>
        <div class="pill-group">
          <button class="pill-btn ${state.vocabMode === 'flashcard' ? 'active' : ''}" onclick="setVocabMode('flashcard')">🃏 Flashcard 3D</button>
          <button class="pill-btn ${state.vocabMode === 'list' ? 'active' : ''}" onclick="setVocabMode('list')">📑 Danh sách &amp; Tìm kiếm</button>
        </div>
      </div>

      ${state.vocabMode === 'flashcard' && card ? `
        <div style="text-align:center;">
          <span class="badge badge-indigo">Thẻ ${safeIdx + 1} / ${fullList.length}</span>
          ${isMastered ? '<span class="badge badge-green">✓ Đã thuộc</span>' : ''}
        </div>

        <div class="flashcard-stage">
          <div class="flashcard ${state.flashFlipped ? 'flipped' : ''}" onclick="flipFlashcard()">
            <div class="flash-face flash-front">
              <span class="badge badge-sky">Tiếng Anh • Bấm để lật</span>
              <div class="flash-word">${esc(card.en)}</div>
              <p class="muted">${esc(card.note || '')}</p>
            </div>
            <div class="flash-face flash-back">
              <span class="badge" style="background:rgba(255,255,255,0.22);color:#fff;">Nghĩa tiếng Việt</span>
              <div class="flash-word">${esc(card.vi)}</div>
              <p style="opacity:0.9;">${esc(card.en)}</p>
            </div>
          </div>
        </div>

        <div class="flash-controls">
          <button class="btn" onclick="prevFlashcard()">⬅️ Trước</button>
          <button class="btn btn-soft" onclick="speakText('${esc(card.en)}')">🔊 Phát âm</button>
          <button class="btn ${isMastered ? 'btn-success' : 'btn-amber'}" onclick="toggleMasteredVocab('${card.id}')">
            ${isMastered ? '✅ Đã thuộc' : '⭐ Đánh dấu đã thuộc'}
          </button>
          <button class="btn btn-primary" onclick="nextFlashcard()">Tiếp ➡️</button>
        </div>
      ` : `
        <div class="toolbar">
          <input class="search-input" type="text" placeholder="🔍 Tìm từ tiếng Anh hoặc nghĩa Việt..." value="${esc(state.vocabSearch)}" oninput="onVocabSearch(this.value)" />
          <span class="muted">Hiển thị ${filtered.length} từ vựng</span>
        </div>
        <div class="vocab-grid">
          ${filtered.map((item) => {
            const done = progress.masteredVocab.includes(item.id);
            return `
              <div class="vocab-item ${done ? 'mastered' : ''}">
                <div style="display:flex;justify-content:space-between;align-items:start;gap:8px;">
                  <strong style="font-size:1.02rem;">${esc(item.en)}</strong>
                  <div style="display:flex;gap:4px;">
                    <button class="btn" style="padding:4px 8px;font-size:0.78rem;" onclick="speakText('${esc(item.en)}')">🔊</button>
                    <button class="btn ${done ? 'btn-success' : ''}" style="padding:4px 8px;font-size:0.78rem;" onclick="toggleMasteredVocab('${item.id}')">${done ? '✓' : '☆'}</button>
                  </div>
                </div>
                <div style="color:var(--primary);font-weight:700;">${esc(item.vi)}</div>
                <div class="muted" style="font-size:0.82rem;">${esc(item.note)}</div>
              </div>
            `;
          }).join('')}
        </div>
      `}
    </div>
  `;
}

// ==================== RENDER PART 1: GRAM & VOCAB ====================
function getFilteredMC() {
  let list = state.part1Unit === 'all' ? [...MC_DATA] : MC_DATA.filter((q) => q.unit === state.part1Unit);
  if (state.mcOnlyRevision) {
    list = list.filter((q) => Boolean(q.inRevision));
  }
  if (state.mcOrder) {
    const map = new Map(list.map((q) => [q.id, q]));
    list = state.mcOrder.map((id) => map.get(id)).filter(Boolean);
  }
  return list;
}

function initMatchShuffled(unit) {
  if (!state.matchShuffledDefs[unit]) {
    const pairs = MATCHING_DATA[unit].pairs;
    state.matchShuffledDefs[unit] = shuffleArray(pairs.map((p) => ({ id: p.id, def: p.def, defVi: p.defVi })));
  }
}

function renderPart1() {
  const letters = ['A', 'B', 'C', 'D'];
  let content = `
    <div class="card">
      <div class="toolbar">
        <div class="pill-group">
          <button class="pill-btn ${state.part1Mode === 'mc' ? 'active' : ''}" onclick="setPart1Mode('mc')">📝 Trắc nghiệm (Multiple Choice)</button>
          <button class="pill-btn ${state.part1Mode === 'matching' ? 'active' : ''}" onclick="setPart1Mode('matching')">🔗 Nối từ (Matching)</button>
        </div>
        ${state.part1Mode === 'mc' ? `
          <div class="pill-group">
            <button class="pill-btn ${state.part1Unit === 'all' ? 'active' : ''}" onclick="setPart1Unit('all')">Tất cả (${MC_DATA.length})</button>
            ${ALL_UNITS.map((u) => {
              const cnt = MC_DATA.filter((q) => q.unit === u).length;
              return `<button class="pill-btn ${state.part1Unit === u ? 'active' : ''}" onclick="setPart1Unit(${u})">Unit ${u} (${cnt})</button>`;
            }).join('')}
            <button class="pill-btn rev-pill ${state.mcOnlyRevision ? 'active' : ''}" onclick="toggleMcRevision()">⭐ Chỉ câu cuối sách (${MC_DATA.filter((q) => q.inRevision).length})</button>
            <button class="btn btn-soft" onclick="shuffleMC()">🔀 Trộn câu</button>
            <button class="btn" onclick="resetMC()">🔄 Làm lại</button>
          </div>
        ` : `
          <div class="pill-group">
            ${ALL_UNITS.map((u) => {
              const revCnt = MATCHING_DATA[u].pairs.filter((p) => p.inRevision).length;
              return `<button class="pill-btn ${state.matchUnit === u ? 'active' : ''}" onclick="setMatchUnit(${u})">Matching Unit ${u}${revCnt ? ` • ⭐${revCnt}` : ''}</button>`;
            }).join('')}
          </div>
        `}
      </div>
    </div>
  `;

  if (state.part1Mode === 'mc') {
    const questions = getFilteredMC();
    content += questions.map((item, idx) => {
      const chosen = progress.mcAttempts[item.id];
      const hasAnswered = chosen !== undefined;
      const showVi = state.mcLocalShowVi[item.id] !== undefined ? state.mcLocalShowVi[item.id] : progress.showTranslation;
      const statusHtml = hasAnswered
        ? (chosen === item.answer
            ? `✅ <strong>Chính xác!</strong> Đáp án đúng là <strong>${letters[item.answer]}. ${esc(item.options[item.answer])}</strong>`
            : `❌ <strong>Chưa đúng.</strong> Bạn chọn <strong>${letters[chosen]}. ${esc(item.options[chosen])}</strong> — Đáp án đúng là <strong>${letters[item.answer]}. ${esc(item.options[item.answer])}</strong>.`)
        : '';
      return `
        <div class="question-card ${item.inRevision ? 'is-revision' : ''}" id="qcard-${item.id}">
          <div class="question-meta">
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
              <span class="badge badge-indigo">Câu ${idx + 1}</span>
              <span class="badge badge-sky">Unit ${item.unit}</span>
              ${item.inRevision ? `<span class="badge badge-rev">⭐ Cuối sách • ${esc(item.revisionRef)}</span>` : ''}
              <span class="muted" style="font-size:0.82rem;">${esc(item.source)}</span>
            </div>
            <button class="btn" style="padding:5px 10px;font-size:0.8rem;" onclick="toggleQuestionVi('${item.id}')">
              ${showVi ? '🙈 Ẩn dịch' : '🌐 Hiện dịch'}
            </button>
          </div>
          <div class="question-text">${esc(item.q)}</div>
          ${showVi && !hasAnswered ? `<div class="translation-box">🇻🇳 <strong>Dịch gợi ý:</strong> ${esc(item.vi)}</div>` : ''}
          <div class="options-grid">
            ${item.options.map((opt, oi) => {
              let cls = 'option-btn';
              if (hasAnswered) {
                if (oi === item.answer) cls += ' correct';
                else if (oi === chosen) cls += ' wrong';
              }
              return `
                <button class="${cls}" onclick="answerMC('${item.id}', ${oi})">
                  <span class="option-letter">${letters[oi]}</span>
                  <span>${esc(opt)}</span>
                </button>
              `;
            }).join('')}
          </div>
          ${hasAnswered ? renderFeedbackBlock({
            isCorrect: chosen === item.answer,
            statusHtml,
            viFull: item.viFull || item.vi,
            explain: item.explain
          }) : ''}
        </div>
      `;
    }).join('');
  } else {
    const u = state.matchUnit;
    initMatchShuffled(u);
    const data = MATCHING_DATA[u];
    const matchedSet = new Set(state.matchMatchedIds[u] || []);
    const defs = state.matchShuffledDefs[u];
    const showMatchVi = state.matchShowVi[u] !== undefined ? state.matchShowVi[u] : progress.showTranslation;
    const fb = state.matchLastFeedback && state.matchLastFeedback.unit === u ? state.matchLastFeedback : null;

    content += `
      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="section-title">${esc(data.title)}</h3>
            <p class="muted">Chọn 1 thuật ngữ bên trái, sau đó chọn định nghĩa tương ứng bên phải (${matchedSet.size}/${data.pairs.length} cặp đúng).</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn" onclick="toggleMatchVi(${u})">${showMatchVi ? '🙈 Ẩn dịch' : '🌐 Hiện dịch'}</button>
            <button class="btn" onclick="resetMatching(${u})">🔄 Chơi lại bảng này</button>
          </div>
        </div>

        ${fb ? `<div style="margin-bottom:14px;">${renderFeedbackBlock({
          isCorrect: fb.correct,
          statusHtml: fb.correct
            ? `✅ <strong>Khớp chính xác!</strong> ${esc(fb.term)} ↔ ${esc(fb.def)}`
            : `❌ <strong>Chưa khớp!</strong> Định nghĩa đúng của <strong>${esc(fb.term)}</strong> là: "${esc(fb.def)}"`,
          viFull: `${fb.term} (${fb.termVi}): ${fb.defVi}`,
          explain: fb.explain
        })}</div>` : ''}

        <div class="matching-layout">
          <div class="match-col">
            ${data.pairs.map((p, i) => {
              const isMatched = matchedSet.has(p.id);
              const isActive = state.matchSelectedTerm === p.id;
              return `
                <button class="match-card ${p.inRevision ? 'is-revision' : ''} ${isMatched ? 'matched' : ''} ${isActive ? 'active' : ''}" ${isMatched ? 'disabled' : ''} onclick="selectMatchTerm('${p.id}')">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                    <strong>${i + 1}. ${esc(p.term)}</strong>
                    ${p.inRevision ? `<span class="badge badge-rev">⭐ ${esc(p.revisionRef)}</span>` : ''}
                  </div>
                  ${showMatchVi ? `<div class="muted" style="font-size:0.83rem;margin-top:2px;">🇻🇳 ${esc(p.termVi)}</div>` : ''}
                </button>
              `;
            }).join('')}
          </div>
          <div class="match-col">
            ${defs.map((d) => {
              const isMatched = matchedSet.has(d.id);
              return `
                <button id="mdef-${d.id}" class="match-card ${isMatched ? 'matched' : ''}" ${isMatched ? 'disabled' : ''} onclick="selectMatchDef('${d.id}')">
                  <div>${esc(d.def)}</div>
                  ${showMatchVi ? `<div class="muted" style="font-size:0.83rem;margin-top:3px;">🇻🇳 ${esc(d.defVi)}</div>` : ''}
                </button>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;
  }

  return content;
}

// ==================== RENDER PART 2: READING ====================
function renderClozeParagraph(para, cloze) {
  const inputs = state.clozeUserInputs[cloze.id] || {};
  const checked = Boolean(state.clozeChecked[cloze.id]);
  const optionsHtml = cloze.wordBank.map((w) => `<option value="${esc(w)}">${esc(w)}</option>`).join('');

  return esc(para.en).replace(/\[(\d+)\]/g, (_, numStr) => {
    const num = Number(numStr);
    const val = inputs[num] || '';
    const rightAns = cloze.answers[num];
    let cls = 'cloze-select';
    if (checked) {
      cls += val.toLowerCase() === rightAns.toLowerCase() ? ' correct' : ' wrong';
    }
    const opts = [`<option value="">-- (${num}) --</option>`]
      .concat(cloze.wordBank.map((w) => `<option value="${esc(w)}" ${val === w ? 'selected' : ''}>${esc(w)}</option>`))
      .join('');
    return `<select class="${cls}" data-cloze="${cloze.id}" data-num="${num}" onchange="onClozeSelect('${cloze.id}', ${num}, this.value)" onclick="onClozeBlankClick('${cloze.id}', ${num})">${opts}</select>`;
  });
}

function renderClozeExplanations(cloze, inputs) {
  if (!cloze.explanations) return '';
  const items = [];
  for (let i = 1; i <= 10; i++) {
    const userVal = (inputs[i] || '').trim();
    const rightAns = cloze.answers[i];
    const isCorrect = userVal.toLowerCase() === rightAns.toLowerCase();
    const ex = cloze.explanations[i] || {};
    items.push(`
      <div class="cloze-explain-item ${isCorrect ? 'is-correct' : 'is-wrong'}">
        <div class="cloze-explain-head">
          <span>${isCorrect ? '✅' : '❌'} Ô (${i}): Đáp án đúng là <strong>${esc(rightAns)}</strong></span>
          ${!isCorrect ? `<span class="muted" style="font-weight:500;">(Bạn chọn: ${userVal ? esc(userVal) : 'chưa điền'})</span>` : ''}
        </div>
        ${ex.viFull ? `<div class="feedback-vi">🇻🇳 <strong>Dịch đủ câu:</strong> ${esc(ex.viFull)}</div>` : ''}
        ${ex.explain ? `<div class="feedback-explain">💡 <strong>Giải thích:</strong> ${esc(ex.explain)}</div>` : ''}
      </div>
    `);
  }
  return `
    <div class="cloze-explain-list">
      <h4 style="margin:6px 0 2px;">📚 Dịch đủ câu &amp; Giải thích chi tiết từng ô trống (1–10)</h4>
      ${items.join('')}
    </div>
  `;
}

function renderClozeCardBody(cloze) {
  const inputs = state.clozeUserInputs[cloze.id] || {};
  const usedWords = new Set(Object.values(inputs).filter(Boolean));
  const checked = Boolean(state.clozeChecked[cloze.id]);
  const showVi = checked || (state.clozeShowVi[cloze.id] !== undefined ? state.clozeShowVi[cloze.id] : progress.showTranslation);
  let score = 0;
  if (checked) {
    for (let i = 1; i <= 10; i++) {
      if ((inputs[i] || '').toLowerCase() === cloze.answers[i].toLowerCase()) score++;
    }
  }

  return `
    <div class="card-header">
      <div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
          <span class="badge badge-amber">${esc(cloze.badge)}</span>
          ${cloze.inRevision ? `<span class="badge badge-rev">⭐ Ôn cuối sách • ${esc(cloze.revisionRef)}</span>` : ''}
        </div>
        <h3 class="section-title" style="margin-top:6px;">${esc(cloze.title)}</h3>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button class="btn" onclick="toggleClozeVi('${cloze.id}')">${showVi ? '🙈 Ẩn dịch' : '🌐 Hiện dịch TV'}</button>
        <button class="btn btn-soft" onclick="fillClozeAnswers('${cloze.id}')">👀 Hiện đáp án</button>
        <button class="btn" onclick="resetCloze('${cloze.id}')">🔄 Làm lại</button>
        <button class="btn btn-primary" onclick="checkCloze('${cloze.id}')">✅ Chấm điểm</button>
      </div>
    </div>

    ${cloze.note ? `<div class="translation-box" style="margin-bottom:14px;">ℹ️ ${esc(cloze.note)}</div>` : ''}

    <div class="word-bank">
      <strong style="width:100%;font-size:0.86rem;color:var(--primary);">📦 Kho từ gợi ý (bấm chọn 1 từ rồi bấm vào ô trống hoặc chọn trực tiếp trong danh sách thả xuống):</strong>
      ${cloze.wordBank.map((w) => `
        <button class="bank-chip ${state.clozeActiveBankWord === w ? 'selected' : ''} ${usedWords.has(w) ? 'used' : ''}" onclick="pickBankWord('${esc(w)}')">${esc(w)}</button>
      `).join('')}
    </div>

    ${checked ? `
      <div class="explain-box" style="margin-bottom:14px;">
        🎯 <strong>Kết quả: ${score}/10 câu đúng!</strong>
        ${score < 10 ? ' Các ô màu đỏ là chỗ điền chưa khớp — xem phần dịch đủ câu và giải thích chi tiết từng ô ngay bên dưới.' : ' Xuất sắc, bạn đã hoàn thành chính xác 100%!'}
      </div>
    ` : ''}

    ${cloze.paragraphs.map((p) => `
      <div class="cloze-paragraph">
        <div>${renderClozeParagraph(p, cloze)}</div>
        ${showVi ? `<div class="translation-box" style="margin-top:10px;margin-bottom:0;line-height:1.6;">🇻🇳 <strong>Dịch đoạn:</strong> ${esc(p.vi)}</div>` : ''}
      </div>
    `).join('')}

    ${checked ? renderClozeExplanations(cloze, inputs) : ''}
  `;
}

function renderPart2() {
  let html = `
    <div class="card">
      <div class="toolbar">
        <div class="pill-group">
          <button class="pill-btn ${state.part2Mode === 'cloze' ? 'active' : ''}" onclick="setPart2Mode('cloze')">🧩 Cloze Test (Unit 1–8 • ${CLOZE_DATA.length} bài)</button>
          <button class="pill-btn ${state.part2Mode === 'read' ? 'active' : ''}" onclick="setPart2Mode('read')">📄 Read and Answer (U4–U6 • ${READ_ANSWER_DATA.length} bài)</button>
        </div>
      </div>
    </div>
  `;

  if (state.part2Mode === 'cloze') {
    const cloze = CLOZE_DATA.find((c) => c.id === state.clozeId) || CLOZE_DATA[0];
    html += `
      <div class="card">
        <div class="pill-group" style="margin-bottom:14px;">
          ${CLOZE_DATA.map((c) => `
            <button class="pill-btn ${c.inRevision ? 'rev-pill' : ''} ${c.id === cloze.id ? 'active' : ''}" onclick="selectCloze('${c.id}')">
              ${c.inRevision ? '⭐ ' : ''}Unit ${c.unit}: ${esc(c.title)}
            </button>
          `).join('')}
        </div>
        ${renderClozeCardBody(cloze)}
      </div>
    `;
  } else {
    const article = READ_ANSWER_DATA.find((r) => r.id === state.readId) || READ_ANSWER_DATA[0];
    const showVi = state.readShowVi[article.id] !== undefined ? state.readShowVi[article.id] : progress.showTranslation;

    html += `
      <div class="card">
        <div class="pill-group" style="margin-bottom:14px;">
          ${READ_ANSWER_DATA.map((r) => `
            <button class="pill-btn ${r.id === article.id ? 'active' : ''}" onclick="selectReadArticle('${r.id}')">
              Unit ${r.unit}: ${esc(r.title)}
            </button>
          `).join('')}
        </div>

        <div class="card-header">
          <div>
            <span class="badge badge-sky">${esc(article.topic)}</span>
            <h3 class="section-title" style="margin-top:6px;">${esc(article.title)}</h3>
            <p class="muted" style="font-size:0.86rem;">${esc(article.note)}</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn" onclick="toggleReadVi('${article.id}')">${showVi ? '🙈 Ẩn dịch bài đọc' : '🌐 Hiện dịch bài đọc'}</button>
            <button class="btn btn-soft" onclick="speakText('${esc(article.paragraphs.map((p) => p.en).join(' '))}')">🔊 Nghe bài đọc</button>
            <button class="btn" onclick="resetReadArticle('${article.id}')">🔄 Làm lại</button>
          </div>
        </div>

        <div class="passage-box">
          ${article.paragraphs.map((p) => `
            <div class="passage-para">
              <p>${esc(p.en)}</p>
              ${showVi ? `<div class="translation-box">🇻🇳 ${esc(p.vi)}</div>` : ''}
            </div>
          `).join('')}
        </div>

        <h4 style="margin-bottom:12px;">✍️ Câu hỏi Đọc hiểu (Read &amp; Answer)</h4>
        ${article.questions.map((q, idx) => {
          const userVal = state.readUserAnswers[q.id] || '';
          const revealed = Boolean(state.readReveal[q.id]);
          const qShowVi = state.readQShowVi[q.id] !== undefined ? state.readQShowVi[q.id] : progress.showTranslation;
          return `
            <div class="question-card">
              <div class="question-meta">
                <span class="badge badge-indigo">Question ${idx + 1}</span>
                <div style="display:flex;gap:6px;flex-wrap:wrap;">
                  <button class="btn" style="padding:5px 11px;font-size:0.82rem;" onclick="toggleReadQVi('${q.id}')">
                    ${qShowVi ? '🙈 Ẩn dịch' : '🌐 Hiện dịch'}
                  </button>
                  <button class="btn btn-soft" style="padding:5px 11px;font-size:0.82rem;" onclick="toggleReadReveal('${q.id}')">
                    ${revealed ? '🙈 Ẩn đáp án' : '👀 Xem đáp án mẫu'}
                  </button>
                </div>
              </div>
              <div class="question-text">${esc(q.q)}</div>
              ${qShowVi ? `<div class="translation-box">🇻🇳 <strong>Dịch câu hỏi:</strong> ${esc(q.qVi)}</div>` : ''}
              <textarea class="answer-textarea" placeholder="Nhập câu trả lời bằng tiếng Anh của bạn tại đây để tự luyện viết..." oninput="onReadInput('${q.id}', this.value)">${esc(userVal)}</textarea>
              ${revealed ? `
                <div class="answer-reveal">
                  <div><strong>✅ Đáp án gợi ý (EN):</strong> ${esc(q.answerEn)}</div>
                  <div style="margin-top:6px;"><strong>🇻🇳 Nghĩa tiếng Việt:</strong> ${esc(q.answerVi)}</div>
                  <div style="margin-top:6px;font-size:0.84rem;"><strong>🔑 Từ khóa cần có:</strong> ${q.keywords.map((k) => `<span class="hint-tag">${esc(k)}</span>`).join(' ')}</div>
                </div>
              ` : ''}
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  return html;
}

// ==================== RENDER PART 3: TRANSLATION ====================
function getFilteredTrans() {
  return TRANSLATION_DATA.filter((item) => {
    const matchUnit = state.transUnit === 'all' || item.unit === state.transUnit;
    const matchDir = state.transDir === 'all' || item.dir === state.transDir;
    const matchRev = !state.transOnlyRevision || Boolean(item.inRevision);
    return matchUnit && matchDir && matchRev;
  });
}

function renderPart3() {
  const list = getFilteredTrans();
  return `
    <div class="card">
      <div class="toolbar">
        <div class="pill-group">
          <button class="pill-btn ${state.transUnit === 'all' ? 'active' : ''}" onclick="setTransUnit('all')">Tất cả (${TRANSLATION_DATA.length} câu)</button>
          ${ALL_UNITS.map((u) => {
            const cnt = TRANSLATION_DATA.filter((t) => t.unit === u).length;
            return `<button class="pill-btn ${state.transUnit === u ? 'active' : ''}" onclick="setTransUnit(${u})">Unit ${u} (${cnt})</button>`;
          }).join('')}
          <button class="pill-btn rev-pill ${state.transOnlyRevision ? 'active' : ''}" onclick="toggleTransRevision()">⭐ Chỉ câu cuối sách (${TRANSLATION_DATA.filter((t) => t.inRevision).length})</button>
        </div>
        <div class="pill-group">
          <button class="pill-btn ${state.transDir === 'all' ? 'active' : ''}" onclick="setTransDir('all')">Cả 2 chiều</button>
          <button class="pill-btn ${state.transDir === 'en-vi' ? 'active' : ''}" onclick="setTransDir('en-vi')">🇬🇧 Anh → Việt</button>
          <button class="pill-btn ${state.transDir === 'vi-en' ? 'active' : ''}" onclick="setTransDir('vi-en')">🇻🇳 Việt → Anh</button>
          <button class="btn" onclick="resetFilteredTrans()">🔄 Làm lại</button>
        </div>
      </div>
    </div>

    ${list.map((item, idx) => {
      const userVal = state.transUserInputs[item.id] || '';
      const showHint = Boolean(state.transShowHint[item.id]);
      const showAns = Boolean(state.transShowAnswer[item.id]);
      const isMastered = progress.masteredTrans.includes(item.id);

      return `
        <div class="question-card ${item.inRevision ? 'is-revision' : ''}">
          <div class="question-meta">
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
              <span class="badge badge-indigo">Câu ${idx + 1}</span>
              <span class="badge ${item.dir === 'en-vi' ? 'badge-sky' : 'badge-amber'}">${item.dir === 'en-vi' ? 'Anh → Việt' : 'Việt → Anh'}</span>
              ${item.inRevision ? `<span class="badge badge-rev">⭐ Cuối sách • ${esc(item.revisionRef)}</span>` : ''}
              <span class="muted" style="font-size:0.84rem;">${esc(item.source)}</span>
            </div>
            <button class="btn ${isMastered ? 'btn-success' : ''}" style="padding:5px 10px;font-size:0.8rem;" onclick="toggleMasteredTrans('${item.id}')">
              ${isMastered ? '✅ Đã thuộc' : '☆ Đánh dấu thuộc'}
            </button>
          </div>

          <div class="question-text" style="line-height:1.65;">${esc(item.prompt)}</div>

          <textarea class="answer-textarea" placeholder="Gõ bản dịch của bạn vào đây để luyện tập..." oninput="onTransInput('${item.id}', this.value)">${esc(userVal)}</textarea>

          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
            <button class="btn btn-amber" onclick="toggleTransHint('${item.id}')">${showHint ? '🙈 Ẩn gợi ý' : '💡 Gợi ý từ vựng'}</button>
            <button class="btn btn-primary" onclick="toggleTransAns('${item.id}')">${showAns ? '🙈 Ẩn đáp án' : '👀 Xem đáp án chuẩn'}</button>
            ${item.dir === 'en-vi' ? `<button class="btn" onclick="speakText('${esc(item.prompt)}')">🔊 Đọc câu gốc</button>` : `<button class="btn" onclick="speakText('${esc(item.answer)}')">🔊 Đọc đáp án EN</button>`}
          </div>

          ${showHint ? `
            <div class="hint-box">
              <strong style="width:100%;">💡 Từ khóa gợi ý:</strong>
              ${item.hints.map((h) => `<span class="hint-tag">${esc(h)}</span>`).join('')}
            </div>
          ` : ''}

          ${showAns ? `
            <div class="answer-reveal">
              <strong>✅ Bản dịch tham khảo chuẩn:</strong><br/>
              ${esc(item.answer)}
            </div>
          ` : ''}
        </div>
      `;
    }).join('')}
  `;
}

// ==================== RENDER END-OF-COURSE REVISION TAB ====================
function initRevMatchShuffled(key) {
  if (!state.revMatchShuffledDefs[key]) {
    const pairs = REVISION_MATCHING_DATA[key].pairs;
    state.revMatchShuffledDefs[key] = shuffleArray(pairs.map((p) => ({ id: p.id, def: p.def, defVi: p.defVi })));
  }
}

function renderRevision() {
  const revClozeList = CLOZE_DATA
    .filter((c) => c.inRevision)
    .sort((a, b) => (a.revisionOrder || 99) - (b.revisionOrder || 99));

  let html = `
    <div class="card">
      <div class="card-header" style="margin-bottom:12px;">
        <div>
          <span class="badge badge-rev">⭐ END-OF-COURSE REVISION (TRANG 59–63)</span>
          <h3 class="section-title" style="margin-top:6px;">Tổng hợp Bài Đục Lỗ &amp; Bài Nối Cuối Sách</h3>
          <p class="muted">Luyện tập đúng thứ tự 4 bài Đục lỗ và 3 bảng Nối từ trộn cuối sách, có dịch đủ câu và giải thích chi tiết.</p>
        </div>
      </div>
      <div class="pill-group">
        <button class="pill-btn ${state.revMode === 'cloze' ? 'active' : ''}" onclick="setRevMode('cloze')">🧩 Bài đục lỗ cuối sách (4 bài)</button>
        <button class="pill-btn ${state.revMode === 'matching' ? 'active' : ''}" onclick="setRevMode('matching')">🔗 Bài nối cuối sách (3 bảng • 30 cặp)</button>
      </div>
    </div>
  `;

  if (state.revMode === 'cloze') {
    const cloze = revClozeList.find((c) => c.id === state.revClozeId) || revClozeList[0];
    html += `
      <div class="card">
        <div class="pill-group" style="margin-bottom:14px;">
          ${revClozeList.map((c) => `
            <button class="pill-btn rev-pill ${c.id === cloze.id ? 'active' : ''}" onclick="selectRevCloze('${c.id}')">
              ⭐ Passage ${c.revisionOrder}: ${esc(c.title)} (U${c.unit})
            </button>
          `).join('')}
        </div>
        ${renderClozeCardBody(cloze)}
      </div>
    `;
  } else {
    const key = state.revMatchKey;
    initRevMatchShuffled(key);
    const data = REVISION_MATCHING_DATA[key];
    const matchedSet = new Set(state.revMatchMatchedIds[key] || []);
    const defs = state.revMatchShuffledDefs[key];
    const showMatchVi = state.revMatchShowVi[key] !== undefined ? state.revMatchShowVi[key] : progress.showTranslation;
    const fb = state.revMatchLastFeedback && state.revMatchLastFeedback.key === key ? state.revMatchLastFeedback : null;

    const revTabs = [
      { key: 'rev1', label: '⭐ Matching 1 (Tr. 61–62)' },
      { key: 'rev2', label: '⭐ Matching 2 (Tr. 62)' },
      { key: 'rev3', label: '⭐ Matching 3 (Tr. 63)' }
    ];

    html += `
      <div class="card">
        <div class="pill-group" style="margin-bottom:14px;">
          ${revTabs.map((t) => `
            <button class="pill-btn rev-pill ${key === t.key ? 'active' : ''}" onclick="setRevMatchKey('${t.key}')">${t.label}</button>
          `).join('')}
        </div>

        <div class="card-header">
          <div>
            <h3 class="section-title">${esc(data.title)}</h3>
            <p class="muted">Chọn 1 thuật ngữ bên trái, sau đó chọn định nghĩa tương ứng bên phải (${matchedSet.size}/${data.pairs.length} cặp đúng).</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn" onclick="toggleRevMatchVi('${key}')">${showMatchVi ? '🙈 Ẩn dịch' : '🌐 Hiện dịch'}</button>
            <button class="btn" onclick="resetRevMatching('${key}')">🔄 Chơi lại bảng này</button>
          </div>
        </div>

        ${data.note ? `<div class="translation-box" style="margin-bottom:14px;">ℹ️ ${esc(data.note)}</div>` : ''}

        ${fb ? `<div style="margin-bottom:14px;">${renderFeedbackBlock({
          isCorrect: fb.correct,
          statusHtml: fb.correct
            ? `✅ <strong>Khớp chính xác!</strong> ${esc(fb.term)} ↔ ${esc(fb.def)}`
            : `❌ <strong>Chưa khớp!</strong> Định nghĩa đúng của <strong>${esc(fb.term)}</strong> là: "${esc(fb.def)}"`,
          viFull: `${fb.term} (${fb.termVi}): ${fb.defVi}`,
          explain: fb.explain
        })}</div>` : ''}

        <div class="matching-layout">
          <div class="match-col">
            ${data.pairs.map((p, i) => {
              const isMatched = matchedSet.has(p.id);
              const isActive = state.revMatchSelectedTerm === p.id;
              return `
                <button class="match-card is-revision ${isMatched ? 'matched' : ''} ${isActive ? 'active' : ''}" ${isMatched ? 'disabled' : ''} onclick="selectRevMatchTerm('${p.id}')">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                    <strong>${i + 1}. ${esc(p.term)}</strong>
                    <span class="badge badge-sky">Unit ${p.unit}</span>
                  </div>
                  ${showMatchVi ? `<div class="muted" style="font-size:0.83rem;margin-top:2px;">🇻🇳 ${esc(p.termVi)}</div>` : ''}
                </button>
              `;
            }).join('')}
          </div>
          <div class="match-col">
            ${defs.map((d) => {
              const isMatched = matchedSet.has(d.id);
              return `
                <button id="rmdef-${d.id}" class="match-card ${isMatched ? 'matched' : ''}" ${isMatched ? 'disabled' : ''} onclick="selectRevMatchDef('${d.id}')">
                  <div>${esc(d.def)}</div>
                  ${showMatchVi ? `<div class="muted" style="font-size:0.83rem;margin-top:3px;">🇻🇳 ${esc(d.defVi)}</div>` : ''}
                </button>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;
  }

  return html;
}

// ==================== RENDER MOCK EXAM ====================
function getScopeUnits(scope) {
  if (scope === '1-3') return [1, 2, 3];
  if (scope === '4-6') return [4, 5, 6];
  if (scope === '7-8') return [7, 8];
  return ALL_UNITS;
}

function startMockExam() {
  if (state.mockTimerId) clearInterval(state.mockTimerId);
  const units = getScopeUnits(state.mockScope);
  const unitSet = new Set(units);
  const mcPool = MC_DATA.filter((q) => unitSet.has(q.unit));
  const clozePool = CLOZE_DATA.filter((c) => unitSet.has(c.unit));
  const readPool = READ_ANSWER_DATA.filter((r) => unitSet.has(r.unit));
  const transPool = TRANSLATION_DATA.filter((t) => unitSet.has(t.unit));

  const mcSample = shuffleArray(mcPool.length ? mcPool : MC_DATA).slice(0, 15);
  const clozeSample = shuffleArray(clozePool.length ? clozePool : CLOZE_DATA)[0];
  const readSample = shuffleArray(readPool.length ? readPool : READ_ANSWER_DATA)[0];
  const transSample = shuffleArray(transPool.length ? transPool : TRANSLATION_DATA).slice(0, 4);

  state.mock = {
    scope: state.mockScope,
    mc: mcSample,
    mcAnswers: {},
    showVi: {},
    cloze: clozeSample,
    clozeAnswers: {},
    read: readSample,
    readInputs: {},
    trans: transSample,
    transInputs: {},
    submitted: false,
    secondsLeft: 45 * 60
  };

  state.mockTimerId = setInterval(() => {
    if (!state.mock || state.mock.submitted) return;
    state.mock.secondsLeft = Math.max(0, state.mock.secondsLeft - 1);
    const tEl = document.getElementById('mockTimer');
    if (tEl) tEl.textContent = formatTime(state.mock.secondsLeft);
    if (state.mock.secondsLeft === 0) submitMockExam();
  }, 1000);

  render();
}

function formatTime(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, '0');
  const s = String(sec % 60).padStart(2, '0');
  return `${m}:${s}`;
}

function submitMockExam() {
  if (!state.mock) return;
  state.mock.submitted = true;
  if (state.mockTimerId) {
    clearInterval(state.mockTimerId);
    state.mockTimerId = null;
  }
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderMock() {
  if (!state.mock) {
    const scopeOptions = [
      { id: 'all', label: '🌐 Cả quyển (Unit 1–8)' },
      { id: '1-3', label: '📘 Học kỳ đầu (Unit 1–3)' },
      { id: '4-6', label: '📗 Giữa kỳ (Unit 4–6)' },
      { id: '7-8', label: '📙 Cuối kỳ (Unit 7–8)' }
    ];
    return `
      <div class="card" style="text-align:center;padding:38px 20px;">
        <div style="font-size:3rem;margin-bottom:10px;">⏱️</div>
        <h2 class="section-title">Đề Thi Thử Tổng Hợp (Unit 1 – Unit 8)</h2>
        <p class="muted" style="max-width:620px;margin:10px auto 18px;">
          Chọn phạm vi ôn tập rồi hệ thống sẽ rút ngẫu nhiên một đề thi mô phỏng cấu trúc chuẩn (45 phút):<br/>
          • <strong>Part 1:</strong> 15 câu Trắc nghiệm<br/>
          • <strong>Part 2:</strong> 1 bài Cloze Test + 1 bài Read &amp; Answer<br/>
          • <strong>Part 3:</strong> 4 câu Dịch (Anh ↔ Việt)
        </p>
        <div class="pill-group" style="justify-content:center;margin-bottom:22px;">
          ${scopeOptions.map((s) => `
            <button class="pill-btn ${state.mockScope === s.id ? 'active' : ''}" onclick="setMockScope('${s.id}')">${s.label}</button>
          `).join('')}
        </div>
        <button class="btn btn-primary" style="padding:12px 24px;font-size:1rem;" onclick="startMockExam()">🚀 Bắt đầu làm bài thi thử</button>
      </div>
    `;
  }

  const m = state.mock;
  const letters = ['A', 'B', 'C', 'D'];
  let mcScore = 0;
  let clozeScore = 0;
  if (m.submitted) {
    m.mc.forEach((q) => { if (m.mcAnswers[q.id] === q.answer) mcScore++; });
    for (let i = 1; i <= 10; i++) {
      if ((m.clozeAnswers[i] || '').toLowerCase() === m.cloze.answers[i].toLowerCase()) clozeScore++;
    }
  }

  return `
    <div class="exam-bar">
      <div>
        <strong>⏱️ Thời gian còn lại:</strong>
        <span id="mockTimer" class="timer-text">${formatTime(m.secondsLeft)}</span>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button class="btn" onclick="startMockExam()">🔄 Tạo đề mới</button>
        ${!m.submitted ? `<button class="btn btn-success" onclick="submitMockExam()">📩 Nộp bài &amp; Chấm điểm</button>` : ''}
      </div>
    </div>

    ${m.submitted ? `
      <div class="card" style="border-color:var(--success);background:var(--success-soft);color:var(--success-text);">
        <h3 style="margin-bottom:6px;">🎉 Kết quả phần tự chấm (Trắc nghiệm &amp; Cloze Test):</h3>
        <p><strong>Part 1 (Trắc nghiệm):</strong> ${mcScore}/${m.mc.length} câu đúng • <strong>Part 2 (Cloze Test):</strong> ${clozeScore}/10 chỗ trống đúng.</p>
        <p style="margin-top:4px;font-size:0.9rem;">Phần Read &amp; Answer và Translation bên dưới đã mở sẵn đáp án chuẩn để bạn tự đối chiếu!</p>
      </div>
    ` : ''}

    <div class="card"><h3 class="section-title">PART 1: GRAMMAR &amp; VOCABULARY (15 câu)</h3></div>
    ${m.mc.map((q, idx) => {
      const qShowVi = m.submitted || (m.showVi && m.showVi[q.id] !== undefined ? m.showVi[q.id] : progress.showTranslation);
      return `
      <div class="question-card ${q.inRevision ? 'is-revision' : ''}">
        <div class="question-meta">
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <span class="badge badge-indigo">Câu ${idx + 1} (Unit ${q.unit})</span>
            ${q.inRevision ? `<span class="badge badge-rev">⭐ Cuối sách • ${esc(q.revisionRef)}</span>` : ''}
          </div>
          ${!m.submitted ? `
            <button class="btn" style="padding:5px 10px;font-size:0.8rem;" onclick="toggleMockVi('${q.id}')">
              ${qShowVi ? '🙈 Ẩn dịch' : '🌐 Hiện dịch'}
            </button>
          ` : ''}
        </div>
        <div class="question-text">${esc(q.q)}</div>
        ${!m.submitted && qShowVi ? `<div class="translation-box">🇻🇳 ${esc(q.vi)}</div>` : ''}
        <div class="options-grid">
          ${q.options.map((opt, oi) => {
            let cls = 'option-btn';
            if (m.submitted) {
              if (oi === q.answer) cls += ' correct';
              else if (oi === m.mcAnswers[q.id]) cls += ' wrong';
            } else if (m.mcAnswers[q.id] === oi) {
              cls += ' selected';
            }
            return `
              <button class="${cls}" ${m.submitted ? 'disabled' : ''} onclick="pickMockMC('${q.id}', ${oi})">
                <span class="option-letter">${letters[oi]}</span>
                <span>${esc(opt)}</span>
              </button>
            `;
          }).join('')}
        </div>
        ${m.submitted ? renderFeedbackBlock({
          isCorrect: m.mcAnswers[q.id] === q.answer,
          statusHtml: m.mcAnswers[q.id] === q.answer
            ? `✅ <strong>Chính xác!</strong> Đáp án đúng là <strong>${letters[q.answer]}. ${esc(q.options[q.answer])}</strong>`
            : `❌ <strong>${m.mcAnswers[q.id] === undefined ? 'Chưa chọn.' : 'Chưa đúng.'}</strong> Đáp án đúng là <strong>${letters[q.answer]}. ${esc(q.options[q.answer])}</strong>.`,
          viFull: q.viFull || q.vi,
          explain: q.explain
        }) : ''}
      </div>
    `;
    }).join('')}

    <div class="card">
      <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:10px;">
        <h3 class="section-title">PART 2A: CLOZE TEST (Unit ${m.cloze.unit}) — ${esc(m.cloze.title)}</h3>
        ${m.cloze.inRevision ? `<span class="badge badge-rev">⭐ Ôn cuối sách • ${esc(m.cloze.revisionRef)}</span>` : ''}
      </div>
      <div class="word-bank">
        ${m.cloze.wordBank.map((w) => `<span class="bank-chip">${esc(w)}</span>`).join('')}
      </div>
      ${m.cloze.paragraphs.map((p) => {
        const html = esc(p.en).replace(/\[(\d+)\]/g, (_, n) => {
          const num = Number(n);
          const val = m.clozeAnswers[num] || '';
          let cls = 'cloze-select';
          if (m.submitted) {
            cls += val.toLowerCase() === m.cloze.answers[num].toLowerCase() ? ' correct' : ' wrong';
          }
          const opts = [`<option value="">-- (${num}) --</option>`]
            .concat(m.cloze.wordBank.map((w) => `<option value="${esc(w)}" ${val === w ? 'selected' : ''}>${esc(w)}</option>`))
            .join('');
          return `<select class="${cls}" ${m.submitted ? 'disabled' : ''} onchange="pickMockCloze(${num}, this.value)">${opts}</select>`;
        });
        return `<div class="cloze-paragraph">${html}${m.submitted ? `<div class="translation-box" style="line-height:1.6;">🇻🇳 <strong>Dịch đoạn:</strong> ${esc(p.vi)}</div>` : ''}</div>`;
      }).join('')}
      ${m.submitted ? renderClozeExplanations(m.cloze, m.clozeAnswers) : ''}
    </div>

    <div class="card">
      <h3 class="section-title" style="margin-bottom:10px;">PART 2B: READ AND ANSWER — ${esc(m.read.title)}</h3>
      <div class="passage-box">
        ${m.read.paragraphs.map((p) => `<div class="passage-para"><p>${esc(p.en)}</p>${m.submitted ? `<div class="translation-box">🇻🇳 ${esc(p.vi)}</div>` : ''}</div>`).join('')}
      </div>
      ${m.read.questions.map((q, idx) => `
        <div class="question-card">
          <div class="question-text">${idx + 1}. ${esc(q.q)}</div>
          <textarea class="answer-textarea" ${m.submitted ? 'disabled' : ''} placeholder="Nhập câu trả lời..." oninput="state.mock.readInputs['${q.id}']=this.value">${esc(m.readInputs[q.id] || '')}</textarea>
          ${m.submitted ? `<div class="answer-reveal"><strong>✅ Đáp án:</strong> ${esc(q.answerEn)}<br/>🇻🇳 ${esc(q.answerVi)}</div>` : ''}
        </div>
      `).join('')}
    </div>

    <div class="card">
      <h3 class="section-title" style="margin-bottom:10px;">PART 3: TRANSLATION (4 câu)</h3>
      ${m.trans.map((t, idx) => `
        <div class="question-card ${t.inRevision ? 'is-revision' : ''}">
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <span class="badge badge-amber">${esc(t.source)}</span>
            ${t.inRevision ? `<span class="badge badge-rev">⭐ Cuối sách • ${esc(t.revisionRef)}</span>` : ''}
          </div>
          <div class="question-text" style="margin-top:8px;">${idx + 1}. ${esc(t.prompt)}</div>
          <textarea class="answer-textarea" ${m.submitted ? 'disabled' : ''} placeholder="Nhập bản dịch..." oninput="state.mock.transInputs['${t.id}']=this.value">${esc(m.transInputs[t.id] || '')}</textarea>
          ${m.submitted ? `<div class="answer-reveal"><strong>✅ Đáp án tham khảo:</strong> ${esc(t.answer)}</div>` : ''}
        </div>
      `).join('')}
    </div>
  `;
}

// ==================== EVENT HANDLERS ====================
window.setActiveTab = setActiveTab;

window.resetAllProgress = () => {
  progress = { ...defaultProgress, darkMode: progress.darkMode, showTranslation: progress.showTranslation };
  saveProgress();
  render();
};

window.switchVocabUnit = (u) => { state.vocabUnit = u; state.flashIndex = 0; state.flashFlipped = false; render(); };
window.setVocabMode = (m) => { state.vocabMode = m; render(); };
window.onVocabSearch = (val) => { state.vocabSearch = val; render(); };
window.flipFlashcard = () => { state.flashFlipped = !state.flashFlipped; render(); };
window.prevFlashcard = () => { state.flashIndex--; state.flashFlipped = false; render(); };
window.nextFlashcard = () => { state.flashIndex++; state.flashFlipped = false; render(); };
window.speakText = speakText;

window.toggleMasteredVocab = (id) => {
  const idx = progress.masteredVocab.indexOf(id);
  if (idx >= 0) progress.masteredVocab.splice(idx, 1);
  else progress.masteredVocab.push(id);
  saveProgress();
  render();
};

window.setPart1Mode = (m) => { state.part1Mode = m; render(); };
window.setPart1Unit = (u) => { state.part1Unit = u; state.mcOrder = null; render(); };
window.toggleMcRevision = () => { state.mcOnlyRevision = !state.mcOnlyRevision; state.mcOrder = null; render(); };
window.shuffleMC = () => {
  const list = getFilteredMC();
  state.mcOrder = shuffleArray(list.map((q) => q.id));
  render();
};

window.resetMC = () => {
  const targetIds = new Set(getFilteredMC().map((q) => q.id));
  targetIds.forEach((id) => {
    delete progress.mcAttempts[id];
  });
  progress.mcCorrect = progress.mcCorrect.filter((id) => !targetIds.has(id));
  saveProgress();
  render();
};

window.toggleQuestionVi = (id) => {
  const curr = state.mcLocalShowVi[id] !== undefined ? state.mcLocalShowVi[id] : progress.showTranslation;
  state.mcLocalShowVi[id] = !curr;
  render();
};

window.answerMC = (id, optionIdx) => {
  const q = MC_DATA.find((x) => x.id === id);
  if (!q) return;
  progress.mcAttempts[id] = optionIdx;
  if (optionIdx === q.answer && !progress.mcCorrect.includes(id)) {
    progress.mcCorrect.push(id);
  }
  saveProgress();
  render();
};

window.setMatchUnit = (u) => { state.matchUnit = u; state.matchSelectedTerm = null; state.matchLastFeedback = null; render(); };
window.toggleMatchVi = (u) => {
  const curr = state.matchShowVi[u] !== undefined ? state.matchShowVi[u] : progress.showTranslation;
  state.matchShowVi[u] = !curr;
  render();
};
window.resetMatching = (u) => {
  state.matchMatchedIds[u] = [];
  state.matchShuffledDefs[u] = null;
  state.matchSelectedTerm = null;
  state.matchLastFeedback = null;
  render();
};
window.selectMatchTerm = (id) => { state.matchSelectedTerm = id; render(); };
window.selectMatchDef = (defId) => {
  if (!state.matchSelectedTerm) return;
  const u = state.matchUnit;
  const pairs = MATCHING_DATA[u].pairs;
  const selectedPair = pairs.find((p) => p.id === state.matchSelectedTerm);
  if (!selectedPair) return;

  if (state.matchSelectedTerm === defId) {
    if (!state.matchMatchedIds[u]) state.matchMatchedIds[u] = [];
    if (!state.matchMatchedIds[u].includes(defId)) state.matchMatchedIds[u].push(defId);
    state.matchLastFeedback = {
      unit: u,
      correct: true,
      term: selectedPair.term,
      termVi: selectedPair.termVi,
      def: selectedPair.def,
      defVi: selectedPair.defVi,
      explain: selectedPair.explain
    };
    state.matchSelectedTerm = null;
    render();
  } else {
    state.matchLastFeedback = {
      unit: u,
      correct: false,
      term: selectedPair.term,
      termVi: selectedPair.termVi,
      def: selectedPair.def,
      defVi: selectedPair.defVi,
      explain: selectedPair.explain
    };
    render();
    const el = document.getElementById(`mdef-${defId}`);
    if (el) {
      el.classList.add('wrong-flash');
      setTimeout(() => el.classList.remove('wrong-flash'), 450);
    }
  }
};

window.setPart2Mode = (m) => { state.part2Mode = m; render(); };
window.selectCloze = (id) => { state.clozeId = id; state.clozeActiveBankWord = null; render(); };
window.toggleClozeVi = (id) => {
  const curr = state.clozeShowVi[id] !== undefined ? state.clozeShowVi[id] : progress.showTranslation;
  state.clozeShowVi[id] = !curr;
  render();
};
window.pickBankWord = (w) => {
  state.clozeActiveBankWord = state.clozeActiveBankWord === w ? null : w;
  render();
};
window.onClozeBlankClick = (clozeId, num) => {
  if (!state.clozeActiveBankWord) return;
  if (!state.clozeUserInputs[clozeId]) state.clozeUserInputs[clozeId] = {};
  state.clozeUserInputs[clozeId][num] = state.clozeActiveBankWord;
  state.clozeActiveBankWord = null;
  state.clozeChecked[clozeId] = false;
  render();
};
window.onClozeSelect = (clozeId, num, val) => {
  if (!state.clozeUserInputs[clozeId]) state.clozeUserInputs[clozeId] = {};
  state.clozeUserInputs[clozeId][num] = val;
  state.clozeChecked[clozeId] = false;
  render();
};
window.checkCloze = (clozeId) => {
  state.clozeChecked[clozeId] = true;
  const cloze = CLOZE_DATA.find((c) => c.id === clozeId);
  const inputs = state.clozeUserInputs[clozeId] || {};
  let ok = true;
  for (let i = 1; i <= 10; i++) {
    if ((inputs[i] || '').toLowerCase() !== cloze.answers[i].toLowerCase()) ok = false;
  }
  if (ok && !progress.clozeSolved.includes(clozeId)) {
    progress.clozeSolved.push(clozeId);
    saveProgress();
  }
  render();
};
window.fillClozeAnswers = (clozeId) => {
  const cloze = CLOZE_DATA.find((c) => c.id === clozeId);
  state.clozeUserInputs[clozeId] = { ...cloze.answers };
  state.clozeChecked[clozeId] = true;
  render();
};
window.resetCloze = (clozeId) => {
  state.clozeUserInputs[clozeId] = {};
  state.clozeChecked[clozeId] = false;
  render();
};

window.selectReadArticle = (id) => { state.readId = id; render(); };
window.toggleReadVi = (id) => {
  const curr = state.readShowVi[id] !== undefined ? state.readShowVi[id] : progress.showTranslation;
  state.readShowVi[id] = !curr;
  render();
};
window.toggleReadQVi = (qid) => {
  const curr = state.readQShowVi[qid] !== undefined ? state.readQShowVi[qid] : progress.showTranslation;
  state.readQShowVi[qid] = !curr;
  render();
};
window.onReadInput = (qid, val) => { state.readUserAnswers[qid] = val; };
window.toggleReadReveal = (qid) => { state.readReveal[qid] = !state.readReveal[qid]; render(); };
window.resetReadArticle = (articleId) => {
  const article = READ_ANSWER_DATA.find((r) => r.id === articleId);
  if (!article) return;
  article.questions.forEach((q) => {
    delete state.readUserAnswers[q.id];
    delete state.readReveal[q.id];
  });
  render();
};

window.setTransUnit = (u) => { state.transUnit = u; render(); };
window.setTransDir = (d) => { state.transDir = d; render(); };
window.toggleTransRevision = () => { state.transOnlyRevision = !state.transOnlyRevision; render(); };
window.onTransInput = (id, val) => { state.transUserInputs[id] = val; };
window.toggleTransHint = (id) => { state.transShowHint[id] = !state.transShowHint[id]; render(); };
window.toggleTransAns = (id) => { state.transShowAnswer[id] = !state.transShowAnswer[id]; render(); };
window.toggleMasteredTrans = (id) => {
  const idx = progress.masteredTrans.indexOf(id);
  if (idx >= 0) progress.masteredTrans.splice(idx, 1);
  else progress.masteredTrans.push(id);
  saveProgress();
  render();
};
window.resetFilteredTrans = () => {
  getFilteredTrans().forEach((item) => {
    delete state.transUserInputs[item.id];
    delete state.transShowHint[item.id];
    delete state.transShowAnswer[item.id];
  });
  render();
};

window.setRevMode = (m) => { state.revMode = m; render(); };
window.selectRevCloze = (id) => { state.revClozeId = id; state.clozeActiveBankWord = null; render(); };
window.setRevMatchKey = (k) => { state.revMatchKey = k; state.revMatchSelectedTerm = null; state.revMatchLastFeedback = null; render(); };
window.toggleRevMatchVi = (k) => {
  const curr = state.revMatchShowVi[k] !== undefined ? state.revMatchShowVi[k] : progress.showTranslation;
  state.revMatchShowVi[k] = !curr;
  render();
};
window.resetRevMatching = (k) => {
  state.revMatchMatchedIds[k] = [];
  state.revMatchShuffledDefs[k] = null;
  state.revMatchSelectedTerm = null;
  state.revMatchLastFeedback = null;
  render();
};
window.selectRevMatchTerm = (id) => { state.revMatchSelectedTerm = id; render(); };
window.selectRevMatchDef = (defId) => {
  if (!state.revMatchSelectedTerm) return;
  const k = state.revMatchKey;
  const pairs = REVISION_MATCHING_DATA[k].pairs;
  const selectedPair = pairs.find((p) => p.id === state.revMatchSelectedTerm);
  if (!selectedPair) return;

  if (state.revMatchSelectedTerm === defId) {
    if (!state.revMatchMatchedIds[k]) state.revMatchMatchedIds[k] = [];
    if (!state.revMatchMatchedIds[k].includes(defId)) state.revMatchMatchedIds[k].push(defId);
    state.revMatchLastFeedback = {
      key: k,
      correct: true,
      term: selectedPair.term,
      termVi: selectedPair.termVi,
      def: selectedPair.def,
      defVi: selectedPair.defVi,
      explain: selectedPair.explain
    };
    state.revMatchSelectedTerm = null;
    render();
  } else {
    state.revMatchLastFeedback = {
      key: k,
      correct: false,
      term: selectedPair.term,
      termVi: selectedPair.termVi,
      def: selectedPair.def,
      defVi: selectedPair.defVi,
      explain: selectedPair.explain
    };
    render();
    const el = document.getElementById(`rmdef-${defId}`);
    if (el) {
      el.classList.add('wrong-flash');
      setTimeout(() => el.classList.remove('wrong-flash'), 450);
    }
  }
};

window.setMockScope = (scope) => { state.mockScope = scope; render(); };
window.startMockExam = startMockExam;
window.submitMockExam = submitMockExam;
window.toggleMockVi = (id) => {
  if (!state.mock) return;
  if (!state.mock.showVi) state.mock.showVi = {};
  const curr = state.mock.showVi[id] !== undefined ? state.mock.showVi[id] : progress.showTranslation;
  state.mock.showVi[id] = !curr;
  render();
};
window.pickMockMC = (id, oi) => { if (state.mock && !state.mock.submitted) { state.mock.mcAnswers[id] = oi; render(); } };
window.pickMockCloze = (num, val) => { if (state.mock && !state.mock.submitted) { state.mock.clozeAnswers[num] = val; } };

// ==================== MAIN RENDER ====================
function render() {
  const main = document.getElementById('appMain');
  if (!main) return;
  if (state.tab === 'overview') main.innerHTML = renderOverview();
  else if (state.tab === 'vocab') main.innerHTML = renderVocab();
  else if (state.tab === 'part1') main.innerHTML = renderPart1();
  else if (state.tab === 'part2') main.innerHTML = renderPart2();
  else if (state.tab === 'part3') main.innerHTML = renderPart3();
  else if (state.tab === 'revision') main.innerHTML = renderRevision();
  else if (state.tab === 'mock') main.innerHTML = renderMock();
}

document.addEventListener('DOMContentLoaded', () => {
  applyThemeAndTranslateUI();
  updateCountdown();
  setInterval(updateCountdown, 60000);

  document.querySelectorAll('.nav-tab').forEach((btn) => {
    btn.addEventListener('click', () => setActiveTab(btn.dataset.tab));
  });

  document.getElementById('themeBtn')?.addEventListener('click', () => {
    progress.darkMode = !progress.darkMode;
    saveProgress();
    applyThemeAndTranslateUI();
  });

  document.getElementById('globalTranslateBtn')?.addEventListener('click', () => {
    progress.showTranslation = !progress.showTranslation;
    state.mcLocalShowVi = {};
    state.matchShowVi = {};
    state.clozeShowVi = {};
    state.readShowVi = {};
    state.readQShowVi = {};
    state.revMatchShowVi = {};
    if (state.mock) state.mock.showVi = {};
    saveProgress();
    applyThemeAndTranslateUI();
    render();
  });

  render();
});
