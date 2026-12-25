// game.js — Vocab Noir complete logic
// Requires window.QUESTION_BANK (questions.js) and window.UNDERCOVER_MISSIONS (undercover.js)

(function () {
  'use strict';

  // ---------------------------------------------------------------
  // CHARACTER / VOICE ASSETS MAPPING
  // ---------------------------------------------------------------
  const CHARACTERS = {
    'images/cat.png':   { img: 'images/cat.png',   voice: 'sounds/catvoice.mp3'   },
    'images/girl1.png': { img: 'images/girl1.png', voice: 'sounds/girl1voice.mp3' },
    'images/girl2.png': { img: 'images/girl2.png', voice: 'sounds/girl2voice.mp3' },
    'images/man1.png':  { img: 'images/man1.png',  voice: 'sounds/man1voice.mp3'  },
    'images/man2.png':  { img: 'images/man2.png',  voice: 'sounds/man2voice.mp3'  },
    'images/man3.png':  { img: 'images/man3.png',  voice: 'sounds/man3voice.mp3'  }
  };

  // ---------------------------------------------------------------
  // 10-RANK CAREER SYSTEM (0 to 500,000+ pts)
  // ---------------------------------------------------------------
  const RANKS = [
    { index: 0, name: 'Street Informant',   min: 0,      max: 5000   },
    { index: 1, name: 'Rookie Patrolman',   min: 5000,   max: 15000  },
    { index: 2, name: 'Night Beat Cop',     min: 15000,  max: 35000  },
    { index: 3, name: 'Desk Sergeant',      min: 35000,  max: 70000  },
    { index: 4, name: 'Shadow Sleuth',      min: 70000,  max: 120000 },
    { index: 5, name: 'Private Eye',        min: 120000, max: 180000 },
    { index: 6, name: 'Precinct Detective', min: 180000, max: 260000 },
    { index: 7, name: 'Homicide Inspector', min: 260000, max: 360000 },
    { index: 8, name: 'The Grey Ghost',     min: 360000, max: 500000 },
    { index: 9, name: 'Chief of the Bureau',min: 500000, max: Infinity }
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
  // VALID STUDY GROUPS
  // ---------------------------------------------------------------
  const VALID_GROUPS = [
    'A2 Mon Fri',
    'B1 Mon Fri',
    'B2 Start',
    'B2 Adults',
    'Alice',
    'Tim',
    'Nikita'
  ];
  const DEFAULT_ITEM_GROUP = 'B2 Adults';

  // ---------------------------------------------------------------
  // SUPABASE LEADERBOARD CONFIG (legacy JWT anon key)
  // ---------------------------------------------------------------


  const SUPABASE_URL = 'https://lfycgilphcbfafkhamvl.supabase.co';
  const SUPABASE_ANON_KEY = 'sb_publishable_N8uVsqufJag95MtQLpWCxg_1NjUly58';
  const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

  // ---------------------------------------------------------------
  // 14 ACHIEVEMENTS (7 Casefiles + 7 Undercover)
  // ---------------------------------------------------------------
  const ACHIEVEMENTS = [
    { id: 'first_case',   tab: 'casefiles', title: 'FIRST CASE',   img: 'images/ach_first_case.png',   desc: 'Finish your first Casefiles round', color: '#059669' },
    { id: 'sharp_eye',    tab: 'casefiles', title: 'SHARP EYE',    img: 'images/ach_sharp_eye.png',    desc: 'Reach a 10-answer streak in Casefiles', color: '#D97706' },
    { id: 'clean_sweep',  tab: 'casefiles', title: 'CLEAN SWEEP',  img: 'images/ach_clean_sweep.png',  desc: 'Score 20/20 accuracy in a 20-question round', color: '#B91C1C' },
    { id: 'quick_draw',   tab: 'casefiles', title: 'QUICK DRAW',   img: 'images/ach_quick_draw.png',   desc: 'Finish Hot Lead with avg. time under 6.0s', color: '#F59E0B' },
    { id: 'night_watch',  tab: 'casefiles', title: 'NIGHT WATCH',  img: 'images/ach_night_watch.png',  desc: 'Complete 5 Stakeout rounds with 90%+ accuracy', color: '#059669' },
    { id: 'daily_habit',  tab: 'casefiles', title: 'DAILY HABIT',  img: 'images/ach_daily_habit.png',  desc: 'Complete 7 Daily Briefings', color: '#D97706' },
    { id: 'bureau_chief', tab: 'casefiles', title: 'BUREAU CHIEF', img: 'images/ach_bureau_chief.png', desc: 'Reach 500,000 total points', color: '#B91C1C' },
    { id: 'first_lead',   tab: 'undercover', title: 'FIRST LEAD',  img: 'images/ach_first_lead.png',   desc: 'Clear Mission 1 in Undercover', color: '#059669' },
    { id: 'deep_cover',   tab: 'undercover', title: 'DEEP COVER',  img: 'images/ach_deep_cover.png',   desc: 'Clear Mission 5 in Undercover', color: '#D97706' },
    { id: 'cold_nerve',   tab: 'undercover', title: 'COLD NERVE',  img: 'images/ach_cold_nerve.png',   desc: 'Clear Mission 10 in Undercover', color: '#B91C1C' },
    { id: 'pure_signal',  tab: 'undercover', title: 'PURE SIGNAL', img: 'images/ach_pure_signal.png',  desc: 'Clear an Undercover mission with 5/5 ideal replies', color: '#DC2626' },
    { id: 'iron_mask',    tab: 'undercover', title: 'IRON MASK',   img: 'images/ach_iron_mask.png',    desc: 'Clear an Undercover mission at 0% suspicion', color: '#F59E0B' },
    { id: 'second_shot',  tab: 'undercover', title: 'SECOND SHOT', img: 'images/ach_second_shot.png',  desc: 'Clear a mission right after Compromised Cover', color: '#D97706' },
    { id: 'ghost_agent',  tab: 'undercover', title: 'GHOST AGENT', img: 'images/ach_ghost_agent.png',  desc: 'Clear 5 different missions with zero trap replies', color: '#B91C1C' }
  ];

  function getAchievementById(id) {
    for (let i = 0; i < ACHIEVEMENTS.length; i++) {
      if (ACHIEVEMENTS[i].id === id) return ACHIEVEMENTS[i];
    }
    return null;
  }

  // ---------------------------------------------------------------
  // STATE
  // ---------------------------------------------------------------
  const state = {
    name: '',
    avatar: 'images/cat.png',
    playerId: '',
    musicOn: true,
    sfxOn: true,
    musicStarted: false,
    level: 'B2',
    group: '',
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
    totalPoints: 0,
    isDailyBriefing: false,
    uc: {
      missions: [],
      selectedMission: null,
      stepIndex: 0,
      suspicion: 0,
      missionScore: 0,
      idealCount: 0,
      stepTypes: [],
      mistakes: [],
      answered: false,
      typingTimer: null,
      typingFullText: '',
      typingActive: false,
      missionDone: false,
      retryPenaltyApplied: false,
      tutorialShown: false
    },
    activeTab: 'casefiles',
    pickerSlotIndex: null
  };

  // ---------------------------------------------------------------
  // PERSISTENCE
  // ---------------------------------------------------------------
  const STORAGE_KEY = 'vocab_noir_profile';
  const SETTINGS_KEY = 'vocab_noir_settings';
  const STATS_KEY = 'vocab_noir_stats';

  (function migrateLegacySaves() {
    const pairs = [
      ['b2casefiles_profile_v1', STORAGE_KEY],
      ['b2casefiles_settings_v1', SETTINGS_KEY],
      ['b2casefiles_stats_v1', STATS_KEY]
    ];
    for (const [oldKey, newKey] of pairs) {
      const oldData = localStorage.getItem(oldKey);
      if (oldData !== null && localStorage.getItem(newKey) === null) {
        localStorage.setItem(newKey, oldData);
        localStorage.removeItem(oldKey);
      }
    }
  })();

  function genPlayerId() {
    return 'vn_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  }

  function saveProfile() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      name: state.name,
      avatar: state.avatar,
      playerId: state.playerId
    }));
  }

  function loadProfile() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return false;
      const data = JSON.parse(raw);
      if (!data || !data.name) return false;
      state.name = data.name;
      let av = data.avatar || 'images/cat.png';
      if (av && av.indexOf('images/') !== 0) {
        av = 'images/' + av.replace(/^.*\//, '');
      }
      state.avatar = CHARACTERS[av] ? av : 'images/cat.png';
      state.playerId = data.playerId || genPlayerId();
      return true;
    } catch (e) {
      return false;
    }
  }

  function saveSettings() {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify({
      musicOn: state.musicOn,
      sfxOn: state.sfxOn,
      level: state.level,
      group: state.group
    }));
  }

  function loadSettings() {
    try {
      const raw = localStorage.getItem(SETTINGS_KEY);
      if (!raw) return;
      const data = JSON.parse(raw);
      if (typeof data.musicOn === 'boolean') state.musicOn = data.musicOn;
      if (typeof data.sfxOn === 'boolean') state.sfxOn = data.sfxOn;
      if (typeof data.level === 'string' && ['A2', 'B1', 'B2'].indexOf(data.level) !== -1) {
        state.level = data.level;
      }
      if (typeof data.group === 'string' && VALID_GROUPS.indexOf(data.group) !== -1) {
        state.group = data.group;
      }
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
        consecutiveCorrect: 0,
        ucMissionsCompleted: 0,
        ucCoverBlowns: 0,
        ucIdealChoices: 0,
        ucTotalChoices: 0,
        ucLowestFinalSuspicion: 100,
        ucHighestMissionScore: 0,
        ucClearedMissions: [],
        dailyBriefingsCompleted: 0,
        dailyBriefingLastDate: '',
        ucLastFailedMissionId: '',
        stakeoutHighAccCount: 0,
        ucZeroTrapMissions: [],
        unlockedAchievements: [],
        pinnedAchievements: [null, null, null]
      };
      saveStats(stats);
    }
    if (typeof stats.totalPoints !== 'number') stats.totalPoints = 0;
    if (typeof stats.consecutiveCorrect !== 'number') stats.consecutiveCorrect = 0;
    if (typeof stats.bestStreak !== 'number') stats.bestStreak = 0;
    if (typeof stats.ucMissionsCompleted !== 'number') stats.ucMissionsCompleted = 0;
    if (typeof stats.ucCoverBlowns !== 'number') stats.ucCoverBlowns = 0;
    if (typeof stats.ucIdealChoices !== 'number') stats.ucIdealChoices = 0;
    if (typeof stats.ucTotalChoices !== 'number') stats.ucTotalChoices = 0;
    if (typeof stats.ucLowestFinalSuspicion !== 'number') stats.ucLowestFinalSuspicion = 100;
    if (typeof stats.ucHighestMissionScore !== 'number') stats.ucHighestMissionScore = 0;
    if (!Array.isArray(stats.ucClearedMissions)) stats.ucClearedMissions = [];
    if (typeof stats.dailyBriefingsCompleted !== 'number') stats.dailyBriefingsCompleted = 0;
    if (typeof stats.dailyBriefingLastDate !== 'string') stats.dailyBriefingLastDate = '';
    if (typeof stats.ucLastFailedMissionId !== 'string') stats.ucLastFailedMissionId = '';
    if (typeof stats.stakeoutHighAccCount !== 'number') stats.stakeoutHighAccCount = 0;
    if (!Array.isArray(stats.ucZeroTrapMissions)) stats.ucZeroTrapMissions = [];
    if (!Array.isArray(stats.unlockedAchievements)) stats.unlockedAchievements = [];
    if (!Array.isArray(stats.pinnedAchievements) || stats.pinnedAchievements.length !== 3) {
      stats.pinnedAchievements = [null, null, null];
    }
    state.totalPoints = stats.totalPoints;
    return stats;
  }

  function bumpConsecutiveCorrect() {
    const stats = ensureStats();
    stats.consecutiveCorrect = (stats.consecutiveCorrect || 0) + 1;
    if (stats.consecutiveCorrect > (stats.bestStreak || 0)) {
      stats.bestStreak = stats.consecutiveCorrect;
    }
    saveStats(stats);
    return stats.consecutiveCorrect;
  }

  function resetConsecutiveCorrect() {
    const stats = ensureStats();
    stats.consecutiveCorrect = 0;
    saveStats(stats);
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
    osc.type = 'square';
    osc.frequency.setValueAtTime(1800, now);
    osc.frequency.exponentialRampToValueAtTime(600, now + 0.04);
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.07);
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
    osc.type = 'sine';
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(190, now + 0.22);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.14, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.34);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.36);
  }

  function sfxNeutral() {
    if (!state.sfxOn) return;
    const ctx = getCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(380, now + 0.1);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.12, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.26);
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
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1700, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.018, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.05);
  }

  function sfxTimeUp() {
    if (!state.sfxOn) return;
    const ctx = getCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    [0, 0.22].forEach((offset) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(380, now + offset);
      osc.frequency.linearRampToValueAtTime(280, now + offset + 0.18);
      gain.gain.setValueAtTime(0.0001, now + offset);
      gain.gain.linearRampToValueAtTime(0.08, now + offset + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + 0.24);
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

  function sfxWarmChord() {
    if (!state.sfxOn) return;
    const ctx = getCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const chords = [
      { t: 0.00, freqs: [146.83, 220.00, 261.63, 329.63] },
      { t: 0.55, freqs: [130.81, 196.00, 246.94, 293.66] },
      { t: 1.10, freqs: [110.00, 164.81, 220.00, 246.94] }
    ];
    chords.forEach((chord) => {
      chord.freqs.forEach((f, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = i === 0 ? 'sine' : 'triangle';
        const t = now + chord.t + i * 0.02;
        osc.frequency.setValueAtTime(f, t);
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.linearRampToValueAtTime(0.10, t + 0.14);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 1.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 1.45);
      });
    });
  }

  function sfxPromotionFanfare() {
    if (!state.sfxOn) return;
    const ctx = getCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = [261.63, 329.63, 392.00, 523.25, 783.99];
    const delays = [0.00, 0.14, 0.28, 0.42, 0.62];
    const durations = [0.20, 0.20, 0.20, 0.22, 0.70];
    notes.forEach((freq, i) => {
      const t = now + delays[i];
      const dur = durations[i];
      const osc1 = ctx.createOscillator();
      const gain1 = ctx.createGain();
      osc1.type = 'triangle';
      osc1.frequency.setValueAtTime(freq, t);
      gain1.gain.setValueAtTime(0.0001, t);
      gain1.gain.linearRampToValueAtTime(0.16, t + 0.03);
      gain1.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc1.connect(gain1);
      gain1.connect(ctx.destination);
      osc1.start(t);
      osc1.stop(t + dur + 0.05);
      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(freq, t);
      gain2.gain.setValueAtTime(0.0001, t);
      gain2.gain.linearRampToValueAtTime(0.10, t + 0.03);
      gain2.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc2.connect(gain2);
      gain2.connect(ctx.destination);
      osc2.start(t);
      osc2.stop(t + dur + 0.05);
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
  // GLOBAL CLICK HAPTIC + SOUND (excluding avatar options + options)
  // ---------------------------------------------------------------
  document.addEventListener('click', function (e) {
    const avatarOpt = e.target.closest('.avatar-option');
    if (avatarOpt) return;
    const optionBtn = e.target.closest('#options-grid button, #uc-options-grid button');
    if (optionBtn) return;
    const target = e.target.closest('button, .mode-card, .profile-card, .icon-btn, .uc-mission-card, .daily-briefing-strip, .achievement-slot, .achievement-folder, .level-btn, .group-btn, .noir-select, .precinct-tab');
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
  const welcomeGroupSelector = document.getElementById('welcome-group-selector');
  const settingsGroupSelector = document.getElementById('settings-group-selector');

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

  function syncGroupSelectors() {
    [welcomeGroupSelector, settingsGroupSelector].forEach(function (sel) {
      if (!sel) return;
      if (state.group && VALID_GROUPS.indexOf(state.group) !== -1) {
        sel.value = state.group;
      } else {
        sel.value = '';
      }
    });
  }

  function bindGroupSelector(sel) {
    if (!sel) return;
    sel.addEventListener('change', function () {
      const grp = sel.value;
      if (!grp || VALID_GROUPS.indexOf(grp) === -1) return;
      state.group = grp;
      saveSettings();
      syncGroupSelectors();
      updateWelcomeSubmitState();
      try { syncPlayerToSupabase(); } catch (e) {}
    });
  }
  bindGroupSelector(welcomeGroupSelector);
  bindGroupSelector(settingsGroupSelector);

  function updateWelcomeSubmitState() {
    if (!welcomeSubmit) return;
    const hasGroup = state.group && VALID_GROUPS.indexOf(state.group) !== -1;
    welcomeSubmit.disabled = !hasGroup;
    welcomeSubmit.textContent = hasGroup ? 'ENTER THE BUREAU' : 'SELECT STUDY GROUP TO ENTER';
  }

  if (welcomeSubmit) {
    welcomeSubmit.addEventListener('click', function () {
      if (!state.group || VALID_GROUPS.indexOf(state.group) === -1) {
        alert('Please select your Study Group first.');
        return;
      }
      const rawName = welcomeNameInput ? welcomeNameInput.value.trim() : '';
      const name = rawName || 'Detective';
      state.name = name;
      if (!state.playerId) state.playerId = genPlayerId();
      saveProfile();
      saveSettings();
      welcomeModal.classList.add('hidden');
      updateProfileUI();
      try { syncPlayerToSupabase(); } catch (e) {}
    });
  }

  // ---------------------------------------------------------------
  // PROFILE UI
  // ---------------------------------------------------------------

  function updateProfileUI() {
    const stats = ensureStats();
    const points = stats.totalPoints || 0;
    const rank = getRankForPoints(points);
    const rankIndex = Number(rank.index) || 0;

    const nameDisplay = document.getElementById('profile-name-display');
    const rankDisplay = document.getElementById('profile-rank-display');
    const thumb = document.getElementById('profile-avatar-thumb');
    const modalName = document.getElementById('profile-name-modal');
    const largePortrait = document.getElementById('profile-avatar-large');
    const rankTitleEl = document.getElementById('profile-rank-title');
    const pointsLabel = document.getElementById('xp-points-label');
    const fill = document.getElementById('xp-progress-fill');
    const avatarCircle = document.getElementById('profile-avatar-btn');
    const hudAvatarWrap = document.querySelector('.profile-hud-avatar');

    if (nameDisplay) nameDisplay.textContent = state.name || 'Detective';
    if (rankDisplay) {
      rankDisplay.textContent = rank.name;
      rankDisplay.style.color = getRankTint(rankIndex);
    }
    if (thumb) {
      thumb.src = state.avatar;
      thumb.style.display = '';
    }
    if (hudAvatarWrap) {
      for (let i = 0; i < 10; i++) hudAvatarWrap.classList.remove('rank-frame-' + i);
      hudAvatarWrap.classList.add('rank-frame-' + rankIndex);
    }
    if (modalName) modalName.textContent = state.name || 'Detective';
    if (largePortrait) {
      largePortrait.src = state.avatar;
      largePortrait.style.display = '';
    }
    if (rankTitleEl) rankTitleEl.textContent = rank.name;
    if (avatarCircle) {
      for (let i = 0; i < 10; i++) avatarCircle.classList.remove('rank-frame-' + i);
      avatarCircle.classList.add('rank-frame-' + rankIndex);
    }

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

    renderAchievementShowcase();
  }

  // Subtle rank-tier tint for the HUD rank title text
  function getRankTint(idx) {
    switch (idx) {
      case 0: return '#a8a29e';
      case 1: return '#e7e5e4';
      case 2: return '#93c5fd';
      case 3: return '#fdba74';
      case 4: return '#fbbf24';
      case 5: return '#f5f5f4';
      case 6: return '#7dd3fc';
      case 7: return '#facc15';
      case 8: return '#fca5a5';
      case 9: return '#fde68a';
      default: return '#D97706';
    }
  }	




  // ---------------------------------------------------------------
  // RANK PROMOTION BANNER
  // ---------------------------------------------------------------
  function showPromotionBanner(containerId, textId, newRank) {
    const banner = document.getElementById(containerId);
    const textEl = document.getElementById(textId);
    if (!banner || !textEl) return;
    textEl.textContent = 'PROMOTED TO ' + newRank.name.toUpperCase();
    banner.classList.remove('hidden');
  }

  function hidePromotionBanner(containerId) {
    const banner = document.getElementById(containerId);
    if (banner) banner.classList.add('hidden');
  }

  // ---------------------------------------------------------------
  // ACHIEVEMENTS: unlock, showcase, picker, tooltip
  // ---------------------------------------------------------------
  function unlockAchievement(id) {
    const stats = ensureStats();
    if (stats.unlockedAchievements.indexOf(id) !== -1) return false;
    stats.unlockedAchievements.push(id);
    saveStats(stats);
    return true;
  }

  function isAchievementUnlocked(id) {
    const stats = ensureStats();
    return stats.unlockedAchievements.indexOf(id) !== -1;
  }

  function renderAchievementShowcase() {
    const slots = document.querySelectorAll('#profile-modal .achievement-slot');
    if (!slots.length) return;
    const stats = ensureStats();
    const pins = stats.pinnedAchievements || [null, null, null];
    const unlockedCount = (stats.unlockedAchievements || []).length;

    slots.forEach(function (slot, i) {
      const pinnedId = pins[i];
      const ach = pinnedId ? getAchievementById(pinnedId) : null;
      slot.classList.remove('unlocked', 'empty', 'locked');
      slot.innerHTML = '';
      if (ach && isAchievementUnlocked(ach.id)) {
        slot.classList.add('unlocked');
        const artWrap = document.createElement('div');
        artWrap.className = 'achievement-slot-art';
        const img = document.createElement('img');
        img.src = ach.img;
        img.alt = ach.title;
        img.onerror = function () { this.style.display = 'none'; };
        artWrap.appendChild(img);
        slot.appendChild(artWrap);
        const nameSpan = document.createElement('span');
        nameSpan.className = 'achievement-slot-name';
        nameSpan.textContent = ach.title;
        slot.appendChild(nameSpan);
        const reqSpan = document.createElement('span');
        reqSpan.className = 'achievement-slot-req';
        reqSpan.textContent = ach.desc;
        slot.appendChild(reqSpan);
        slot.style.borderColor = ach.color;
        slot.style.color = ach.color;
        attachTooltip(slot, ach);
      } else {
        slot.classList.add('empty');
        slot.style.borderColor = '';
        slot.style.color = '';
        const artWrap = document.createElement('div');
        artWrap.className = 'achievement-slot-art-placeholder';
        artWrap.textContent = '🔒';
        slot.appendChild(artWrap);
        const hintSpan = document.createElement('span');
        hintSpan.className = 'achievement-slot-name';
        hintSpan.textContent = unlockedCount > 0 ? 'Select achievement' : 'Locked';
        slot.appendChild(hintSpan);
        if (unlockedCount > 0) {
          slot.style.borderColor = '#F59E0B';
        }
      }
    });
  }

  const achTooltip = document.getElementById('ach-tooltip');
  const achTooltipTitle = document.getElementById('ach-tooltip-title');
  const achTooltipDesc = document.getElementById('ach-tooltip-desc');

  function showTooltipAt(anchorEl, ach) {
    if (!achTooltip || !ach) return;
    achTooltipTitle.textContent = ach.title;
    achTooltipDesc.textContent = ach.desc;
    achTooltip.classList.add('show');
    positionTooltip(anchorEl);
  }

  function positionTooltip(anchorEl) {
    if (!achTooltip || !anchorEl) return;
    const rect = anchorEl.getBoundingClientRect();
    const tipRect = achTooltip.getBoundingClientRect();
    let left = rect.left + rect.width / 2 - tipRect.width / 2;
    let top = rect.top - tipRect.height - 10;
    if (top < 8) top = rect.bottom + 10;
    if (left < 8) left = 8;
    if (left + tipRect.width > window.innerWidth - 8) {
      left = window.innerWidth - tipRect.width - 8;
    }
    achTooltip.style.left = left + 'px';
    achTooltip.style.top = top + 'px';
  }

  function hideTooltip() {
    if (achTooltip) achTooltip.classList.remove('show');
  }

  function attachTooltip(el, ach) {
    if (!el || !ach) return;
    el._achData = ach;
  }

  document.addEventListener('mouseover', function (e) {
    const slot = e.target.closest('.achievement-slot.unlocked, .achievement-folder.unlocked');
    if (slot && slot._achData) {
      showTooltipAt(slot, slot._achData);
    }
  });
  document.addEventListener('mouseout', function (e) {
    const slot = e.target.closest('.achievement-slot.unlocked, .achievement-folder.unlocked');
    if (slot) hideTooltip();
  });
  document.addEventListener('touchstart', function (e) {
    const slot = e.target.closest('.achievement-slot.unlocked, .achievement-folder.unlocked');
    if (slot && slot._achData) {
      showTooltipAt(slot, slot._achData);
      setTimeout(hideTooltip, 2200);
    }
  }, { passive: true });

  function renderAchievementFolder(ach, pinned, usedElsewhere, slotIndex) {
    const div = document.createElement('div');
    div.className = 'achievement-folder';
    div.dataset.achievement = ach.id;
    const unlocked = isAchievementUnlocked(ach.id);

    if (!unlocked) {
      div.classList.add('locked');
    } else {
      div.classList.add('unlocked');
    }
    if (pinned) div.classList.add('selected');
    if (usedElsewhere.indexOf(ach.id) !== -1) div.classList.add('used');

    const artWrap = document.createElement('div');
    artWrap.className = 'achievement-folder-art';
    const img = document.createElement('img');
    img.src = ach.img;
    img.alt = ach.title;
    img.onerror = function () { this.style.display = 'none'; };
    artWrap.appendChild(img);
    div.appendChild(artWrap);
    const nameEl = document.createElement('span');
    nameEl.className = 'achievement-folder-name';
    nameEl.textContent = ach.title;
    div.appendChild(nameEl);
    const reqEl = document.createElement('span');
    reqEl.className = 'achievement-folder-req';
    reqEl.textContent = ach.desc;
    div.appendChild(reqEl);

    if (!unlocked) {
      const lock = document.createElement('span');
      lock.className = 'achievement-folder-lock';
      lock.textContent = '🔒';
      div.appendChild(lock);
    }

    div._achData = ach;

    if (unlocked && usedElsewhere.indexOf(ach.id) === -1) {
      div.addEventListener('click', function () {
        const stats2 = ensureStats();
        stats2.pinnedAchievements[slotIndex] = ach.id;
        saveStats(stats2);
        renderAchievementShowcase();
        closeAchievementsPicker();
        try { syncPlayerToSupabase(); } catch (e) {}
      });
    }
    return div;
  }

  function openAchievementsPicker(slotIndex) {
    const modal = document.getElementById('achievements-picker-modal');
    const gridCf = document.getElementById('achievements-picker-grid-casefiles');
    const gridUc = document.getElementById('achievements-picker-grid-undercover');
    if (!modal || !gridCf || !gridUc) return;
    state.pickerSlotIndex = slotIndex;
    const stats = ensureStats();
    const pins = stats.pinnedAchievements || [null, null, null];

    gridCf.innerHTML = '';
    gridUc.innerHTML = '';

    const emptyDiv = document.createElement('div');
    emptyDiv.className = 'achievement-folder';
    emptyDiv.dataset.achievement = 'empty';
    emptyDiv.textContent = 'Empty Slot';
    if (!pins[slotIndex]) emptyDiv.classList.add('selected');
    emptyDiv.addEventListener('click', function () {
      const stats2 = ensureStats();
      stats2.pinnedAchievements[slotIndex] = null;
      saveStats(stats2);
      renderAchievementShowcase();
      closeAchievementsPicker();
      try { syncPlayerToSupabase(); } catch (e) {}
    });
    gridCf.appendChild(emptyDiv);

    const usedElsewhere = [];
    for (let i = 0; i < 3; i++) {
      if (i === slotIndex) continue;
      if (pins[i]) usedElsewhere.push(pins[i]);
    }

    ACHIEVEMENTS.forEach(function (ach) {
      const folder = renderAchievementFolder(ach, pins[slotIndex] === ach.id, usedElsewhere, slotIndex);
      if (ach.tab === 'undercover') {
        gridUc.appendChild(folder);
      } else {
        gridCf.appendChild(folder);
      }
    });

    modal.classList.remove('hidden');
  }

  function closeAchievementsPicker() {
    const modal = document.getElementById('achievements-picker-modal');
    if (modal) modal.classList.add('hidden');
    state.pickerSlotIndex = null;
  }

  document.querySelectorAll('#profile-modal .achievement-slot').forEach(function (slot, i) {
    slot.addEventListener('click', function () {
      openAchievementsPicker(i);
    });
  });

  const btnAchPickerClose = document.getElementById('btn-achievements-picker-close');
  if (btnAchPickerClose) btnAchPickerClose.addEventListener('click', closeAchievementsPicker);

  // ---------------------------------------------------------------
  // PROFILE MODAL + AVATAR PICKER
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
    renderAchievementShowcase();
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
      try { syncPlayerToSupabase(); } catch (e) {}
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
        try { syncPlayerToSupabase(); } catch (e) {}
      }
    });
  }

  document.querySelectorAll('.tab-btn').forEach((tab) => {
    tab.addEventListener('click', function () {
      if (tab.disabled || tab.classList.contains('disabled')) return;
      document.querySelectorAll('.tab-btn').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      state.activeTab = tab.dataset.tab || 'casefiles';
      renderProfileStats();
    });
  });

  function renderProfileStats() {
    const container = document.getElementById('profile-stats-content');
    if (!container) return;
    const stats = ensureStats();
    const tab = state.activeTab || 'casefiles';

    if (tab === 'undercover') {
      const idealRate = stats.ucTotalChoices > 0
        ? Math.round((stats.ucIdealChoices / stats.ucTotalChoices) * 100)
        : 0;
      const lowestSusp = stats.ucMissionsCompleted > 0
        ? stats.ucLowestFinalSuspicion
        : 0;
      container.innerHTML =
        '<div class="stat-card"><span>Missions Completed</span><strong>' + stats.ucMissionsCompleted + '</strong></div>' +
        '<div class="stat-card"><span>Cover Blowns</span><strong>' + stats.ucCoverBlowns + '</strong></div>' +
        '<div class="stat-card"><span>Ideal Choice Rate</span><strong>' + idealRate + '%</strong></div>' +
        '<div class="stat-card"><span>Lowest Final Suspicion</span><strong>' + lowestSusp + '%</strong></div>' +
        '<div class="stat-card"><span>Highest Mission Score</span><strong>' + stats.ucHighestMissionScore + '</strong></div>';
    } else {
      const accuracy = stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0;
      const avgTime = stats.total > 0 ? (stats.totalTime / stats.total).toFixed(2) : '0.00';
      container.innerHTML =
        '<div class="stat-card"><span>Hot Leads Solved</span><strong>' + stats.hotLeadsSolved + '</strong></div>' +
        '<div class="stat-card"><span>Stakeouts Finished</span><strong>' + stats.stakeoutsFinished + '</strong></div>' +
        '<div class="stat-card"><span>Accuracy</span><strong>' + accuracy + '%</strong></div>' +
        '<div class="stat-card"><span>Avg. Response Time</span><strong>' + avgTime + 's</strong></div>' +
        '<div class="stat-card"><span>Best Streak</span><strong>' + (stats.bestStreak || 0) + '</strong></div>' +
        '<div class="stat-card"><span>Highest Score</span><strong>' + stats.highestScore + '</strong></div>' +
        '<div class="stat-card stat-wide"><span>Daily Briefings</span><strong>' + (stats.dailyBriefingsCompleted || 0) + '</strong></div>';
    }
  }

  // ---------------------------------------------------------------
  // SETTINGS MODAL
  // ---------------------------------------------------------------
  const settingsModal = document.getElementById('settings-modal');
  const btnSettings = document.getElementById('btn-settings');
  const btnSettingsClose = document.getElementById('btn-settings-close');
  const btnSettingsCloseX = document.getElementById('btn-settings-close-x');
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
    syncGroupSelectors();
  }

  function closeSettingsModal() {
    if (settingsModal) settingsModal.classList.add('hidden');
  }

  if (btnSettings) btnSettings.addEventListener('click', openSettingsModal);
  if (btnSettingsClose) btnSettingsClose.addEventListener('click', closeSettingsModal);
  if (btnSettingsCloseX) btnSettingsCloseX.addEventListener('click', closeSettingsModal);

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
    results: document.getElementById('screen-results'),
    ucSetup: document.getElementById('screen-uc-setup'),
    ucGame: document.getElementById('screen-uc-game'),
    ucResults: document.getElementById('screen-uc-results')
  };

  function showScreen(name) {
    Object.keys(screens).forEach((k) => {
      if (screens[k]) screens[k].classList.toggle('active', k === name);
    });
  }

  function isInGame() {
    return (screens.game && screens.game.classList.contains('active')) ||
           (screens.ucGame && screens.ucGame.classList.contains('active'));
  }

  // ---------------------------------------------------------------
  // DAILY BRIEFING STRIP
  // ---------------------------------------------------------------
  const dailyStrip = document.getElementById('daily-briefing-strip');
  const dailyDateEl = document.getElementById('daily-briefing-date');
  const dailyStampEl = document.getElementById('daily-briefing-stamp');
  const dailyStatusEl = document.getElementById('daily-briefing-status');
  const dailyTimerEl = document.getElementById('daily-briefing-timer');
  let dailyTimerInterval = null;

  function todayLocalDateString() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function msUntilMidnight() {
    const now = new Date();
    const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0, 0);
    return next.getTime() - now.getTime();
  }

  function formatCountdown(ms) {
    const totalSec = Math.max(0, Math.floor(ms / 1000));
    const h = Math.floor(totalSec / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  }

  function updateDailyCountdown() {
    if (!dailyTimerEl) return;
    const ms = msUntilMidnight();
    const stats = ensureStats();
    const today = todayLocalDateString();
    const done = stats.dailyBriefingLastDate === today;
    if (done) {
      dailyTimerEl.textContent = 'NEXT BRIEFING ' + formatCountdown(ms);
      dailyTimerEl.style.color = '#059669';
    } else {
      dailyTimerEl.textContent = 'RESETS IN ' + formatCountdown(ms);
      dailyTimerEl.style.color = '#B91C1C';
    }
  }

  function startDailyCountdownLoop() {
    if (dailyTimerInterval) clearInterval(dailyTimerInterval);
    updateDailyCountdown();
    dailyTimerInterval = setInterval(updateDailyCountdown, 1000);
  }

  function updateDailyBriefingUI() {
    const today = todayLocalDateString();
    if (dailyDateEl) dailyDateEl.textContent = today;
    const stats = ensureStats();
    const done = stats.dailyBriefingLastDate === today;
    if (dailyStampEl) dailyStampEl.classList.toggle('hidden', !done);
    if (dailyStatusEl) dailyStatusEl.classList.toggle('hidden', done);
    if (dailyStrip) dailyStrip.classList.toggle('filed', done);
    updateDailyCountdown();
  }

  if (dailyStrip) {
    dailyStrip.addEventListener('click', function () {
      const stats = ensureStats();
      const today = todayLocalDateString();
      if (stats.dailyBriefingLastDate === today) {
        alert('Daily Briefing already filed. Come back after midnight.');
        return;
      }
      startDailyBriefing();
    });
  }

  // ---------------------------------------------------------------
  // MAIN MENU
  // ---------------------------------------------------------------
  const btnGame1 = document.getElementById('btn-game-1');
  if (btnGame1) {
    btnGame1.addEventListener('click', function () {
      openCasefilesSetup();
    });
  }

  const btnGame2 = document.getElementById('btn-game-2');
  if (btnGame2) {
    btnGame2.addEventListener('click', function () {
      openUndercoverSetup();
    });
  }

  // ---------------------------------------------------------------
  // CASEFILES SETUP SCREEN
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

  function openCasefilesSetup() {
    const stats = ensureStats();
    const isBeginner = (stats.hotLeadsSolved === 0 && stats.stakeoutsFinished === 0);
    state.mode = isBeginner ? 'stakeout' : null;
    state.length = null;
    modeCards.forEach((c) => {
      c.classList.toggle('selected', c.dataset.mode === state.mode);
    });
    lengthBtns.forEach((b) => b.classList.remove('selected'));
    showScreen('setup');
  }

  // ---------------------------------------------------------------
  // CASEFILES BRIEFING MODAL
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
      const poolInfo = 'Group: ' + (state.group || '—') + ' — ' + (state.isDailyBriefing ? 'DAILY BRIEFING (5 questions, bonus XP)' : (state.length + ' questions'));
      briefingContent.innerHTML =
        '<div class="briefing-plaque">' + poolInfo + '</div>' +
        '<div class="briefing-plaque">' + modeRule + '</div>' +
        '<div class="briefing-plaque">Answer faster and correctly to get more points with a streak.</div>';
    }
    briefingModal.classList.remove('hidden');
  }

  function closeBriefingModal() {
    if (briefingModal) briefingModal.classList.add('hidden');
  }

  if (btnBriefingBack) {
    btnBriefingBack.addEventListener('click', closeBriefingModal);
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

  function hashString(s) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }
  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function seededShuffle(arr, seed) {
    const rng = mulberry32(seed);
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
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

  function getUndercoverMissions() {
    if (typeof window.UNDERCOVER_MISSIONS !== 'undefined' && Array.isArray(window.UNDERCOVER_MISSIONS)) {
      return window.UNDERCOVER_MISSIONS;
    }
    if (typeof UNDERCOVER_MISSIONS !== 'undefined' && Array.isArray(UNDERCOVER_MISSIONS)) {
      return UNDERCOVER_MISSIONS;
    }
    return null;
  }

  function itemMatchesGroup(item) {
    if (!state.group) return false;
    let itemGroups = [];
    if (Array.isArray(item.groups) && item.groups.length > 0) {
      itemGroups = item.groups;
    } else if (typeof item.group === 'string' && item.group) {
      itemGroups = [item.group];
    } else {
      itemGroups = [DEFAULT_ITEM_GROUP];
    }
    return itemGroups.indexOf(state.group) !== -1;
  }

  function pickLocalized(value, group) {
    if (value == null) return '';
    if (typeof value === 'string') return value;
    if (typeof value === 'object') {
      if (value[group] != null) return value[group];
      const keys = Object.keys(value);
      return keys.length ? value[keys[0]] : '';
    }
    return String(value);
  }

  function optionMatchesGroup(opt, group) {
    if (!Array.isArray(opt.groups) || opt.groups.length === 0) return true;
    return opt.groups.indexOf(group) !== -1;
  }

  function getActiveQuestionPool() {
    const bank = getQuestionBank();
    if (!bank) return [];
    return bank.filter(itemMatchesGroup);
  }

  function getActiveMissionsPool() {
    const missions = getUndercoverMissions();
    if (!missions) return [];
    return missions.filter(itemMatchesGroup);
  }

  function showComingSoonNotice() {
    alert('CASE FILES UNDER INVESTIGATION — COMING SOON');
  }

  function buildRoundQuestions() {
    const pool = getActiveQuestionPool();
    if (!pool.length) return [];
    const shuffledBank = fisherYatesShuffle(pool);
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

  function buildDailyBriefingQuestions() {
    const pool = getActiveQuestionPool();
    if (!pool.length) return [];
    const today = todayLocalDateString();
    const seed = hashString('vocabnoir|' + (state.group || '') + '|' + today);
    const shuffled = seededShuffle(pool, seed);
    const selected = shuffled.slice(0, 5);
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

  // ===============================================================
  // CASEFILES GAMEPLAY
  // ===============================================================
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

  function startDailyBriefing() {
    state.isDailyBriefing = true;
    state.mode = 'stakeout';
    state.length = 5;
    const questions = buildDailyBriefingQuestions();
    if (!questions.length) {
      state.isDailyBriefing = false;
      showComingSoonNotice();
      return;
    }
    beginRoundWithQuestions(questions);
  }

  function startRound() {
    state.isDailyBriefing = false;
    const questions = buildRoundQuestions();
    if (!questions.length) {
      showComingSoonNotice();
      return;
    }
    beginRoundWithQuestions(questions);
  }

  function beginRoundWithQuestions(questions) {
    state.questions = questions;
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
        vibrate(8);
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

  function handleAnswer(selected, btnEl) {
    if (state.answered) return;
    state.answered = true;
    clearTimer();

    const elapsedSec = (Date.now() - state.turnStartTime) / 1000;
    state.totalTime += elapsedSec;
    state.totalAnswered += 1;

    const isCorrect = selected === state.currentCorrectPhrase;

    if (isCorrect) {
      vibrate(12);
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
      vibrate([25, 35, 25]);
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
    vibrate([25, 35, 25]);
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
    sfxWarmChord();
    const accuracy = state.totalAnswered > 0
      ? Math.round((state.correctCount / state.totalAnswered) * 100)
      : 0;
    const avgTime = state.totalAnswered > 0
      ? (state.totalTime / state.totalAnswered).toFixed(2)
      : '0.00';

    const stats = ensureStats();
    const oldRankIndex = getRankForPoints(stats.totalPoints || 0).index;

    if (state.mode === 'hotlead') stats.hotLeadsSolved += 1;
    else stats.stakeoutsFinished += 1;
    stats.correct += state.correctCount;
    stats.total += state.totalAnswered;
    stats.totalTime += state.totalTime;
    if (state.score > stats.highestScore) stats.highestScore = state.score;

    if (state.mode === 'stakeout' && accuracy >= 90) {
      stats.stakeoutHighAccCount = (stats.stakeoutHighAccCount || 0) + 1;
    }

    let dailyBonus = 0;
    if (state.isDailyBriefing) {
      const today = todayLocalDateString();
      if (stats.dailyBriefingLastDate !== today) {
        stats.dailyBriefingsCompleted = (stats.dailyBriefingsCompleted || 0) + 1;
        stats.dailyBriefingLastDate = today;
        dailyBonus = 250;
      }
    }

    stats.totalPoints = (stats.totalPoints || 0) + state.score + dailyBonus;
    if (stats.totalPoints < 0) stats.totalPoints = 0;
    state.totalPoints = stats.totalPoints;

    const newRank = getRankForPoints(stats.totalPoints);
    const newRankIndex = newRank.index;

    saveStats(stats);

    checkCasefilesAchievements(stats, accuracy, avgTime);

    hidePromotionBanner('casefiles-promo-banner');
    if (newRankIndex > oldRankIndex) {
      showPromotionBanner('casefiles-promo-banner', 'casefiles-promo-banner-text', newRank);
      sfxPromotionFanfare();
    }

    const finalScore = document.getElementById('final-score');
    const finalAccuracy = document.getElementById('final-accuracy');
    const finalStreak = document.getElementById('final-streak');
    const finalAvg = document.getElementById('final-avg-time');
    if (finalScore) finalScore.textContent = (state.score + dailyBonus);
    if (finalAccuracy) finalAccuracy.textContent = accuracy + '%';
    if (finalStreak) finalStreak.textContent = String(state.bestStreak);
    if (finalAvg) finalAvg.textContent = avgTime + 's';

    const paper = document.getElementById('mistake-paper');
    if (paper) paper.classList.add('hidden');
    const actions = document.getElementById('report-actions');
    if (actions) actions.classList.add('hidden');

    showScreen('results');
    updateProfileUI();
    updateDailyBriefingUI();
    try { syncPlayerToSupabase(); } catch (e) {}
  }

  function checkCasefilesAchievements(stats, accuracy, avgTimeStr) {
    unlockAchievement('first_case');
    if (state.bestStreak >= 10) unlockAchievement('sharp_eye');
    if (state.questions.length === 20 && accuracy === 100 && state.correctCount === 20) {
      unlockAchievement('clean_sweep');
    }
    if (state.mode === 'hotlead') {
      const avgNum = parseFloat(avgTimeStr);
      if (avgNum > 0 && avgNum < 6.0) unlockAchievement('quick_draw');
    }
    if ((stats.stakeoutHighAccCount || 0) >= 5) unlockAchievement('night_watch');
    if ((stats.dailyBriefingsCompleted || 0) >= 7) unlockAchievement('daily_habit');
    if ((stats.totalPoints || 0) >= 500000) unlockAchievement('bureau_chief');
  }

  // ---------------------------------------------------------------
  // CASEFILES LIFELINES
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
  // CASEFILES RESULTS BUTTONS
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
    clearTyping();
    showScreen('menu');
    updateDailyBriefingUI();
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
    let text = 'VOCAB NOIR — MISTAKE REPORT\n';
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
      copyToClipboard(text, btnCopyReport);
    });
  }

  function copyToClipboard(text, btn) {
    const originalLabel = btn.textContent;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        btn.textContent = 'COPIED!';
        setTimeout(function () { btn.textContent = originalLabel; }, 1400);
      }).catch(function () {
        fallbackCopyText(text);
        btn.textContent = 'COPIED!';
        setTimeout(function () { btn.textContent = originalLabel; }, 1400);
      });
    } else {
      fallbackCopyText(text);
      btn.textContent = 'COPIED!';
      setTimeout(function () { btn.textContent = originalLabel; }, 1400);
    }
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

  function savePaperAsPNG(paperEl, fileName, btn) {
    if (!paperEl || typeof html2canvas === 'undefined') {
      alert('Report capture is not available.');
      return;
    }
    const clone = paperEl.cloneNode(true);
    clone.classList.remove('hidden');
    clone.style.position = 'fixed';
    clone.style.left = '-99999px';
    clone.style.top = '0';
    clone.style.maxHeight = 'none';
    clone.style.height = 'auto';
    clone.style.overflow = 'visible';
    clone.style.width = paperEl.offsetWidth + 'px';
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
      if (clone.parentNode) clone.parentNode.removeChild(clone);
      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }).catch(function (err) {
      if (clone.parentNode) clone.parentNode.removeChild(clone);
      console.error('Save report failed:', err);
      alert('Could not save the report image.');
    });
  }

  if (btnSaveReport) {
    btnSaveReport.addEventListener('click', function () {
      savePaperAsPNG(mistakePaper, 'casefiles-mistake-report.png', btnSaveReport);
    });
  }

  // ===============================================================
  // UNDERCOVER MODE
  // ===============================================================
  const ucBriefingModal = document.getElementById('uc-briefing-modal');
  const ucMissionGrid = document.getElementById('uc-mission-grid');
  const btnUcSetupBack = document.getElementById('btn-uc-setup-back');
  const ucBriefingPortrait = document.getElementById('uc-briefing-portrait');
  const ucBriefingName = document.getElementById('uc-briefing-name');
  const ucBriefingRole = document.getElementById('uc-briefing-role');
  const ucBriefingSuspValue = document.getElementById('uc-briefing-susp-value');
  const ucBriefingText = document.getElementById('uc-briefing-text');
  const btnUcStartMission = document.getElementById('btn-uc-start-mission');
  const btnUcBriefingBack = document.getElementById('btn-uc-briefing-back');

  const ucTutorialModal = document.getElementById('uc-tutorial-modal');
  const ucTutorialBody = document.getElementById('uc-tutorial-body');
  const ucTutorialFill = document.getElementById('uc-tutorial-fill');
  const ucTutorialStep = document.getElementById('uc-tutorial-step');
  const btnUcTutorialNext = document.getElementById('btn-uc-tutorial-next');
  let ucTutorialStepIdx = 0;

  const ucStepProgressEl = document.getElementById('uc-step-progress');
  const ucMissionScoreEl = document.getElementById('uc-mission-score');
  const ucSuspicionFill = document.getElementById('uc-suspicion-fill');
  const ucSuspicionPercent = document.getElementById('uc-suspicion-percent');
  const ucNpcPortrait = document.getElementById('uc-npc-portrait');
  const ucNpcPortraitWrap = document.querySelector('.uc-npc-portrait-wrap');
  const ucNpcNameEl = document.getElementById('uc-npc-name');
  const ucNpcRoleEl = document.getElementById('uc-npc-role');
  const ucStageDirectionEl = document.getElementById('uc-stage-direction');
  const ucNpcLineEl = document.getElementById('uc-npc-line');
  const ucReplyArea = document.getElementById('uc-reply-area');
  const ucNpcReplyEl = document.getElementById('uc-npc-reply');
  const ucSuspicionDeltaEl = document.getElementById('uc-suspicion-delta');
  const btnUcContinue = document.getElementById('btn-uc-continue');
  const ucOptionsGrid = document.getElementById('uc-options-grid');
  const ucStampAccomplished = document.getElementById('uc-stamp-accomplished');
  const ucStampBlown = document.getElementById('uc-stamp-blown');
  const ucLeadDots = document.querySelectorAll('#uc-lead-line .uc-lead-dot');

  const ucFinalScore = document.getElementById('uc-final-score');
  const ucFinalSuspicion = document.getElementById('uc-final-suspicion');
  const ucFinalIdeal = document.getElementById('uc-final-ideal');
  const ucFinalOutcome = document.getElementById('uc-final-outcome');
  const btnUcRunAgain = document.getElementById('btn-uc-run-again');
  const btnUcMainMenu = document.getElementById('btn-uc-main-menu');
  const btnUcPrintReport = document.getElementById('btn-uc-print-report');
  const ucMistakePaper = document.getElementById('uc-mistake-paper');
  const ucMistakeList = document.getElementById('uc-mistake-list');
  const ucReportActions = document.getElementById('uc-report-actions');
  const btnUcCopyReport = document.getElementById('btn-uc-copy-report');
  const btnUcSaveReport = document.getElementById('btn-uc-save-report');

  const UC_TUTORIAL_STEPS = [
    {
      body: 'The <strong>SUSPICION</strong> bar tracks how much your contact trusts your story. It fills from 0% to 100%.',
      barWidth: '33.33%'
    },
    {
      body: 'A <strong>wrong or trap reply</strong> pushes the bar UP. Hit 100% and your cover is blown.',
      barWidth: '66.66%'
    },
    {
      body: 'A <strong>sharp reply</strong> keeps the bar low. Clear the mission with <strong>final suspicion ≤ 75%</strong> or at least <strong>3/5 ideal</strong> replies.',
      barWidth: '100%'
    }
  ];

  function applyUcTutorialStep() {
    const st = UC_TUTORIAL_STEPS[ucTutorialStepIdx];
    if (!st) return;
    if (ucTutorialBody) ucTutorialBody.innerHTML = st.body;
    if (ucTutorialFill) {
      ucTutorialFill.style.transition = 'none';
      ucTutorialFill.style.width = '0%';
      ucTutorialFill.style.background = '#059669';
      void ucTutorialFill.offsetWidth;
      ucTutorialFill.style.transition = 'width 0.25s ease';
      ucTutorialFill.style.width = st.barWidth;
    }
    if (ucTutorialStep) ucTutorialStep.textContent = 'STEP ' + (ucTutorialStepIdx + 1) + ' / ' + UC_TUTORIAL_STEPS.length;
    if (btnUcTutorialNext) {
      btnUcTutorialNext.textContent = ucTutorialStepIdx < UC_TUTORIAL_STEPS.length - 1 ? 'NEXT' : 'GOT IT';
    }
  }

  function openUcTutorial() {
    if (!ucTutorialModal) return;
    ucTutorialStepIdx = 0;
    applyUcTutorialStep();
    ucTutorialModal.classList.remove('hidden');
  }

  if (btnUcTutorialNext) {
    btnUcTutorialNext.addEventListener('click', function () {
      if (ucTutorialStepIdx < UC_TUTORIAL_STEPS.length - 1) {
        ucTutorialStepIdx += 1;
        applyUcTutorialStep();
      } else {
        ucTutorialModal.classList.add('hidden');
        state.uc.tutorialShown = true;
        startUcMission();
      }
    });
  }

  function isMissionUnlocked(missionIndex, clearedIds) {
    if (missionIndex === 0) return true;
    const prevMission = state.uc.missions[missionIndex - 1];
    if (!prevMission) return false;
    return clearedIds.indexOf(prevMission.id) !== -1;
  }

  function normalizeMissionAvatar(mission) {
    let av = mission.avatar || '';
    if (av && av.indexOf('images/') !== 0) {
      av = 'images/' + av.replace(/^.*\//, '');
    }
    return av;
  }

  function openUndercoverSetup() {
    const missions = getActiveMissionsPool();
    if (!missions || !missions.length) {
      showComingSoonNotice();
      return;
    }
    state.uc.missions = missions;
    renderUcMissionGrid();
    showScreen('ucSetup');
  }

  function renderUcMissionGrid() {
    if (!ucMissionGrid) return;
    const stats = ensureStats();
    const cleared = stats.ucClearedMissions || [];
    ucMissionGrid.innerHTML = '';
    state.uc.missions.forEach(function (mission, index) {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'uc-mission-card';
      card.dataset.missionId = mission.id;

      const unlocked = isMissionUnlocked(index, cleared);
      const isCleared = cleared.indexOf(mission.id) !== -1;
      const avatarSrc = normalizeMissionAvatar(mission);

      if (unlocked) {
        card.innerHTML =
          '<div class="uc-mission-portrait">' +
            '<img src="' + escapeHtml(avatarSrc) + '" alt="' + escapeHtml(mission.characterName || 'Character') + '" onerror="this.alt=\'NPC\'">' +
          '</div>' +
          '<div class="uc-mission-info">' +
            '<div class="uc-mission-title">' + escapeHtml(mission.title || 'Mission') + '</div>' +
            '<div class="uc-mission-name">' + escapeHtml(mission.characterName || '') + '</div>' +
            '<div class="uc-mission-role">' + escapeHtml(mission.characterRole || '') + '</div>' +
          '</div>' +
          (isCleared ? '<span class="uc-mission-badge">CLEARED</span>' : '');
        card.addEventListener('click', function () {
          openUcBriefing(mission);
        });
      } else {
        card.classList.add('uc-locked');
        card.innerHTML =
          '<div class="uc-locked-overlay">' +
            '<div class="uc-locked-lock">' +
              '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">' +
                '<rect x="3" y="11" width="18" height="11" rx="2" />' +
                '<path d="M7 11V7a5 5 0 0 1 10 0v4" />' +
              '</svg>' +
              '<span>LOCKED</span>' +
            '</div>' +
          '</div>';
        card.addEventListener('click', function (e) {
          e.preventDefault();
          vibrate(8);
          alert('Clear the previous mission first.');
        });
      }
      ucMissionGrid.appendChild(card);
    });
  }

  if (btnUcSetupBack) {
    btnUcSetupBack.addEventListener('click', function () {
      showScreen('menu');
      updateDailyBriefingUI();
    });
  }

  function highlightKeywords(text) {
    const words = ['convince', 'reveal', 'persuade', 'confess', 'admit', 'trust', 'steal', 'hide', 'escape', 'betray', 'blackmail', 'threaten', 'bargain', 'cover', 'suspicion'];
    let out = escapeHtml(text || '');
    words.forEach(function (w) {
      const re = new RegExp('\\b(' + w + '[a-z]*)\\b', 'gi');
      out = out.replace(re, '<span class="kw">$1</span>');
    });
    return out;
  }

  function openUcBriefing(mission) {
    state.uc.selectedMission = mission;
    const stats = ensureStats();
    const startingSusp = computeStartingSuspicion(mission);
    if (ucBriefingPortrait) {
      ucBriefingPortrait.src = normalizeMissionAvatar(mission);
    }
    if (ucBriefingName) ucBriefingName.textContent = mission.characterName || 'Character';
    if (ucBriefingRole) ucBriefingRole.textContent = mission.characterRole || '';
    if (ucBriefingSuspValue) {
      ucBriefingSuspValue.textContent = startingSusp + '%';
    }
    if (ucBriefingText) {
      const extra = (stats.ucLastFailedMissionId === mission.id)
        ? '<div class="briefing-plaque">COMPROMISED COVER: +5% starting suspicion on retry.</div>'
        : '';
      ucBriefingText.innerHTML =
        '<div class="briefing-plaque">' + highlightKeywords(mission.briefing || '') + '</div>' +
        '<div class="briefing-plaque">5 dialogue steps.</div>' +
        '<div class="briefing-plaque">Sharp phrasing lowers suspicion and awards more points.</div>' +
        extra;
    }
    ucBriefingModal.classList.remove('hidden');
  }

  function computeStartingSuspicion(mission) {
    const stats = ensureStats();
    let base;
    if (typeof mission.initialSuspicion === 'number') {
      base = mission.initialSuspicion;
    } else {
      const idx = state.uc.missions.findIndex(function (m) { return m.id === mission.id; });
      const safeIdx = idx < 0 ? 0 : idx;
      base = 5 + Math.round((safeIdx / 9) * 45);
    }
    if (stats.ucLastFailedMissionId === mission.id) {
      base += 5;
    }
    return Math.max(0, Math.min(100, base));
  }

  function closeUcBriefing() {
    if (ucBriefingModal) ucBriefingModal.classList.add('hidden');
  }

  if (btnUcBriefingBack) {
    btnUcBriefingBack.addEventListener('click', closeUcBriefing);
  }

  if (btnUcStartMission) {
    btnUcStartMission.addEventListener('click', function () {
      if (!state.uc.selectedMission) return;
      closeUcBriefing();
      if (!state.uc.tutorialShown) {
        openUcTutorial();
      } else {
        startUcMission();
      }
    });
  }

  function clearTyping() {
    if (state.uc.typingTimer) {
      clearTimeout(state.uc.typingTimer);
      state.uc.typingTimer = null;
    }
    state.uc.typingActive = false;
  }

  function typewriterText(el, text, speed) {
    if (!el) return;
    clearTyping();
    state.uc.typingFullText = text || '';
    state.uc.typingActive = true;
    el.textContent = '';
    let i = 0;
    const step = speed || 22;
    function tick() {
      if (!state.uc.typingActive) return;
      if (i >= text.length) {
        state.uc.typingActive = false;
        state.uc.typingTimer = null;
        return;
      }
      el.textContent += text.charAt(i);
      i += 1;
      state.uc.typingTimer = setTimeout(tick, step);
    }
    tick();
  }

  function finishTyping() {
    if (!state.uc.typingActive) return;
    clearTyping();
    if (ucNpcLineEl) ucNpcLineEl.textContent = state.uc.typingFullText;
  }

  function startUcMission() {
    const mission = state.uc.selectedMission;
    if (!mission || !mission.steps || !mission.steps.length) {
      alert('Mission data is missing.');
      return;
    }
    const stats = ensureStats();
    if (stats.ucLastFailedMissionId === mission.id) {
      mission._wasCompromisedRetry = true;
    } else {
      delete mission._wasCompromisedRetry;
    }
    state.uc.stepIndex = 0;
    state.uc.suspicion = computeStartingSuspicion(mission);
    state.uc.missionScore = 0;
    state.uc.idealCount = 0;
    state.uc.stepTypes = [];
    state.uc.mistakes = [];
    state.uc.answered = false;
    state.uc.missionDone = false;

    if (ucStampAccomplished) ucStampAccomplished.classList.add('hidden');
    if (ucStampBlown) ucStampBlown.classList.add('hidden');

    updateLeadLineDots();
    showScreen('ucGame');
    loadUcStep();
  }

  function updateLeadLineDots() {
    if (!ucLeadDots || !ucLeadDots.length) return;
    ucLeadDots.forEach(function (dot, i) {
      dot.classList.remove('active', 'done-ideal', 'done-neutral', 'done-trap');
      if (i < state.uc.stepTypes.length) {
        const t = state.uc.stepTypes[i];
        if (t === 'ideal') dot.classList.add('done-ideal');
        else if (t === 'neutral') dot.classList.add('done-neutral');
        else dot.classList.add('done-trap');
      } else if (i === state.uc.stepIndex) {
        dot.classList.add('active');
      }
    });
  }

  function updateUcSuspicionUI() {
    const s = Math.max(0, Math.min(100, state.uc.suspicion));
    if (ucSuspicionFill) {
      ucSuspicionFill.style.width = s + '%';
      ucSuspicionFill.classList.remove('susp-low', 'susp-mid', 'susp-high');
      if (s < 40) ucSuspicionFill.classList.add('susp-low');
      else if (s < 75) ucSuspicionFill.classList.add('susp-mid');
      else ucSuspicionFill.classList.add('susp-high');
    }
    if (ucSuspicionPercent) ucSuspicionPercent.textContent = s + '%';
  }

  function updateUcHUD() {
    const mission = state.uc.selectedMission;
    const totalSteps = mission && mission.steps ? mission.steps.length : 5;
    if (ucStepProgressEl) {
      ucStepProgressEl.textContent = (state.uc.stepIndex + 1) + ' / ' + totalSteps;
    }
    if (ucMissionScoreEl) ucMissionScoreEl.textContent = state.uc.missionScore;
    updateUcSuspicionUI();
    updateLeadLineDots();
  }

  function loadUcStep() {
    const mission = state.uc.selectedMission;
    if (!mission) return;
    const step = mission.steps[state.uc.stepIndex];
    if (!step) {
      finishUcMission(false);
      return;
    }
    state.uc.answered = false;

    if (ucNpcPortrait) ucNpcPortrait.src = normalizeMissionAvatar(mission);
    if (ucNpcNameEl) ucNpcNameEl.textContent = mission.characterName || '';
    if (ucNpcRoleEl) ucNpcRoleEl.textContent = mission.characterRole || '';
    if (ucStageDirectionEl) ucStageDirectionEl.textContent = pickLocalized(step.stageDirection, state.group);

    if (ucNpcPortraitWrap) {
      ucNpcPortraitWrap.classList.remove('flash-ideal', 'flash-neutral', 'flash-trap');
    }

    if (ucReplyArea) ucReplyArea.classList.add('hidden');
    if (ucNpcReplyEl) ucNpcReplyEl.textContent = '';
    if (ucSuspicionDeltaEl) {
      ucSuspicionDeltaEl.textContent = '';
      ucSuspicionDeltaEl.className = 'uc-suspicion-delta';
    }

    if (ucStampAccomplished) ucStampAccomplished.classList.add('hidden');
    if (ucStampBlown) ucStampBlown.classList.add('hidden');

    typewriterText(ucNpcLineEl, pickLocalized(step.npcLine, state.group), 22);

    renderUcOptions(step);
    updateUcHUD();
  }

  function renderUcOptions(step) {
    if (!ucOptionsGrid) return;
    ucOptionsGrid.innerHTML = '';
    const visible = (step.options || []).filter(function (opt) {
      return optionMatchesGroup(opt, state.group);
    });
    const shuffled = fisherYatesShuffle(visible);
    shuffled.forEach(function (opt) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = pickLocalized(opt.text, state.group);
      btn.dataset.type = opt.type || 'neutral';
      btn.addEventListener('click', function () {
        if (state.uc.answered) return;
        vibrate(8);
        handleUcAnswer(opt, btn);
      });
      ucOptionsGrid.appendChild(btn);
    });
  }

  function handleUcAnswer(opt, btnEl) {
    if (state.uc.answered) return;
    state.uc.answered = true;

    const type = opt.type || 'neutral';
    let delta = 0;
    if (type !== 'ideal') {
      delta = typeof opt.suspicionDelta === 'number' ? opt.suspicionDelta : 0;
    }
    state.uc.suspicion = Math.max(0, Math.min(100, state.uc.suspicion + delta));
    state.uc.missionScore += (typeof opt.points === 'number' ? opt.points : 0);

    if (type === 'ideal') {
      vibrate(12);
      sfxCorrect();
      state.uc.idealCount += 1;
      if (ucNpcPortraitWrap) ucNpcPortraitWrap.classList.add('flash-ideal');
      state.uc.stepTypes.push('ideal');
    } else if (type === 'neutral') {
      vibrate([25, 35, 25]);
      sfxNeutral();
      if (ucNpcPortraitWrap) ucNpcPortraitWrap.classList.add('flash-neutral');
      state.uc.stepTypes.push('neutral');
    } else {
      vibrate([25, 35, 25]);
      sfxWrong();
      if (ucNpcPortraitWrap) ucNpcPortraitWrap.classList.add('flash-trap');
      state.uc.stepTypes.push('trap');
    }

    if (ucOptionsGrid) {
      Array.from(ucOptionsGrid.querySelectorAll('button')).forEach(function (b) {
        b.disabled = true;
        if (b === btnEl) b.classList.add('uc-selected');
      });
    }

    if (ucNpcReplyEl) ucNpcReplyEl.textContent = pickLocalized(opt.npcReply, state.group);
    if (ucSuspicionDeltaEl) {
      let deltaText = '';
      if (delta < 0) {
        deltaText = delta + '% SUSPICION';
        ucSuspicionDeltaEl.className = 'uc-suspicion-delta delta-down';
      } else if (delta > 0) {
        deltaText = '+' + delta + '% SUSPICION';
        ucSuspicionDeltaEl.className = 'uc-suspicion-delta delta-up';
      } else {
        deltaText = '0% SUSPICION';
        ucSuspicionDeltaEl.className = 'uc-suspicion-delta delta-none';
      }
      ucSuspicionDeltaEl.textContent = deltaText;
    }
    if (ucReplyArea) ucReplyArea.classList.remove('hidden');

    if (type !== 'ideal') {
      const mission = state.uc.selectedMission;
      const step = mission.steps[state.uc.stepIndex];
      let idealText = '';
      let idealExplanation = '';
      (step.options || []).forEach(function (o) {
        if (o.type === 'ideal') {
          idealText = o.text || '';
          idealExplanation = pickLocalized(o.explanation, state.group);
        }
      });
      state.uc.mistakes.push({
        npcLine: pickLocalized(step.npcLine, state.group),
        chosenText: pickLocalized(opt.text, state.group),
        type: type,
        idealText: idealText,
        explanation: idealExplanation || pickLocalized(opt.explanation, state.group) || ''
      });
    }

    updateUcHUD();
  }

  if (btnUcContinue) {
    btnUcContinue.addEventListener('click', function () {
      if (!state.uc.missionDone) {
        if (state.uc.suspicion >= 100) {
          finishUcMission(true);
          return;
        }
        state.uc.stepIndex += 1;
        const mission = state.uc.selectedMission;
        if (!mission || !mission.steps || state.uc.stepIndex >= mission.steps.length) {
          finishUcMission(false);
        } else {
          loadUcStep();
        }
      }
    });
  }

  const ucDialogueCard = document.getElementById('uc-dialogue-card');
  if (ucDialogueCard) {
    ucDialogueCard.addEventListener('click', function (e) {
      if (e.target.closest('button')) return;
      finishTyping();
    });
  }

  function finishUcMission(blown) {
    if (state.uc.missionDone) return;
    state.uc.missionDone = true;
    clearTyping();

    const mission = state.uc.selectedMission;
    const totalSteps = mission && mission.steps ? mission.steps.length : 5;
    const reachedEnd = state.uc.stepIndex >= (totalSteps - 1) && state.uc.answered;

    const idealCount = state.uc.idealCount;
    const enoughIdeals = idealCount >= 3;
    const lowSuspicion = state.uc.suspicion <= 75;
    const cleared = !blown && reachedEnd && state.uc.suspicion < 100 && (lowSuspicion || enoughIdeals);

    const outcome = cleared ? 'Cleared' : 'Cover Blown';

    if (!cleared) {
      if (ucStampBlown) ucStampBlown.classList.remove('hidden');
      sfxWrong();
    } else {
      if (ucStampAccomplished) ucStampAccomplished.classList.remove('hidden');
      sfxWarmChord();
    }

    const stats = ensureStats();
    const oldRankIndex = getRankForPoints(stats.totalPoints || 0).index;

    stats.totalPoints = (stats.totalPoints || 0) + state.uc.missionScore;
    if (stats.totalPoints < 0) stats.totalPoints = 0;
    state.totalPoints = stats.totalPoints;

    if (!cleared) {
      stats.ucCoverBlowns += 1;
      if (mission && mission.id) {
        stats.ucLastFailedMissionId = mission.id;
      }
    } else {
      stats.ucMissionsCompleted += 1;
      if (stats.ucLowestFinalSuspicion === 100 || state.uc.suspicion < stats.ucLowestFinalSuspicion) {
        stats.ucLowestFinalSuspicion = state.uc.suspicion;
      }
      stats.ucLastFailedMissionId = '';
      if (mission && mission.id && stats.ucClearedMissions.indexOf(mission.id) === -1) {
        stats.ucClearedMissions.push(mission.id);
      }
      const hadTrap = state.uc.stepTypes.indexOf('trap') !== -1;
      if (!hadTrap && mission && mission.id) {
        if (!Array.isArray(stats.ucZeroTrapMissions)) stats.ucZeroTrapMissions = [];
        if (stats.ucZeroTrapMissions.indexOf(mission.id) === -1) {
          stats.ucZeroTrapMissions.push(mission.id);
        }
      }
    }
    stats.ucIdealChoices += state.uc.idealCount;
    stats.ucTotalChoices += (state.uc.stepIndex + (state.uc.answered ? 1 : 0));
    if (state.uc.missionScore > stats.ucHighestMissionScore) {
      stats.ucHighestMissionScore = state.uc.missionScore;
    }

    const newRank = getRankForPoints(stats.totalPoints);
    const newRankIndex = newRank.index;

    saveStats(stats);

    checkUndercoverAchievements(stats, mission, cleared, idealCount);

    updateProfileUI();

    hidePromotionBanner('uc-promo-banner');
    if (newRankIndex > oldRankIndex) {
      showPromotionBanner('uc-promo-banner', 'uc-promo-banner-text', newRank);
      sfxPromotionFanfare();
    }

    if (ucFinalScore) ucFinalScore.textContent = state.uc.missionScore;
    if (ucFinalSuspicion) ucFinalSuspicion.textContent = state.uc.suspicion + '%';
    if (ucFinalIdeal) ucFinalIdeal.textContent = state.uc.idealCount;
    if (ucFinalOutcome) ucFinalOutcome.textContent = outcome;

    if (ucMistakePaper) ucMistakePaper.classList.add('hidden');
    if (ucReportActions) ucReportActions.classList.add('hidden');

    showScreen('ucResults');
    try { syncPlayerToSupabase(); } catch (e) {}
  }

  function checkUndercoverAchievements(stats, mission, cleared, idealCount) {
    if (!cleared || !mission) return;
    const missions = state.uc.missions || [];
    const idx = missions.findIndex(function (m) { return m.id === mission.id; });

    if (idx === 0) unlockAchievement('first_lead');
    if (idx === 4) unlockAchievement('deep_cover');
    if (idx === 9) unlockAchievement('cold_nerve');
    if (idealCount >= 5) unlockAchievement('pure_signal');
    if (state.uc.suspicion === 0) unlockAchievement('iron_mask');
    if (mission._wasCompromisedRetry) {
      unlockAchievement('second_shot');
      delete mission._wasCompromisedRetry;
    }
    if (Array.isArray(stats.ucZeroTrapMissions) && stats.ucZeroTrapMissions.length >= 5) {
      unlockAchievement('ghost_agent');
    }
  }

  if (btnUcRunAgain) {
    btnUcRunAgain.addEventListener('click', function () {
      if (!state.uc.selectedMission) {
        openUndercoverSetup();
        return;
      }
      startUcMission();
    });
  }

  if (btnUcMainMenu) {
    btnUcMainMenu.addEventListener('click', function () {
      showScreen('menu');
      updateDailyBriefingUI();
    });
  }

  function buildUcReportPlainText() {
    let text = 'VOCAB NOIR — UNDERCOVER MISTAKE REPORT\n';
    text += '==============================================\n\n';
    if (state.uc.mistakes.length === 0) {
      text += 'No mistakes were made. Outstanding work, detective!\n';
      return text;
    }
    state.uc.mistakes.forEach(function (m, idx) {
      const label = m.type === 'trap' ? 'TRAP' : 'WEAK LEAD';
      text += (idx + 1) + '. NPC: ' + m.npcLine + '\n';
      text += '   Your choice: "' + m.chosenText + '" — ' + label + '\n';
      text += '   Explanation: ' + m.explanation + '\n\n';
    });
    return text;
  }

  if (btnUcPrintReport) {
    btnUcPrintReport.addEventListener('click', function () {
      if (!ucMistakePaper) return;
      if (state.uc.mistakes.length === 0) {
        ucMistakePaper.classList.remove('hidden');
        ucMistakeList.innerHTML = '<div class="mistake-item"><div class="sentence">No mistakes were made. Outstanding work, detective!</div></div>';
        if (ucReportActions) ucReportActions.classList.add('hidden');
        sfxPrinter(600);
        return;
      }
      ucMistakePaper.classList.remove('hidden');
      ucMistakeList.innerHTML = '';
      state.uc.mistakes.forEach(function (m) {
        const label = m.type === 'trap' ? 'TRAP' : 'WEAK LEAD';
        const div = document.createElement('div');
        div.className = 'mistake-item';
        div.innerHTML =
          '<div class="sentence">' + escapeHtml(m.npcLine) + '</div>' +
          '<div class="your-choice">Your choice: "' + escapeHtml(m.chosenText) + '" — ' + label + '</div>' +
          '<div class="definition">Explanation: ' + escapeHtml(m.explanation) + '</div>';
        ucMistakeList.appendChild(div);
      });
      if (ucReportActions) ucReportActions.classList.remove('hidden');
      sfxPrinter(1500);
    });
  }

  if (btnUcCopyReport) {
    btnUcCopyReport.addEventListener('click', function () {
      const text = buildUcReportPlainText();
      copyToClipboard(text, btnUcCopyReport);
    });
  }

  if (btnUcSaveReport) {
    btnUcSaveReport.addEventListener('click', function () {
      savePaperAsPNG(ucMistakePaper, 'undercover-mistake-report.png', btnUcSaveReport);
    });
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
  // SUPABASE SYNC
  // ---------------------------------------------------------------


  async function syncPlayerToSupabase() {
    try {
      if (!state.playerId) return;
      const stats = ensureStats();
      const total = stats.totalPoints || 0;
      const rank = getRankForPoints(total);
      const accuracy = stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0;

      const payload = {
        player_id: state.playerId,
        name: state.name || 'Detective',
        avatar: state.avatar,
        group_name: state.group || '',
        total_points: total,
        rank_index: rank.index,
        rank_title: rank.name,
        best_streak: stats.bestStreak || 0,
        accuracy: accuracy,
        pinned_achievements: stats.pinnedAchievements || [null, null, null],
        updated_at: new Date().toISOString()
      };

      await supabaseClient
        .from('players')
        .upsert(payload, { onConflict: 'player_id' });
    } catch (e) { /* silent — offline is fine */ }
  }

  async function fetchLeaderboard(filterGroup) {
    try {
      let query = supabaseClient
        .from('players')
        .select('*')
        .order('total_points', { ascending: false })
        .limit(50);
      if (filterGroup) {
        query = query.eq('group_name', filterGroup);
      }
      const { data, error } = await query;
      if (error) return null;
      return data || [];
    } catch (e) {
      return null;
    }
  }

  // ---------------------------------------------------------------
  // RANKINGS BOARD
  // ---------------------------------------------------------------
  const btnPrecinctBoard = document.getElementById('btn-precinct-board');
  const precinctBoardModal = document.getElementById('precinct-board-modal');
  const btnPrecinctBoardClose = document.getElementById('btn-precinct-board-close');
  const precinctTabs = document.querySelectorAll('.precinct-tab');
  const precinctStatus = document.getElementById('precinct-board-status');
  const precinctList = document.getElementById('precinct-board-list');
  let precinctActiveTab = 'mygroup';

  function openPrecinctBoard() {
    if (!precinctBoardModal) return;
    precinctBoardModal.classList.remove('hidden');
    precinctActiveTab = 'mygroup';
    precinctTabs.forEach(function (t) {
      t.classList.toggle('active', t.dataset.boardTab === 'mygroup');
    });
    loadPrecinctBoard();
  }

  function closePrecinctBoard() {
    if (precinctBoardModal) precinctBoardModal.classList.add('hidden');
  }

  if (btnPrecinctBoard) {
    btnPrecinctBoard.addEventListener('click', openPrecinctBoard);
  }
  if (btnPrecinctBoardClose) {
    btnPrecinctBoardClose.addEventListener('click', closePrecinctBoard);
  }

  precinctTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      precinctActiveTab = tab.dataset.boardTab || 'mygroup';
      precinctTabs.forEach(function (t) {
        t.classList.toggle('active', t === tab);
      });
      loadPrecinctBoard();
    });
  });

  async function loadPrecinctBoard() {
    if (!precinctList || !precinctStatus) return;
    precinctList.innerHTML = '';
    precinctStatus.textContent = 'LOADING...';

    let filter = null;
    if (precinctActiveTab === 'mygroup') {
      if (!state.group) {
        precinctStatus.textContent = 'SELECT A STUDY GROUP FIRST';
        return;
      }
      filter = state.group;
    }

    const rows = await fetchLeaderboard(filter);
    if (!rows) {
      precinctStatus.textContent = 'BOARD UNAVAILABLE — TRY AGAIN';
      return;
    }
    if (!rows.length) {
      precinctStatus.textContent = precinctActiveTab === 'mygroup'
        ? 'NO DETECTIVES IN ' + (state.group || 'YOUR GROUP').toUpperCase() + ' YET'
        : 'NO DETECTIVES ON THE BOARD YET';
      return;
    }
    precinctStatus.textContent = '';
    renderPrecinctRows(rows);
  }

  function renderPrecinctRows(rows) {
    if (!precinctList) return;
    precinctList.innerHTML = '';

    rows.forEach(function (row, i) {
      const div = document.createElement('div');
      div.className = 'board-row';
      if (row.player_id === state.playerId) div.classList.add('is-me');

      const rankPos = i + 1;
      const rankIdx = typeof row.rank_index === 'number'
        ? row.rank_index
        : getRankForPoints(row.total_points || 0).index;
      const avatarSrc = row.avatar || 'images/cat.png';
      const achievements = Array.isArray(row.pinned_achievements) ? row.pinned_achievements : [];

      const rankEl = document.createElement('div');
      rankEl.className = 'board-rank';
      rankEl.textContent = '#' + rankPos;

      // Circular avatar wrapper — rank frame goes HERE only
      const rowRankIdx = Number(row.rank_index);
      const safeRankIdx = isNaN(rowRankIdx) ? getRankForPoints(row.total_points || 0).index : rowRankIdx;

      const avatarWrap = document.createElement('div');
      avatarWrap.className = 'board-avatar rank-frame-' + safeRankIdx;
      const avatarImg = document.createElement('img');
      avatarImg.src = avatarSrc;
      avatarImg.alt = row.name || 'Detective';
      avatarImg.onerror = function () { this.style.display = 'none'; };
      avatarWrap.appendChild(avatarImg);

      const info = document.createElement('div');
      info.className = 'board-info';

      const nameEl = document.createElement('div');
      nameEl.className = 'board-name';
      nameEl.textContent = row.name || 'Detective';
      info.appendChild(nameEl);

      const meta = document.createElement('div');
      meta.className = 'board-meta';
      if (row.group_name) {
        const pill = document.createElement('span');
        pill.className = 'board-group-pill';
        pill.textContent = row.group_name;
        meta.appendChild(pill);
      }
      if (row.rank_title) {
        const rt = document.createElement('span');
        rt.className = 'board-rank-title';
        rt.textContent = row.rank_title;
        meta.appendChild(rt);
      }
      info.appendChild(meta);

      // Pinned achievement thumbnails — always resolve to images/ach_*.png
      const achRow = document.createElement('div');
      achRow.className = 'board-achievements';
      achievements.slice(0, 3).forEach(function (achId) {
        if (!achId) return;
        const ach = getAchievementById(achId);
        if (!ach) return;
        const thumb = document.createElement('div');
        thumb.className = 'board-ach-thumb';
        const img = document.createElement('img');
        img.src = ach.img;
        img.alt = ach.title;
        img.onerror = function () { this.style.display = 'none'; };
        thumb.appendChild(img);
        achRow.appendChild(thumb);
      });
      if (achRow.children.length > 0) info.appendChild(achRow);

      const right = document.createElement('div');
      right.className = 'board-right';
      const pts = document.createElement('div');
      pts.className = 'board-points';
      pts.textContent = (row.total_points || 0).toLocaleString();
      right.appendChild(pts);
      const mini = document.createElement('div');
      mini.className = 'board-stats-mini';
      const streakVal = row.best_streak || 0;
      const accVal = row.accuracy || 0;
      mini.textContent = 'STREAK ' + streakVal + ' · ACC ' + accVal + '%';
      right.appendChild(mini);

      div.appendChild(rankEl);
      div.appendChild(avatarWrap);
      div.appendChild(info);
      div.appendChild(right);
      precinctList.appendChild(div);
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

    if (!state.playerId) {
      state.playerId = genPlayerId();
      saveProfile();
    }

    if (hasProfile) {
      if (welcomeModal) welcomeModal.classList.add('hidden');
      updateProfileUI();
      selectAvatarInGrid(avatarSelector, state.avatar, false);
      if (!state.group || VALID_GROUPS.indexOf(state.group) === -1) {
        openSettingsModal();
        setTimeout(function () {
          alert('Please select your Study Group in Settings to continue.');
        }, 100);
      }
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

    syncGroupSelectors();
    updateWelcomeSubmitState();
    showScreen('menu');
    updateHUD();
    renderProfileStats();
    updateProfileUI();
    updateDailyBriefingUI();
    startDailyCountdownLoop();
    startMusicOnFirstInteraction();

    try { syncPlayerToSupabase(); } catch (e) {}
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();