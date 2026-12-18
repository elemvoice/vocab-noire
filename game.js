// game.js — THE B2 CASEFILES complete logic
// Requires window.QUESTION_BANK from questions.js

(function () {
  'use strict';

  // ---------------------------------------------------------------
  // CHARACTER / VOICE ASSETS MAPPING
  // ---------------------------------------------------------------
  const CHARACTERS = {
    'cat.png':   { img: 'cat.png',   voice: 'catvoice.mp3'   },
    'girl1.png': { img: 'girl1.png', voice: 'girl1voice.mp3' },
    'girl2.png': { img: 'girl2.png', voice: 'girl2voice.mp3' },
    'man1.png':  { img: 'man1.png',  voice: 'man1voice.mp3'  },
    'man2.png':  { img: 'man2.png',  voice: 'man2voice.mp3'  },
    'man3.png':  { img: 'man3.png',  voice: 'man3voice.mp3'  }
  };

  // ---------------------------------------------------------------
  // CUMULATIVE POINTS & 7-RANK CAREER SYSTEM
  // ---------------------------------------------------------------
  const RANKS = [
    { name: 'Rookie Informant',    min: 0,      max: 5000   },
    { name: 'Night Beat Cop',      min: 5000,   max: 18000  },
    { name: 'Shadow Sleuth',       min: 18000,  max: 40000  },
    { name: 'Private Eye',         min: 40000,  max: 80000  },
    { name: 'Homicide Inspector',  min: 80000,  max: 150000 },
    { name: 'The Grey Ghost',      min: 150000, max: 250000 },
    { name: 'Chief of the Bureau', min: 250000, max: Infinity }
  ];

  function getRankForPoints(points) {
    for (let i = 0; i < RANKS.length; i++) {
      if (points >= RANKS[i].min && points < RANKS[i].max) {
        return RANKS[i];
      }
    }
    return RANKS[RANKS.length - 1];
  }

  function getNextRankPoints(points) {
    const rank = getRankForPoints(points);
    if (rank.max === Infinity) return null;
    return rank.max;
  }

  // ---------------------------------------------------------------
  // STATE
  // ---------------------------------------------------------------
  const state = {
    name: '',
    avatar: 'cat.png',
    musicOn: true,
    sfxOn: true,
    musicStarted: false,
    mode: null,
    length: null,
    questions: [],
    currentIndex: 0,
    score: 0,
    streak: 0,
    bestStreak: 0,
    correctCount: 0,
    totalAnswered: 0,
    totalTime: 0,
    timer: null,
    timeLeft: 30,
    turnStartTime: 0,
    roundStartTime: 0,
    usedDef: false,
    used5050: false,
    currentItem: null,
    currentSentenceText: '',
    currentCorrectPhrase: '',
    currentDefinition: '',
    answered: false,
    clueUsedThisQuestion: false,
    fiftyUsedThisQuestion: false,
    mistakes: [],
    totalPoints: 0
  };

  // ---------------------------------------------------------------
  // PERSISTENCE
  // ---------------------------------------------------------------
  const STORAGE_KEY = 'b2casefiles_profile_v1';
  const SETTINGS_KEY = 'b2casefiles_settings_v1';
  const STATS_KEY = 'b2casefiles_stats_v1';

  function saveProfile() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      name: state.name,
      avatar: state.avatar
    }));
  }

  function loadProfile() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return false;
      const data = JSON.parse(raw);
      if (!data || !data.name) return false;
      state.name = data.name;
      state.avatar = CHARACTERS[data.avatar] ? data.avatar : 'cat.png';
      return true;
    } catch (e) {
      return false;
    }
  }

  function saveSettings() {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify({
      musicOn: state.musicOn,
      sfxOn: state.sfxOn
    }));
  }

  function loadSettings() {
    try {
      const raw = localStorage.getItem(SETTINGS_KEY);
      if (!raw) return;
      const data = JSON.parse(raw);
      if (typeof data.musicOn === 'boolean') state.musicOn = data.musicOn;
      if (typeof data.sfxOn === 'boolean') state.sfxOn = data.sfxOn;
    } catch (e) { /* ignore */ }
  }

  function loadStats() {
    try {
      const raw = localStorage.getItem(STATS_KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (e) {
      return null;
    }
  }

  function saveStats(stats) {
    localStorage.setItem(STATS_KEY, JSON.stringify(stats));
  }

  function ensureStats() {
    let stats = loadStats();
    if (!stats) {
      stats = {
        hotLeadsSolved: 0,
        stakeoutsFinished: 0,
        correct: 0,
        total: 0,
        totalTime: 0,
        bestStreak: 0,
        highestScore: 0,
        totalPoints: 0,
        consecutiveCorrect: 0
      };
      saveStats(stats);
    }
    if (typeof stats.totalPoints !== 'number') stats.totalPoints = 0;
    if (typeof stats.consecutiveCorrect !== 'number') stats.consecutiveCorrect = 0;
    if (typeof stats.bestStreak !== 'number') stats.bestStreak = 0;
    state.totalPoints = stats.totalPoints;
    return stats;
  }

  // Increment consecutive correct answers + persist all-time best
  function bumpConsecutiveCorrect() {
    const stats = ensureStats();
    stats.consecutiveCorrect = (stats.consecutiveCorrect || 0) + 1;
    if (stats.consecutiveCorrect > (stats.bestStreak || 0)) {
      stats.bestStreak = stats.consecutiveCorrect;
    }
    saveStats(stats);
    return stats.consecutiveCorrect;
  }

  // Reset consecutive correct on wrong answer / timeout
  function resetConsecutiveCorrect() {
    const stats = ensureStats();
    stats.consecutiveCorrect = 0;
    saveStats(stats);
  }

  function addPoints(amount) {
    const stats = ensureStats();
    stats.totalPoints = (stats.totalPoints || 0) + amount;
    if (stats.totalPoints < 0) stats.totalPoints = 0;
    saveStats(stats);
    state.totalPoints = stats.totalPoints;
  }

  // ---------------------------------------------------------------
  // AUDIO — background music
  // ---------------------------------------------------------------
  const bgMusic = document.getElementById('bg-music');

  function tryPlayMusic() {
    if (!state.musicOn) return;
    if (!bgMusic) return;
    bgMusic.volume = 0.25;
    const p = bgMusic.play();
    if (p && p.then) {
      p.then(() => { state.musicStarted = true; }).catch(() => {});
    }
  }

  function startMusicOnFirstInteraction() {
    tryPlayMusic();
    const unlock = function () {
      if (state.musicOn && bgMusic && bgMusic.paused) {
        bgMusic.volume = 0.25;
        const p = bgMusic.play();
        if (p && p.catch) p.catch(() => {});
        state.musicStarted = true;
      }
      document.removeEventListener('pointerdown', unlock, true);
      document.removeEventListener('keydown', unlock, true);
      document.removeEventListener('touchstart', unlock, true);
    };
    document.addEventListener('pointerdown', unlock, true);
    document.addEventListener('keydown', unlock, true);
    document.addEventListener('touchstart', unlock, true);
  }

  function updateMusicIcon() {
    const btn = document.getElementById('btn-music');
    if (!btn) return;
    if (state.musicOn) btn.classList.remove('muted');
    else btn.classList.add('muted');
  }

  function toggleMusic() {
    state.musicOn = !state.musicOn;
    if (state.musicOn) {
      bgMusic.volume = 0.25;
      state.musicStarted = true;
      const p = bgMusic.play();
      if (p && p.catch) p.catch(() => {});
    } else {
      bgMusic.pause();
    }
    updateMusicIcon();
    saveSettings();
    const toggleBtn = document.getElementById('toggle-music');
    if (toggleBtn) {
      toggleBtn.textContent = state.musicOn ? 'ON' : 'OFF';
      toggleBtn.classList.toggle('on', state.musicOn);
    }
  }

  // ---------------------------------------------------------------
  // WEB AUDIO SYNTH SFX
  // ---------------------------------------------------------------
  let audioCtx = null;

  function getCtx() {
    if (!audioCtx) {
      try {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      } catch (e) {
        audioCtx = null;
      }
    }
    return audioCtx;
  }

  function vibrate(ms) {
    if (navigator.vibrate) {
      try { navigator.vibrate(ms); } catch (e) { /* ignore */ }
    }
  }

function sfxClick() {
    if (!state.sfxOn) return;
    const ctx = getCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(950, now);
    osc.frequency.exponentialRampToValueAtTime(140, now + 0.022);
    gain.gain.setValueAtTime(0.22, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.022);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.025);
  }
  function sfxCorrect() {
    if (!state.sfxOn) return;
    const ctx = getCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const freqs = [261.63, 329.63, 392.00, 523.25];
    freqs.forEach((f, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, now + i * 0.05);
      gain.gain.setValueAtTime(0.0001, now + i * 0.05);
      gain.gain.exponentialRampToValueAtTime(0.13, now + i * 0.05 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.05 + 0.55);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.05);
      osc.stop(now + i * 0.05 + 0.6);
    });
  }
  function sfxWrong() {
    if (!state.sfxOn) return;
    const ctx = getCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(180, now);
    osc.frequency.linearRampToValueAtTime(90, now + 0.35);
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.42);
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = 'square';
    osc2.frequency.setValueAtTime(100, now + 0.15);
    osc2.frequency.linearRampToValueAtTime(60, now + 0.4);
    gain2.gain.setValueAtTime(0.12, now + 0.15);
    gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
    osc2.connect(gain2);
    gain2.connect(ctx.destination);
    osc2.start(now + 0.15);
    osc2.stop(now + 0.46);
  }

  function sfxLifeline() {
    if (!state.sfxOn) return;
    const ctx = getCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1400, now);
    osc.frequency.setValueAtTime(1100, now + 0.12);
    gain.gain.setValueAtTime(0.09, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.24);
  }

  function sfxTick() {
    if (!state.sfxOn) return;
    const ctx = getCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(2200, now);
    gain.gain.setValueAtTime(0.07, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.04);
  }

  function sfxTimeUp() {
    if (!state.sfxOn) return;
    const ctx = getCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    [0, 0.22].forEach((offset) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(420, now + offset);
      osc.frequency.linearRampToValueAtTime(300, now + offset + 0.18);
      gain.gain.setValueAtTime(0.16, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.2);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + 0.22);
    });
  }

  function sfxCountdownBeep() {
    if (!state.sfxOn) return;
    const ctx = getCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(880, now);
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.16);
  }

  function sfxVictory() {
    if (!state.sfxOn) return;
    const ctx = getCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99];
    notes.forEach((f, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      const t = now + i * 0.12;
      osc.frequency.setValueAtTime(f, t);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.14, t + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.52);
    });
    const chordT = now + notes.length * 0.12;
    [523.25, 659.25, 783.99, 1046.5].forEach((f) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, chordT);
      gain.gain.setValueAtTime(0.0001, chordT);
      gain.gain.exponentialRampToValueAtTime(0.11, chordT + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, chordT + 1.1);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(chordT);
      osc.stop(chordT + 1.2);
    });
  }

  function sfxPrinter(durationMs) {
    if (!state.sfxOn) return;
    const ctx = getCtx();
    if (!ctx) return;
    const total = durationMs || 1500;
    const start = ctx.currentTime;
    const end = start + total / 1000;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(80, start);
    gain.gain.setValueAtTime(0.05, start);
    gain.gain.setValueAtTime(0.05, end - 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, end);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(end + 0.02);

    let t = start;
    while (t < end) {
      const clickOsc = ctx.createOscillator();
      const clickGain = ctx.createGain();
      clickOsc.type = 'square';
      clickOsc.frequency.setValueAtTime(1600 + Math.random() * 400, t);
      clickGain.gain.setValueAtTime(0.035, t);
      clickGain.gain.exponentialRampToValueAtTime(0.001, t + 0.015);
      clickOsc.connect(clickGain);
      clickGain.connect(ctx.destination);
      clickOsc.start(t);
      clickOsc.stop(t + 0.02);
      t += 0.045;
    }
  }

  // ---------------------------------------------------------------
  // CHARACTER VOICE PLAYBACK
  // ---------------------------------------------------------------
  let currentVoiceAudio = null;

  function playCharacterVoice(voiceFile) {
    if (currentVoiceAudio) {
      try {
        currentVoiceAudio.pause();
        currentVoiceAudio.currentTime = 0;
      } catch (e) { /* ignore */ }
    }
    const audio = new Audio(voiceFile);
    audio.volume = 0.85;
    currentVoiceAudio = audio;
    const p = audio.play();
    if (p && p.catch) p.catch(() => {});
  }

  // ---------------------------------------------------------------
  // GLOBAL CLICK HAPTIC + SOUND (excluding avatar options)
  // ---------------------------------------------------------------
  document.addEventListener('click', function (e) {
    const avatarOpt = e.target.closest('.avatar-option');
    if (avatarOpt) return;
    const target = e.target.closest('button, .mode-card, .profile-card, .icon-btn');
    if (target) {
      sfxClick();
      vibrate(12);
    }
  }, true);

  // ---------------------------------------------------------------
  // WELCOME MODAL
  // ---------------------------------------------------------------
  const welcomeModal = document.getElementById('welcome-modal');
  const welcomeNameInput = document.getElementById('welcome-name-input');
  const welcomeSubmit = document.getElementById('welcome-submit');
  const avatarSelector = document.getElementById('avatar-selector');

  function selectAvatarInGrid(gridEl, avatarFile, playVoice) {
    if (!gridEl) return;
    const options = gridEl.querySelectorAll('.avatar-option');
    options.forEach((opt) => {
      opt.classList.toggle('selected', opt.dataset.avatar === avatarFile);
    });
    if (playVoice) {
      vibrate(15);
      const info = CHARACTERS[avatarFile];
      if (info) playCharacterVoice(info.voice);
    }
  }

  if (avatarSelector) {
    avatarSelector.addEventListener('click', function (e) {
      const opt = e.target.closest('.avatar-option');
      if (!opt) return;
      const avatar = opt.dataset.avatar;
      state.avatar = avatar;
      selectAvatarInGrid(avatarSelector, avatar, true);
    });
  }

  if (welcomeSubmit) {
    welcomeSubmit.addEventListener('click', function () {
      const rawName = welcomeNameInput ? welcomeNameInput.value.trim() : '';
      const name = rawName || 'Detective';
      state.name = name;
      saveProfile();
      welcomeModal.classList.add('hidden');
      updateProfileUI();
    });
  }

  // ---------------------------------------------------------------
  // PROFILE UI (cumulative points + rank + all-time streak)
  // ---------------------------------------------------------------
  function updateProfileUI() {
    const stats = ensureStats();
    const points = stats.totalPoints || 0;
    const rank = getRankForPoints(points);

    const nameDisplay = document.getElementById('profile-name-display');
    const rankDisplay = document.getElementById('profile-rank-display');
    const thumb = document.getElementById('profile-avatar-thumb');
    const modalName = document.getElementById('profile-name-modal');
    const largePortrait = document.getElementById('profile-avatar-large');
    const rankTitleEl = document.getElementById('profile-rank-title');
    const pointsLabel = document.getElementById('xp-points-label');
    const fill = document.getElementById('xp-progress-fill');

    if (nameDisplay) nameDisplay.textContent = state.name || 'Detective';
    if (rankDisplay) rankDisplay.textContent = rank.name;
    if (thumb) {
      thumb.src = state.avatar;
      thumb.style.display = '';
    }
    if (modalName) modalName.textContent = state.name || 'Detective';
    if (largePortrait) {
      largePortrait.src = state.avatar;
      largePortrait.style.display = '';
    }
    if (rankTitleEl) rankTitleEl.textContent = rank.name;

    if (pointsLabel && fill) {
      const nextPoints = getNextRankPoints(points);
      if (nextPoints === null) {
        pointsLabel.textContent = points.toLocaleString() + ' points';
        fill.style.width = '100%';
      } else {
        const span = nextPoints - rank.min;
        const into = points - rank.min;
        const pct = span > 0 ? Math.max(0, Math.min(100, (into / span) * 100)) : 0;
        pointsLabel.textContent = points.toLocaleString() + ' / ' + nextPoints.toLocaleString() + ' points';
        fill.style.width = pct.toFixed(1) + '%';
      }
    }
  }

  // ---------------------------------------------------------------
  // PROFILE MODAL + AVATAR PICKER SUB-MODAL
  // ---------------------------------------------------------------
  const profileModal = document.getElementById('profile-modal');
  const btnProfile = document.getElementById('btn-profile');
  const btnProfileClose = document.getElementById('btn-profile-close');
  const btnEditName = document.getElementById('btn-edit-name');
  const profileAvatarBtn = document.getElementById('profile-avatar-btn');

  const avatarPickerModal = document.getElementById('avatar-picker-modal');
  const avatarPickerGrid = document.getElementById('avatar-picker-grid');
  const btnAvatarPickerClose = document.getElementById('btn-avatar-picker-close');

  function openProfileModal() {
    if (!profileModal) return;
    profileModal.classList.remove('hidden');
    updateProfileUI();
    renderProfileStats();
  }

  function closeProfileModal() {
    if (profileModal) profileModal.classList.add('hidden');
  }

  function openAvatarPicker() {
    if (!avatarPickerModal) return;
    avatarPickerModal.classList.remove('hidden');
    if (avatarPickerGrid) selectAvatarInGrid(avatarPickerGrid, state.avatar, false);
  }

  function closeAvatarPicker() {
    if (avatarPickerModal) avatarPickerModal.classList.add('hidden');
  }

  if (btnProfile) btnProfile.addEventListener('click', openProfileModal);
  if (btnProfileClose) btnProfileClose.addEventListener('click', closeProfileModal);
  if (profileAvatarBtn) profileAvatarBtn.addEventListener('click', openAvatarPicker);
  if (btnAvatarPickerClose) btnAvatarPickerClose.addEventListener('click', closeAvatarPicker);

  if (avatarPickerGrid) {
    avatarPickerGrid.addEventListener('click', function (e) {
      const opt = e.target.closest('.avatar-option');
      if (!opt) return;
      const avatar = opt.dataset.avatar;
      state.avatar = avatar;
      saveProfile();
      selectAvatarInGrid(avatarPickerGrid, avatar, true);
      updateProfileUI();
    });
  }

  if (btnEditName) {
    btnEditName.addEventListener('click', function () {
      const current = state.name || '';
      const next = window.prompt('Enter detective name / alias:', current);
      if (next !== null) {
        const trimmed = next.trim();
        state.name = trimmed || 'Detective';
        saveProfile();
        updateProfileUI();
      }
    });
  }

  document.querySelectorAll('.tab-btn').forEach((tab) => {
    tab.addEventListener('click', function () {
      if (tab.disabled || tab.classList.contains('disabled')) return;
      document.querySelectorAll('.tab-btn').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      renderProfileStats();
    });
  });

  function renderProfileStats() {
    const container = document.getElementById('profile-stats-content');
    if (!container) return;
    const stats = ensureStats();
    const accuracy = stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0;
    const avgTime = stats.total > 0 ? (stats.totalTime / stats.total).toFixed(2) : '0.00';
    container.innerHTML =
      '<div class="stat-card"><span>Hot Leads Solved</span><strong>' + stats.hotLeadsSolved + '</strong></div>' +
      '<div class="stat-card"><span>Stakeouts Finished</span><strong>' + stats.stakeoutsFinished + '</strong></div>' +
      '<div class="stat-card"><span>Accuracy</span><strong>' + accuracy + '%</strong></div>' +
      '<div class="stat-card"><span>Avg. Response Time</span><strong>' + avgTime + 's</strong></div>' +
      '<div class="stat-card"><span>Best Streak</span><strong>' + (stats.bestStreak || 0) + '</strong></div>' +
      '<div class="stat-card"><span>Highest Score</span><strong>' + stats.highestScore + '</strong></div>';
  }

  // ---------------------------------------------------------------
  // SETTINGS MODAL
  // ---------------------------------------------------------------
  const settingsModal = document.getElementById('settings-modal');
  const btnSettings = document.getElementById('btn-settings');
  const btnSettingsClose = document.getElementById('btn-settings-close');
  const toggleSfxBtn = document.getElementById('toggle-sfx');
  const toggleMusicBtn = document.getElementById('toggle-music');
  const btnQuitGame = document.getElementById('btn-quit-game');

  function openSettingsModal() {
    if (!settingsModal) return;
    settingsModal.classList.remove('hidden');
    if (toggleSfxBtn) {
      toggleSfxBtn.textContent = state.sfxOn ? 'ON' : 'OFF';
      toggleSfxBtn.classList.toggle('on', state.sfxOn);
    }
    if (toggleMusicBtn) {
      toggleMusicBtn.textContent = state.musicOn ? 'ON' : 'OFF';
      toggleMusicBtn.classList.toggle('on', state.musicOn);
    }
    if (btnQuitGame) {
      btnQuitGame.classList.toggle('hidden', !isInGame());
    }
  }

  function closeSettingsModal() {
    if (settingsModal) settingsModal.classList.add('hidden');
  }

  if (btnSettings) btnSettings.addEventListener('click', openSettingsModal);
  if (btnSettingsClose) btnSettingsClose.addEventListener('click', closeSettingsModal);

  if (toggleSfxBtn) {
    toggleSfxBtn.addEventListener('click', function () {
      state.sfxOn = !state.sfxOn;
      toggleSfxBtn.textContent = state.sfxOn ? 'ON' : 'OFF';
      toggleSfxBtn.classList.toggle('on', state.sfxOn);
      saveSettings();
    });
  }

  if (toggleMusicBtn) {
    toggleMusicBtn.addEventListener('click', function () {
      toggleMusic();
    });
  }

  if (btnQuitGame) {
    btnQuitGame.addEventListener('click', function () {
      closeSettingsModal();
      quitToMainMenu();
    });
  }

  // ---------------------------------------------------------------
  // SCREENS
  // ---------------------------------------------------------------
  const screens = {
    menu: document.getElementById('screen-menu'),
    setup: document.getElementById('screen-setup'),
    game: document.getElementById('screen-game'),
    results: document.getElementById('screen-results')
  };

  function showScreen(name) {
    Object.keys(screens).forEach((k) => {
      if (screens[k]) screens[k].classList.toggle('active', k === name);
    });
  }

  function isInGame() {
    return screens.game && screens.game.classList.contains('active');
  }

  // ---------------------------------------------------------------
  // MAIN MENU
  // ---------------------------------------------------------------
  const btnGame1 = document.getElementById('btn-game-1');
  if (btnGame1) {
    btnGame1.addEventListener('click', function () {
      showScreen('setup');
    });
  }

  // ---------------------------------------------------------------
  // SETUP SCREEN
  // ---------------------------------------------------------------
  const modeCards = document.querySelectorAll('.mode-card');
  const lengthBtns = document.querySelectorAll('.length-btn');
  const btnProceed = document.getElementById('btn-proceed-briefing');
  const btnSetupBack = document.getElementById('btn-setup-back');

  modeCards.forEach((card) => {
    card.addEventListener('click', function () {
      modeCards.forEach((c) => c.classList.remove('selected'));
      card.classList.add('selected');
      state.mode = card.dataset.mode;
    });
  });

  lengthBtns.forEach((btn) => {
    btn.addEventListener('click', function () {
      lengthBtns.forEach((b) => b.classList.remove('selected'));
      btn.classList.add('selected');
      state.length = parseInt(btn.dataset.length, 10);
    });
  });

  if (btnSetupBack) {
    btnSetupBack.addEventListener('click', function () {
      showScreen('menu');
    });
  }

  if (btnProceed) {
    btnProceed.addEventListener('click', function () {
      if (!state.mode) { alert('Please select a mode first.'); return; }
      if (!state.length) { alert('Please select a question count first.'); return; }
      openBriefingModal();
    });
  }

  // ---------------------------------------------------------------
  // BRIEFING MODAL
  // ---------------------------------------------------------------
  const briefingModal = document.getElementById('briefing-modal');
  const briefingTitle = document.getElementById('briefing-title');
  const briefingContent = document.getElementById('briefing-content');
  const btnStartCase = document.getElementById('btn-start-case');
  const btnBriefingBack = document.getElementById('btn-briefing-back');

  function openBriefingModal() {
    if (!briefingModal) return;
    const isHot = state.mode === 'hotlead';
    const modeLabel = isHot ? 'HOT LEAD' : 'STAKEOUT';
    if (briefingTitle) {
      briefingTitle.textContent = 'CASE BRIEFING — ' + modeLabel;
    }
    if (briefingContent) {
      const modeRule = isHot
        ? 'You have 30 seconds per question. Each lifeline can be used once per round.'
        : 'No time limit. Lifelines can be used multiple times but cost points.';
      briefingContent.innerHTML =
        '<div class="briefing-plaque">Answer ' + state.length + ' questions.</div>' +
        '<div class="briefing-plaque">' + modeRule + '</div>' +
        '<div class="briefing-plaque">Answer faster and correctly to get more points with a streak.</div>';
    }
    briefingModal.classList.remove('hidden');
  }

  function closeBriefingModal() {
    if (briefingModal) briefingModal.classList.add('hidden');
  }

  if (btnBriefingBack) {
    btnBriefingBack.addEventListener('click', function () {
      closeBriefingModal();
    });
  }

  // ---------------------------------------------------------------
  // COUNTDOWN OVERLAY
  // ---------------------------------------------------------------
  const countdownOverlay = document.getElementById('countdown-overlay');
  const countdownNumberEl = document.getElementById('countdown-number');
  let countdownTimers = [];

  function clearCountdownTimers() {
    countdownTimers.forEach((t) => clearTimeout(t));
    countdownTimers = [];
  }

  function runCountdownAndStart() {
    if (!countdownOverlay || !countdownNumberEl) {
      startRound();
      return;
    }
    clearCountdownTimers();
    countdownOverlay.classList.remove('hidden');

    const steps = ['3', '2', '1'];
    steps.forEach((digit, i) => {
      const t = setTimeout(() => {
        countdownNumberEl.textContent = digit;
        countdownNumberEl.style.animation = 'none';
        void countdownNumberEl.offsetWidth;
        countdownNumberEl.style.animation = '';
        sfxCountdownBeep();
      }, i * 1000);
      countdownTimers.push(t);
    });

    const finish = setTimeout(() => {
      countdownOverlay.classList.add('hidden');
      startRound();
    }, steps.length * 1000);
    countdownTimers.push(finish);
  }

  if (btnStartCase) {
    btnStartCase.addEventListener('click', function () {
      closeBriefingModal();
      runCountdownAndStart();
    });
  }

  // ---------------------------------------------------------------
  // RANDOMIZATION UTILITIES
  // ---------------------------------------------------------------
  function fisherYatesShuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  }

  function getQuestionBank() {
    if (typeof window.QUESTION_BANK !== 'undefined' && Array.isArray(window.QUESTION_BANK)) {
      return window.QUESTION_BANK;
    }
    if (typeof QUESTION_BANK !== 'undefined' && Array.isArray(QUESTION_BANK)) {
      return QUESTION_BANK;
    }
    return null;
  }

  function buildRoundQuestions() {
    const bank = getQuestionBank();
    if (!bank) {
      alert('Question bank not loaded. Please check questions.js.');
      return [];
    }
    const shuffledBank = fisherYatesShuffle(bank);
    const selected = shuffledBank.slice(0, state.length);
    return selected.map((item) => {
      const sentences = item.sentences || [];
      const sentenceIdx = Math.floor(Math.random() * sentences.length);
      const rawSentence = sentences[sentenceIdx] || sentences[0] || '';
      const options = fisherYatesShuffle([item.target].concat(item.distractors || []));
      return {
        target: item.target,
        hint: item.hint || '',
        rawSentence: rawSentence,
        options: options,
        raw: item
      };
    });
  }

  function parseSentence(raw) {
    const escaped = escapeHtml(raw || '');
    const re = /\[([^\]]+)\]/g;
    return escaped.replace(re, function (match, inner) {
      return '<span class="highlight-phrase">' + inner + '</span>';
    });
  }

  function renderCorrectPhrase(raw, correctPhrase) {
    const escaped = escapeHtml(raw || '');
    const escapedPhrase = escapeHtml(correctPhrase || '');
    let cleaned = escaped.replace(/\[([^\]]+)\]/g, '$1');
    if (!escapedPhrase) return cleaned;
    const re = new RegExp(escapeRegex(escapedPhrase), 'i');
    return cleaned.replace(re, function (m) {
      return '<span class="correct-highlight">' + m + '</span>';
    });
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function escapeRegex(s) {
    return String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  // ---------------------------------------------------------------
  // ROUND CONTROL
  // ---------------------------------------------------------------
  const questionTextEl = document.getElementById('question-text');
  const clueBoxEl = document.getElementById('clue-box');
  const stampClosedEl = document.getElementById('stamp-closed');
  const stampFalseEl = document.getElementById('stamp-false');
  const optionsGridEl = document.getElementById('options-grid');
  const progressCounterEl = document.getElementById('progress-counter');
  const liveScoreEl = document.getElementById('live-score');
  const multiplierBadgeEl = document.getElementById('multiplier-badge');
  const timerRingWrapper = document.querySelector('.timer-ring-wrapper');
  const timerDigitsEl = document.getElementById('timer-digits');
  const timerRingProgress = document.querySelector('.ring-progress');
  const btnHintDef = document.getElementById('btn-hint-def');
  const btnHint5050 = document.getElementById('btn-hint-5050');

  const RING_CIRCUMFERENCE = 2 * Math.PI * 34;

  function startRound() {
    state.questions = buildRoundQuestions();
    if (!state.questions.length) return;
    state.currentIndex = 0;
    state.score = 0;
    state.streak = 0;
    state.bestStreak = 0;
    state.correctCount = 0;
    state.totalAnswered = 0;
    state.totalTime = 0;
    state.usedDef = false;
    state.used5050 = false;
    state.mistakes = [];
    state.roundStartTime = Date.now();
    state.answered = false;
    state.clueUsedThisQuestion = false;
    state.fiftyUsedThisQuestion = false;

    if (btnHintDef) btnHintDef.classList.remove('lifeline-used');
    if (btnHint5050) btnHint5050.classList.remove('lifeline-used');

    showScreen('game');
    updateHUD();
    loadQuestion();
  }

  function updateHUD() {
    if (progressCounterEl) {
      progressCounterEl.textContent = (state.currentIndex + 1) + ' / ' + state.questions.length;
    }
    if (liveScoreEl) liveScoreEl.textContent = state.score;
    if (multiplierBadgeEl) multiplierBadgeEl.textContent = 'x' + streakMultiplier();
  }

  function streakMultiplier() {
    if (state.streak >= 4) return 3;
    if (state.streak >= 2) return 2;
    return 1;
  }

  function speedPoints(elapsedSec) {
    if (elapsedSec <= 5) return 200;
    if (elapsedSec <= 10) return 160;
    if (elapsedSec <= 15) return 130;
    if (elapsedSec <= 20) return 100;
    if (elapsedSec <= 25) return 70;
    return 40;
  }

  function loadQuestion() {
    clearTimer();
    state.answered = false;
    state.clueUsedThisQuestion = false;
    state.fiftyUsedThisQuestion = false;

    const item = state.questions[state.currentIndex];
    state.currentItem = item;
    state.currentSentenceText = item.rawSentence;
    state.currentCorrectPhrase = item.target;
    state.currentDefinition = item.hint || '';

    if (stampClosedEl) stampClosedEl.classList.add('hidden');
    if (stampFalseEl) stampFalseEl.classList.add('hidden');
    if (clueBoxEl) {
      clueBoxEl.classList.add('hidden');
      clueBoxEl.textContent = '';
    }

    if (questionTextEl) {
      questionTextEl.innerHTML = parseSentence(item.rawSentence);
    }

    renderOptions(item.options);
    updateLifelineButtons();

    state.turnStartTime = Date.now();
    if (state.mode === 'hotlead') {
      state.timeLeft = 30;
      if (timerRingWrapper) timerRingWrapper.style.display = '';
      updateTimerDisplay(30);
      startTimer();
    } else {
      if (timerRingWrapper) timerRingWrapper.style.display = 'none';
    }

    updateHUD();
  }

  function renderOptions(options) {
    if (!optionsGridEl) return;
    optionsGridEl.innerHTML = '';
    options.forEach((optText) => {
      const btn = document.createElement('button');
      btn.textContent = optText;
      btn.dataset.value = optText;
      btn.addEventListener('click', function () {
        if (state.answered) return;
        handleAnswer(optText, btn);
      });
      optionsGridEl.appendChild(btn);
    });
  }

  function updateLifelineButtons() {
    if (!btnHintDef || !btnHint5050) return;
    const isFirst = state.currentIndex === 0;
    const isHot = state.mode === 'hotlead';

    let defDisabled = false;
    if (isFirst) defDisabled = true;
    if (isHot && state.usedDef) defDisabled = true;
    if (state.clueUsedThisQuestion) defDisabled = true;
    if (state.score < 50) defDisabled = true;
    btnHintDef.classList.toggle('lifeline-used', defDisabled);

    let fiftyDisabled = false;
    if (isFirst) fiftyDisabled = true;
    if (isHot && state.used5050) fiftyDisabled = true;
    if (state.fiftyUsedThisQuestion) fiftyDisabled = true;
    if (state.score < 100) fiftyDisabled = true;
    btnHint5050.classList.toggle('lifeline-used', fiftyDisabled);
  }

  // ---------------------------------------------------------------
  // TIMER
  // ---------------------------------------------------------------
  function updateTimerDisplay(seconds) {
    if (timerDigitsEl) timerDigitsEl.textContent = seconds;
    if (timerRingProgress) {
      const ratio = Math.max(0, Math.min(1, seconds / 30));
      const offset = RING_CIRCUMFERENCE * (1 - ratio);
      timerRingProgress.setAttribute('stroke-dashoffset', offset);
    }
    if (timerRingWrapper) {
      if (seconds <= 5 && seconds > 0) {
        timerRingWrapper.classList.add('timer-urgent');
      } else {
        timerRingWrapper.classList.remove('timer-urgent');
      }
    }
  }

  function startTimer() {
    clearTimer();
    state.timeLeft = 30;
    updateTimerDisplay(30);
    state.timer = setInterval(function () {
      if (state.answered) return;
      state.timeLeft -= 1;
      updateTimerDisplay(state.timeLeft);
      if (state.timeLeft <= 5 && state.timeLeft > 0) {
        sfxTick();
      }
      if (state.timeLeft <= 0) {
        clearTimer();
        handleTimeout();
      }
    }, 1000);
  }

  function clearTimer() {
    if (state.timer) {
      clearInterval(state.timer);
      state.timer = null;
    }
    if (timerRingWrapper) timerRingWrapper.classList.remove('timer-urgent');
  }

  // ---------------------------------------------------------------
  // ANSWER HANDLING
  // ---------------------------------------------------------------
  function handleAnswer(selected, btnEl) {
    if (state.answered) return;
    state.answered = true;
    clearTimer();

    const elapsedSec = (Date.now() - state.turnStartTime) / 1000;
    state.totalTime += elapsedSec;
    state.totalAnswered += 1;

    const isCorrect = selected === state.currentCorrectPhrase;

    if (isCorrect) {
      sfxCorrect();
      state.correctCount += 1;
      state.streak += 1;
      if (state.streak > state.bestStreak) state.bestStreak = state.streak;
      bumpConsecutiveCorrect();

      const base = speedPoints(elapsedSec);
      const mult = streakMultiplier();
      const gained = Math.round(base * mult);
      state.score += gained;

      if (stampClosedEl) stampClosedEl.classList.remove('hidden');
      if (questionTextEl) {
        questionTextEl.innerHTML = renderCorrectPhrase(state.currentSentenceText, state.currentCorrectPhrase);
      }
      disableAllOptions();
      updateHUD();
      setTimeout(function () {
        nextQuestion();
      }, 1200);
    } else {
      sfxWrong();
      state.streak = 0;
      resetConsecutiveCorrect();
      if (stampFalseEl) stampFalseEl.classList.remove('hidden');
      logMistake(elapsedSec, 'wrong', selected);
      if (questionTextEl) {
        questionTextEl.innerHTML = renderCorrectPhrase(state.currentSentenceText, state.currentCorrectPhrase);
      }
      disableAllOptions();
      updateHUD();
      setTimeout(function () {
        nextQuestion();
      }, 1500);
    }
  }

  function handleTimeout() {
    if (state.answered) return;
    state.answered = true;
    sfxTimeUp();
    state.streak = 0;
    resetConsecutiveCorrect();
    state.totalAnswered += 1;
    state.totalTime += 30;
    if (stampFalseEl) stampFalseEl.classList.remove('hidden');
    logMistake(30, 'timeout', null);
    if (questionTextEl) {
      questionTextEl.innerHTML = renderCorrectPhrase(state.currentSentenceText, state.currentCorrectPhrase);
    }
    disableAllOptions();
    updateHUD();
    setTimeout(function () {
      nextQuestion();
    }, 1500);
  }

  function disableAllOptions() {
    if (!optionsGridEl) return;
    optionsGridEl.querySelectorAll('button').forEach((b) => {
      b.disabled = true;
    });
  }

  function logMistake(elapsedSec, reason, chosen) {
    if (!state.currentItem) return;
    state.mistakes.push({
      sentence: state.currentSentenceText || '',
      correctPhrase: state.currentCorrectPhrase,
      definition: state.currentDefinition || 'No definition available.',
      reason: reason,
      chosen: chosen || null,
      elapsed: elapsedSec
    });
  }

  // ---------------------------------------------------------------
  // NEXT QUESTION / END ROUND
  // ---------------------------------------------------------------
  function nextQuestion() {
    state.currentIndex += 1;
    if (state.currentIndex >= state.questions.length) {
      endRound();
    } else {
      loadQuestion();
    }
  }

  function endRound() {
    clearTimer();
    sfxVictory();
    const accuracy = state.totalAnswered > 0
      ? Math.round((state.correctCount / state.totalAnswered) * 100)
      : 0;
    const avgTime = state.totalAnswered > 0
      ? (state.totalTime / state.totalAnswered).toFixed(2)
      : '0.00';

    // --- FIX: add round's final score to profile.totalPoints ---
    const stats = ensureStats();
    if (state.mode === 'hotlead') stats.hotLeadsSolved += 1;
    else stats.stakeoutsFinished += 1;
    stats.correct += state.correctCount;
    stats.total += state.totalAnswered;
    stats.totalTime += state.totalTime;
    if (state.score > stats.highestScore) stats.highestScore = state.score;
    stats.totalPoints = (stats.totalPoints || 0) + state.score;
    if (stats.totalPoints < 0) stats.totalPoints = 0;
    saveStats(stats);
    state.totalPoints = stats.totalPoints;

    const finalScore = document.getElementById('final-score');
    const finalAccuracy = document.getElementById('final-accuracy');
    const finalStreak = document.getElementById('final-streak');
    const finalAvg = document.getElementById('final-avg-time');
    if (finalScore) finalScore.textContent = state.score;
    if (finalAccuracy) finalAccuracy.textContent = accuracy + '%';
    if (finalStreak) finalStreak.textContent = String(state.bestStreak);
    if (finalAvg) finalAvg.textContent = avgTime + 's';

    const paper = document.getElementById('mistake-paper');
    if (paper) paper.classList.add('hidden');
    const actions = document.getElementById('report-actions');
    if (actions) actions.classList.add('hidden');

    showScreen('results');
    updateProfileUI();
  }

  // ---------------------------------------------------------------
  // LIFELINES
  // ---------------------------------------------------------------
  if (btnHintDef) {
    btnHintDef.addEventListener('click', function () {
      if (state.answered) return;
      if (btnHintDef.classList.contains('lifeline-used')) return;
      if (state.currentIndex === 0) return;
      if (state.score < 50) return;

      sfxLifeline();
      state.score -= 50;
      state.clueUsedThisQuestion = true;
      if (state.mode === 'hotlead') state.usedDef = true;

      if (clueBoxEl) {
        clueBoxEl.textContent = state.currentDefinition || 'No definition available.';
        clueBoxEl.classList.remove('hidden');
      }
      updateLifelineButtons();
      updateHUD();
    });
  }

  if (btnHint5050) {
    btnHint5050.addEventListener('click', function () {
      if (state.answered) return;
      if (btnHint5050.classList.contains('lifeline-used')) return;
      if (state.currentIndex === 0) return;
      if (state.score < 100) return;

      sfxLifeline();
      state.score -= 100;
      state.fiftyUsedThisQuestion = true;
      if (state.mode === 'hotlead') state.used5050 = true;

      if (optionsGridEl) {
        const buttons = Array.from(optionsGridEl.querySelectorAll('button'));
        const wrongButtons = buttons.filter((b) => b.dataset.value !== state.currentCorrectPhrase);
        const shuffledWrong = fisherYatesShuffle(wrongButtons);
        shuffledWrong.slice(0, 2).forEach((b) => {
          b.disabled = true;
          b.style.opacity = '0.3';
        });
      }
      updateLifelineButtons();
      updateHUD();
    });
  }

  // ---------------------------------------------------------------
  // RESULTS BUTTONS
  // ---------------------------------------------------------------
  const btnRunAgain = document.getElementById('btn-run-again');
  const btnMainMenu = document.getElementById('btn-main-menu');
  const btnPrintReport = document.getElementById('btn-print-report');
  const mistakePaper = document.getElementById('mistake-paper');
  const mistakeList = document.getElementById('mistake-list');
  const reportActions = document.getElementById('report-actions');
  const btnCopyReport = document.getElementById('btn-copy-report');
  const btnSaveReport = document.getElementById('btn-save-report');

  if (btnRunAgain) {
    btnRunAgain.addEventListener('click', function () {
      startRound();
    });
  }

  if (btnMainMenu) {
    btnMainMenu.addEventListener('click', function () {
      quitToMainMenu();
    });
  }

  function quitToMainMenu() {
    clearTimer();
    showScreen('menu');
  }

  function cleanSentenceText(raw) {
    return String(raw || '').replace(/\[([^\]]+)\]/g, '$1');
  }

  if (btnPrintReport) {
    btnPrintReport.addEventListener('click', function () {
      if (!mistakePaper) return;
      if (state.mistakes.length === 0) {
        mistakePaper.classList.remove('hidden');
        mistakeList.innerHTML = '<div class="mistake-item"><div class="sentence">No mistakes were made. Outstanding work, detective!</div></div>';
        if (reportActions) reportActions.classList.add('hidden');
        sfxPrinter(600);
        return;
      }
      mistakePaper.classList.remove('hidden');
      mistakeList.innerHTML = '';
      state.mistakes.forEach(function (m) {
        const cleanSentence = cleanSentenceText(m.sentence);
        const yourChoiceText = m.reason === 'timeout'
          ? 'Your choice: No answer (Time expired) — WRONG'
          : 'Your choice: "' + (m.chosen || '') + '" — WRONG';
        const div = document.createElement('div');
        div.className = 'mistake-item';
        div.innerHTML =
          '<div class="sentence">' + escapeHtml(cleanSentence) + '</div>' +
          '<div class="your-choice">' + escapeHtml(yourChoiceText) + '</div>' +
          '<div class="correct-option">Correct option: ' + escapeHtml(m.correctPhrase) + '</div>' +
          '<div class="definition">Definition: ' + escapeHtml(m.definition) + '</div>';
        mistakeList.appendChild(div);
      });
      if (reportActions) reportActions.classList.remove('hidden');
      sfxPrinter(1500);
    });
  }

  function buildReportPlainText() {
    let text = 'THE B2 CASEFILES — MISTAKE REPORT\n';
    text += '========================================\n\n';
    if (state.mistakes.length === 0) {
      text += 'No mistakes were made. Outstanding work, detective!\n';
      return text;
    }
    state.mistakes.forEach(function (m, idx) {
      const cleanSentence = cleanSentenceText(m.sentence);
      const yourChoiceText = m.reason === 'timeout'
        ? 'Your choice: No answer (Time expired) — WRONG'
        : 'Your choice: "' + (m.chosen || '') + '" — WRONG';
      text += (idx + 1) + '. ' + cleanSentence + '\n';
      text += '   ' + yourChoiceText + '\n';
      text += '   Correct option: ' + m.correctPhrase + '\n';
      text += '   Definition: ' + m.definition + '\n\n';
    });
    return text;
  }

  if (btnCopyReport) {
    btnCopyReport.addEventListener('click', function () {
      const text = buildReportPlainText();
      const originalLabel = btnCopyReport.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          btnCopyReport.textContent = 'COPIED!';
          setTimeout(function () {
            btnCopyReport.textContent = originalLabel;
          }, 1400);
        }).catch(function () {
          fallbackCopyText(text);
          btnCopyReport.textContent = 'COPIED!';
          setTimeout(function () {
            btnCopyReport.textContent = originalLabel;
          }, 1400);
        });
      } else {
        fallbackCopyText(text);
        btnCopyReport.textContent = 'COPIED!';
        setTimeout(function () {
          btnCopyReport.textContent = originalLabel;
        }, 1400);
      }
    });
  }

  function fallbackCopyText(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) { /* ignore */ }
    document.body.removeChild(ta);
  }

  if (btnSaveReport) {
    btnSaveReport.addEventListener('click', function () {
      if (!mistakePaper || typeof html2canvas === 'undefined') {
        alert('Report capture is not available.');
        return;
      }

      // Клонируем отчёт за пределами экрана с полной высотой,
      // чтобы html2canvas не обрезал длинный текст.
      const clone = mistakePaper.cloneNode(true);
      clone.classList.remove('hidden');
      clone.style.position = 'fixed';
      clone.style.left = '-99999px';
      clone.style.top = '0';
      clone.style.maxHeight = 'none';
      clone.style.height = 'auto';
      clone.style.overflow = 'visible';
      clone.style.width = mistakePaper.offsetWidth + 'px';
      clone.style.background = '#FFFFFF';
      clone.style.color = '#111827';
      document.body.appendChild(clone);

      html2canvas(clone, {
        backgroundColor: '#FFFFFF',
        scale: 2,
        useCORS: true,
        windowWidth: clone.scrollWidth,
        windowHeight: clone.scrollHeight
      }).then(function (canvas) {
        // Убираем клон
        if (clone.parentNode) clone.parentNode.removeChild(clone);

        // Получаем data URL и сразу скачиваем
        const dataUrl = canvas.toDataURL('image/png');
        const link = document.createElement('a');
        link.href = dataUrl;
        link.download = 'casefiles-mistake-report.png';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }).catch(function (err) {
        if (clone.parentNode) clone.parentNode.removeChild(clone);
        console.error('Save report failed:', err);
        alert('Could not save the report image.');
      });
    });
  }

  function triggerDownload(blob, fileName) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 2000);
  }

  // ---------------------------------------------------------------
  // MUSIC BUTTON
  // ---------------------------------------------------------------
  const btnMusic = document.getElementById('btn-music');
  if (btnMusic) {
    btnMusic.addEventListener('click', function () {
      toggleMusic();
    });
  }

  // ---------------------------------------------------------------
  // INIT
  // ---------------------------------------------------------------
  function init() {
    loadSettings();
    updateMusicIcon();

    const hasProfile = loadProfile();
    ensureStats();

    if (hasProfile) {
      if (welcomeModal) welcomeModal.classList.add('hidden');
      updateProfileUI();
      selectAvatarInGrid(avatarSelector, state.avatar, false);
    } else {
      if (welcomeModal) welcomeModal.classList.remove('hidden');
    }

    if (toggleSfxBtn) {
      toggleSfxBtn.textContent = state.sfxOn ? 'ON' : 'OFF';
      toggleSfxBtn.classList.toggle('on', state.sfxOn);
    }
    if (toggleMusicBtn) {
      toggleMusicBtn.textContent = state.musicOn ? 'ON' : 'OFF';
      toggleMusicBtn.classList.toggle('on', state.musicOn);
    }

    showScreen('menu');
    updateHUD();
    renderProfileStats();
    updateProfileUI();
    startMusicOnFirstInteraction();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();