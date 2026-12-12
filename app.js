(() => {
  const STORAGE_KEYS = {
    PROFILE: 'ayocpns_cat_profile_v3',
    HISTORY: 'ayocpns_cat_history_v3',
    ACTIVE: 'ayocpns_cat_active_sessions_v3'
  };

  // Official KepmenPANRB No. 674 Tahun 2026 Pathway Rules
  const PATHWAYS = {
    umum: {
      id: 'umum',
      label: 'Kebutuhan Umum',
      skdMinutes: 100,
      skbMinutes: 90,
      twkMin: 65,
      tiuMin: 80,
      tkpMin: 166,
      totalMin: null,
      summary: [
        { k: 'Passing Grade', v: 'TWK 65 • TIU 80 • TKP 166' },
        { k: 'Durasi SKD', v: '100 Menit (110 Soal)' },
        { k: 'Durasi SKB', v: '90 Menit (80–100 Soal)' }
      ]
    },
    cumlaude: {
      id: 'cumlaude',
      label: 'Cumlaude / Diaspora',
      skdMinutes: 100,
      skbMinutes: 90,
      twkMin: null,
      tiuMin: 85,
      tkpMin: null,
      totalMin: 311,
      summary: [
        { k: 'Passing Grade', v: 'Total ≥ 311 & TIU ≥ 85' },
        { k: 'Durasi SKD', v: '100 Menit (110 Soal)' },
        { k: 'Durasi SKB', v: '90 Menit (80–100 Soal)' }
      ]
    },
    disabilitas: {
      id: 'disabilitas',
      label: 'Penyandang Disabilitas',
      skdMinutes: 100,
      skbMinutes: 90,
      twkMin: null,
      tiuMin: 60,
      tkpMin: null,
      totalMin: 286,
      summary: [
        { k: 'Passing Grade', v: 'Total ≥ 286 & TIU ≥ 60' },
        { k: 'Durasi SKD', v: '100 Menit (110 Soal)' },
        { k: 'Durasi SKB', v: '90 Menit (80–100 Soal)' }
      ]
    },
    netra: {
      id: 'netra',
      label: 'Disabilitas Sensorik Netra',
      skdMinutes: 130,
      skbMinutes: 120,
      twkMin: null,
      tiuMin: 60,
      tkpMin: null,
      totalMin: 286,
      summary: [
        { k: 'Passing Grade', v: 'Total ≥ 286 & TIU ≥ 60' },
        { k: 'Durasi SKD', v: '130 Menit (+30 mnt)' },
        { k: 'Durasi SKB', v: '120 Menit (+30 mnt)' }
      ]
    },
    papua: {
      id: 'papua',
      label: 'Putra/Putri Papua',
      skdMinutes: 100,
      skbMinutes: 90,
      twkMin: null,
      tiuMin: 60,
      tkpMin: null,
      totalMin: 286,
      summary: [
        { k: 'Passing Grade', v: 'Total ≥ 286 & TIU ≥ 60' },
        { k: 'Durasi SKD', v: '100 Menit (110 Soal)' },
        { k: 'Durasi SKB', v: '90 Menit (80–100 Soal)' }
      ]
    },
    kalimantan: {
      id: 'kalimantan',
      label: 'Putra/Putri Kalimantan (IKN)',
      skdMinutes: 100,
      skbMinutes: 90,
      twkMin: null,
      tiuMin: 60,
      tkpMin: null,
      totalMin: 286,
      summary: [
        { k: 'Passing Grade', v: 'Total ≥ 286 & TIU ≥ 60' },
        { k: 'Durasi SKD', v: '100 Menit (110 Soal)' },
        { k: 'Durasi SKB', v: '90 Menit (80–100 Soal)' }
      ]
    },
    olahraga: {
      id: 'olahraga',
      label: 'Olahragawan Berprestasi',
      skdMinutes: 100,
      skbMinutes: 90,
      twkMin: null,
      tiuMin: null,
      tkpMin: null,
      totalMin: null,
      isRankOnly: true,
      summary: [
        { k: 'Passing Grade', v: 'Peringkat Terbaik Formasi' },
        { k: 'Durasi SKD', v: '100 Menit (110 Soal)' },
        { k: 'Durasi SKB', v: '90 Menit (80–100 Soal)' }
      ]
    }
  };

  const SKD_META = [
    {
      num: 1,
      title: 'SKD Paket 1 — Simulasi Nasional HOTS',
      desc: 'Pemetaan integritas ASN, penalaran silogisme & deret bertingkat, Matriks Figural 3×3 SVG, serta dilema pelayanan publik & SPBE.'
    },
    {
      num: 2,
      title: 'SKD Paket 2 — Pemantapan Penalaran & Kasus',
      desc: 'Penguatan interpretasi UUD 1945, perbandingan kuantitatif aljabar, soal cerita kolaborasi, Matriks 3×3, dan anti-radikalisme.'
    },
    {
      num: 3,
      title: 'SKD Paket 3 — Prediksi Kisi-Kisi 2026–2027',
      desc: 'Tingkat kesulitan HOTS+ mencakup EYD V kontekstual, figural superposisi Matriks 3×3, campuran larutan, dan literasi digital TIK.'
    },
    {
      num: 4,
      title: 'SKD Paket 4 — Intensif Manajemen Waktu',
      desc: 'Dirancang dengan wacana analitis mendalam & soal multi-langkah untuk melatih kecepatan eksekusi di bawah 54 detik per soal.'
    },
    {
      num: 5,
      title: 'SKD Paket 5 — Grand Tryout Final HOTS+',
      desc: 'Simulasi puncak berstandar CAT BKN sesungguhnya: kombinasi soal tersulit lintas seluruh subkategori resmi 2026–2027.'
    }
  ];

  // ===========================
  // Assemble Question Packets
  // ===========================
  function buildSkdPackets() {
    const bank = window.CPNS_BANK || {};
    const list = [];
    for (const meta of SKD_META) {
      const n = meta.num;
      const twk = (bank.TWK && bank.TWK[n]) || [];
      const tiuV = (bank.TIU_VERBAL && bank.TIU_VERBAL[n]) || [];
      const tiuNF = (bank.TIU_NUMFIG && bank.TIU_NUMFIG[n]) || [];
      const tkp = (bank.TKP && bank.TKP[n]) || [];
      const questions = [...twk, ...tiuV, ...tiuNF, ...tkp];
      list.push({
        id: `skd-${n}`,
        type: 'SKD',
        packetNum: n,
        title: meta.title,
        description: meta.desc,
        questions,
        maxScore: questions.length * 5
      });
    }
    return list;
  }

  function buildSkbPackets() {
    const bank = window.CPNS_BANK || {};
    const raw = bank.SKB || [];
    return raw.map((p) => ({
      ...p,
      type: 'SKB',
      maxScore: p.questions.length * 5
    }));
  }

  const SKD_PACKETS = buildSkdPackets();
  const SKB_PACKETS = buildSkbPackets();
  const ALL_PACKETS_MAP = {};
  [...SKD_PACKETS, ...SKB_PACKETS].forEach((p) => { ALL_PACKETS_MAP[p.id] = p; });

  // ===========================
  // Persistent State Helpers
  // ===========================
  function loadJSON(key, fallback) {
    try {
      const v = localStorage.getItem(key);
      return v ? JSON.parse(v) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      // Ignore storage quota errors
    }
  }

  let profile = loadJSON(STORAGE_KEYS.PROFILE, {
    name: 'Pejuang ASN',
    instansi: 'Kementerian / Pemerintah Daerah',
    pathway: 'umum',
    examMode: 'latihan',
    showSubcat: true
  });

  let historyList = loadJSON(STORAGE_KEYS.HISTORY, []);
  let savedSessions = loadJSON(STORAGE_KEYS.ACTIVE, {});

  // Runtime Exam State
  let currentSession = null;
  let draftChoice = null; // Used in Mode Ujian Ketat BKN before clicking "Simpan & Lanjutkan"
  let timerHandle = null;
  let questionEnteredAt = null;
  let currentFontSize = 1.04;
  let paletteFilter = 'ALL';
  let currentEvalRecord = null;

  // ===========================
  // DOM Elements
  // ===========================
  const lobbyView = document.getElementById('lobbyView');
  const examView = document.getElementById('examView');
  const evaluationView = document.getElementById('evaluationView');
  const mainFooter = document.getElementById('mainFooter');
  const navbar = document.getElementById('navbar');
  const regBar = document.getElementById('regBar');

  const examModeSelect = document.getElementById('examModeSelect');
  const pathwaySelect = document.getElementById('pathwaySelect');
  const pathwayRulesSummary = document.getElementById('pathwayRulesSummary');
  const showSubcatToggle = document.getElementById('showSubcatToggle');
  const subcatToggleRow = document.getElementById('subcatToggleRow');

  // ===========================
  // Formatting Utilities
  // ===========================
  function formatHMS(totalSec) {
    const s = Math.max(0, Math.floor(totalSec));
    const hrs = Math.floor(s / 3600);
    const mins = Math.floor((s % 3600) / 60);
    const secs = s % 60;
    return [hrs, mins, secs].map((n) => String(n).padStart(2, '0')).join(':');
  }

  function formatDurationShort(sec) {
    const s = Math.max(0, Math.round(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return m > 0 ? `${m}m ${r}d` : `${r} dtk`;
  }

  function getInitials(name) {
    const parts = (name || 'PA').trim().split(/\s+/);
    return ((parts[0]?.[0] || '') + (parts[1]?.[0] || parts[0]?.[1] || '')).toUpperCase() || 'PA';
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function catClass(cat) {
    return (cat || 'skb').toLowerCase();
  }

  // Warn before closing/reloading tab during active exam
  window.addEventListener('beforeunload', (e) => {
    if (currentSession && !examView.classList.contains('hidden')) {
      flushQuestionTime();
      persistActiveSession();
      e.preventDefault();
      e.returnValue = '';
    }
  });

  // ===========================
  // View Switching & Lobby Tabs
  // ===========================
  function showView(viewName) {
    lobbyView.classList.toggle('hidden', viewName !== 'lobby');
    examView.classList.toggle('hidden', viewName !== 'exam');
    evaluationView.classList.toggle('hidden', viewName !== 'evaluation');

    const inExam = viewName === 'exam';
    navbar.classList.toggle('hidden', inExam);
    regBar.classList.toggle('hidden', inExam);
    mainFooter.classList.toggle('hidden', inExam);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function switchLobbyTab(tabName) {
    document.querySelectorAll('[data-lobby-tab]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lobbyTab === tabName);
    });
    ['skd', 'skb', 'kisikisi', 'riwayat'].forEach((id) => {
      const el = document.getElementById(`tab-${id}`);
      if (el) el.classList.toggle('hidden', id !== tabName);
    });
    if (tabName === 'riwayat') {
      renderHistory();
      updateIntegrationCalc();
    }
  }

  document.querySelectorAll('[data-lobby-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      showView('lobby');
      switchLobbyTab(btn.dataset.lobbyTab);
    });
  });

  document.getElementById('brandHomeBtn').addEventListener('click', (e) => {
    e.preventDefault();
    showView('lobby');
    switchLobbyTab('skd');
  });

  // ===========================
  // Profile, Mode & Pathway Controls
  // ===========================
  function syncProfileUI() {
    const pw = PATHWAYS[profile.pathway] || PATHWAYS.umum;
    const isStrict = profile.examMode === 'bkn';
    document.getElementById('navAvatar').textContent = getInitials(profile.name);
    document.getElementById('navUserName').textContent = profile.name;
    document.getElementById('navUserPath').textContent = `${pw.label}${isStrict ? ' • Ketat BKN' : ''}`;
    pathwaySelect.value = pw.id;
    examModeSelect.value = isStrict ? 'bkn' : 'latihan';
    showSubcatToggle.checked = !isStrict && !!profile.showSubcat;
    showSubcatToggle.disabled = isStrict;
    subcatToggleRow.style.opacity = isStrict ? '0.55' : '1';

    pathwayRulesSummary.innerHTML = pw.summary
      .map((item) => `<div class="pr-cell"><span>${item.k}</span><strong>${item.v}</strong></div>`)
      .join('');
  }

  examModeSelect.addEventListener('change', () => {
    profile.examMode = examModeSelect.value;
    saveJSON(STORAGE_KEYS.PROFILE, profile);
    syncProfileUI();
  });

  pathwaySelect.addEventListener('change', () => {
    profile.pathway = pathwaySelect.value;
    saveJSON(STORAGE_KEYS.PROFILE, profile);
    syncProfileUI();
    renderLobbyPackets();
  });

  showSubcatToggle.addEventListener('change', () => {
    profile.showSubcat = showSubcatToggle.checked;
    saveJSON(STORAGE_KEYS.PROFILE, profile);
  });

  // Profile Modal
  const profileModal = document.getElementById('profileModal');
  document.getElementById('openProfileBtn').addEventListener('click', () => {
    document.getElementById('profNameInput').value = profile.name;
    document.getElementById('profInstansiInput').value = profile.instansi || '';
    profileModal.classList.remove('hidden');
  });

  document.getElementById('profileForm').addEventListener('submit', (e) => {
    e.preventDefault();
    profile.name = document.getElementById('profNameInput').value.trim() || 'Pejuang ASN';
    profile.instansi = document.getElementById('profInstansiInput').value.trim() || 'Instansi Pemerintah';
    saveJSON(STORAGE_KEYS.PROFILE, profile);
    syncProfileUI();
    profileModal.classList.add('hidden');
  });

  // ===========================
  // Render Lobby Packet Cards
  // ===========================
  function getLatestHistoryForPacket(packetId) {
    return historyList.find((h) => h.packetId === packetId) || null;
  }

  function renderLobbyPackets() {
    const pw = PATHWAYS[profile.pathway] || PATHWAYS.umum;

    // SKD Cards
    const skdGrid = document.getElementById('skdPacketsGrid');
    skdGrid.innerHTML = SKD_PACKETS.map((p) => {
      const paused = savedSessions[p.id];
      const latest = getLatestHistoryForPacket(p.id);
      const qCount = p.questions.length;
      const answeredCount = paused ? paused.answers.filter((a) => a !== null).length : 0;

      let statusBadge = `<span class="badge-gray">Belum Dikerjakan</span>`;
      if (paused) {
        statusBadge = `<span class="badge-amber">Berlangsung (${answeredCount}/${qCount})</span>`;
      } else if (latest) {
        statusBadge = latest.passed
          ? `<span class="badge-pass">✓ LULUS PG (${latest.totalScore})</span>`
          : `<span class="badge-fail">Skor ${latest.totalScore} • Ulangi</span>`;
      }

      const lastScoreHtml = latest
        ? `<div class="packet-last-score">
             <span>Terakhir: <strong>TWK ${latest.scores.TWK} • TIU ${latest.scores.TIU} • TKP ${latest.scores.TKP}</strong></span>
             <button type="button" class="btn btn--ghost btn--sm" data-open-eval="${latest.id}">Evaluasi →</button>
           </div>`
        : '';

      return `
        <article class="packet-card">
          <div class="packet-card__top">
            <span class="packet-num">SKD PAKET ${p.packetNum}</span>
            ${statusBadge}
          </div>
          <h3>${escapeHtml(p.title)}</h3>
          <p class="packet-desc">${escapeHtml(p.description)}</p>
          <div class="packet-meta-row">
            <div class="pm-item"><span>Jumlah Soal</span><strong>${qCount} Soal</strong></div>
            <div class="pm-item"><span>Durasi CAT</span><strong>${pw.skdMinutes} Menit</strong></div>
            <div class="pm-item"><span>Skor Maks</span><strong>${p.maxScore} Poin</strong></div>
          </div>
          <div class="packet-tags">
            <span>30 TWK</span><span>35 TIU + Matriks 3×3</span><span>45 TKP</span><span>Kisi-Kisi 2026–2027</span>
          </div>
          ${lastScoreHtml}
          <div class="packet-actions">
            ${paused
              ? `<button type="button" class="btn btn--primary" data-resume-packet="${p.id}">Lanjutkan Ujian</button>
                 <button type="button" class="btn btn--outline" data-start-packet="${p.id}">Mulai Baru</button>`
              : `<button type="button" class="btn btn--primary" data-start-packet="${p.id}">${latest ? 'Kerjakan Ulang SKD' : 'Mulai Ujian SKD'}</button>`
            }
          </div>
        </article>
      `;
    }).join('');

    // SKB Cards
    const skbGrid = document.getElementById('skbPacketsGrid');
    skbGrid.innerHTML = SKB_PACKETS.map((p) => {
      const paused = savedSessions[p.id];
      const latest = getLatestHistoryForPacket(p.id);
      const qCount = p.questions.length;
      const answeredCount = paused ? paused.answers.filter((a) => a !== null).length : 0;
      const dur = pw.skbMinutes;
      const subcats = [...new Set(p.questions.map((q) => q.subcategory))].slice(0, 4);

      let statusBadge = `<span class="badge-gray">Belum Dikerjakan</span>`;
      if (paused) {
        statusBadge = `<span class="badge-amber">Berlangsung (${answeredCount}/${qCount})</span>`;
      } else if (latest) {
        statusBadge = `<span class="badge-pass">Skor ${latest.totalScore} / ${p.maxScore}</span>`;
      }

      const lastScoreHtml = latest
        ? `<div class="packet-last-score">
             <span>Capaian: <strong>${latest.scale100.toFixed(1)} / 100</strong></span>
             <button type="button" class="btn btn--ghost btn--sm" data-open-eval="${latest.id}">Evaluasi →</button>
           </div>`
        : '';

      return `
        <article class="packet-card">
          <div class="packet-card__top">
            <span class="packet-num" style="background:#FEF3C7;color:#B45309;">SKB PAKET ${p.packetNum}${p.isNumericHeavy ? ' • HITUNGAN' : ''}</span>
            ${statusBadge}
          </div>
          <h3>${escapeHtml(p.title)}</h3>
          <p class="packet-desc">${escapeHtml(p.description)}</p>
          <div class="packet-meta-row">
            <div class="pm-item"><span>Jumlah Soal</span><strong>${qCount} Soal</strong></div>
            <div class="pm-item"><span>Durasi CAT</span><strong>${dur} Menit</strong></div>
            <div class="pm-item"><span>Bobot Akhir</span><strong>60% SKB</strong></div>
          </div>
          <div class="packet-tags">
            ${subcats.map((s) => `<span>${escapeHtml(s)}</span>`).join('')}
          </div>
          ${lastScoreHtml}
          <div class="packet-actions">
            ${paused
              ? `<button type="button" class="btn btn--primary" data-resume-packet="${p.id}">Lanjutkan SKB</button>
                 <button type="button" class="btn btn--outline" data-start-packet="${p.id}">Mulai Baru</button>`
              : `<button type="button" class="btn btn--primary" data-start-packet="${p.id}">${latest ? 'Kerjakan Ulang SKB' : 'Mulai Ujian SKB'}</button>`
            }
          </div>
        </article>
      `;
    }).join('');

    document.querySelectorAll('[data-start-packet]').forEach((btn) => {
      btn.addEventListener('click', () => startNewExam(btn.dataset.startPacket));
    });
    document.querySelectorAll('[data-resume-packet]').forEach((btn) => {
      btn.addEventListener('click', () => resumeExam(btn.dataset.resumePacket));
    });
    document.querySelectorAll('[data-open-eval]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const rec = historyList.find((h) => h.id === btn.dataset.openEval);
        if (rec) openEvaluation(rec);
      });
    });
  }

  // ===========================
  // Exam Engine: Wall-Clock Timer, Strict BKN Mode, SVG Options
  // ===========================
  function flushQuestionTime() {
    if (!currentSession || questionEnteredAt === null) return;
    const now = Date.now();
    const delta = Math.max(0, (now - questionEnteredAt) / 1000);
    currentSession.timeSpent[currentSession.currentIndex] =
      (currentSession.timeSpent[currentSession.currentIndex] || 0) + delta;
    questionEnteredAt = now;
  }

  function getRemainingSeconds() {
    if (!currentSession) return 0;
    if (currentSession.endsAt) {
      return Math.max(0, Math.ceil((currentSession.endsAt - Date.now()) / 1000));
    }
    return currentSession.remainingSeconds || 0;
  }

  function startNewExam(packetId) {
    const packet = ALL_PACKETS_MAP[packetId];
    if (!packet || !packet.questions.length) {
      alert('Bank soal paket ini belum dimuat lengkap.');
      return;
    }
    const pw = PATHWAYS[profile.pathway] || PATHWAYS.umum;
    const isStrict = profile.examMode === 'bkn';
    const totalSeconds = (packet.type === 'SKD' ? pw.skdMinutes : pw.skbMinutes) * 60;

    currentSession = {
      packetId,
      type: packet.type,
      pathwayId: pw.id,
      examMode: isStrict ? 'bkn' : 'latihan',
      totalSeconds,
      remainingSeconds: totalSeconds,
      endsAt: Date.now() + totalSeconds * 1000,
      currentIndex: 0,
      answers: new Array(packet.questions.length).fill(null),
      flagged: new Array(packet.questions.length).fill(false),
      timeSpent: new Array(packet.questions.length).fill(0),
      showSubcat: !isStrict && !!profile.showSubcat,
      startedAt: Date.now()
    };
    draftChoice = null;
    questionEnteredAt = Date.now();

    savedSessions[packetId] = currentSession;
    saveJSON(STORAGE_KEYS.ACTIVE, savedSessions);
    enterExamUI();
  }

  function resumeExam(packetId) {
    const sess = savedSessions[packetId];
    if (!sess) return startNewExam(packetId);
    currentSession = sess;
    // Restore wall-clock deadline from remainingSeconds if paused in latihan mode
    if (currentSession.examMode !== 'bkn' || !currentSession.endsAt) {
      currentSession.endsAt = Date.now() + (currentSession.remainingSeconds || 0) * 1000;
    }
    draftChoice = currentSession.answers[currentSession.currentIndex];
    questionEnteredAt = Date.now();
    enterExamUI();
  }

  function enterExamUI() {
    const packet = ALL_PACKETS_MAP[currentSession.packetId];
    const pw = PATHWAYS[currentSession.pathwayId] || PATHWAYS.umum;
    const isStrict = currentSession.examMode === 'bkn';
    paletteFilter = 'ALL';

    document.getElementById('examTypeBadge').textContent = isStrict
      ? `${packet.type} KETAT BKN`
      : `${packet.type} LATIHAN`;
    document.getElementById('examHeaderTitle').textContent = packet.title;
    document.getElementById('examPathwayLabel').textContent = `${pw.label} • ${packet.questions.length} Soal`;

    document.getElementById('toggleSubcatInExamBtn').classList.toggle('hidden', isStrict);
    document.getElementById('pauseExamBtn').classList.toggle('hidden', isStrict);
    document.getElementById('skipQBtn').classList.toggle('hidden', !isStrict);

    updateSubcatToggleBtn();
    buildPaletteFilters(packet);
    showView('exam');
    draftChoice = currentSession.answers[currentSession.currentIndex];
    renderActiveQuestion();
    renderPalette();
    startExamTimer();
  }

  function updateSubcatToggleBtn() {
    const btn = document.getElementById('toggleSubcatInExamBtn');
    btn.textContent = currentSession.showSubcat ? 'Subkategori: ON' : 'Subkategori: OFF';
  }

  document.getElementById('toggleSubcatInExamBtn').addEventListener('click', () => {
    if (!currentSession || currentSession.examMode === 'bkn') return;
    currentSession.showSubcat = !currentSession.showSubcat;
    updateSubcatToggleBtn();
    renderActiveQuestion();
    persistActiveSession();
  });

  function persistActiveSession() {
    if (!currentSession) return;
    currentSession.remainingSeconds = getRemainingSeconds();
    savedSessions[currentSession.packetId] = currentSession;
    saveJSON(STORAGE_KEYS.ACTIVE, savedSessions);
  }

  function startExamTimer() {
    clearInterval(timerHandle);
    updateTimerDisplay();
    timerHandle = setInterval(() => {
      if (!currentSession) return;
      const rem = getRemainingSeconds();
      currentSession.remainingSeconds = rem;
      updateTimerDisplay();

      if (rem % 5 === 0) {
        flushQuestionTime();
        persistActiveSession();
      }
      if (rem <= 0) {
        clearInterval(timerHandle);
        finalizeExam(true);
      }
    }, 500);
  }

  function updateTimerDisplay() {
    const pill = document.getElementById('examTimerPill');
    const disp = document.getElementById('examTimerDisplay');
    const rem = getRemainingSeconds();
    disp.textContent = formatHMS(rem);
    pill.classList.remove('warning', 'danger');
    if (rem <= 300) pill.classList.add('danger');
    else if (rem <= 900) pill.classList.add('warning');
  }

  function buildPaletteFilters(packet) {
    const wrap = document.getElementById('paletteFilters');
    const items = [{ id: 'ALL', label: `Semua (${packet.questions.length})` }];
    if (packet.type === 'SKD') {
      items.push({ id: 'TWK', label: 'TWK' });
      items.push({ id: 'TIU', label: 'TIU' });
      items.push({ id: 'TKP', label: 'TKP' });
    }
    items.push({ id: 'FLAGGED', label: 'Ragu' });
    items.push({ id: 'EMPTY', label: 'Kosong' });

    wrap.innerHTML = items
      .map((it) => `<button type="button" class="pf-btn ${it.id === paletteFilter ? 'active' : ''}" data-pfilter="${it.id}">${it.label}</button>`)
      .join('');

    wrap.querySelectorAll('[data-pfilter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        paletteFilter = btn.dataset.pfilter;
        wrap.querySelectorAll('.pf-btn').forEach((b) => b.classList.toggle('active', b === btn));
        renderPalette();
      });
    });
  }

  function jumpToQuestion(newIdx) {
    if (!currentSession) return;
    flushQuestionTime();
    currentSession.currentIndex = newIdx;
    draftChoice = currentSession.answers[newIdx];
    questionEnteredAt = Date.now();
    renderActiveQuestion();
    renderPalette();
  }

  function renderActiveQuestion() {
    const packet = ALL_PACKETS_MAP[currentSession.packetId];
    const idx = currentSession.currentIndex;
    const q = packet.questions[idx];
    const letters = ['A', 'B', 'C', 'D', 'E'];
    const isStrict = currentSession.examMode === 'bkn';

    document.getElementById('qNumberBadge').textContent = `Soal ${idx + 1} / ${packet.questions.length}`;

    const catPill = document.getElementById('qCatPill');
    catPill.textContent = q.category;
    catPill.className = `cat-pill ${catClass(q.category)}`;

    const subPill = document.getElementById('qSubcatPill');
    subPill.textContent = q.subcategory;
    subPill.classList.toggle('hidden', !currentSession.showSubcat);

    document.getElementById('qDiffPill').textContent = q.difficulty || 'HOTS';
    document.getElementById('qScoringHint').textContent =
      q.category === 'TKP' ? 'Skala Poin 1–5 • Kosong 0' : 'Benar +5 • Salah/Kosong 0';

    const mainPanel = document.getElementById('examMainPanel');
    mainPanel.style.setProperty('--q-font-size', `${currentFontSize}rem`);

    document.getElementById('qText').textContent = q.text;

    const svgWrap = document.getElementById('qSvgContainer');
    if (q.svg) {
      svgWrap.innerHTML = q.svg;
      svgWrap.classList.remove('hidden');
    } else {
      svgWrap.innerHTML = '';
      svgWrap.classList.add('hidden');
    }

    const savedAns = currentSession.answers[idx];
    const activeChoice = isStrict ? draftChoice : savedAns;
    const hasUnsavedDraft = isStrict && draftChoice !== null && draftChoice !== savedAns;

    document.getElementById('draftNotice').classList.toggle('hidden', !hasUnsavedDraft);

    const optsWrap = document.getElementById('qOptions');
    const isFiguralGrid = Array.isArray(q.optionSvgs) && q.optionSvgs.length === 5;
    optsWrap.className = isFiguralGrid ? 'q-options q-options--figural' : 'q-options';

    optsWrap.innerHTML = q.options.map((opt, oIdx) => {
      const isSelected = activeChoice === oIdx;
      const cls = ['q-option'];
      if (isSelected) cls.push(hasUnsavedDraft ? 'is-draft' : 'selected');

      if (isFiguralGrid) {
        return `
          <button type="button" class="${cls.join(' ')}" data-opt-idx="${oIdx}">
            <span class="opt-letter">${letters[oIdx]}</span>
            <div class="fig-opt-svg">${q.optionSvgs[oIdx]}</div>
          </button>
        `;
      }
      return `
        <button type="button" class="${cls.join(' ')}" data-opt-idx="${oIdx}">
          <span class="opt-letter">${letters[oIdx]}</span>
          <span>${escapeHtml(opt)}</span>
        </button>
      `;
    }).join('');

    optsWrap.querySelectorAll('[data-opt-idx]').forEach((btn) => {
      btn.addEventListener('click', () => selectOption(Number(btn.dataset.optIdx)));
    });

    document.getElementById('prevQBtn').disabled = idx === 0;
    const nextBtn = document.getElementById('nextQBtn');
    if (idx === packet.questions.length - 1) {
      nextBtn.textContent = isStrict ? 'Simpan & Selesai →' : 'Periksa & Selesai →';
    } else {
      nextBtn.textContent = 'Simpan & Lanjutkan →';
    }

    const flagBtn = document.getElementById('flagQBtn');
    const isFlag = currentSession.flagged[idx];
    flagBtn.classList.toggle('is-flagged', isFlag);
    flagBtn.textContent = isFlag ? '⚑ Ditandai Ragu' : '⚑ Ragu-ragu';
  }

  function selectOption(optIdx) {
    if (!currentSession) return;
    if (currentSession.examMode === 'bkn') {
      draftChoice = optIdx;
      renderActiveQuestion();
    } else {
      currentSession.answers[currentSession.currentIndex] = optIdx;
      draftChoice = optIdx;
      persistActiveSession();
      renderActiveQuestion();
      renderPalette();
    }
  }

  function renderPalette() {
    const packet = ALL_PACKETS_MAP[currentSession.packetId];
    const total = packet.questions.length;
    const answered = currentSession.answers.filter((a) => a !== null).length;
    const flagged = currentSession.flagged.filter(Boolean).length;
    const empty = total - answered;

    document.getElementById('statAnswered').textContent = answered;
    document.getElementById('statFlagged').textContent = flagged;
    document.getElementById('statEmpty').textContent = empty;

    const grid = document.getElementById('paletteGrid');
    const html = [];
    for (let i = 0; i < total; i++) {
      const q = packet.questions[i];
      const ans = currentSession.answers[i];
      const flg = currentSession.flagged[i];

      if (paletteFilter === 'TWK' && q.category !== 'TWK') continue;
      if (paletteFilter === 'TIU' && q.category !== 'TIU') continue;
      if (paletteFilter === 'TKP' && q.category !== 'TKP') continue;
      if (paletteFilter === 'FLAGGED' && !flg) continue;
      if (paletteFilter === 'EMPTY' && ans !== null) continue;

      const cls = ['pal-btn'];
      if (flg) cls.push('flagged');
      else if (ans !== null) cls.push('answered');
      if (i === currentSession.currentIndex) cls.push('current');

      const titleAttr = currentSession.showSubcat
        ? `Soal ${i + 1} (${q.category} — ${escapeHtml(q.subcategory)})`
        : `Soal ${i + 1} (${q.category})`;

      html.push(`<button type="button" class="${cls.join(' ')}" data-jump-idx="${i}" title="${titleAttr}">${i + 1}</button>`);
    }

    grid.innerHTML = html.length
      ? html.join('')
      : `<div style="grid-column:1/-1;text-align:center;font-size:0.8rem;color:#64748B;padding:16px 0;">Tidak ada soal pada filter ini.</div>`;

    grid.querySelectorAll('[data-jump-idx]').forEach((btn) => {
      btn.addEventListener('click', () => jumpToQuestion(Number(btn.dataset.jumpIdx)));
    });
  }

  // Exam Navigation Buttons
  document.getElementById('prevQBtn').addEventListener('click', () => {
    if (currentSession && currentSession.currentIndex > 0) {
      jumpToQuestion(currentSession.currentIndex - 1);
    }
  });

  document.getElementById('nextQBtn').addEventListener('click', () => {
    if (!currentSession) return;
    const packet = ALL_PACKETS_MAP[currentSession.packetId];
    // Commit draft in strict BKN mode
    if (currentSession.examMode === 'bkn' && draftChoice !== null) {
      currentSession.answers[currentSession.currentIndex] = draftChoice;
      persistActiveSession();
    }
    if (currentSession.currentIndex < packet.questions.length - 1) {
      jumpToQuestion(currentSession.currentIndex + 1);
    } else {
      renderPalette();
      openConfirmSubmitModal();
    }
  });

  document.getElementById('skipQBtn').addEventListener('click', () => {
    if (!currentSession) return;
    const packet = ALL_PACKETS_MAP[currentSession.packetId];
    draftChoice = currentSession.answers[currentSession.currentIndex];
    if (currentSession.currentIndex < packet.questions.length - 1) {
      jumpToQuestion(currentSession.currentIndex + 1);
    }
  });

  document.getElementById('flagQBtn').addEventListener('click', () => {
    if (!currentSession) return;
    const i = currentSession.currentIndex;
    currentSession.flagged[i] = !currentSession.flagged[i];
    persistActiveSession();
    renderActiveQuestion();
    renderPalette();
  });

  document.getElementById('clearQBtn').addEventListener('click', () => {
    if (!currentSession) return;
    currentSession.answers[currentSession.currentIndex] = null;
    draftChoice = null;
    persistActiveSession();
    renderActiveQuestion();
    renderPalette();
  });

  document.getElementById('fontDecBtn').addEventListener('click', () => {
    currentFontSize = Math.max(0.86, +(currentFontSize - 0.08).toFixed(2));
    renderActiveQuestion();
  });

  document.getElementById('fontIncBtn').addEventListener('click', () => {
    currentFontSize = Math.min(1.36, +(currentFontSize + 0.08).toFixed(2));
    renderActiveQuestion();
  });

  document.getElementById('pauseExamBtn').addEventListener('click', () => {
    if (!currentSession || currentSession.examMode === 'bkn') return;
    clearInterval(timerHandle);
    flushQuestionTime();
    persistActiveSession();
    currentSession = null;
    questionEnteredAt = null;
    renderLobbyPackets();
    showView('lobby');
  });

  // Safe Keyboard Shortcuts (ignores Cmd/Ctrl/Alt & text inputs!)
  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (examView.classList.contains('hidden') || !currentSession) return;
    if (!document.getElementById('confirmSubmitModal').classList.contains('hidden')) return;

    const key = e.key.toLowerCase();
    const packet = ALL_PACKETS_MAP[currentSession.packetId];
    if (['a', 'b', 'c', 'd', 'e'].includes(key)) {
      selectOption(['a', 'b', 'c', 'd', 'e'].indexOf(key));
    } else if (e.key === 'ArrowRight' && currentSession.currentIndex < packet.questions.length - 1) {
      jumpToQuestion(currentSession.currentIndex + 1);
    } else if (e.key === 'ArrowLeft' && currentSession.currentIndex > 0) {
      jumpToQuestion(currentSession.currentIndex - 1);
    } else if (key === 'r') {
      const i = currentSession.currentIndex;
      currentSession.flagged[i] = !currentSession.flagged[i];
      persistActiveSession();
      renderActiveQuestion();
      renderPalette();
    }
  });

  // Confirm Submit Modal
  const confirmSubmitModal = document.getElementById('confirmSubmitModal');
  function openConfirmSubmitModal() {
    const packet = ALL_PACKETS_MAP[currentSession.packetId];
    const total = packet.questions.length;
    const answered = currentSession.answers.filter((a) => a !== null).length;
    const flagged = currentSession.flagged.filter(Boolean).length;
    const empty = total - answered;

    document.getElementById('confirmStatsGrid').innerHTML = `
      <div class="ss-item ss-green"><strong>${answered}</strong><span>Terjawab</span></div>
      <div class="ss-item ss-amber"><strong>${flagged}</strong><span>Ragu-ragu</span></div>
      <div class="ss-item ss-gray"><strong>${empty}</strong><span>Kosong</span></div>
    `;
    confirmSubmitModal.classList.remove('hidden');
  }

  document.getElementById('submitExamBtn').addEventListener('click', openConfirmSubmitModal);
  document.getElementById('confirmFinishNowBtn').addEventListener('click', () => {
    confirmSubmitModal.classList.add('hidden');
    finalizeExam(false);
  });

  // ===========================
  // Finalize & Compute Deep Evaluation
  // ===========================
  function finalizeExam(isTimeout) {
    clearInterval(timerHandle);
    flushQuestionTime();
    const sess = currentSession;
    const packet = ALL_PACKETS_MAP[sess.packetId];
    const pw = PATHWAYS[sess.pathwayId] || PATHWAYS.umum;

    const scores = { TWK: 0, TIU: 0, TKP: 0, SKB: 0 };
    const maxByCat = { TWK: 0, TIU: 0, TKP: 0, SKB: 0 };
    const subcatStats = {};

    let optimalCount = 0;
    let emptyCount = 0;

    packet.questions.forEach((q, idx) => {
      const ans = sess.answers[idx];
      let earned = 0;
      const maxPt = 5;
      maxByCat[q.category] = (maxByCat[q.category] || 0) + maxPt;

      if (ans === null) {
        emptyCount++;
        earned = 0;
      } else if (q.category === 'TKP') {
        earned = q.scores[ans] || 0;
        if (earned === 5) optimalCount++;
      } else {
        earned = ans === q.correct ? 5 : 0;
        if (earned === 5) optimalCount++;
      }

      scores[q.category] = (scores[q.category] || 0) + earned;

      const skKey = `${q.category}::${q.subcategory}`;
      if (!subcatStats[skKey]) {
        subcatStats[skKey] = { category: q.category, subcategory: q.subcategory, earned: 0, max: 0, count: 0, optimal: 0 };
      }
      subcatStats[skKey].earned += earned;
      subcatStats[skKey].max += maxPt;
      subcatStats[skKey].count += 1;
      if (earned === 5) subcatStats[skKey].optimal += 1;
    });

    const totalScore = packet.type === 'SKD'
      ? scores.TWK + scores.TIU + scores.TKP
      : scores.SKB;
    const maxScore = packet.maxScore;
    const scale100 = (totalScore / maxScore) * 100;

    let passed = true;
    let verdictNote = '';
    if (packet.type === 'SKD') {
      if (pw.isRankOnly) {
        passed = true;
        verdictNote = `Jalur ${pw.label} menggunakan pemeringkatan terbaik pada formasi khusus. Skor total ${profile.name}: ${totalScore}/${maxScore}.`;
      } else if (pw.id === 'umum') {
        const okTwk = scores.TWK >= pw.twkMin;
        const okTiu = scores.TIU >= pw.tiuMin;
        const okTkp = scores.TKP >= pw.tkpMin;
        passed = okTwk && okTiu && okTkp;
        const failedList = [];
        if (!okTwk) failedList.push(`TWK (${scores.TWK} < ${pw.twkMin})`);
        if (!okTiu) failedList.push(`TIU (${scores.TIU} < ${pw.tiuMin})`);
        if (!okTkp) failedList.push(`TKP (${scores.TKP} < ${pw.tkpMin})`);
        verdictNote = passed
          ? `Selamat ${profile.name}! Ketiga subtes memenuhi nilai ambang batas jalur ${pw.label}. Pertahankan skor tinggi untuk menembus peringkat 3× formasi menuju SKB.`
          : `Belum memenuhi ambang batas jalur ${pw.label} pada: ${failedList.join(', ')}. Fokuskan drilling pada subkategori prioritas di bawah.`;
      } else {
        const okTotal = totalScore >= pw.totalMin;
        const okTiu = scores.TIU >= pw.tiuMin;
        passed = okTotal && okTiu;
        verdictNote = passed
          ? `Selamat ${profile.name}! Nilai kumulatif (${totalScore} ≥ ${pw.totalMin}) dan TIU (${scores.TIU} ≥ ${pw.tiuMin}) memenuhi ambang batas jalur ${pw.label}.`
          : `Belum memenuhi syarat jalur ${pw.label} (Syarat: Kumulatif ≥ ${pw.totalMin} dan TIU ≥ ${pw.tiuMin}).`;
      }
    } else {
      verdictNote = `Skor SKB CAT milik ${profile.name} adalah ${totalScore}/${maxScore} (Skala 100: ${scale100.toFixed(2)}). SKB memiliki bobot 60% pada integrasi nilai akhir CPNS.`;
    }

    const remFinal = getRemainingSeconds();
    const timeUsed = Math.max(1, sess.totalSeconds - remFinal);
    const record = {
      id: `eval-${Date.now()}`,
      packetId: packet.id,
      packetTitle: packet.title,
      type: packet.type,
      examMode: sess.examMode || 'latihan',
      pathwayId: pw.id,
      pathwayLabel: pw.label,
      userName: profile.name,
      instansi: profile.instansi,
      finishedAt: new Date().toISOString(),
      isTimeout,
      totalScore,
      maxScore,
      scale100,
      passed,
      verdictNote,
      scores,
      maxByCat,
      optimalCount,
      emptyCount,
      totalQuestions: packet.questions.length,
      timeUsed,
      answers: [...sess.answers],
      timeSpent: sess.timeSpent.map((v) => Math.round(v)),
      subcatArray: Object.values(subcatStats)
    };

    historyList.unshift(record);
    if (historyList.length > 30) historyList = historyList.slice(0, 30);
    saveJSON(STORAGE_KEYS.HISTORY, historyList);

    delete savedSessions[packet.id];
    saveJSON(STORAGE_KEYS.ACTIVE, savedSessions);
    currentSession = null;
    questionEnteredAt = null;
    draftChoice = null;

    renderLobbyPackets();
    openEvaluation(record);
  }

  // ===========================
  // Render Evaluation View (with Cascaded Dynamic Filters!)
  // ===========================
  function populateSubcatFilterForCategory(packet, selectedCat) {
    const revSub = document.getElementById('revSubcatFilter');
    const subs = [...new Set(
      packet.questions
        .filter((q) => selectedCat === 'ALL' || q.category === selectedCat)
        .map((q) => q.subcategory)
    )];
    revSub.innerHTML = `<option value="ALL">Semua Subkategori (${subs.length})</option>` +
      subs.map((s) => `<option value="${escapeHtml(s)}">${escapeHtml(s)}</option>`).join('');
    revSub.value = 'ALL';
  }

  function openEvaluation(rec) {
    currentEvalRecord = rec;
    const packet = ALL_PACKETS_MAP[rec.packetId];
    const pw = PATHWAYS[rec.pathwayId] || PATHWAYS.umum;

    const banner = document.getElementById('verdictBanner');
    banner.className = 'verdict-banner ' + (rec.type === 'SKB' ? 'info' : rec.passed ? 'pass' : 'fail');
    const modeTxt = rec.examMode === 'bkn' ? 'Mode Ketat BKN' : 'Mode Latihan';
    document.getElementById('evalMetaChip').textContent =
      `${rec.userName} • ${rec.packetTitle} • ${rec.pathwayLabel} (${modeTxt})${rec.isTimeout ? ' • Waktu Habis' : ''}`;
    document.getElementById('evalVerdictTitle').textContent =
      rec.type === 'SKB'
        ? `EVALUASI SKB CAT SELESAI (${rec.scale100.toFixed(1)} / 100)`
        : rec.passed
          ? '✓ LULUS AMBANG BATAS (PASSING GRADE)'
          : '✕ BELUM MEMENUHI AMBANG BATAS';
    document.getElementById('evalVerdictSubtitle').textContent = rec.verdictNote;
    document.getElementById('evalTotalScore').textContent = rec.totalScore;
    document.getElementById('evalMaxScore').textContent = `dari ${rec.maxScore}`;

    const catGrid = document.getElementById('evalCategoryGrid');
    if (rec.type === 'SKD') {
      const specs = [
        { key: 'TWK', label: 'Tes Wawasan Kebangsaan', color: '#1464D6', pg: pw.twkMin },
        { key: 'TIU', label: 'Tes Intelegensia Umum', color: '#4F46E5', pg: pw.tiuMin },
        { key: 'TKP', label: 'Tes Karakteristik Pribadi', color: '#10B981', pg: pw.tkpMin }
      ];
      catGrid.innerHTML = specs.map((sp) => {
        const sc = rec.scores[sp.key] || 0;
        const mx = rec.maxByCat[sp.key] || 1;
        const pct = Math.min(100, (sc / mx) * 100);
        const pgPct = sp.pg ? Math.min(100, (sp.pg / mx) * 100) : null;
        const ok = sp.pg ? sc >= sp.pg : true;
        return `
          <div class="ec-card">
            <div class="ec-head">
              <span class="cat-pill ${catClass(sp.key)}">${sp.key}</span>
              ${sp.pg
                ? `<span class="${ok ? 'badge-pass' : 'badge-fail'}">${ok ? '✓ Lulus PG' : '✕ Di Bawah PG'}</span>`
                : `<span class="badge-blue">Kumulatif</span>`
              }
            </div>
            <div class="ec-score">${sc} <small>/ ${mx}</small></div>
            <div class="ec-pg">${sp.label}${sp.pg ? ` • Ambang Batas: <strong>${sp.pg}</strong>` : ''}</div>
            <div class="pg-bar-wrap">
              <div class="pg-bar-fill" style="width:${pct.toFixed(1)}%;background:${sp.color};"></div>
              ${pgPct !== null ? `<div class="pg-marker" style="left:${pgPct.toFixed(1)}%;" title="Ambang batas ${sp.pg}"></div>` : ''}
            </div>
          </div>
        `;
      }).join('');
    } else {
      const pct = Math.min(100, (rec.totalScore / rec.maxScore) * 100);
      const contrib60 = (rec.scale100 * 0.6).toFixed(2);
      catGrid.innerHTML = `
        <div class="ec-card">
          <div class="ec-head"><span class="cat-pill skb">SKB CAT</span><span class="badge-blue">${packet.isNumericHeavy ? '80 Soal Hitungan' : '100 Soal Teknis'}</span></div>
          <div class="ec-score">${rec.totalScore} <small>/ ${rec.maxScore}</small></div>
          <div class="ec-pg">Persentase Benar: <strong>${pct.toFixed(1)}%</strong></div>
          <div class="pg-bar-wrap"><div class="pg-bar-fill" style="width:${pct.toFixed(1)}%;background:#F59E0B;"></div></div>
        </div>
        <div class="ec-card">
          <div class="ec-head"><span class="cat-pill twk">KONTRIBUSI AKHIR</span><span class="badge-pass">Bobot 60%</span></div>
          <div class="ec-score">${contrib60} <small>/ 60.00 poin</small></div>
          <div class="ec-pg">Nilai mentah skala 100: <strong>${rec.scale100.toFixed(2)}</strong></div>
          <div class="pg-bar-wrap"><div class="pg-bar-fill" style="width:${pct.toFixed(1)}%;background:#1464D6;"></div></div>
        </div>
      `;
    }

    const avgSec = (rec.timeUsed / rec.totalQuestions).toFixed(1);
    document.getElementById('evalKpiRow').innerHTML = `
      <div class="kpi-card"><span>Waktu Terpakai</span><strong>${formatHMS(rec.timeUsed)}</strong></div>
      <div class="kpi-card"><span>Rata-rata / Soal</span><strong>${avgSec} detik</strong></div>
      <div class="kpi-card"><span>Jawaban Benar / Poin 5</span><strong>${rec.optimalCount} / ${rec.totalQuestions}</strong></div>
      <div class="kpi-card"><span>Tidak Dijawab (Kosong)</span><strong>${rec.emptyCount} soal</strong></div>
    `;

    const subWrap = document.getElementById('subcatBreakdownList');
    subWrap.innerHTML = rec.subcatArray.map((s) => {
      const pct = Math.round((s.earned / s.max) * 100);
      const color = pct >= 75 ? '#10B981' : pct >= 55 ? '#F59E0B' : '#DC2626';
      const tag = pct >= 75 ? '<span class="badge-pass">Kuat</span>' : pct >= 55 ? '<span class="badge-amber">Cukup</span>' : '<span class="badge-fail">Perlu Drilling</span>';
      return `
        <div class="sb-item">
          <div class="sb-top">
            <div class="sb-top-left">
              <span class="cat-pill ${catClass(s.category)}">${s.category}</span>
              <strong>${escapeHtml(s.subcategory)}</strong>
              <span style="color:#64748B;font-size:0.78rem;">(${s.count} soal)</span>
            </div>
            <div style="display:flex;align-items:center;gap:8px;">
              <strong>${s.earned}/${s.max} (${pct}%)</strong>
              ${tag}
            </div>
          </div>
          <div class="sb-bar"><div class="sb-fill" style="width:${pct}%;background:${color};"></div></div>
        </div>
      `;
    }).join('');

    const weakest = [...rec.subcatArray]
      .sort((a, b) => (a.earned / a.max) - (b.earned / b.max))
      .slice(0, 3);
    document.getElementById('weakestRecommendations').innerHTML = weakest.map((w, i) => {
      const pct = Math.round((w.earned / w.max) * 100);
      return `
        <div class="reco-item">
          <strong>#${i + 1} ${w.category} — ${escapeHtml(w.subcategory)}</strong>
          <span>Penguasaan saat ini <b>${pct}%</b> (${w.earned}/${w.max} poin). Pelajari pembahasan salah pada filter subkategori di bawah.</span>
        </div>
      `;
    }).join('');

    const slowest = rec.timeSpent
      .map((sec, idx) => ({ idx, sec, q: packet.questions[idx] }))
      .sort((a, b) => b.sec - a.sec)
      .slice(0, 5);

    document.getElementById('slowestQuestionsList').innerHTML = slowest.map((item) => {
      const ans = rec.answers[item.idx];
      const earned = ans === null ? 0 : (item.q.category === 'TKP' ? item.q.scores[ans] : (ans === item.q.correct ? 5 : 0));
      return `
        <div class="slow-item">
          <div>
            <strong>Soal #${item.idx + 1} (${item.q.category} • ${escapeHtml(item.q.subcategory)})</strong>
            <span style="color:#64748B;">Hasil: +${earned} poin</span>
          </div>
          <span class="badge-amber">${formatDurationShort(item.sec)}</span>
        </div>
      `;
    }).join('');

    // Populate cascaded Review Filters
    const revCat = document.getElementById('revCatFilter');
    const cats = [...new Set(packet.questions.map((q) => q.category))];
    revCat.innerHTML = `<option value="ALL">Semua Kategori (${packet.questions.length})</option>` +
      cats.map((c) => `<option value="${c}">${c}</option>`).join('');
    revCat.value = 'ALL';
    populateSubcatFilterForCategory(packet, 'ALL');
    document.getElementById('revStatusFilter').value = 'ALL';
    renderReviewList();

    showView('evaluation');
  }

  function renderReviewList() {
    if (!currentEvalRecord) return;
    const rec = currentEvalRecord;
    const packet = ALL_PACKETS_MAP[rec.packetId];
    const catVal = document.getElementById('revCatFilter').value;
    const subVal = document.getElementById('revSubcatFilter').value;
    const stVal = document.getElementById('revStatusFilter').value;
    const letters = ['A', 'B', 'C', 'D', 'E'];

    const filtered = [];
    packet.questions.forEach((q, idx) => {
      const ans = rec.answers[idx];
      const earned = ans === null ? 0 : (q.category === 'TKP' ? q.scores[ans] : (ans === q.correct ? 5 : 0));
      const isOptimal = earned === 5;
      const isEmpty = ans === null;

      if (catVal !== 'ALL' && q.category !== catVal) return;
      if (subVal !== 'ALL' && q.subcategory !== subVal) return;
      if (stVal === 'CORRECT' && !isOptimal) return;
      if (stVal === 'WRONG' && isOptimal) return;
      if (stVal === 'EMPTY' && !isEmpty) return;

      filtered.push({ q, idx, ans, earned });
    });

    document.getElementById('reviewCountLabel').textContent =
      `Menampilkan ${filtered.length} dari ${packet.questions.length} soal`;

    const wrap = document.getElementById('reviewQuestionsList');
    if (!filtered.length) {
      wrap.innerHTML = `<p style="color:#64748B;text-align:center;padding:24px;">Tidak ada soal yang cocok dengan filter ini.</p>`;
      return;
    }

    wrap.innerHTML = filtered.map(({ q, idx, ans, earned }) => {
      const pillCls = earned === 5 ? 'badge-pass' : earned >= 3 ? 'badge-amber' : 'badge-fail';
      const userLabel = ans !== null ? `Pilihanmu: ${letters[ans]}` : 'Kosong';
      const dur = formatDurationShort(rec.timeSpent[idx] || 0);
      const isFigural = Array.isArray(q.optionSvgs) && q.optionSvgs.length === 5;

      const optsHtml = q.options.map((opt, oIdx) => {
        const isUser = ans === oIdx;
        let cls = 'rev-opt';
        let rightTag = '';

        if (q.category === 'TKP') {
          const pt = q.scores[oIdx];
          if (pt === 5) cls += ' is-correct';
          if (isUser) cls += ' is-user-pick';
          rightTag = `<span class="${pt === 5 ? 'badge-pass' : 'badge-gray'}">Poin ${pt}${isUser ? ' • Jawabanmu' : ''}</span>`;
        } else {
          const isKey = oIdx === q.correct;
          if (isKey) cls += ' is-correct';
          else if (isUser && !isKey) cls += ' is-user-wrong';
          if (isKey && isUser) rightTag = '<span class="badge-pass">✓ Kunci &amp; Jawabanmu</span>';
          else if (isKey) rightTag = '<span class="badge-pass">✓ Kunci</span>';
          else if (isUser) rightTag = '<span class="badge-fail">✕ Jawabanmu</span>';
        }

        if (isFigural) {
          return `<div class="${cls}"><strong>${letters[oIdx]}</strong><div>${q.optionSvgs[oIdx]}</div>${rightTag}</div>`;
        }
        return `<div class="${cls}"><span><strong>${letters[oIdx]}.</strong> ${escapeHtml(opt)}</span>${rightTag}</div>`;
      }).join('');

      return `
        <article class="rev-card">
          <div class="rev-head">
            <div class="rev-head-left">
              <strong>Soal #${idx + 1}</strong>
              <span class="cat-pill ${catClass(q.category)}">${q.category}</span>
              <span class="subcat-pill">${escapeHtml(q.subcategory)}</span>
              <span class="diff-pill">${q.difficulty || 'HOTS'}</span>
            </div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span class="badge-gray">⏱ ${dur}</span>
              <span class="${pillCls}">+${earned} Poin • ${userLabel}</span>
            </div>
          </div>
          <div class="rev-qtext">${escapeHtml(q.text)}</div>
          ${q.svg ? `<div class="q-svg-container">${q.svg}</div>` : ''}
          <div class="rev-options ${isFigural ? 'rev-options--figural' : ''}">${optsHtml}</div>
          <div class="rev-explain">
            <strong>Pembahasan:</strong> ${escapeHtml(q.explanation)}
          </div>
        </article>
      `;
    }).join('');
  }

  document.getElementById('revCatFilter').addEventListener('change', (e) => {
    if (!currentEvalRecord) return;
    const packet = ALL_PACKETS_MAP[currentEvalRecord.packetId];
    populateSubcatFilterForCategory(packet, e.target.value);
    renderReviewList();
  });

  ['revSubcatFilter', 'revStatusFilter'].forEach((id) => {
    document.getElementById(id).addEventListener('change', renderReviewList);
  });

  document.getElementById('printEvalBtn').addEventListener('click', () => window.print());

  document.getElementById('backToLobbyFromEval').addEventListener('click', () => {
    renderLobbyPackets();
    showView('lobby');
  });

  document.getElementById('retakeExamBtn').addEventListener('click', () => {
    if (currentEvalRecord) startNewExam(currentEvalRecord.packetId);
  });

  document.getElementById('goIntegrationBtn').addEventListener('click', () => {
    if (currentEvalRecord) {
      if (currentEvalRecord.type === 'SKD') {
        document.getElementById('intSkdInput').value = currentEvalRecord.totalScore;
      } else {
        document.getElementById('intSkbInput').value = currentEvalRecord.totalScore;
        document.getElementById('intSkbMaxSelect').value = String(currentEvalRecord.maxScore);
      }
    }
    showView('lobby');
    switchLobbyTab('riwayat');
  });

  // ===========================
  // History & 40/60 Integration Calculator (CAT + Non-CAT)
  // ===========================
  const intSkdInput = document.getElementById('intSkdInput');
  const intSkbInput = document.getElementById('intSkbInput');
  const intSkbMaxSelect = document.getElementById('intSkbMaxSelect');
  const intSkbCatShare = document.getElementById('intSkbCatShare');
  const intNonCatInput = document.getElementById('intNonCatInput');
  const intNonCatGroup = document.getElementById('intNonCatGroup');

  function updateIntegrationCalc() {
    const skd = Math.max(0, Math.min(550, Number(intSkdInput.value) || 0));
    const skbMax = Number(intSkbMaxSelect.value) || 500;
    const skbCatRaw = Math.max(0, Math.min(skbMax, Number(intSkbInput.value) || 0));
    const catSharePct = Number(intSkbCatShare.value) || 100;
    const nonCatScore = Math.max(0, Math.min(100, Number(intNonCatInput.value) || 0));

    intNonCatGroup.style.opacity = catSharePct === 100 ? '0.45' : '1';
    intNonCatInput.disabled = catSharePct === 100;

    const skbCatScale100 = (skbCatRaw / skbMax) * 100;
    const skbCombined100 = (skbCatScale100 * (catSharePct / 100)) + (nonCatScore * ((100 - catSharePct) / 100));

    const skdWeighted = (skd / 550) * 100 * 0.4;
    const skbWeighted = skbCombined100 * 0.6;
    const finalTotal = skdWeighted + skbWeighted;

    document.getElementById('intSkbCombinedDisplay').value = skbCombined100.toFixed(2);
    document.getElementById('intSkdWeighted').textContent = skdWeighted.toFixed(2);
    document.getElementById('intSkbWeighted').textContent = skbWeighted.toFixed(2);
    document.getElementById('intFinalScore').textContent = finalTotal.toFixed(2);
  }

  [intSkdInput, intSkbInput, intSkbMaxSelect, intSkbCatShare, intNonCatInput].forEach((el) => {
    el.addEventListener('input', updateIntegrationCalc);
    el.addEventListener('change', updateIntegrationCalc);
  });

  function renderHistory() {
    const wrap = document.getElementById('historyList');
    if (!historyList.length) {
      wrap.innerHTML = `
        <div class="eval-panel" style="text-align:center;color:#64748B;">
          Belum ada riwayat ujian. Kerjakan salah satu paket SKD atau SKB terlebih dahulu untuk melihat riwayat &amp; integrasi nilai otomatis!
        </div>`;
      return;
    }

    const lastSkd = historyList.find((h) => h.type === 'SKD');
    if (lastSkd) {
      document.getElementById('intSkdFromHistory').textContent =
        `Skor SKD terakhir Anda: ${lastSkd.totalScore}/550 (${lastSkd.packetTitle})`;
    }

    wrap.innerHTML = historyList.map((h) => {
      const dt = new Date(h.finishedAt).toLocaleString('id-ID', {
        day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
      });
      const detail = h.type === 'SKD'
        ? `TWK ${h.scores.TWK} • TIU ${h.scores.TIU} • TKP ${h.scores.TKP} | Total ${h.totalScore}/${h.maxScore}`
        : `Skor ${h.totalScore}/${h.maxScore} (Skala 100: ${h.scale100.toFixed(1)})`;

      return `
        <div class="history-item">
          <div class="history-item__info">
            <strong>${escapeHtml(h.packetTitle)}</strong>
            <span>${dt} • ${h.pathwayLabel} • Waktu ${formatHMS(h.timeUsed)}</span>
            <span style="display:block;color:#0B254B;font-weight:700;margin-top:2px;">${detail}</span>
          </div>
          <div class="history-item__right">
            ${h.type === 'SKD'
              ? `<span class="${h.passed ? 'badge-pass' : 'badge-fail'}">${h.passed ? '✓ LULUS PG' : '✕ BELUM PG'}</span>`
              : `<span class="badge-amber">SKB 60%</span>`
            }
            <button type="button" class="btn btn--outline btn--sm" data-use-in-calc="${h.id}">Pakai di Kalkulator</button>
            <button type="button" class="btn btn--primary btn--sm" data-view-history="${h.id}">Lihat Evaluasi</button>
          </div>
        </div>
      `;
    }).join('');

    wrap.querySelectorAll('[data-view-history]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const rec = historyList.find((h) => h.id === btn.dataset.viewHistory);
        if (rec) openEvaluation(rec);
      });
    });

    wrap.querySelectorAll('[data-use-in-calc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const rec = historyList.find((h) => h.id === btn.dataset.useInCalc);
        if (!rec) return;
        if (rec.type === 'SKD') {
          intSkdInput.value = rec.totalScore;
        } else {
          intSkbMaxSelect.value = String(rec.maxScore);
          intSkbInput.value = rec.totalScore;
        }
        updateIntegrationCalc();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
  }

  document.getElementById('clearHistoryBtn').addEventListener('click', () => {
    if (!historyList.length) return;
    if (confirm('Hapus seluruh riwayat ujian tersimpan?')) {
      historyList = [];
      saveJSON(STORAGE_KEYS.HISTORY, historyList);
      renderHistory();
      renderLobbyPackets();
    }
  });

  // Modal Close Wiring
  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      confirmSubmitModal.classList.add('hidden');
      profileModal.classList.add('hidden');
    });
  });

  [confirmSubmitModal, profileModal].forEach((m) => {
    m.addEventListener('click', (e) => {
      if (e.target === m) m.classList.add('hidden');
    });
  });

  // Boot App
  syncProfileUI();
  renderLobbyPackets();
  updateIntegrationCalc();
})();
