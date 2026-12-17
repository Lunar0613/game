(() => {
  "use strict";

  const CONTENT = window.GAME_CONTENT;
  const $ = (id) => document.getElementById(id);
  const canvas = $("game");
  const ctx = canvas.getContext("2d");
  const TAU = Math.PI * 2;
  const WORLD = { width: 2400, height: 1700 };
  const SWITCH_COOLDOWN = 4.5;
  const STORY_TYPING_SPEED = 30;
  const STORY_ADVANCE_DELAY = 650;
  const STORY_TRANSITION_HOLD = 1120;
  const STORY_TRANSITION_FADE = 420;
  const QTE_RULES = {
    skill: {
      duration: 0.78,
      goodStart: 0.38,
      goodEnd: 0.9,
      perfectStart: 0.67,
      perfectEnd: 0.81
    },
    defense: {
      duration: 0.78,
      goodStart: 0.34,
      goodEnd: 0.86,
      perfectStart: 0.68,
      perfectEnd: 0.81
    }
  };
  const BASIC_ATTACK_BASE_DAMAGE = 30;
  const BASIC_ATTACK_PROFILES = {
    swordArc: {
      radius: 170,
      damageMultiplier: 1.04,
      interval: 0.5,
      knockback: 58,
      stun: 0.1,
      duration: 0.3,
      motion: "cleave",
      motif: "wujin",
      sound: "slash"
    },
    cardFan: {
      radius: 245,
      damageMultiplier: 0.68,
      interval: 0.5,
      knockback: 30,
      stun: 0.08,
      duration: 0.28,
      motion: "fan",
      motif: "feideng",
      sound: "shoot"
    },
    rapierThrust: {
      radius: 130,
      damageMultiplier: 1.22,
      interval: 0.46,
      knockback: 38,
      stun: 0.12,
      duration: 0.23,
      motion: "thrust",
      motif: "seville",
      sound: "slash"
    },
    occultOrb: {
      radius: 215,
      damageMultiplier: 0.86,
      interval: 0.56,
      knockback: 22,
      stun: 0.06,
      duration: 0.42,
      motion: "cast",
      motif: "auguste",
      sound: "shoot"
    },
    thornArrow: {
      radius: 250,
      damageMultiplier: 0.62,
      interval: 0.48,
      knockback: 28,
      stun: 0.1,
      duration: 0.31,
      motion: "draw",
      motif: "seranthia",
      sound: "shoot"
    },
    iaiSlash: {
      radius: 160,
      damageMultiplier: 1.1,
      interval: 0.49,
      knockback: 64,
      stun: 0.18,
      duration: 0.22,
      motion: "iai",
      motif: "gensai",
      sound: "slash"
    },
    foxTalisman: {
      radius: 225,
      damageMultiplier: 0.8,
      interval: 0.56,
      knockback: 30,
      stun: 0.08,
      duration: 0.38,
      motion: "channel",
      motif: "yuki",
      sound: "shoot"
    },
    khopeshTwin: {
      radius: 185,
      damageMultiplier: 0.98,
      interval: 0.5,
      knockback: 40,
      stun: 0.09,
      duration: 0.3,
      motion: "twin",
      motif: "qasem",
      sound: "slash"
    },
    spearSweep: {
      radius: 145,
      damageMultiplier: 1.16,
      interval: 0.47,
      knockback: 72,
      stun: 0.16,
      duration: 0.35,
      motion: "sweep",
      motif: "admetos",
      sound: "slash"
    },
    dragonClaw: {
      radius: 200,
      damageMultiplier: 0.92,
      interval: 0.53,
      knockback: 52,
      stun: 0.1,
      duration: 0.32,
      motion: "rend",
      motif: "valerian",
      sound: "slash"
    },
    revolver: {
      radius: 260,
      damageMultiplier: 0.56,
      interval: 0.44,
      knockback: 36,
      stun: 0.05,
      duration: 0.21,
      motion: "recoil",
      motif: "jesse",
      sound: "shoot"
    },
    guDart: {
      radius: 235,
      damageMultiplier: 0.74,
      interval: 0.54,
      knockback: 24,
      stun: 0.08,
      duration: 0.36,
      motion: "channel",
      motif: "zhuheng",
      sound: "shoot"
    }
  };
  const ENEMY_BEAM_CONFIG = {
    bellpriest: {
      telegraph: 0.86,
      charge: 0.27,
      fire: 0.24,
      fade: 0.34,
      width: 10,
      damageMultiplier: 1.18,
      color: "#d7b867",
      coreColor: "#fff1c2",
      firstMin: 3.8,
      firstMax: 5.6,
      cooldownMin: 7.4,
      cooldownMax: 9.4
    },
    lector: {
      telegraph: 0.92,
      charge: 0.29,
      fire: 0.22,
      fade: 0.36,
      width: 9,
      damageMultiplier: 1.24,
      color: "#d9c58c",
      coreColor: "#fff8df",
      firstMin: 4.7,
      firstMax: 6.4,
      cooldownMin: 8.1,
      cooldownMax: 10.2
    },
    automaton: {
      telegraph: 1.02,
      charge: 0.33,
      fire: 0.27,
      fade: 0.42,
      width: 14,
      damageMultiplier: 1.32,
      color: "#e7803f",
      coreColor: "#fff0b5",
      firstMin: 6.2,
      firstMax: 8.1,
      cooldownMin: 9.2,
      cooldownMax: 11.5
    },
    boss: {
      telegraph: 0.84,
      charge: 0.31,
      fire: 0.34,
      fade: 0.48,
      width: 18,
      damageMultiplier: 1.48,
      color: "#e0bd66",
      coreColor: "#fff4ca",
      firstMin: 3.4,
      firstMax: 4.7,
      cooldownMin: 6.2,
      cooldownMax: 7.8
    }
  };
  const WORLD_LIGHTS = [
    [770, 310],
    [1630, 310],
    [700, 880],
    [1700, 880],
    [840, 1440],
    [1560, 1440]
  ];
  const SWITCH_BANTER = {
    wujin: "剑不替死者解释。{previous}，退后，看我斩开下一声钟。",
    feideng: "{previous}，你退场得真及时。观众还没看清你的败相呢。",
    seville: "{previous}，把背交给我。迟到的骑士也懂守时。",
    auguste: "别用那种眼神看我，{previous}。我只是把你们的死亡写成注脚，尚未定稿。",
    seranthia: "{previous}，借过。森林向王座索债，从不以年计算。",
    gensai: "{previous}，别追我的刀。它只斩已经发生的事。",
    yuki: "{previous}，别回头。百鬼正替你数伤口。",
    qasem: "{previous}，让开王路。沙海只记得站到最后的人。",
    admetos: "{previous}，你流血了。退后不丢人，让神替你流血才丢人。",
    valerian: "{previous}，我闻到你的恐惧了。放心，龙今天只吃王冠。",
    jesse: "{previous}，欠条记你名下。这发子弹先赊给那东西。",
    zhuheng: "{previous}，疼就握紧蛊线。我会把你的命从阎王账上偷回来。"
  };
  const RESCUE_BANTER = {
    wujin: "{previous}还欠这世间一剑。谁再碰你，我连钟楼一起斩。",
    feideng: "别死得这么早，{previous}。你的葬礼还没排到我的档期。",
    seville: "{previous}，你的誓约尚未完成。站起来，我替你守住这一段。",
    auguste: "有趣，死亡记录被擦掉了一行。{previous}，别让我重写第二次。",
    seranthia: "古树记得每个名字，{previous}。你的名字还不到凋落的时候。",
    gensai: "我看见了这条死线，所以替你斩断。{previous}，只此一次。",
    yuki: "{previous}，你的魂还热着。百鬼不收半途离席的人。",
    qasem: "狼群不把同伴留给沙。{previous}，抓住我的火。",
    admetos: "起来，{previous}。温泉关没有留给我背人回去的习惯。",
    valerian: "你的心脏还在烧。{previous}，龙焰不允许它在这里熄灭。",
    jesse: "阎王要是敢收你，我先给祂寄一张催债单。{previous}，睁眼。",
    zhuheng: "同心蛊已经咬住你的命。{previous}，回来，我还没准你死。"
  };
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const lerp = (from, to, amount) => from + (to - from) * amount;
  const rand = (min, max) => min + Math.random() * (max - min);
  const pick = (list) => list[Math.floor(Math.random() * list.length)];

  const ui = {
    title: $("titleScreen"),
    character: $("characterScreen"),
    story: $("storyScreen"),
    combat: $("combatUI"),
    boon: $("boonScreen"),
    pause: $("pauseScreen"),
    ending: $("endingScreen"),
    archive: $("archiveScreen"),
    characterCards: $("characterCards"),
    teamSlots: $("teamSlots"),
    teamCount: $("teamCount"),
    teamHint: $("teamHint"),
    detailPortrait: $("detailPortrait"),
    detailTitle: $("detailTitle"),
    detailName: $("detailName"),
    detailQuote: $("detailQuote"),
    detailBio: $("detailBio"),
    statHp: $("statHp"),
    statWeapon: $("statWeapon"),
    statRange: $("statRange"),
    statSkill: $("statSkill"),
    statOath: $("statOath"),
    statLink: $("statLink"),
    beginRunBtn: $("beginRunBtn"),
    selectedCharacterName: $("selectedCharacterName"),
    partyBar: $("partyBar"),
    hudPortrait: $("hudPortrait"),
    hudPlayerName: $("hudPlayerName"),
    hudLevel: $("hudLevel"),
    hpFill: $("hpFill"),
    hpText: $("hpText"),
    xpFill: $("xpFill"),
    waveLabel: $("waveLabel"),
    waveTitle: $("waveTitle"),
    waveProgressFill: $("waveProgressFill"),
    waveTimer: $("waveTimer"),
    killCount: $("killCount"),
    objectiveKicker: $("objectiveKicker"),
    objectiveText: $("objectiveText"),
    objectiveToast: $("objectiveToast"),
    banterBox: $("banterBox"),
    banterSpeaker: $("banterSpeaker"),
    banterText: $("banterText"),
    comboDisplay: $("comboDisplay"),
    comboNumber: $("comboNumber"),
    qtePanel: $("qtePanel"),
    qteKind: $("qteKind"),
    qteTitle: $("qteTitle"),
    qteTrack: $("qteTrack"),
    qteMark: $("qteMark"),
    qteHint: $("qteHint"),
    qteJudge: $("qteJudge"),
    attackBtn: $("attackBtn"),
    swapBtn: $("swapBtn"),
    swapCooldown: $("swapCooldown"),
    skillBtn: $("skillBtn"),
    skillGlyph: $("skillGlyph"),
    skillCooldown: $("skillCooldown"),
    dashBtn: $("dashBtn"),
    dashGlyph: $("dashGlyph"),
    dashLabel: $("dashLabel"),
    joystick: $("joystick"),
    joystickKnob: $("joystickKnob"),
    storyChapterNo: $("storyChapterNo"),
    storyChapterTitle: $("storyChapterTitle"),
    storyPortraitLeft: $("storyPortraitLeft"),
    storyPortraitRight: $("storyPortraitRight"),
    storySpeaker: $("storySpeaker"),
    storyText: $("storyText"),
    storyChoices: $("storyChoices"),
    storyNextBtn: $("storyNextBtn"),
    storySkipBtn: $("storySkipBtn"),
    storyTransition: $("storyTransition"),
    storyTransitionNo: $("storyTransitionNo"),
    storyTransitionTitle: $("storyTransitionTitle"),
    boonCards: $("boonCards"),
    boonEyebrow: $("boonEyebrow"),
    boonSubtitle: $("boonSubtitle"),
    endingKicker: $("endingKicker"),
    endingHeading: $("endingHeading"),
    endingStory: $("endingStory"),
    endingStats: $("endingStats"),
    archiveTabs: $("archiveTabs"),
    archiveContent: $("archiveContent"),
    toastLayer: $("toastLayer")
  };

  const game = {
    width: window.innerWidth,
    height: window.innerHeight,
    dpr: 1,
    time: 0,
    renderMode: "title",
    selectedCharacterId: CONTENT.characters[0].id,
    selectedTeamIds: CONTENT.characters.slice(0, 3).map((character) => character.id),
    currentCharacter: null,
    run: null,
    story: null,
    archiveReturn: null,
    archiveTab: "people",
    lastFrame: 0,
    ambientStarted: false,
    storyTransitionToken: 0
  };

  const input = {
    keys: new Set(),
    attackHeld: false,
    joyX: 0,
    joyY: 0,
    joystickPointerId: null,
    joystickCenterX: 0,
    joystickCenterY: 0
  };

  let worldBackground = null;
  let worldDetailLayer = null;
  let worldDetailKey = "";
  let audioContext = null;
  let ambientGain = null;
  let portraitRefreshFrame = 0;

  function resize() {
    game.width = window.innerWidth;
    game.height = window.innerHeight;
    game.dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(game.width * game.dpr);
    canvas.height = Math.round(game.height * game.dpr);
    canvas.style.width = `${game.width}px`;
    canvas.style.height = `${game.height}px`;
    ctx.setTransform(game.dpr, 0, 0, game.dpr, 0, 0);
    if (game.run) {
      updateCamera(0, true);
    }
    schedulePortraitRefresh();
  }

  function seededRandom(seed) {
    let value = seed >>> 0;
    return () => {
      value += 0x6d2b79f5;
      let t = value;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function roundRectPath(context, x, y, width, height, radius) {
    const r = Math.min(radius, width / 2, height / 2);
    context.beginPath();
    context.moveTo(x + r, y);
    context.arcTo(x + width, y, x + width, y + height, r);
    context.arcTo(x + width, y + height, x, y + height, r);
    context.arcTo(x, y + height, x, y, r);
    context.arcTo(x, y, x + width, y, r);
    context.closePath();
  }

  function teamCharacters() {
    return game.selectedTeamIds
      .map((id) => CONTENT.characters.find((character) => character.id === id))
      .filter(Boolean);
  }

  function basicAttackProfile(character) {
    return BASIC_ATTACK_PROFILES[character?.attackKind] || BASIC_ATTACK_PROFILES.swordArc;
  }

  function attackDomainLabel(radius) {
    if (radius <= 170) return "贴身短域";
    if (radius <= 215) return "近身战域";
    if (radius <= 245) return "中距战域";
    return "远距战域";
  }

  function applyBasicAttackProfile(player, character) {
    const profile = basicAttackProfile(character);
    player.range = profile.radius;
    player.attackCooldown = profile.interval;
  }

  function formatStoryText(text) {
    const character = game.currentCharacter || CONTENT.characters[0];
    const allies = game.run?.team?.map((member) => member.character) || teamCharacters();
    return text
      .replaceAll("{hero}", character.name)
      .replaceAll("{weapon}", character.weapon)
      .replaceAll("{skill}", character.skill)
      .replaceAll("{ally1}", allies[1]?.name || "同行者")
      .replaceAll("{ally2}", allies[2]?.name || "同行者");
  }

  function resolveSpeaker(speaker) {
    if (speaker === "hero") return game.currentCharacter?.name || "旅人";
    if (speaker === "ally1") return game.run?.team?.[1]?.character?.name || teamCharacters()[1]?.name || "同行者";
    if (speaker === "ally2") return game.run?.team?.[2]?.character?.name || teamCharacters()[2]?.name || "同行者";
    return speaker || "旁白";
  }

  function characterForStoryId(id) {
    if (!id) return null;
    if (id === "hero") return game.run?.team?.[0]?.character || game.currentCharacter || teamCharacters()[0] || null;
    if (id === "ally1") return game.run?.team?.[1]?.character || teamCharacters()[1] || null;
    if (id === "ally2") return game.run?.team?.[2]?.character || teamCharacters()[2] || null;
    return CONTENT.characters.find((character) => character.id === id) || null;
  }

  function paintPortraitBackground(element, character) {
    if (!element || !character?.art) return;
    const rect = element.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) return;
    const cell = clamp(Number(character.art.cell) || 0, 0, 3);
    const isFace = element.classList.contains("hud-portrait") || element.classList.contains("party-face");
    const usesLegacySheet = character.art.sheet.includes("sheet-01-04");
    const cellScale = isFace
      ? Math.max(rect.width, rect.height) * 2.55
      : Math.max(rect.width, rect.height) * 1.045;
    const focusX = 0.5;
    const column = cell % 2;
    const row = cell >= 2 ? 1 : 0;
    const sourceX = isFace
      ? cellScale * focusX - rect.width * 0.5
      : (cellScale - rect.width) * focusX;
    const sourceY = isFace
      ? cellScale * 0.2 - rect.height * 0.44
      : (cellScale - rect.height) * 0.24;
    const positionX = -sourceX - column * cellScale;
    const positionY = -sourceY - row * cellScale;
    element.classList.add("portrait-sheet");
    element.classList.toggle("legacy-art", usesLegacySheet);
    const sheetLayer = `url("${character.art.sheet}")`;
    const sheetSize = `${cellScale * 2}px ${cellScale * 2}px`;
    const sheetPosition = `${positionX}px ${positionY}px`;
    element.style.backgroundImage = usesLegacySheet
      ? `radial-gradient(circle at 50% 38%, rgba(7, 10, 8, 0.18) 0 25%, rgba(7, 10, 8, 0.48) 70%, rgba(4, 6, 5, 0.9) 100%), repeating-linear-gradient(112deg, rgba(3, 5, 4, 0.28) 0 1px, transparent 1px 4px), ${sheetLayer}`
      : sheetLayer;
    element.style.backgroundSize = usesLegacySheet
      ? `100% 100%, 7px 7px, ${sheetSize}`
      : sheetSize;
    element.style.backgroundPosition = usesLegacySheet
      ? `0 0, 0 0, ${sheetPosition}`
      : sheetPosition;
  }

  function setPortraitBackground(element, character) {
    if (!element || !character?.art) return;
    element.dataset.characterId = character.id;
    paintPortraitBackground(element, character);
    schedulePortraitRefresh();
  }

  function schedulePortraitRefresh() {
    if (portraitRefreshFrame) return;
    portraitRefreshFrame = window.requestAnimationFrame(() => {
      portraitRefreshFrame = 0;
      document.querySelectorAll(".portrait-sheet[data-character-id]").forEach((element) => {
        const character = CONTENT.characters.find((item) => item.id === element.dataset.characterId);
        if (character) paintPortraitBackground(element, character);
      });
    });
  }

  function setStoryPortrait(element, storyId) {
    if (!element) return;
    const character = characterForStoryId(storyId);
    if (!storyId || !character) {
      element.classList.add("hidden");
      element.style.backgroundImage = "";
      delete element.dataset.characterId;
      return;
    }
    element.setAttribute("aria-label", `${character.name}立绘`);
    element.classList.remove("hidden");
    setPortraitBackground(element, character);
  }

  function showToast(message, duration = 2200) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    ui.toastLayer.appendChild(toast);
    window.setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(-4px)";
      window.setTimeout(() => toast.remove(), 220);
    }, duration);
  }

  function setOnlyScreen(screen) {
    [ui.title, ui.character, ui.story, ui.boon, ui.pause, ui.ending, ui.archive].forEach((element) => {
      element.classList.toggle("hidden", element !== screen);
    });
  }

  function hideAllScreens() {
    [ui.title, ui.character, ui.story, ui.boon, ui.pause, ui.ending, ui.archive, ui.combat].forEach((element) => {
      element.classList.add("hidden");
    });
  }

  function showCharacterSelect() {
    stopAmbient();
    game.renderMode = "title";
    setOnlyScreen(ui.character);
    ui.combat.classList.add("hidden");
    if (!game.selectedTeamIds.length) {
      game.selectedTeamIds = CONTENT.characters.slice(0, 3).map((character) => character.id);
    }
    selectCharacter(game.selectedTeamIds.includes(game.selectedCharacterId) ? game.selectedCharacterId : game.selectedTeamIds[0]);
  }

  function selectCharacter(id) {
    const character = CONTENT.characters.find((item) => item.id === id) || CONTENT.characters[0];
    game.selectedCharacterId = character.id;
    ui.characterCards.querySelectorAll(".character-card").forEach((card) => {
      card.classList.toggle("selected", card.dataset.characterId === character.id);
      card.classList.toggle("in-team", game.selectedTeamIds.includes(card.dataset.characterId));
      card.classList.toggle("team-pov", game.selectedTeamIds[0] === card.dataset.characterId);
      card.setAttribute("aria-pressed", card.dataset.characterId === character.id ? "true" : "false");
      const state = card.querySelector(".card-team-state");
      if (state) {
        const teamIndex = game.selectedTeamIds.indexOf(card.dataset.characterId);
        state.textContent = teamIndex === 0 ? "主视角" : teamIndex > 0 ? `同行 ${teamIndex + 1}` : "点击入队";
      }
    });
    setPortraitBackground(ui.detailPortrait, character);
    ui.detailPortrait.setAttribute("aria-label", `${character.name}立绘`);
    ui.detailTitle.textContent = `${character.en} · ${character.combatStyle}`;
    ui.detailName.textContent = `${character.title} · ${character.name}`;
    ui.detailQuote.textContent = `“${character.quote}”`;
    ui.detailBio.textContent = character.bio;
    ui.statHp.textContent = `${character.maxHp} · ${character.difficulty}`;
    ui.statWeapon.textContent = `${character.weapon} / ${character.weaponType}`;
    const profile = basicAttackProfile(character);
    ui.statRange.textContent = `${attackDomainLabel(profile.radius)} · 半径 ${profile.radius} · 单次 ${profile.damageMultiplier.toFixed(2)}×`;
    ui.statSkill.textContent = character.skill;
    ui.statOath.textContent = character.oath;
    ui.statLink.textContent = `${character.link.name} · ${character.link.desc}`;
    renderTeamSelection();
    ui.skillGlyph.textContent = character.glyph;
    ui.skillBtn.setAttribute("aria-label", `战技：${character.skill}`);
  }

  function addCharacterToTeam(id) {
    if (game.selectedTeamIds.includes(id)) {
      selectCharacter(id);
      return;
    }
    if (game.selectedTeamIds.length >= 3) {
      showToast("临时同盟至多三人，先移除一名同行者。", 1800);
      selectCharacter(id);
      return;
    }
    game.selectedTeamIds.push(id);
    selectCharacter(id);
  }

  function removeCharacterFromTeam(id) {
    if (!game.selectedTeamIds.includes(id)) return;
    game.selectedTeamIds = game.selectedTeamIds.filter((memberId) => memberId !== id);
    if (!game.selectedTeamIds.includes(game.selectedCharacterId)) {
      game.selectedCharacterId = game.selectedTeamIds[0] || id;
    }
    selectCharacter(game.selectedCharacterId);
  }

  function renderTeamSelection() {
    ui.teamSlots.innerHTML = "";
    const team = game.selectedTeamIds
      .map((id) => CONTENT.characters.find((character) => character.id === id))
      .filter(Boolean);
    for (let index = 0; index < 3; index += 1) {
      const character = team[index];
      const slot = document.createElement("div");
      slot.className = `team-slot${character ? " filled" : " empty"}`;
      if (!character) {
        slot.innerHTML = `
          <span class="team-slot-empty-mark">0${index + 1}</span>
          <p>等待一名同行者</p>
        `;
      } else {
        slot.innerHTML = `
          <button class="team-slot-preview" type="button" aria-label="查看${character.name}">
            <span class="team-slot-art portrait-sheet"></span>
            <span class="team-slot-copy">
              <small>${index === 0 ? "叙事主视角" : `同行者 0${index + 1}`}</small>
              <strong>${character.name}</strong>
              <em>${character.weapon} · ${character.combatStyle}</em>
            </span>
          </button>
          <button class="team-slot-remove" type="button" aria-label="移除${character.name}">×</button>
        `;
        const art = slot.querySelector(".team-slot-art");
        setPortraitBackground(art, character);
        slot.querySelector(".team-slot-preview").addEventListener("click", () => selectCharacter(character.id));
        slot.querySelector(".team-slot-remove").addEventListener("click", () => removeCharacterFromTeam(character.id));
      }
      ui.teamSlots.appendChild(slot);
    }
    ui.teamCount.textContent = `${team.length} / 3`;
    ui.teamHint.textContent = team.length === 3
      ? `${team[0].name}为叙事主视角；战斗中以 1 / 2 / 3 或同行栏切换角色。`
      : `还需选择 ${3 - team.length} 名同行者。移除队首角色后，下一名入队者自动接替叙事主视角。`;
    ui.beginRunBtn.disabled = team.length !== 3;
    ui.beginRunBtn.querySelector("span").textContent = team.length === 3
      ? "三人同行 · 敲响第一声钟"
      : `还需 ${3 - team.length} 名同行者`;
    ui.selectedCharacterName.textContent = team.length
      ? team.map((character) => character.name).join(" · ")
      : "尚未组成三人同盟";
  }

  function buildCharacterCards() {
    ui.characterCards.innerHTML = "";
    CONTENT.characters.forEach((character, index) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "character-card";
      card.dataset.characterId = character.id;
      card.setAttribute("role", "listitem");
      card.setAttribute("aria-pressed", "false");
      card.innerHTML = `
        <span class="card-number">0${index + 1}</span>
        <span class="card-team-state"></span>
        <div class="card-art portrait-sheet"></div>
        <div class="card-body">
          <p class="eyebrow">${character.title}</p>
          <h3>${character.name}</h3>
          <p>${character.weapon} · ${character.combatStyle}</p>
        </div>
      `;
      const art = card.querySelector(".card-art");
      setPortraitBackground(art, character);
      card.addEventListener("click", () => addCharacterToTeam(character.id));
      ui.characterCards.appendChild(card);
    });
    selectCharacter(game.selectedCharacterId);
  }

  function openArchive(returnScreen) {
    game.archiveReturn = returnScreen;
    setOnlyScreen(ui.archive);
    renderArchive(game.archiveTab);
  }

  function closeArchive() {
    if (game.archiveReturn === "character") {
      setOnlyScreen(ui.character);
    } else if (game.archiveReturn === "ending") {
      setOnlyScreen(ui.ending);
      game.renderMode = "ending";
    } else {
      setOnlyScreen(ui.title);
      game.renderMode = "title";
    }
    game.archiveReturn = null;
  }

  function buildArchive() {
    ui.archiveTabs.innerHTML = "";
    CONTENT.archive.tabs.forEach((tab) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "archive-tab";
      button.textContent = tab.label;
      button.dataset.tab = tab.id;
      button.addEventListener("click", () => renderArchive(tab.id));
      ui.archiveTabs.appendChild(button);
    });
  }

  function renderArchive(tabId) {
    game.archiveTab = tabId;
    ui.archiveTabs.querySelectorAll(".archive-tab").forEach((button) => {
      button.classList.toggle("active", button.dataset.tab === tabId);
    });
    const entries = CONTENT.archive[tabId] || [];
    ui.archiveContent.innerHTML = "";
    entries.forEach((entry, index) => {
      const article = document.createElement("article");
      article.className = `archive-entry${index === entries.length - 1 && entries.length % 2 === 1 ? " span-two" : ""}`;
      const header = document.createElement("header");
      const title = document.createElement("h3");
      const tag = document.createElement("span");
      const text = document.createElement("p");
      const quote = document.createElement("blockquote");
      title.textContent = entry.name;
      tag.textContent = entry.tag;
      text.textContent = entry.text;
      quote.textContent = `“${entry.quote}”`;
      header.append(title, tag);
      article.append(header, text, quote);
      ui.archiveContent.appendChild(article);
    });
  }

  function ensureAudio() {
    if (!audioContext) {
      const AudioCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtor) return;
      audioContext = new AudioCtor();
    }
    if (audioContext.state === "suspended") {
      audioContext.resume().catch(() => {});
    }
  }

  function startAmbient() {
    ensureAudio();
    if (!audioContext || game.ambientStarted) return;
    game.ambientStarted = true;
    ambientGain = audioContext.createGain();
    ambientGain.gain.value = 0.025;
    ambientGain.connect(audioContext.destination);

    const filter = audioContext.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 230;
    filter.Q.value = 0.8;
    filter.connect(ambientGain);

    [48, 72, 96].forEach((frequency, index) => {
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      oscillator.type = index === 1 ? "triangle" : "sine";
      oscillator.frequency.value = frequency;
      oscillator.detune.value = index * 3 - 4;
      gain.gain.value = index === 2 ? 0.16 : 0.28;
      oscillator.connect(gain);
      gain.connect(filter);
      oscillator.start();
    });
  }

  function stopAmbient() {
    if (!game.ambientStarted) return;
    game.ambientStarted = false;
    if (ambientGain && audioContext) {
      ambientGain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + 0.6);
      const oldGain = ambientGain;
      ambientGain = null;
      window.setTimeout(() => {
        try {
          oldGain.disconnect();
        } catch (_) {
          // The surrounding nodes will be reclaimed after the fade.
        }
      }, 700);
    }
  }

  function sfx(type) {
    ensureAudio();
    if (!audioContext) return;
    const now = audioContext.currentTime;
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    if (type === "slash") {
      oscillator.type = "sawtooth";
      oscillator.frequency.setValueAtTime(175, now);
      oscillator.frequency.exponentialRampToValueAtTime(64, now + 0.12);
      gain.gain.setValueAtTime(0.035, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.13);
      oscillator.start(now);
      oscillator.stop(now + 0.14);
    } else if (type === "shoot") {
      oscillator.type = "triangle";
      oscillator.frequency.setValueAtTime(540, now);
      oscillator.frequency.exponentialRampToValueAtTime(280, now + 0.07);
      gain.gain.setValueAtTime(0.025, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);
      oscillator.start(now);
      oscillator.stop(now + 0.09);
    } else if (type === "hurt") {
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(96, now);
      oscillator.frequency.exponentialRampToValueAtTime(48, now + 0.2);
      gain.gain.setValueAtTime(0.07, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
      oscillator.start(now);
      oscillator.stop(now + 0.23);
    } else if (type === "kill") {
      oscillator.type = "triangle";
      oscillator.frequency.setValueAtTime(220, now);
      oscillator.frequency.exponentialRampToValueAtTime(80, now + 0.08);
      gain.gain.setValueAtTime(0.018, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
      oscillator.start(now);
      oscillator.stop(now + 0.1);
    } else if (type === "skill") {
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(110, now);
      oscillator.frequency.exponentialRampToValueAtTime(440, now + 0.15);
      oscillator.frequency.exponentialRampToValueAtTime(165, now + 0.36);
      gain.gain.setValueAtTime(0.055, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);
      oscillator.start(now);
      oscillator.stop(now + 0.42);
    } else if (type === "bell") {
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(196, now);
      oscillator.frequency.exponentialRampToValueAtTime(192, now + 0.7);
      gain.gain.setValueAtTime(0.045, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);
      oscillator.start(now);
      oscillator.stop(now + 0.92);
    }
  }

  function clearStoryTransition() {
    game.storyTransitionToken += 1;
    if (!ui.storyTransition) return;
    ui.storyTransition.classList.add("hidden");
    ui.storyTransition.classList.remove("active", "leaving");
  }

  function playStoryFromCombat(config, onComplete) {
    const run = game.run;
    if (!run || game.renderMode !== "combat") {
      playStory(config, onComplete);
      return;
    }

    run.paused = true;
    input.attackHeld = false;
    const token = ++game.storyTransitionToken;
    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    const hold = reducedMotion ? 180 : STORY_TRANSITION_HOLD;
    const fade = reducedMotion ? 80 : STORY_TRANSITION_FADE;

    ui.storyTransitionNo.textContent = config.chapterNo || CONTENT.story.chapterNo;
    ui.storyTransitionTitle.textContent = config.chapterTitle || CONTENT.story.chapterTitle;
    ui.storyTransition.classList.remove("hidden", "active", "leaving");
    void ui.storyTransition.offsetWidth;
    ui.storyTransition.classList.add("active");
    sfx("bell");

    window.setTimeout(() => {
      if (token !== game.storyTransitionToken) return;
      ui.storyTransition.classList.add("leaving");
      window.setTimeout(() => {
        if (token !== game.storyTransitionToken) return;
        playStory(config, onComplete);
      }, fade);
    }, hold);
  }

  function playStory(config, onComplete) {
    clearStoryTransition();
    if (game.run) game.run.paused = true;
    game.renderMode = "story";
    ui.combat.classList.add("hidden");
    setOnlyScreen(ui.story);
    ui.storyChoices.innerHTML = "";
    ui.storyChoices.classList.add("hidden");
    ui.storyNextBtn.classList.remove("hidden");
    ui.storyChapterNo.textContent = config.chapterNo || CONTENT.story.chapterNo;
    ui.storyChapterTitle.textContent = config.chapterTitle || CONTENT.story.chapterTitle;
    game.story = {
      scenes: config.scenes,
      choices: config.choices || null,
      index: 0,
      charCount: 0,
      fullText: "",
      typing: true,
      nextAllowedAt: 0,
      readyTimer: 0,
      choiceSelected: false,
      onChoice: config.onChoice || null,
      onComplete,
      chapterNo: config.chapterNo || CONTENT.story.chapterNo,
      chapterTitle: config.chapterTitle || CONTENT.story.chapterTitle
    };
    renderStoryScene(0);
  }

  function renderStoryScene(index) {
    const story = game.story;
    if (!story || index >= story.scenes.length) return;
    if (story.readyTimer) {
      window.clearTimeout(story.readyTimer);
      story.readyTimer = 0;
    }
    story.index = index;
    const scene = story.scenes[index];
    const speaker = resolveSpeaker(scene.speaker);
    const text = formatStoryText(scene.text);
    ui.storySpeaker.textContent = speaker;
    ui.storyText.textContent = "";
    ui.storyNextBtn.classList.remove("hidden");
    ui.storyNextBtn.querySelector("span").textContent = index === story.scenes.length - 1 && story.choices ? "抉择" : "继续";
    ui.storyChoices.classList.add("hidden");
    ui.storyChoices.innerHTML = "";
    story.fullText = text;
    story.charCount = 0;
    story.typing = true;
    story.nextAllowedAt = 0;
    ui.storyNextBtn.classList.remove("is-waiting");
    ui.storyNextBtn.setAttribute("aria-disabled", "false");
    setStoryPortrait(ui.storyPortraitLeft, scene.left);
    setStoryPortrait(ui.storyPortraitRight, scene.right);
  }

  function updateStoryTyping(dt) {
    const story = game.story;
    if (!story || !story.typing) return;
    story.charCount = Math.min(story.fullText.length, story.charCount + dt * STORY_TYPING_SPEED);
    ui.storyText.textContent = story.fullText.slice(0, Math.floor(story.charCount));
    if (story.charCount >= story.fullText.length) {
      completeStoryTyping(story);
    }
  }

  function completeStoryTyping(story) {
    if (!story || game.story !== story) return;
    story.typing = false;
    story.charCount = story.fullText.length;
    story.nextAllowedAt = performance.now() + STORY_ADVANCE_DELAY;
    ui.storyText.textContent = story.fullText;
    ui.storyNextBtn.classList.add("is-waiting");
    ui.storyNextBtn.setAttribute("aria-disabled", "true");
    if (story.readyTimer) window.clearTimeout(story.readyTimer);
    story.readyTimer = window.setTimeout(() => {
      if (game.story !== story || story.typing) return;
      story.readyTimer = 0;
      story.nextAllowedAt = 0;
      ui.storyNextBtn.classList.remove("is-waiting");
      ui.storyNextBtn.setAttribute("aria-disabled", "false");
    }, STORY_ADVANCE_DELAY);
  }

  function finishStoryTyping() {
    if (!game.story) return;
    completeStoryTyping(game.story);
  }

  function showStoryChoices() {
    const story = game.story;
    if (!story?.choices?.length) {
      finishStory();
      return;
    }
    if (story.readyTimer) {
      window.clearTimeout(story.readyTimer);
      story.readyTimer = 0;
    }
    story.nextAllowedAt = 0;
    ui.storyNextBtn.classList.remove("is-waiting");
    ui.storyNextBtn.classList.add("hidden");
    ui.storyChoices.innerHTML = "";
    story.choices.forEach((choice) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "choice-btn";
      button.textContent = choice.text;
      button.addEventListener("click", () => selectStoryChoice(choice));
      ui.storyChoices.appendChild(button);
    });
    ui.storyChoices.classList.remove("hidden");
  }

  function advanceStory() {
    const story = game.story;
    if (!story) return;
    if (story.typing) {
      finishStoryTyping();
      return;
    }
    if (performance.now() < story.nextAllowedAt) return;
    if (story.index < story.scenes.length - 1) {
      renderStoryScene(story.index + 1);
      return;
    }
    if (story.choices && !story.choiceSelected) {
      showStoryChoices();
      return;
    }
    finishStory();
  }

  function selectStoryChoice(choice) {
    const story = game.story;
    if (!story || story.choiceSelected) return;
    story.choiceSelected = true;
    if (story.onChoice) story.onChoice(choice);
    ui.storyChoices.classList.add("hidden");
    story.scenes.push({
      speaker: "命运回声",
      text: `${choice.result}\n\n${choice.echo || ""}`,
      left: "hero",
      right: choice.outcome ? "mordred" : "osric",
      isAftermath: true
    });
    renderStoryScene(story.scenes.length - 1);
  }

  function finishStory() {
    const callback = game.story?.onComplete;
    if (game.story?.readyTimer) window.clearTimeout(game.story.readyTimer);
    game.story = null;
    ui.storyPortraitLeft.classList.add("hidden");
    ui.storyPortraitRight.classList.add("hidden");
    ui.story.classList.add("hidden");
    if (callback) callback();
  }

  function skipStory() {
    const story = game.story;
    if (!story) return;
    if (story.choices && !story.choiceSelected) {
      finishStoryTyping();
      showStoryChoices();
      return;
    }
    finishStory();
  }

  function applyStoryEffect(choice) {
    const run = game.run;
    if (!run) return;
    const id = choice.id;
    run.storyFlags[id] = true;

    if (id === "spare") run.mercy += 1;
    if (id === "question") run.truth += 1;
    if (id === "execute") run.resolve += 1;

    if (id === "trust") {
      run.player.maxHp += 12;
      run.player.hp = Math.min(run.player.maxHp, run.player.hp + 12);
      run.trust += 1;
    } else if (id === "endure") {
      run.player.damageMult *= 1.1;
      run.player.maxHp = Math.max(30, run.player.maxHp - 6);
      run.player.hp = Math.min(run.player.hp, run.player.maxHp);
    } else if (id === "answer") {
      run.player.attackSpeedMult *= 1.14;
      run.player.maxHp = Math.max(30, run.player.maxHp - 10);
      run.player.hp = Math.min(run.player.hp, run.player.maxHp);
      run.forbidden += 1;
    }

    if (choice.effects) {
      const effects = choice.effects;
      if (effects.maxHp) {
        run.player.maxHp += effects.maxHp;
        run.player.hp = Math.min(run.player.maxHp, run.player.hp + effects.maxHp);
      }
      if (effects.damageMult) run.player.damageMult *= effects.damageMult;
      if (effects.attackSpeedMult) run.player.attackSpeedMult *= effects.attackSpeedMult;
      if (effects.speedMult) run.player.speedMult *= effects.speedMult;
      if (effects.cooldownMult) {
        run.player.cooldownMult = Math.max(0.42, run.player.cooldownMult * effects.cooldownMult);
      }
      if (effects.armor) run.player.armor = Math.min(0.7, run.player.armor + effects.armor);
      run.trust += effects.trust || 0;
      run.truth += effects.truth || 0;
      run.resolve += effects.resolve || 0;
      run.mercy += effects.mercy || 0;
      run.forbidden += effects.forbidden || 0;
    }

    if (choice.outcome) {
      run.finalOutcome = choice.outcome;
    }
    updateHud();
  }

  function bindEvents() {
    window.addEventListener("resize", resize);
    window.addEventListener("orientationchange", () => window.setTimeout(resize, 150));

    $("startBtn").addEventListener("click", () => {
      ensureAudio();
      sfx("bell");
      showCharacterSelect();
    });
    $("archiveBtnTitle").addEventListener("click", () => openArchive("title"));
    $("archiveBtnCharacter").addEventListener("click", () => openArchive("character"));
    $("archiveBtnEnding").addEventListener("click", () => openArchive("ending"));
    $("archiveCloseBtn").addEventListener("click", closeArchive);
    $("characterBackBtn").addEventListener("click", () => {
      setOnlyScreen(ui.title);
      game.renderMode = "title";
    });
    $("beginRunBtn").addEventListener("click", () => startRun(false));
    $("storyNextBtn").addEventListener("click", advanceStory);
    $("storySkipBtn").addEventListener("click", skipStory);
    $("pauseBtn").addEventListener("click", pauseRun);
    $("resumeBtn").addEventListener("click", resumeRun);
    $("restartBtn").addEventListener("click", () => startRun(true));
    $("quitBtn").addEventListener("click", quitToTitle);
    $("replayBtn").addEventListener("click", () => startRun(true));
    $("titleBtn").addEventListener("click", quitToTitle);
    $("dashBtn").addEventListener("pointerdown", (event) => {
      event.preventDefault();
      useGuardOrDash();
    });
    ui.attackBtn.addEventListener("pointerdown", (event) => {
      event.preventDefault();
      input.attackHeld = true;
      ui.attackBtn.setPointerCapture?.(event.pointerId);
      useAttackControl();
    });
    const releaseAttack = () => {
      input.attackHeld = false;
    };
    ui.attackBtn.addEventListener("pointerup", releaseAttack);
    ui.attackBtn.addEventListener("pointercancel", releaseAttack);
    ui.attackBtn.addEventListener("lostpointercapture", releaseAttack);
    $("skillBtn").addEventListener("pointerdown", (event) => {
      event.preventDefault();
      useSkillControl();
    });
    ui.swapBtn.addEventListener("pointerdown", (event) => {
      event.preventDefault();
      cycleCharacter();
    });

    window.addEventListener("keydown", (event) => {
      const key = event.key.toLowerCase();
      if (["arrowup", "arrowdown", "arrowleft", "arrowright", " ", "spacebar"].includes(key)) {
        event.preventDefault();
      }
      if (game.story && (key === "enter" || key === " ")) {
        if (!ui.storyChoices.classList.contains("hidden")) return;
        advanceStory();
        return;
      }
      if (key === "escape") {
        if (!ui.archive.classList.contains("hidden")) {
          closeArchive();
        } else if (!ui.pause.classList.contains("hidden")) {
          resumeRun();
        } else if (game.run?.active && !game.run.paused) {
          pauseRun();
        }
        return;
      }
      input.keys.add(key);
      if (game.run?.active && !game.run.paused) {
        if (!event.repeat && (key === " " || key === "spacebar")) useGuardOrDash();
        if (!event.repeat && key === "k") {
          input.attackHeld = true;
          useAttackControl();
        }
        if (!event.repeat && key === "j") useSkillControl();
        if (key === "1" || key === "2" || key === "3") switchCharacter(Number(key) - 1);
      }
    });

    window.addEventListener("keyup", (event) => {
      const key = event.key.toLowerCase();
      input.keys.delete(key);
      if (key === "k") input.attackHeld = false;
    });
    window.addEventListener("blur", () => {
      input.attackHeld = false;
    });

    ui.joystick.addEventListener("pointerdown", startJoystick);
    window.addEventListener("pointermove", moveJoystick);
    window.addEventListener("pointerup", endJoystick);
    window.addEventListener("pointercancel", endJoystick);
  }

  function startJoystick(event) {
    if (!game.run?.active || game.run.paused) return;
    event.preventDefault();
    input.joystickPointerId = event.pointerId;
    const rect = ui.joystick.getBoundingClientRect();
    input.joystickCenterX = rect.left + rect.width / 2;
    input.joystickCenterY = rect.top + rect.height / 2;
    ui.joystick.setPointerCapture?.(event.pointerId);
    moveJoystick(event);
  }

  function moveJoystick(event) {
    if (input.joystickPointerId !== event.pointerId) return;
    const rect = ui.joystick.getBoundingClientRect();
    const maxDistance = rect.width * 0.34;
    const dx = event.clientX - input.joystickCenterX;
    const dy = event.clientY - input.joystickCenterY;
    const distance = Math.hypot(dx, dy);
    const ratio = distance > 0 ? Math.min(distance, maxDistance) / distance : 0;
    const knobX = dx * ratio;
    const knobY = dy * ratio;
    ui.joystickKnob.style.transform = `translate(${knobX}px, ${knobY}px)`;
    input.joyX = maxDistance > 0 ? knobX / maxDistance : 0;
    input.joyY = maxDistance > 0 ? knobY / maxDistance : 0;
  }

  function endJoystick(event) {
    if (input.joystickPointerId !== event.pointerId) return;
    input.joystickPointerId = null;
    input.joyX = 0;
    input.joyY = 0;
    ui.joystickKnob.style.transform = "translate(0, 0)";
  }

  function startRun(skipIntro) {
    ensureAudio();
    startAmbient();
    const selected = game.selectedTeamIds
      .map((id) => CONTENT.characters.find((character) => character.id === id))
      .filter(Boolean);
    while (selected.length < 3) {
      const fallback = CONTENT.characters.find((character) => !selected.some((member) => member.id === character.id));
      selected.push(fallback || CONTENT.characters[selected.length % CONTENT.characters.length]);
    }
    const team = selected.slice(0, 3);
    const character = team[0];
    game.currentCharacter = character;
    game.run = createRun(team);
    buildHudPortrait(character);
    buildPartyBar();
    ui.skillGlyph.textContent = character.glyph;
    ui.skillBtn.setAttribute("aria-label", `战技：${character.skill}`);
    hideAllScreens();
    sfx("bell");

    const beginCombat = () => {
      showCombat();
      startWave(0);
    };

    if (skipIntro) {
      beginCombat();
      return;
    }

    const introScenes = [
      ...(CONTENT.story.intro[character.id] || []),
      ...(CONTENT.story.teamPrelude || []),
      ...CONTENT.story.road
    ];
    playStory(
      {
        chapterNo: CONTENT.story.chapterNo,
        chapterTitle: CONTENT.story.chapterTitle,
        scenes: introScenes
      },
      beginCombat
    );
  }

  function createRun(characters) {
    const teamList = Array.isArray(characters) ? characters : [characters];
    const character = teamList[0];
    const team = teamList.map((memberCharacter) => ({
      character: memberCharacter,
      hp: memberCharacter.maxHp,
      maxHp: memberCharacter.maxHp,
      skillTimer: 0,
      down: false
    }));
    return {
      character,
      team,
      activeIndex: 0,
      switchCooldown: 0,
      linkFlash: 0,
      qte: null,
      attackLock: null,
      skillLock: null,
      player: {
        x: WORLD.width / 2,
        y: WORLD.height - 320,
        radius: 15,
        hp: character.maxHp,
        maxHp: character.maxHp,
        speed: character.speed,
        damage: character.damage,
        range: basicAttackProfile(character).radius,
        attackCooldown: basicAttackProfile(character).interval,
        attackTimer: 0,
        attackAnimKind: null,
        attackAnimTime: 0,
        attackAnimDuration: 0,
        attackAnimAngle: 0,
        attackAnimSide: 1,
        skillTimer: 0,
        dashTimer: 0,
        dashDuration: 0,
        invulnerable: 0,
        facingX: 0,
        facingY: -1,
        moving: false,
        walkTime: 0,
        damageMult: 1,
        attackSpeedMult: 1,
        speedMult: 1,
        cooldownMult: 1,
        armor: 0,
        chainKillChance: 0,
        leechEvery: 0,
        leechCount: 0,
        level: 1,
        xp: 0,
        nextXp: 100,
        killsSinceLeech: 0,
        hitFlash: 0
      },
      camera: {
        x: WORLD.width / 2 - game.width / 2,
        y: WORLD.height - 320 - game.height / 2,
        shake: 0
      },
      enemies: [],
      nextEnemyId: 1,
      playerProjectiles: [],
      enemyProjectiles: [],
      enemyBeams: [],
      lastEnemyBeamAt: -99,
      particles: [],
      damageTexts: [],
      pickups: [],
      afterimages: [],
      waveIndex: -1,
      waveActive: false,
      waveTimer: 0,
      waveTotal: 0,
      waveElapsed: 0,
      spawnTimer: 0,
      active: true,
      paused: false,
      kills: 0,
      combo: 0,
      comboTimer: 0,
      elapsed: 0,
      banterQueue: [],
      activeBanter: null,
      boss: null,
      bossSpawned: false,
      midBanterShown: false,
      victoryDelay: -1,
      frozenTimer: 0,
      storyFlags: {},
      boonIds: [],
      mercy: 0,
      truth: 0,
      resolve: 0,
      trust: 0,
      forbidden: 0,
      finalOutcome: null,
      objectiveTime: 0
    };
  }

  function activeMember(run = game.run) {
    return run?.team?.[run.activeIndex] || null;
  }

  function syncActiveMember() {
    const run = game.run;
    const member = activeMember(run);
    if (!run?.player || !member) return;
    member.hp = run.player.hp;
    member.maxHp = run.player.maxHp;
    member.skillTimer = run.player.skillTimer;
    member.down = member.hp <= 0;
  }

  function loadTeamMember(member) {
    const run = game.run;
    if (!run || !member) return;
    const p = run.player;
    p.hp = member.hp;
    p.maxHp = member.maxHp;
    p.speed = member.character.speed;
    p.damage = member.character.damage;
    applyBasicAttackProfile(p, member.character);
    p.attackTimer = 0;
    p.attackAnimKind = null;
    p.attackAnimTime = 0;
    p.attackAnimDuration = 0;
    p.skillTimer = member.skillTimer || 0;
    p.dashTimer = 0;
    p.dashDuration = 0;
    p.hitFlash = 0;
    run.character = member.character;
    game.currentCharacter = member.character;
  }

  function switchCharacter(index, options = {}) {
    const run = game.run;
    if (!run?.active || run.paused) return false;
    if (run.qte && !run.qte.resolved) return false;
    const nextIndex = Number(index);
    if (!Number.isInteger(nextIndex) || nextIndex < 0 || nextIndex >= run.team.length) return false;
    if (nextIndex === run.activeIndex || run.team[nextIndex].down) return false;
    if (!options.force && run.switchCooldown > 0) {
      showToast(`换人冷却 ${run.switchCooldown.toFixed(1)} 秒`, 650);
      return false;
    }

    syncActiveMember();
    const previous = activeMember(run)?.character;
    run.activeIndex = nextIndex;
    const nextMember = activeMember(run);
    loadTeamMember(nextMember);
    run.switchCooldown = SWITCH_COOLDOWN;
    run.player.invulnerable = Math.max(run.player.invulnerable, options.rescue ? 1.05 : 0.58);
    run.particles.push({
      kind: "holyRing",
      x: run.player.x,
      y: run.player.y,
      radius: 72,
      life: 0.42,
      maxLife: 0.42,
      color: nextMember.character.accent
    });
    triggerSwitchLink(previous, nextMember.character);
    if (run.qte) {
      run.qte = null;
      clearQteDisplay();
    }
    buildHudPortrait(nextMember.character);
    ui.skillGlyph.textContent = nextMember.character.glyph;
    ui.skillBtn.setAttribute("aria-label", `战技：${nextMember.character.skill}`);
    const line = (options.rescue ? RESCUE_BANTER : SWITCH_BANTER)[nextMember.character.id];
    queueBanter([{
      speaker: nextMember.character.name,
      text: (line || "{previous}，把下一击交给我。").replaceAll("{previous}", previous.name)
    }]);
    updateHud();
    return true;
  }

  function cycleCharacter() {
    const run = game.run;
    if (!run?.active) return;
    for (let offset = 1; offset <= run.team.length; offset += 1) {
      const index = (run.activeIndex + offset) % run.team.length;
      if (!run.team[index].down && switchCharacter(index)) return;
    }
  }

  function buildPartyBar() {
    const run = game.run;
    if (!run) return;
    ui.partyBar.innerHTML = "";
    run.team.forEach((member, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "party-member";
      button.dataset.teamIndex = String(index);
      button.innerHTML = `
        <span class="party-key">${index + 1}</span>
        <span class="party-face portrait-sheet"></span>
        <span class="party-copy">
          <strong>${member.character.name}</strong>
          <span class="party-weapon">${member.character.weapon}</span>
          <span class="party-hp"><i></i></span>
        </span>
      `;
      setPortraitBackground(button.querySelector(".party-face"), member.character);
      button.addEventListener("click", () => switchCharacter(index));
      ui.partyBar.appendChild(button);
    });
    updatePartyBar();
  }

  function updatePartyBar() {
    const run = game.run;
    if (!run) return;
    syncActiveMember();
    ui.partyBar.querySelectorAll(".party-member").forEach((button) => {
      const index = Number(button.dataset.teamIndex);
      const member = run.team[index];
      if (!member) return;
      const hpPercent = clamp((member.hp / member.maxHp) * 100, 0, 100);
      button.classList.toggle("active", index === run.activeIndex);
      button.classList.toggle("down", member.down);
      button.setAttribute("aria-pressed", index === run.activeIndex ? "true" : "false");
      const hp = button.querySelector(".party-hp i");
      if (hp) hp.style.width = `${hpPercent}%`;
      const cooldown = button.querySelector(".party-cooldown");
      if (cooldown) cooldown.remove();
      const switchLocked = run.switchCooldown > 0 && index !== run.activeIndex && !member.down;
      button.classList.toggle("switch-locked", switchLocked);
      if (switchLocked) {
        const mask = document.createElement("span");
        mask.className = "party-cooldown";
        mask.textContent = `换人 ${run.switchCooldown.toFixed(1)}s`;
        button.appendChild(mask);
      } else if (member.skillTimer > 0 && !member.down) {
        const mask = document.createElement("span");
        mask.className = "party-cooldown";
        mask.textContent = `${member.skillTimer.toFixed(1)}s`;
        button.appendChild(mask);
      }
    });
  }

  function healLinkedTeam(ratio) {
    const run = game.run;
    if (!run) return;
    syncActiveMember();
    run.team.forEach((member) => {
      if (member.down) return;
      member.hp = Math.min(member.maxHp, member.hp + member.maxHp * ratio);
    });
    const member = activeMember(run);
    if (member) run.player.hp = member.hp;
  }

  function stunEnemiesNear(x, y, radius, duration) {
    const run = game.run;
    if (!run) return 0;
    let hit = 0;
    run.enemies.forEach((enemy) => {
      if (enemy.dead || enemy.spawning > 0) return;
      if (Math.hypot(enemy.x - x, enemy.y - y) <= radius + enemy.radius) {
        enemy.stunned = Math.max(enemy.stunned || 0, duration);
        hit += 1;
      }
    });
    return hit;
  }

  function linkStrike(options) {
    const run = game.run;
    const p = run.player;
    const range = options.range || 260;
    const angle = Math.atan2(p.facingY, p.facingX);
    const minDot = options.minDot ?? -1;
    let hits = 0;
    run.enemies.forEach((enemy) => {
      if (enemy.dead || enemy.spawning > 0) return;
      const dx = enemy.x - p.x;
      const dy = enemy.y - p.y;
      const distance = Math.hypot(dx, dy);
      if (distance > range + enemy.radius) return;
      if (distance > 1 && Math.cos(angle - Math.atan2(dy, dx)) < minDot) return;
      damageEnemy(enemy, p.damage * p.damageMult * options.multiplier);
      if (options.knockback) {
        enemy.x += (dx / (distance || 1)) * options.knockback;
        enemy.y += (dy / (distance || 1)) * options.knockback;
      }
      if (options.stun) enemy.stunned = Math.max(enemy.stunned || 0, options.stun);
      hits += 1;
    });
    return hits;
  }

  function triggerSwitchLink(previous, next) {
    const run = game.run;
    if (!run || !previous || !next) return;
    const p = run.player;
    const link = next.link;
    const kind = link?.kind || "linkedHearts";
    const color = next.accent;
    run.linkFlash = 0.7;
    run.camera.shake = Math.max(run.camera.shake, 5);
    showToast(`连携 · ${link?.name || "同心"}`, 1750);

    if (kind === "swordRain") {
      linkStrike({ range: 250, multiplier: 1.75, stun: 0.35, knockback: 18 });
      for (let i = 0; i < 12; i += 1) {
        run.particles.push({
          kind: "slash",
          x: p.x,
          y: p.y,
          angle: (i / 12) * TAU + game.time,
          radius: 64 + (i % 3) * 22,
          life: 0.38,
          maxLife: 0.38,
          color
        });
      }
    } else if (kind === "curtainCall") {
      linkStrike({ range: 300, multiplier: 1.25, stun: 1.15, knockback: -24 });
      for (let i = 0; i < 18; i += 1) {
        const angle = (i / 18) * TAU;
        run.particles.push({
          kind: "ember",
          x: p.x + Math.cos(angle) * rand(36, 230),
          y: p.y + Math.sin(angle) * rand(36, 230),
          vx: Math.cos(angle) * 35,
          vy: Math.sin(angle) * 35 - 18,
          size: i % 3 === 0 ? 4 : 2,
          life: rand(0.42, 0.8),
          maxLife: 0.8,
          color: i % 2 ? color : "#d44758"
        });
      }
    } else if (kind === "windmillOath") {
      linkStrike({ range: 380, minDot: -0.2, multiplier: 1.9, stun: 0.55, knockback: 45 });
      for (let i = 0; i < 4; i += 1) {
        run.particles.push({
          kind: "slash",
          x: p.x,
          y: p.y,
          angle: Math.atan2(p.facingY, p.facingX) + (i * Math.PI) / 2,
          radius: 125,
          life: 0.44,
          maxLife: 0.44,
          color
        });
      }
    } else if (kind === "starMisprint") {
      linkStrike({ range: 480, multiplier: 1.15, stun: 1.55 });
      run.particles.push({
        kind: "holyRing",
        x: p.x,
        y: p.y,
        radius: 285,
        life: 0.75,
        maxLife: 0.75,
        color
      });
      run.particles.push({
        kind: "ring",
        x: p.x,
        y: p.y,
        radius: 205,
        life: 0.72,
        maxLife: 0.72,
        color: "#d6ba74"
      });
    } else if (kind === "worldTree") {
      linkStrike({ range: 330, multiplier: 1.35, stun: 1.3, knockback: 12 });
      healLinkedTeam(0.18);
      run.particles.push({
        kind: "holyRing",
        x: p.x,
        y: p.y,
        radius: 310,
        life: 0.9,
        maxLife: 0.9,
        color
      });
    } else if (kind === "tenDirections") {
      const targets = [...run.enemies]
        .filter((enemy) => !enemy.dead && enemy.spawning <= 0)
        .sort((a, b) => Math.hypot(a.x - p.x, a.y - p.y) - Math.hypot(b.x - p.x, b.y - p.y))
        .slice(0, 10);
      targets.forEach((enemy, index) => {
        damageEnemy(enemy, p.damage * p.damageMult * 1.75);
        enemy.stunned = Math.max(enemy.stunned || 0, 0.45);
        run.particles.push({
          kind: "slash",
          x: enemy.x,
          y: enemy.y,
          angle: (index / 10) * TAU + Math.PI / 2,
          radius: 42,
          life: 0.34,
          maxLife: 0.34,
          color
        });
      });
      run.camera.shake = 9;
    } else if (kind === "underworldFeast") {
      const hit = linkStrike({ range: 330, multiplier: 1.45, stun: 0.85 });
      if (hit > 0) {
        p.hp = Math.min(p.maxHp, p.hp + Math.min(26, hit * 3));
      }
      for (let i = 0; i < 12; i += 1) {
        run.particles.push({
          kind: "ember",
          x: p.x + rand(-180, 180),
          y: p.y + rand(-150, 150),
          vx: rand(-18, 18),
          vy: rand(-50, -15),
          size: rand(2, 4),
          life: rand(0.45, 0.95),
          maxLife: 0.95,
          color: i % 3 ? color : "#c62f48"
        });
      }
    } else if (kind === "sunCrown") {
      linkStrike({ range: 380, multiplier: 2.05, stun: 0.8, knockback: 52 });
      run.particles.push({
        kind: "ring",
        x: p.x,
        y: p.y,
        radius: 260,
        life: 0.62,
        maxLife: 0.62,
        color
      });
      run.camera.shake = 10;
    } else if (kind === "threeHundred") {
      const enemies = run.enemies.filter((enemy) => !enemy.dead && enemy.spawning <= 0).length;
      linkStrike({
        range: 450,
        minDot: 0.05,
        multiplier: 1.35 + Math.min(1.25, enemies * 0.07),
        stun: 0.7,
        knockback: 36
      });
      for (let i = -4; i <= 4; i += 1) {
        run.particles.push({
          kind: "beam",
          x1: p.x,
          y1: p.y,
          x2: p.x + p.facingX * 430 - p.facingY * i * 22,
          y2: p.y + p.facingY * 430 + p.facingX * i * 22,
          life: 0.42,
          maxLife: 0.42,
          color
        });
      }
    } else if (kind === "dragonBreath") {
      linkStrike({ range: 430, minDot: -0.35, multiplier: 2.45, stun: 0.6, knockback: 64 });
      for (let i = 0; i < 26; i += 1) {
        const angle = Math.atan2(p.facingY, p.facingX) + rand(-0.46, 0.46);
        run.particles.push({
          kind: "ember",
          x: p.x + Math.cos(angle) * rand(20, 75),
          y: p.y + Math.sin(angle) * rand(20, 75),
          vx: Math.cos(angle) * rand(150, 330),
          vy: Math.sin(angle) * rand(150, 330),
          size: rand(2, 6),
          life: rand(0.42, 0.78),
          maxLife: 0.78,
          color: i % 3 ? color : "#e86a32"
        });
      }
      run.camera.shake = 12;
    } else if (kind === "deadEye") {
      const targets = [...run.enemies]
        .filter((enemy) => !enemy.dead && enemy.spawning <= 0)
        .sort((a, b) => Math.hypot(a.x - p.x, a.y - p.y) - Math.hypot(b.x - p.x, b.y - p.y))
        .slice(0, 6);
      targets.forEach((enemy) => {
        damageEnemy(enemy, p.damage * p.damageMult * 1.85);
        enemy.stunned = Math.max(enemy.stunned || 0, 0.5);
        run.particles.push({
          kind: "beam",
          x1: p.x,
          y1: p.y,
          x2: enemy.x,
          y2: enemy.y,
          life: 0.22,
          maxLife: 0.22,
          color
        });
      });
    } else {
      const hit = linkStrike({ range: 430, multiplier: 1.25, stun: 0.65 });
      healLinkedTeam(0.14);
      run.team.forEach((member) => {
        if (member.down) return;
        run.particles.push({
          kind: "tether",
          x1: p.x,
          y1: p.y,
          x2: p.x + rand(-130, 130),
          y2: p.y + rand(-110, 110),
          life: 0.65,
          maxLife: 0.65,
          color: member.character.accent
        });
      });
      if (hit === 0) {
        run.particles.push({
          kind: "holyRing",
          x: p.x,
          y: p.y,
          radius: 120,
          life: 0.52,
          maxLife: 0.52,
          color
        });
      }
    }

    run.particles.push({
      kind: "holyRing",
      x: p.x,
      y: p.y,
      radius: 92,
      life: 0.52,
      maxLife: 0.52,
      color
    });
    updatePartyBar();
    sfx("skill");
  }

  function buildHudPortrait(character) {
    ui.hudPortrait.innerHTML = "";
    setPortraitBackground(ui.hudPortrait, character);
  }

  function showCombat() {
    hideAllScreens();
    game.renderMode = "combat";
    ui.combat.classList.remove("hidden");
    if (!game.run) return;
    game.run.paused = false;
    updateHud();
  }

  function startWave(index) {
    const run = game.run;
    if (!run) return;
    const wave = CONTENT.waves[index];
    if (!wave) return;
    run.waveIndex = index;
    run.waveActive = true;
    run.waveTimer = wave.duration;
    run.waveTotal = wave.duration;
    run.waveElapsed = 0;
    run.spawnTimer = 0.2;
    run.midBanterShown = false;
    run.objectiveTime = 5;
    run.boss = null;
    run.bossSpawned = false;
    run.paused = false;
    game.renderMode = "combat";
    ui.combat.classList.remove("hidden");
    ui.boon.classList.add("hidden");
    ui.pause.classList.add("hidden");
    ui.story.classList.add("hidden");
    ui.waveLabel.textContent = wave.no;
    ui.waveTitle.textContent = wave.name;
    const objectiveKicker = wave.boss ? "终局目标" : "当前目标";
    ui.objectiveKicker.textContent = wave.atmosphere?.label
      ? `${wave.atmosphere.label} · ${objectiveKicker}`
      : objectiveKicker;
    ui.objectiveText.textContent = wave.objective;
    ui.objectiveToast.style.animation = "none";
    void ui.objectiveToast.offsetWidth;
    ui.objectiveToast.style.animation = "";
    queueBanter(wave.startBanter || []);
    const teamBanter = CONTENT.story.teamBanters?.[Math.max(0, index) % Math.max(1, CONTENT.story.teamBanters.length)];
    queueBanter(teamBanter || []);
    sfx("bell");
    showToast(`${wave.no} · ${wave.name}`, 1900);
    updateHud();
  }

  function queueBanter(lines) {
    if (!game.run || !lines?.length) return;
    game.run.banterQueue.push(
      ...lines.map((line) => ({
        speaker: resolveSpeaker(line.speaker),
        text: formatStoryText(line.text)
      }))
    );
  }

  function updateBanter(dt) {
    const run = game.run;
    if (!run) return;
    if (run.activeBanter) {
      run.activeBanter.time -= dt;
      if (run.activeBanter.time <= 0) {
        run.activeBanter = null;
        ui.banterBox.classList.add("hidden");
      }
      return;
    }
    if (run.banterQueue.length && run.waveActive) {
      const line = run.banterQueue.shift();
      run.activeBanter = { ...line, time: 4.3 };
      ui.banterSpeaker.textContent = line.speaker;
      ui.banterText.textContent = line.text;
      ui.banterBox.classList.remove("hidden");
    }
  }

  function updateRun(dt) {
    const run = game.run;
    if (!run || !run.active || run.paused) return;

    run.elapsed += dt;
    run.switchCooldown = Math.max(0, run.switchCooldown - dt);
    run.linkFlash = Math.max(0, run.linkFlash - dt);
    if (run.attackLock) {
      run.attackLock.time -= dt;
      if (run.attackLock.time <= 0) run.attackLock = null;
    }
    if (run.skillLock) {
      run.skillLock.time -= dt;
      if (run.skillLock.time <= 0) run.skillLock = null;
    }
    run.objectiveTime -= dt;
    if (run.objectiveTime <= 0) {
      ui.objectiveToast.style.opacity = "0.5";
    } else {
      ui.objectiveToast.style.opacity = "1";
    }
    if (run.camera.shake > 0) {
      run.camera.shake = Math.max(0, run.camera.shake - dt * 22);
    }

    updateQte(dt);
    updatePlayer(dt);
    if (input.attackHeld) useAttackControl();
    updateEnemies(dt);
    updatePlayerProjectiles(dt);
    updateEnemyProjectiles(dt);
    updateEnemyBeams(dt);
    updatePickups(dt);
    updateParticles(dt);
    updateAfterimages(dt);
    updateBanter(dt);
    updateSpawning(dt);
    updateWave(dt);
    updateCamera(dt);
    syncActiveMember();

    if (run.comboTimer > 0) {
      run.comboTimer -= dt;
      if (run.comboTimer <= 0) {
        run.combo = 0;
        ui.comboDisplay.classList.add("hidden");
      }
    }

    if (run.victoryDelay > 0) {
      run.victoryDelay -= dt;
      if (run.victoryDelay <= 0) beginFinalChoice();
    }

    updateHud();
  }

  function getMoveVector() {
    let x = input.joyX;
    let y = input.joyY;
    if (input.keys.has("a") || input.keys.has("arrowleft")) x -= 1;
    if (input.keys.has("d") || input.keys.has("arrowright")) x += 1;
    if (input.keys.has("w") || input.keys.has("arrowup")) y -= 1;
    if (input.keys.has("s") || input.keys.has("arrowdown")) y += 1;
    const length = Math.hypot(x, y);
    if (length > 1) {
      x /= length;
      y /= length;
    }
    return { x, y, length: Math.min(1, length) };
  }

  function updatePlayer(dt) {
    const run = game.run;
    const p = run.player;
    const move = getMoveVector();
    p.attackTimer = Math.max(0, p.attackTimer - dt);
    p.attackAnimTime = Math.max(0, p.attackAnimTime - dt);
    if (p.attackAnimTime <= 0) p.attackAnimKind = null;
    p.skillTimer = Math.max(0, p.skillTimer - dt);
    p.dashTimer = Math.max(0, p.dashTimer - dt);
    p.invulnerable = Math.max(0, p.invulnerable - dt);
    p.hitFlash = Math.max(0, p.hitFlash - dt);
    p.moving = move.length > 0.08;

    if (p.dashDuration > 0) {
      p.dashDuration -= dt;
      p.x += p.dashX * 820 * dt;
      p.y += p.dashY * 820 * dt;
      if (Math.random() < 0.7) {
        run.afterimages.push({
          x: p.x,
          y: p.y,
          facingX: p.facingX,
          facingY: p.facingY,
          life: 0.24,
          maxLife: 0.24,
          characterId: run.character.id
        });
      }
    } else if (p.moving) {
      p.x += move.x * p.speed * p.speedMult * dt;
      p.y += move.y * p.speed * p.speedMult * dt;
      p.walkTime += dt * 9;
    } else {
      p.walkTime += dt * 2;
    }

    p.x = clamp(p.x, 70, WORLD.width - 70);
    p.y = clamp(p.y, 70, WORLD.height - 70);
  }

  function nearestEnemy(maxDistance = Number.POSITIVE_INFINITY) {
    const run = game.run;
    if (!run) return null;
    const p = run.player;
    let best = null;
    let bestDistance = maxDistance * maxDistance;
    for (const enemy of run.enemies) {
      if (enemy.dead || enemy.spawning) continue;
      const dx = enemy.x - p.x;
      const dy = enemy.y - p.y;
      const distance = dx * dx + dy * dy;
      if (distance < bestDistance) {
        bestDistance = distance;
        best = enemy;
      }
    }
    return best;
  }

  function attackTrackingRange(player = game.run?.player) {
    if (!player) return 440;
    return Math.max(440, player.range + 240);
  }

  function findEnemyById(enemyId) {
    const run = game.run;
    if (!run || enemyId === null || enemyId === undefined) return null;
    return run.enemies.find((enemy) => enemy.id === enemyId && !enemy.dead && enemy.spawning <= 0) || null;
  }

  function findAttackTarget(enemyId, maxDistance) {
    return findEnemyById(enemyId) || nearestEnemy(maxDistance);
  }

  function performBasicAttack(target, options = {}) {
    const run = game.run;
    const p = run.player;
    const character = run.character;
    const attackKind = character.attackKind || "swordArc";
    const profile = BASIC_ATTACK_PROFILES[attackKind] || BASIC_ATTACK_PROFILES.swordArc;
    if (target?.id) {
      run.attackLock = { targetId: target.id, time: 0.24 };
    }
    const attackDelay = profile.interval / p.attackSpeedMult;
    p.attackTimer = attackDelay;
    const baseDamage = BASIC_ATTACK_BASE_DAMAGE * p.damageMult * (options.damageMultiplier || 1);
    const attackAngle = Math.atan2((target?.y ?? p.y + p.facingY * 120) - p.y, (target?.x ?? p.x + p.facingX * 120) - p.x);
    p.attackAnimKind = profile.motion;
    p.attackAnimTime = profile.duration;
    p.attackAnimDuration = profile.duration;
    p.attackAnimAngle = attackAngle;
    p.attackAnimSide = Math.cos(attackAngle) < -0.02 ? -1 : 1;

    if (options.critical) {
      run.camera.shake = Math.max(run.camera.shake, 12);
      run.damageTexts.push({
        x: target?.x ?? p.x,
        y: (target?.y ?? p.y) - 44,
        text: "暴击",
        life: 0.82,
        maxLife: 0.82,
        color: "#f2c96d"
      });
      for (let i = 0; i < 14; i += 1) {
        run.particles.push({
          kind: "spark",
          x: (target?.x ?? p.x) + rand(-16, 16),
          y: (target?.y ?? p.y) + rand(-22, 12),
          vx: rand(-130, 130),
          vy: rand(-150, 20),
          life: rand(0.18, 0.42),
          maxLife: 0.42,
          size: rand(2, 5),
          color: i % 3 === 0 ? "#f7ebc8" : "#d9a94f"
        });
      }
    }

    const hitCount = damageEnemiesInCircle(
      profile.radius,
      baseDamage * profile.damageMultiplier,
      profile.knockback,
      profile.stun
    );
    spawnRadialBasicAttackVfx(character, profile, attackAngle, hitCount);
    run.camera.shake = Math.max(
      run.camera.shake,
      profile.motion === "recoil" ? 2.2 : profile.motion === "sweep" ? 2.8 : 1.3
    );
    sfx(profile.sound);
  }

  function damageEnemiesInCircle(radius, damage, knockback, stun) {
    const run = game.run;
    const p = run.player;
    const processed = new Set();
    let hitCount = 0;
    for (const enemy of run.enemies) {
      if (!enemy || enemy.dead || enemy.spawning > 0 || processed.has(enemy)) continue;
      processed.add(enemy);
      const dx = enemy.x - p.x;
      const dy = enemy.y - p.y;
      const distance = Math.hypot(dx, dy);
      if (distance > radius + enemy.radius) continue;
      damageEnemy(enemy, damage);
      hitCount += 1;
      if (enemy.dead) continue;
      const normalX = distance > 0.001 ? dx / distance : Math.cos(p.attackAnimAngle);
      const normalY = distance > 0.001 ? dy / distance : Math.sin(p.attackAnimAngle);
      enemy.x += normalX * knockback;
      enemy.y += normalY * knockback;
      if (stun) enemy.stunned = Math.max(enemy.stunned || 0, stun);
    }
    return hitCount;
  }

  function spawnRadialBasicAttackVfx(character, profile, angle, hitCount) {
    const run = game.run;
    const p = run.player;
    run.particles.push({
      kind: "radialWave",
      x: p.x,
      y: p.y,
      radius: profile.radius,
      color: character.accent,
      secondary: character.portrait?.metal || character.portrait?.eye || "#f1dfb0",
      motif: profile.motif,
      angle,
      seed: rand(0, TAU),
      hit: hitCount > 0,
      simple: true,
      life: Math.min(profile.duration, 0.18),
      maxLife: Math.min(profile.duration, 0.18)
    });
    const moteCount = hitCount > 0 ? 5 : 3;
    for (let i = 0; i < moteCount; i += 1) {
      const moteAngle = angle + (i / moteCount) * TAU + rand(-0.16, 0.16);
      const speed = rand(48, 108);
      run.particles.push({
        kind: "radialMote",
        x: p.x + Math.cos(moteAngle) * rand(18, 42),
        y: p.y + Math.sin(moteAngle) * rand(10, 24),
        vx: Math.cos(moteAngle) * speed,
        vy: Math.sin(moteAngle) * speed,
        angle: moteAngle,
        size: rand(0.8, 1.7),
        life: rand(0.1, 0.18),
        maxLife: 0.18,
        color: i % 3 === 0 ? profileSecondaryColor(character) : character.accent
      });
    }
  }

  function profileSecondaryColor(character) {
    return character.portrait?.metal || character.portrait?.eye || "#f1dfb0";
  }

  function playerRange(run) {
    return run.player.range + 30;
  }

  function strikeCone(target, range, spread, damage, knockback, stun, color) {
    const run = game.run;
    const p = run.player;
    const angle = Math.atan2(target.y - p.y, target.x - p.x);
    for (const enemy of run.enemies) {
      if (enemy.dead || enemy.spawning > 0) continue;
      const dx = enemy.x - p.x;
      const dy = enemy.y - p.y;
      const distance = Math.hypot(dx, dy);
      if (distance > range + enemy.radius) continue;
      const enemyAngle = Math.atan2(dy, dx);
      if (Math.abs(angleDifference(angle, enemyAngle)) > spread) continue;
      damageEnemy(enemy, damage);
      if (enemy.dead) continue;
      enemy.x += (dx / (distance || 1)) * knockback;
      enemy.y += (dy / (distance || 1)) * knockback;
      if (stun) enemy.stunned = Math.max(enemy.stunned || 0, stun);
    }
    run.particles.push({
      kind: "slash",
      x: p.x,
      y: p.y,
      angle,
      radius: range,
      life: 0.18,
      maxLife: 0.18,
      color
    });
  }

  function shootPlayerProjectile(target, options, angleOffset = 0) {
    const p = game.run.player;
    const baseAngle = Math.atan2(target.y - p.y, target.x - p.x);
    const angle = baseAngle + angleOffset;
    game.run.playerProjectiles.push({
      x: p.x + Math.cos(angle) * 18,
      y: p.y + Math.sin(angle) * 18,
      vx: Math.cos(angle) * options.speed,
      vy: Math.sin(angle) * options.speed,
      radius: options.radius,
      damage: options.damage,
      kind: options.kind,
      pierce: options.pierce || 0,
      homing: options.homing || false,
      tracking: options.tracking || false,
      homingStrength: options.homingStrength || 5.5,
      splash: options.splash || 0,
      lifesteal: options.lifesteal || 0,
      life: options.life || 1.4,
      angle,
      targetId: target?.id ?? null,
      hitEnemies: []
    });
  }

  function useAttackControl() {
    const run = game.run;
    if (!run?.active || run.paused) return;
    if (run.player.attackTimer > 0) return;
    const p = run.player;
    const target = nearestEnemy();
    if (target) {
      const dx = target.x - p.x;
      const dy = target.y - p.y;
      const distance = Math.hypot(dx, dy);
      if (distance > 0.001) {
        p.facingX = dx / distance;
        p.facingY = dy / distance;
      }
    }
    const aimTarget = target || {
      x: p.x + p.facingX * 150,
      y: p.y + p.facingY * 150
    };
    performBasicAttack(aimTarget);
  }

  function useGuardOrDash() {
    const run = game.run;
    if (!run?.active || run.paused) return;
    if (run.qte?.type === "defense" && !run.qte.resolved) {
      resolveDefenseQte();
      return;
    }
    useDash();
  }

  function showQtePanel(type) {
    const rules = QTE_RULES[type];
    ui.qtePanel.classList.remove("hidden", "qte-attack", "qte-defense", "qte-good", "qte-perfect", "qte-miss");
    ui.qtePanel.classList.add(type === "skill" ? "qte-attack" : "qte-defense");
    ui.qtePanel.dataset.quality = "";
    ui.qteTrack.style.setProperty("--good-start", `${rules.goodStart * 100}%`);
    ui.qteTrack.style.setProperty("--good-end", `${rules.goodEnd * 100}%`);
    ui.qteTrack.style.setProperty("--perfect-start", `${rules.perfectStart * 100}%`);
    ui.qteTrack.style.setProperty("--perfect-end", `${rules.perfectEnd * 100}%`);
    ui.qteMark.style.left = "0%";
    ui.qteJudge.textContent = "";
    if (type === "skill") {
      ui.qteKind.textContent = "战技";
      ui.qteTitle.textContent = `${game.run.character.name} · 命运刻线`;
      ui.qteHint.textContent = "再按战技，在金色刻线重合时释放";
      ui.skillBtn.classList.add("qte-ready");
    } else {
      ui.qteKind.textContent = "来袭";
      ui.qteTitle.textContent = "守住这一击";
      ui.qteHint.textContent = "按空格或闪避键格挡 · 金区完美防御";
      ui.dashBtn.classList.add("guard-ready");
      ui.dashGlyph.textContent = "◇";
      ui.dashLabel.textContent = "格挡";
    }
  }

  function renderQteResult(result, quality) {
    ui.qtePanel.classList.add(`qte-${quality}`);
    ui.qtePanel.dataset.quality = quality;
    ui.qteJudge.textContent = result;
  }

  function clearQteDisplay() {
    ui.qtePanel.classList.add("hidden");
    ui.qtePanel.classList.remove("qte-attack", "qte-defense", "qte-good", "qte-perfect", "qte-miss");
    ui.skillBtn.classList.remove("qte-ready");
    ui.dashBtn.classList.remove("guard-ready");
    ui.dashGlyph.textContent = "≫";
    ui.dashLabel.textContent = "闪避";
    ui.qteJudge.textContent = "";
  }

  function updateQte(dt) {
    const run = game.run;
    const qte = run?.qte;
    if (!qte) return;
    if (qte.resolved) {
      qte.resultTime -= dt;
      if (qte.resultTime <= 0) {
        run.qte = null;
        clearQteDisplay();
      }
      return;
    }

    qte.elapsed = Math.min(qte.duration, qte.elapsed + dt);
    ui.qteMark.style.left = `${clamp(qte.elapsed / qte.duration, 0, 1) * 100}%`;
    if (qte.elapsed >= qte.duration) {
      if (qte.type === "skill") resolveSkillQte("timeout");
      else resolveDefenseQte("timeout");
    }
  }

  function useDash() {
    const run = game.run;
    if (!run || !run.active || run.paused) return;
    const p = run.player;
    if (p.dashTimer > 0) return;
    const move = getMoveVector();
    const length = Math.hypot(move.x, move.y);
    const directionX = length > 0.08 ? move.x / length : p.facingX;
    const directionY = length > 0.08 ? move.y / length : p.facingY;
    p.dashX = directionX;
    p.dashY = directionY;
    p.dashDuration = 0.16;
    p.dashTimer = 1.25 / Math.sqrt(p.speedMult);
    p.invulnerable = Math.max(p.invulnerable, 0.32);
    run.particles.push({
      kind: "ring",
      x: p.x,
      y: p.y,
      radius: 43,
      life: 0.28,
      maxLife: 0.28,
      color: "#a8cbd0"
    });
  }

  function useSkillControl() {
    const run = game.run;
    if (!run || !run.active || run.paused) return;
    if (run.qte) {
      if (run.qte.type === "skill" && !run.qte.resolved) resolveSkillQte();
      return;
    }
    const p = run.player;
    if (p.skillTimer > 0) return;
    startSkillQte();
  }

  function startSkillQte() {
    const run = game.run;
    run.qte = {
      type: "skill",
      elapsed: 0,
      duration: QTE_RULES.skill.duration,
      resolved: false,
      resultTime: 0,
      result: ""
    };
    showQtePanel("skill");
  }

  function resolveSkillQte(forced = false) {
    const run = game.run;
    const qte = run?.qte;
    if (!qte || qte.type !== "skill" || qte.resolved) return;
    const ratio = clamp(qte.elapsed / qte.duration, 0, 1);
    const rules = QTE_RULES.skill;
    let damageMultiplier = 0.78;
    let result = "失准 · 战技减弱";
    let quality = "miss";
    let critical = false;

    if (forced === "timeout") {
      damageMultiplier = 0.6;
      result = "错过战机 · 余势溃散";
    } else if (forced) {
      damageMultiplier = 0.68;
      result = "施法受扰 · 战技失衡";
    } else if (ratio >= rules.perfectStart && ratio <= rules.perfectEnd) {
      damageMultiplier = 2.15;
      result = "完美战技 · 命运共鸣";
      quality = "perfect";
      critical = true;
    } else if (ratio >= rules.goodStart && ratio <= rules.goodEnd) {
      damageMultiplier = 1.45;
      result = "战技增幅 · 势如潮涌";
      quality = "good";
    }

    qte.resolved = true;
    qte.resultTime = 0.5;
    qte.result = result;
    const p = run.player;
    p.skillTimer = (run.character.skillCooldown || 7.5) * p.cooldownMult;
    performSkill(damageMultiplier, critical);
    renderQteResult(result, quality);
  }

  function performSkill(damageMultiplier = 1, critical = false) {
    const run = game.run;
    if (!run || !run.active || run.paused) return;
    const p = run.player;
    const character = run.character;
    const skillKind = character.skillKind || "worldCleave";
    const skillTarget = nearestEnemy();
    if (skillTarget) {
      const dx = skillTarget.x - p.x;
      const dy = skillTarget.y - p.y;
      const distance = Math.hypot(dx, dy);
      if (distance > 0.001) {
        p.facingX = dx / distance;
        p.facingY = dy / distance;
      }
      run.attackLock = { targetId: skillTarget.id, time: 0.34 };
    }
    const originalDamage = p.damage;
    p.damage = originalDamage * damageMultiplier;
    sfx("skill");
    showToast(`战技 · ${character.skill}`, 1200);
    if (critical) {
      run.camera.shake = Math.max(run.camera.shake, 13);
      run.damageTexts.push({
        x: p.x,
        y: p.y - 58,
        text: "战技暴击",
        life: 0.9,
        maxLife: 0.9,
        color: "#f4d98b"
      });
      for (let i = 0; i < 16; i += 1) {
        run.particles.push({
          kind: "spark",
          x: p.x + rand(-24, 24),
          y: p.y + rand(-30, 18),
          vx: rand(-150, 150),
          vy: rand(-170, 20),
          life: rand(0.2, 0.48),
          maxLife: 0.48,
          size: rand(2, 5),
          color: i % 2 ? "#fff0b8" : character.accent
        });
      }
    }

    if (skillKind === "worldCleave") {
      p.invulnerable = Math.max(p.invulnerable, 0.72);
      lineSkill(570, 72, 3.35, { stun: 0.95, knockback: 76 });
      const sideX = -p.facingY;
      const sideY = p.facingX;
      for (let i = -4; i <= 4; i += 1) {
        run.particles.push({
          kind: "beam",
          x1: p.x + sideX * i * 12,
          y1: p.y + sideY * i * 12,
          x2: p.x + p.facingX * 570 + sideX * i * 20,
          y2: p.y + p.facingY * 570 + sideY * i * 20,
          life: 0.36 + Math.abs(i) * 0.025,
          maxLife: 0.46,
          color: i === 0 ? "#f4fff9" : character.accent
        });
      }
      skillRing(p.x, p.y, 175, character.accent, 0.52, true);
      run.camera.shake = 15;
    } else if (skillKind === "madCarnival") {
      areaSkill(195, 1.15, { stun: 1.35, knockback: -32 });
      for (let i = 0; i < 18; i += 1) {
        const angle = (i / 18) * TAU + rand(-0.08, 0.08);
        run.playerProjectiles.push({
          x: p.x,
          y: p.y,
          vx: Math.cos(angle) * rand(470, 650),
          vy: Math.sin(angle) * rand(470, 650),
          radius: i % 3 === 0 ? 6 : 8,
          damage: p.damage * p.damageMult * (i % 3 === 0 ? 1 : 0.78),
          kind: i % 3 === 0 ? "dagger" : "card",
          pierce: 1,
          homing: false,
          splash: 0,
          lifesteal: 0,
          life: rand(0.75, 1.25),
          angle,
          hitEnemies: []
        });
      }
      skillRing(p.x, p.y, 225, "#d9445d", 0.68, false);
      run.camera.shake = 8;
    } else if (skillKind === "honorLance") {
      const angle = Math.atan2(p.facingY, p.facingX);
      const startX = p.x;
      const startY = p.y;
      p.x = clamp(p.x + p.facingX * 145, 70, WORLD.width - 70);
      p.y = clamp(p.y + p.facingY * 145, 70, WORLD.height - 70);
      p.invulnerable = Math.max(p.invulnerable, 0.72);
      lineSkill(480, 52, 2.55, { stun: 0.9, knockback: 68 });
      run.particles.push({
        kind: "beam",
        x1: startX,
        y1: startY,
        x2: p.x + Math.cos(angle) * 280,
        y2: p.y + Math.sin(angle) * 280,
        life: 0.44,
        maxLife: 0.44,
        color: character.accent
      });
      skillRing(p.x, p.y, 150, "#c8d8dd", 0.5, true);
      run.camera.shake = 10;
    } else if (skillKind === "forbiddenFootnote") {
      areaSkill(230, 1.28, { stun: 1.5, knockback: -18 });
      for (let i = 0; i < 8; i += 1) {
        const angle = (i / 8) * TAU + game.time * 0.25;
        run.playerProjectiles.push({
          x: p.x + Math.cos(angle) * 24,
          y: p.y + Math.sin(angle) * 24,
          vx: Math.cos(angle) * 240,
          vy: Math.sin(angle) * 240,
          radius: 11,
          damage: p.damage * p.damageMult * 1.15,
          kind: "tentacle",
          pierce: 0,
          homing: true,
          splash: 62,
          lifesteal: 0.18,
          life: 2.35,
          angle,
          hitEnemies: []
        });
      }
      p.hp = Math.min(p.maxHp, p.hp + 4);
      skillRing(p.x, p.y, 260, character.accent, 0.8, true);
      run.camera.shake = 7;
    } else if (skillKind === "laurelCourt") {
      const hits = areaSkill(345, 1.5, { stun: 1.65, knockback: 24 });
      healLinkedTeam(0.12);
      for (let i = 0; i < 12; i += 1) {
        const angle = (i / 12) * TAU;
        run.playerProjectiles.push({
          x: p.x,
          y: p.y,
          vx: Math.cos(angle) * 440,
          vy: Math.sin(angle) * 440,
          radius: 5,
          damage: p.damage * p.damageMult * 0.86,
          kind: i % 2 ? "thorn" : "leaf",
          pierce: 2,
          homing: i % 3 === 0,
          splash: 0,
          lifesteal: i % 3 === 0 ? 0.16 : 0,
          life: 1.45,
          angle,
          hitEnemies: []
        });
      }
      skillRing(p.x, p.y, 355, character.accent, 1, true);
      if (hits > 0) p.hp = Math.min(p.maxHp, p.hp + Math.min(18, hits * 2));
      run.camera.shake = 6;
    } else if (skillKind === "silentIai") {
      const startX = p.x;
      const startY = p.y;
      p.invulnerable = Math.max(p.invulnerable, 0.9);
      p.x = clamp(p.x + p.facingX * 225, 70, WORLD.width - 70);
      p.y = clamp(p.y + p.facingY * 225, 70, WORLD.height - 70);
      lineSkill(540, 58, 3.15, { stun: 1.05, knockback: 30 });
      for (let i = 0; i < 5; i += 1) {
        const t = i / 4;
        run.afterimages.push({
          x: lerp(startX, p.x, t),
          y: lerp(startY, p.y, t),
          facingX: p.facingX,
          facingY: p.facingY,
          life: 0.32 + i * 0.035,
          maxLife: 0.32 + i * 0.035,
          characterId: character.id
        });
      }
      run.particles.push({
        kind: "beam",
        x1: startX,
        y1: startY,
        x2: p.x + p.facingX * 260,
        y2: p.y + p.facingY * 260,
        life: 0.3,
        maxLife: 0.3,
        color: "#bdf6ff"
      });
      run.camera.shake = 11;
    } else if (skillKind === "nightParade") {
      const hits = areaSkill(305, 1.2, { stun: 1.55, knockback: -26 });
      for (let i = 0; i < 14; i += 1) {
        const angle = (i / 14) * TAU + rand(-0.12, 0.12);
        run.playerProjectiles.push({
          x: p.x,
          y: p.y,
          vx: Math.cos(angle) * rand(220, 370),
          vy: Math.sin(angle) * rand(220, 370),
          radius: 8,
          damage: p.damage * p.damageMult * 0.9,
          kind: i % 4 === 0 ? "foxfire" : "talisman",
          pierce: 1,
          homing: true,
          splash: 22,
          lifesteal: 0.14,
          life: 2.45,
          angle,
          hitEnemies: []
        });
      }
      if (hits > 0) p.hp = Math.min(p.maxHp, p.hp + Math.min(12, hits * 1.5));
      skillRing(p.x, p.y, 320, "#d9314a", 0.95, true);
      run.camera.shake = 8;
    } else if (skillKind === "sandDynasty") {
      lineSkill(480, 88, 2.45, { stun: 1.1, knockback: 82 });
      for (let i = -5; i <= 5; i += 1) {
        const angle = Math.atan2(p.facingY, p.facingX) + i * 0.055;
        run.playerProjectiles.push({
          x: p.x,
          y: p.y,
          vx: Math.cos(angle) * rand(430, 610),
          vy: Math.sin(angle) * rand(430, 610),
          radius: 8,
          damage: p.damage * p.damageMult * 0.9,
          kind: i % 2 ? "sand" : "wolf",
          pierce: 1,
          homing: i % 2 === 0,
          splash: 0,
          lifesteal: 0,
          life: 1.35,
          angle,
          hitEnemies: []
        });
      }
      run.particles.push({
        kind: "beam",
        x1: p.x,
        y1: p.y,
        x2: p.x + p.facingX * 500,
        y2: p.y + p.facingY * 500,
        life: 0.5,
        maxLife: 0.5,
        color: character.accent
      });
      skillRing(p.x, p.y, 215, "#e9c360", 0.66, true);
      run.camera.shake = 10;
    } else if (skillKind === "lastStand") {
      p.invulnerable = Math.max(p.invulnerable, 1.75);
      areaSkill(255, 2.35, { stun: 1.35, knockback: 112 });
      p.hp = Math.min(p.maxHp, p.hp + p.maxHp * 0.16);
      for (let i = 0; i < 3; i += 1) {
        run.particles.push({
          kind: "holyRing",
          x: p.x,
          y: p.y,
          radius: 135 + i * 55,
          life: 0.52 + i * 0.12,
          maxLife: 0.52 + i * 0.12,
          color: i === 0 ? "#e8c09a" : character.accent
        });
      }
      run.camera.shake = 16;
    } else if (skillKind === "dragonApotheosis") {
      p.invulnerable = Math.max(p.invulnerable, 1.35);
      lineSkill(590, 142, 3.45, { stun: 0.8, knockback: 92 });
      areaSkill(290, 1.15, { stun: 0.45, knockback: 34 });
      for (let i = -2; i <= 2; i += 1) {
        run.playerProjectiles.push({
          x: p.x,
          y: p.y,
          vx: p.facingX * 720 + -p.facingY * i * 56,
          vy: p.facingY * 720 + p.facingX * i * 56,
          radius: 15,
          damage: p.damage * p.damageMult * 1.25,
          kind: "dragon",
          pierce: 2,
          homing: false,
          splash: 52,
          lifesteal: 0.08,
          life: 1.05,
          angle: Math.atan2(p.facingY, p.facingX),
          hitEnemies: []
        });
      }
      run.particles.push({
        kind: "beam",
        x1: p.x,
        y1: p.y,
        x2: p.x + p.facingX * 600,
        y2: p.y + p.facingY * 600,
        life: 0.65,
        maxLife: 0.65,
        color: "#f2b440"
      });
      run.camera.shake = 17;
    } else if (skillKind === "sevenGraves") {
      const targets = run.enemies
        .filter((enemy) => !enemy.dead && enemy.spawning <= 0)
        .sort((a, b) => Math.hypot(a.x - p.x, a.y - p.y) - Math.hypot(b.x - p.x, b.y - p.y))
        .slice(0, 7);
      if (targets.length) {
        targets.forEach((enemy, index) => {
          damageEnemy(enemy, p.damage * p.damageMult * (index === 0 ? 2.5 : 1.95));
          enemy.stunned = Math.max(enemy.stunned || 0, 0.6);
          run.particles.push({
            kind: "beam",
            x1: p.x - p.facingY * (index - 3) * 5,
            y1: p.y + p.facingX * (index - 3) * 5,
            x2: enemy.x,
            y2: enemy.y,
            life: 0.18 + index * 0.035,
            maxLife: 0.18 + index * 0.035,
            color: index === 6 ? "#f0d8ad" : character.accent
          });
        });
      } else {
        lineSkill(640, 18, 2.1, { stun: 0.45, knockback: 22 });
      }
      for (let i = 0; i < 7; i += 1) {
        run.particles.push({
          kind: "spark",
          x: p.x + p.facingX * (32 + i * 18),
          y: p.y + p.facingY * (32 + i * 18),
          vx: p.facingX * 70,
          vy: p.facingY * 70,
          size: 3.5,
          life: 0.28 + i * 0.02,
          maxLife: 0.28 + i * 0.02,
          color: "#ffe3ab"
        });
      }
      run.camera.shake = 12;
    } else if (skillKind === "guSwarm") {
      areaSkill(270, 0.95, { stun: 1.25, knockback: -24 });
      for (let i = 0; i < 18; i += 1) {
        const angle = (i / 18) * TAU + rand(-0.18, 0.18);
        run.playerProjectiles.push({
          x: p.x,
          y: p.y,
          vx: Math.cos(angle) * rand(190, 330),
          vy: Math.sin(angle) * rand(190, 330),
          radius: 6,
          damage: p.damage * p.damageMult * 0.82,
          kind: "gu",
          pierce: 1,
          homing: true,
          splash: 0,
          lifesteal: 0.85,
          life: 2.8,
          angle,
          hitEnemies: []
        });
      }
      p.hp = Math.min(p.maxHp, p.hp + 10);
      skillRing(p.x, p.y, 290, "#9eb6e9", 0.92, true);
      run.camera.shake = 7;
    }
    p.damage = originalDamage;
  }

  function areaSkill(radius, multiplier, options = {}) {
    const run = game.run;
    const p = run.player;
    let hits = 0;
    run.enemies.forEach((enemy) => {
      if (enemy.dead || enemy.spawning > 0) return;
      const dx = enemy.x - p.x;
      const dy = enemy.y - p.y;
      const distance = Math.hypot(dx, dy);
      if (distance > radius + enemy.radius) return;
      damageEnemy(enemy, p.damage * p.damageMult * multiplier);
      if (!enemy.dead) {
        if (options.knockback) {
          enemy.x += (dx / (distance || 1)) * options.knockback;
          enemy.y += (dy / (distance || 1)) * options.knockback;
        }
        if (options.stun) enemy.stunned = Math.max(enemy.stunned || 0, options.stun);
      }
      hits += 1;
    });
    return hits;
  }

  function lineSkill(range, width, multiplier, options = {}) {
    const run = game.run;
    const p = run.player;
    const dirX = p.facingX || 0;
    const dirY = p.facingY || -1;
    const sideX = -dirY;
    const sideY = dirX;
    let hits = 0;
    run.enemies.forEach((enemy) => {
      if (enemy.dead || enemy.spawning > 0) return;
      const dx = enemy.x - p.x;
      const dy = enemy.y - p.y;
      const forward = dx * dirX + dy * dirY;
      const side = Math.abs(dx * sideX + dy * sideY);
      if (forward < -enemy.radius || forward > range + enemy.radius || side > width + enemy.radius) return;
      damageEnemy(enemy, p.damage * p.damageMult * multiplier);
      if (!enemy.dead) {
        if (options.stun) enemy.stunned = Math.max(enemy.stunned || 0, options.stun);
        if (options.knockback) {
          enemy.x += dirX * options.knockback;
          enemy.y += dirY * options.knockback;
        }
      }
      hits += 1;
    });
    return hits;
  }

  function skillRing(x, y, radius, color, life, ornate) {
    const run = game.run;
    run.particles.push({
      kind: ornate ? "holyRing" : "ring",
      x,
      y,
      radius,
      life,
      maxLife: life,
      color
    });
  }

  function updateEnemies(dt) {
    const run = game.run;
    const p = run.player;
    for (const enemy of run.enemies) {
      if (enemy.dead) continue;
      if (enemy.spawning > 0) {
        enemy.spawning -= dt;
        continue;
      }
      enemy.flash = Math.max(0, (enemy.flash || 0) - dt);
      enemy.hitKick = Math.max(0, (enemy.hitKick || 0) - dt * 5.6);
      enemy.attackAnim = Math.max(0, (enemy.attackAnim || 0) - dt);
      enemy.shootAnim = Math.max(0, (enemy.shootAnim || 0) - dt);
      enemy.stunned = Math.max(0, (enemy.stunned || 0) - dt);
      enemy.attackTimer = Math.max(0, (enemy.attackTimer || 0) - dt);
      const hpRatio = clamp(enemy.hp / Math.max(enemy.maxHp, 1), 0, 1);
      enemy.healthTrail = Math.max(hpRatio, (enemy.healthTrail ?? 1) - dt * 0.62);
      const dx = p.x - enemy.x;
      const dy = p.y - enemy.y;
      const distance = Math.hypot(dx, dy) || 1;
      const directionX = dx / distance;
      const directionY = dy / distance;

      if (enemy.type === "boss") {
        updateBoss(enemy, dt, distance, directionX, directionY);
      } else if (!enemy.stunned) {
        const beamConfig = ENEMY_BEAM_CONFIG[enemy.type];
        if (beamConfig) {
          enemy.beamTimer -= dt;
          if (enemy.beamTimer <= 0 && distance < 940) {
            enemy.beamTimer = startEnemyBeam(enemy)
              ? rand(beamConfig.cooldownMin, beamConfig.cooldownMax)
              : rand(0.65, 1.05);
          }
        }
        let motion = 1;
        if (enemy.ranged && distance < enemy.keepDistance) motion = -0.72;
        if (enemy.ranged && distance >= enemy.keepDistance && distance < enemy.keepDistance + 30) motion = 0;
        if (enemy.beamCasting) motion *= 0.18;
        const weave = Math.sin(run.elapsed * 2.2 + enemy.seed) * 0.16;
        const moveX = directionX * motion - directionY * weave;
        const moveY = directionY * motion + directionX * weave;
        enemy.x += moveX * enemy.speed * dt;
        enemy.y += moveY * enemy.speed * dt;

        if (enemy.ranged) {
          enemy.shootTimer -= dt;
          if (enemy.shootTimer <= 0 && distance < 520 && !enemy.beamCasting) {
            enemy.shootTimer = enemy.shootEvery * rand(0.88, 1.14);
            fireEnemyShot(enemy, directionX, directionY);
          }
        }
      }

      enemy.x = clamp(enemy.x, 40, WORLD.width - 40);
      enemy.y = clamp(enemy.y, 40, WORLD.height - 40);

      if (!enemy.ranged || enemy.type === "boss") {
        if (distance < p.radius + enemy.radius && enemy.attackTimer <= 0) {
          enemy.attackTimer = enemy.type === "boss" ? 0.65 : 0.78;
          enemy.attackAnim = enemy.type === "boss" ? 0.34 : 0.25;
          hurtPlayer(enemy.damage, enemy);
          const push = enemy.type === "boss" ? 32 : 18;
          p.x += directionX * push;
          p.y += directionY * push;
        }
      }
    }

    run.enemies = run.enemies.filter((enemy) => !enemy.dead);
  }

  function updateBoss(boss, dt, distance, directionX, directionY) {
    const run = game.run;
    boss.specialTimer = Math.max(0, boss.specialTimer - dt);
    boss.summonTimer = Math.max(0, boss.summonTimer - dt);
    boss.beamTimer = Math.max(0, (boss.beamTimer ?? 0) - dt);
    if (!boss.stunned) {
      const orbit = Math.sin(run.elapsed * 0.65) * 0.2;
      const speedScale = (boss.hp / boss.maxHp < 0.45 ? 1.28 : 1) * (boss.beamCasting ? 0.18 : 1);
      boss.x += (directionX - directionY * orbit) * boss.speed * speedScale * dt;
      boss.y += (directionY + directionX * orbit) * boss.speed * speedScale * dt;
      if (boss.beamTimer <= 0 && distance < 1000 && !boss.beamCasting) {
        const started = startEnemyBeam(boss);
        boss.beamTimer = started
          ? rand(ENEMY_BEAM_CONFIG.boss.cooldownMin, ENEMY_BEAM_CONFIG.boss.cooldownMax)
          : rand(0.65, 1);
      }
    }
    if (boss.beamCasting) {
      boss.specialTimer = Math.max(boss.specialTimer, 0.4);
      boss.summonTimer = Math.max(boss.summonTimer, 0.7);
    }
    if (boss.specialTimer <= 0) {
      boss.specialTimer = boss.hp / boss.maxHp < 0.45 ? 3.1 : 4.1;
      boss.ringIndex = (boss.ringIndex || 0) + 1;
      const count = boss.hp / boss.maxHp < 0.45 ? 16 : 11;
      for (let i = 0; i < count; i += 1) {
        const angle = (i / count) * TAU + boss.ringIndex * 0.17;
        run.enemyProjectiles.push({
          x: boss.x,
          y: boss.y,
          prevX: boss.x,
          prevY: boss.y,
          vx: Math.cos(angle) * 165,
          vy: Math.sin(angle) * 165,
          radius: 6,
          damage: 11,
          life: 4,
          color: "#d1aa5d",
          kind: "bell",
          angle,
          age: 0,
          spin: rand(-0.8, 0.8)
        });
      }
      boss.pulse = 0.55;
      run.camera.shake = 8;
      sfx("bell");
    }
    if (boss.summonTimer <= 0 && run.enemies.length < 30) {
      boss.summonTimer = 7.3;
      const summonPool = ["hound", "moth", "royalguard", "hollow"];
      for (let i = 0; i < 4; i += 1) {
        const angle = rand(0, TAU);
        spawnEnemy(pick(summonPool), boss.x + Math.cos(angle) * 80, boss.y + Math.sin(angle) * 80);
      }
    }
    boss.pulse = Math.max(0, (boss.pulse || 0) - dt);
  }

  function fireEnemyShot(enemy, directionX, directionY) {
    const run = game.run;
    enemy.shootAnim = 0.22;
    const count = enemy.triple ? 3 : 1;
    const baseAngle = Math.atan2(directionY, directionX);
    const spreadStep = enemy.shotSpread || 0.17;
    const speed = enemy.shotSpeed || (enemy.triple ? 185 : 235);
    const kind = enemy.shotKind || (enemy.triple ? "bell" : "arrow");
    const color =
      kind === "moth"
        ? "#aebeff"
        : kind === "bone"
          ? "#e0c98b"
          : enemy.triple
            ? "#d8b76e"
            : "#c2b899";
    for (let i = 0; i < count; i += 1) {
      const spread = count === 1 ? 0 : (i - 1) * spreadStep;
      const angle = baseAngle + spread;
      run.enemyProjectiles.push({
        x: enemy.x,
        y: enemy.y,
        prevX: enemy.x,
        prevY: enemy.y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        radius: kind === "bell" ? 7 : kind === "moth" ? 6 : 4,
        damage: enemy.damage,
        life: enemy.shotLife || 3.4,
        color,
        kind,
        angle,
        age: 0,
        spin: rand(-0.8, 0.8),
        homing: enemy.homing || false,
        homingStrength: enemy.homingStrength || 0,
        turnRate: enemy.homingStrength || 0
      });
    }
    sfx("shoot");
  }

  function updatePlayerProjectiles(dt) {
    const run = game.run;
    if (!run) return;
    for (const projectile of run.playerProjectiles) {
      projectile.life -= dt;
      if (projectile.homing || projectile.tracking) {
        const trackedTarget = findEnemyById(projectile.targetId);
        const target = trackedTarget || nearestEnemy(projectile.homing ? 460 : attackTrackingRange(run.player));
        if (target) {
          const desired = Math.atan2(target.y - projectile.y, target.x - projectile.x);
          const speed = Math.hypot(projectile.vx, projectile.vy);
          const current = Math.atan2(projectile.vy, projectile.vx);
          const turnRate = projectile.homingStrength || 5.5;
          const angle = current + angleDifference(desired, current) * dt * turnRate;
          projectile.vx = Math.cos(angle) * speed;
          projectile.vy = Math.sin(angle) * speed;
          projectile.targetId = target.id;
        }
      }
      projectile.x += projectile.vx * dt;
      projectile.y += projectile.vy * dt;
      projectile.angle = Math.atan2(projectile.vy, projectile.vx);

      for (const enemy of run.enemies) {
        if (enemy.dead || enemy.spawning > 0) continue;
        if (projectile.hitEnemies?.includes(enemy)) continue;
        const distance = Math.hypot(enemy.x - projectile.x, enemy.y - projectile.y);
        if (distance < enemy.radius + projectile.radius) {
          projectile.hitEnemies ||= [];
          projectile.hitEnemies.push(enemy);
          damageEnemy(enemy, projectile.damage);
          if (projectile.splash) {
            explodeAt(projectile.x, projectile.y, projectile.splash, projectile.damage * 0.45, "#cbdcdb");
          }
          run.particles.push({
            kind: "spark",
            x: projectile.x,
            y: projectile.y,
            life: 0.22,
            maxLife: 0.22,
            size: 4,
            color: projectile.kind === "orb" ? "#c9e4df" : "#d9c48e"
          });
          if (projectile.pierce > 0) {
            projectile.pierce -= 1;
          } else {
            projectile.life = 0;
          }
          break;
        }
      }
    }
    run.playerProjectiles = run.playerProjectiles.filter(
      (projectile) => projectile.life > 0 && projectile.x > -100 && projectile.y > -100 && projectile.x < WORLD.width + 100 && projectile.y < WORLD.height + 100
    );
  }

  function updateEnemyProjectiles(dt) {
    const run = game.run;
    const p = run.player;
    for (const projectile of run.enemyProjectiles) {
      projectile.prevX = projectile.x;
      projectile.prevY = projectile.y;
      projectile.age = (projectile.age || 0) + dt;
      projectile.life -= dt;
      if (projectile.homing) {
        const desired = Math.atan2(p.y - projectile.y, p.x - projectile.x);
        const current = Math.atan2(projectile.vy, projectile.vx);
        const speed = Math.hypot(projectile.vx, projectile.vy);
        const turnRate = projectile.turnRate || projectile.homingStrength || 1.2;
        const angle = current + angleDifference(desired, current) * Math.min(0.55, dt * turnRate);
        projectile.vx = Math.cos(angle) * speed;
        projectile.vy = Math.sin(angle) * speed;
        projectile.angle = angle;
      }
      projectile.x += projectile.vx * dt;
      projectile.y += projectile.vy * dt;
      const distance = Math.hypot(p.x - projectile.x, p.y - projectile.y);
      if (distance < p.radius + projectile.radius) {
        hurtPlayer(projectile.damage, projectile);
        projectile.life = 0;
        run.particles.push({
          kind: "spark",
          x: projectile.x,
          y: projectile.y,
          life: 0.3,
          maxLife: 0.3,
          size: 7,
          color: projectile.color
        });
      }
    }
    run.enemyProjectiles = run.enemyProjectiles.filter(
      (projectile) => projectile.life > 0 && projectile.x > -100 && projectile.y > -100 && projectile.x < WORLD.width + 100 && projectile.y < WORLD.height + 100
    );
  }

  function startEnemyBeam(enemy) {
    const run = game.run;
    const config = ENEMY_BEAM_CONFIG[enemy?.type];
    if (!run || !config || !enemy || enemy.dead || enemy.beamCasting || run.qte) return false;
    const activeBeams = run.enemyBeams.filter((beam) => beam.elapsed < beam.telegraph + beam.charge + beam.fire).length;
    if (activeBeams >= 2 || run.elapsed - run.lastEnemyBeamAt < 1.65) return false;

    const angle = Math.atan2(run.player.y - enemy.y, run.player.x - enemy.x);
    run.enemyBeams.push({
      source: enemy,
      sourceId: enemy.id,
      x: enemy.x,
      y: enemy.y,
      angle,
      elapsed: 0,
      telegraph: config.telegraph,
      charge: config.charge,
      fire: config.fire,
      fade: config.fade,
      width: config.width,
      damage: enemy.damage * config.damageMultiplier,
      color: config.color,
      coreColor: config.coreColor,
      hitTested: false,
      impactLife: 0,
      impactX: 0,
      impactY: 0,
      seed: rand(0, TAU)
    });
    enemy.beamCasting = true;
    run.lastEnemyBeamAt = run.elapsed;
    run.particles.push({
      kind: "ring",
      x: enemy.x,
      y: enemy.y,
      radius: enemy.radius * 1.7,
      life: 0.26,
      maxLife: 0.26,
      color: config.color
    });
    return true;
  }

  function beamEndpoint(beam) {
    const maxDistance = 1280;
    const directionX = Math.cos(beam.angle);
    const directionY = Math.sin(beam.angle);
    let distance = maxDistance;
    if (directionX > 0.0001) distance = Math.min(distance, (WORLD.width - 36 - beam.x) / directionX);
    if (directionX < -0.0001) distance = Math.min(distance, (36 - beam.x) / directionX);
    if (directionY > 0.0001) distance = Math.min(distance, (WORLD.height - 36 - beam.y) / directionY);
    if (directionY < -0.0001) distance = Math.min(distance, (36 - beam.y) / directionY);
    distance = Math.max(90, distance);
    return {
      x: beam.x + directionX * distance,
      y: beam.y + directionY * distance,
      distance
    };
  }

  function pointSegmentDistanceSquared(px, py, x1, y1, x2, y2) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const lengthSquared = dx * dx + dy * dy;
    if (lengthSquared < 0.0001) return (px - x1) ** 2 + (py - y1) ** 2;
    const amount = clamp(((px - x1) * dx + (py - y1) * dy) / lengthSquared, 0, 1);
    const closestX = x1 + dx * amount;
    const closestY = y1 + dy * amount;
    return (px - closestX) ** 2 + (py - closestY) ** 2;
  }

  function updateEnemyBeams(dt) {
    const run = game.run;
    const player = run.player;
    for (const beam of run.enemyBeams) {
      beam.elapsed += dt;
      beam.impactLife = Math.max(0, (beam.impactLife || 0) - dt);
      if (beam.source && !beam.source.dead) {
        beam.x = beam.source.x;
        beam.y = beam.source.y;
      } else if (beam.source) {
        beam.source.beamCasting = false;
        beam.source = null;
        beam.elapsed = Math.max(beam.elapsed, beam.telegraph + beam.charge + beam.fire);
      }

      const fireStart = beam.telegraph + beam.charge;
      const fireEnd = fireStart + beam.fire;
      if (beam.elapsed >= fireStart && beam.elapsed <= fireEnd && !beam.hitTested) {
        const end = beamEndpoint(beam);
        const hitRadius = player.radius + Math.max(7, beam.width * 0.42);
        if (pointSegmentDistanceSquared(player.x, player.y, beam.x, beam.y, end.x, end.y) <= hitRadius * hitRadius) {
          beam.hitTested = true;
          beam.impactLife = 0.34;
          beam.impactX = player.x;
          beam.impactY = player.y;
          hurtPlayer(beam.damage, beam.source || { type: "beam" });
          run.camera.shake = Math.max(run.camera.shake, 4.8);
          run.particles.push({
            kind: "ring",
            x: player.x,
            y: player.y,
            radius: 34,
            life: 0.3,
            maxLife: 0.3,
            color: beam.coreColor
          });
        }
      }

      if (beam.elapsed >= beam.telegraph + beam.charge + beam.fire + beam.fade) {
        if (beam.source) beam.source.beamCasting = false;
        beam.life = 0;
      }
    }
    run.enemyBeams = run.enemyBeams.filter((beam) => beam.life !== 0);
  }

  function hurtPlayer(amount, source) {
    const run = game.run;
    if (!run || !run.active) return;
    const p = run.player;
    if (p.invulnerable > 0) return;
    if (run.qte?.type === "defense" && !run.qte.resolved) return;
    if (run.qte?.type === "skill" && !run.qte.resolved) {
      resolveSkillQte(true);
    }
    if (run.qte?.resolved) {
      run.qte = null;
      clearQteDisplay();
    }

    run.qte = {
      type: "defense",
      elapsed: 0,
      duration: QTE_RULES.defense.duration,
      amount,
      source,
      resolved: false,
      resultTime: 0,
      result: ""
    };
    showQtePanel("defense");
  }

  function resolveDefenseQte(forced) {
    const run = game.run;
    const qte = run?.qte;
    if (!qte || qte.type !== "defense" || qte.resolved) return;
    const ratio = clamp(qte.elapsed / qte.duration, 0, 1);
    const rules = QTE_RULES.defense;
    let quality = "miss";
    let result = forced === "timeout" ? "失守 · 全额受伤" : "失准 · 破防";
    let reduction = 0;

    if (forced !== "timeout" && ratio >= rules.perfectStart && ratio <= rules.perfectEnd) {
      quality = "perfect";
      result = "完美防御 · 无伤";
      reduction = 1;
    } else if (forced !== "timeout" && ratio >= rules.goodStart && ratio <= rules.goodEnd) {
      quality = "good";
      result = "格挡 · 伤害削减";
      reduction = 0.64;
    }

    qte.resolved = true;
    qte.resultTime = 0.48;
    qte.result = result;
    renderQteResult(result, quality);

    const p = run.player;
    if (reduction >= 1) {
      p.invulnerable = Math.max(p.invulnerable, 0.38);
      p.hitFlash = 0.05;
      run.camera.shake = Math.max(run.camera.shake, 7);
      run.particles.push({
        kind: "holyRing",
        x: p.x,
        y: p.y,
        radius: 88,
        life: 0.42,
        maxLife: 0.42,
        color: "#f0d58d"
      });
      sfx("bell");
      return;
    }

    applyPlayerDamage(qte.amount, qte.source, {
      reduction,
      blocked: reduction > 0
    });
  }

  function applyPlayerDamage(amount, source, options = {}) {
    const run = game.run;
    if (!run?.active) return;
    const p = run.player;
    const reduction = clamp(options.reduction || 0, 0, 1);
    const finalDamage = Math.max(
      1,
      Math.round(amount * (1 - reduction) * (1 - p.armor))
    );
    p.hp = Math.max(0, p.hp - finalDamage);
    p.invulnerable = source?.type === "boss" ? 0.75 : 0.58;
    p.hitFlash = options.blocked ? 0.06 : 0.12;
    run.camera.shake = Math.max(run.camera.shake, source?.type === "boss" ? 10 : options.blocked ? 3 : 5);
    run.damageTexts.push({
      x: p.x,
      y: p.y - 27,
      text: options.blocked ? `格挡 -${finalDamage}` : `-${finalDamage}`,
      life: 0.7,
      maxLife: 0.7,
      color: options.blocked ? "#b9d5d1" : "#e47a62"
    });
    sfx("hurt");
    if (p.hp <= 0) {
      syncActiveMember();
      const fallen = activeMember(run);
      if (fallen) {
        fallen.hp = 0;
        fallen.down = true;
        fallen.skillTimer = p.skillTimer;
      }
      const nextIndex = run.team.findIndex((member, index) => index !== run.activeIndex && !member.down && member.hp > 0);
      if (nextIndex >= 0) {
        switchCharacter(nextIndex, { force: true, rescue: true });
        showToast(`${fallen?.character.name || "同行者"}倒下了 · 救援切换`, 1600);
        updatePartyBar();
        return;
      }
      run.active = false;
      run.waveActive = false;
      stopAmbient();
      showEnding("death");
    }
  }

  function damageEnemy(enemy, amount) {
    if (!enemy || enemy.dead) return;
    const damage = Math.max(1, Math.round(amount));
    enemy.hp -= damage;
    enemy.flash = 0.1;
    enemy.hitKick = Math.max(enemy.hitKick || 0, Math.min(1, 0.48 + damage / Math.max(1, enemy.maxHp) * 2.4));
    enemy.hitSide = Math.random() < 0.5 ? -1 : 1;
    enemy.hitAngle = Math.atan2(enemy.y - game.run.player.y, enemy.x - game.run.player.x);
    const run = game.run;
    const hitCount = enemy.type === "boss" ? 5 : enemy.radius >= 20 ? 3 : 2;
    for (let index = 0; index < hitCount; index += 1) {
      const angle = enemy.hitAngle + Math.PI + rand(-0.7, 0.7);
      const speed = rand(26, 66);
      run.particles.push({
        kind: index === 0 ? "ember" : "spark",
        x: enemy.x + Math.cos(enemy.hitAngle) * enemy.radius * 0.56,
        y: enemy.y + Math.sin(enemy.hitAngle) * enemy.radius * 0.56,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - rand(4, 18),
        life: rand(0.16, 0.3),
        maxLife: 0.3,
        size: rand(1.1, enemy.type === "boss" ? 4.2 : 2.4),
        color: index === 0 ? enemy.accent : "#ead8ad"
      });
    }
    run.damageTexts.push({
      x: enemy.x + rand(-5, 5),
      y: enemy.y - enemy.radius - 3,
      text: `${damage}`,
      life: 0.58,
      maxLife: 0.58,
      color: "#f0dba7"
    });
    if (enemy.hp <= 0) {
      killEnemy(enemy, true);
    }
  }

  function killEnemy(enemy, allowChain) {
    if (!enemy || enemy.dead) return;
    const run = game.run;
    enemy.dead = true;
    run.kills += 1;
    run.combo += 1;
    run.comboTimer = 2.45;
    gainXp(enemy.xp || 1);

    if (run.combo >= 3) {
      ui.comboNumber.textContent = run.combo;
      ui.comboDisplay.classList.remove("hidden");
    }

    const elite = ["brute", "automaton", "royalguard"].includes(enemy.type);
    const burstCount = enemy.type === "boss" ? 96 : elite ? 20 : enemy.ranged ? 14 : 12;
    for (let i = 0; i < burstCount; i += 1) {
      const angle = rand(0, TAU);
      const speed = rand(enemy.type === "boss" ? 70 : 35, enemy.type === "boss" ? 185 : elite ? 135 : 95);
      run.particles.push({
        kind: i % 5 === 0 ? "ember" : i % 4 === 0 ? "shard" : "spark",
        x: enemy.x + rand(-enemy.radius, enemy.radius),
        y: enemy.y + rand(-enemy.radius, enemy.radius),
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - rand(5, enemy.type === "boss" ? 55 : 28),
        angle,
        spin: rand(-7, 7),
        life: rand(0.28, enemy.type === "boss" ? 1.05 : 0.72),
        maxLife: enemy.type === "boss" ? 1.05 : 0.72,
        size: rand(1.2, enemy.type === "boss" ? 6.5 : elite ? 4.2 : 3),
        color: i % 4 === 0 ? "#d87845" : i % 3 === 0 ? enemy.accent : "#527260"
      });
    }
    run.particles.push({
      kind: "ring",
      x: enemy.x,
      y: enemy.y,
      radius: enemy.type === "boss" ? 68 : enemy.radius * (elite ? 2.2 : 1.55),
      life: enemy.type === "boss" ? 0.62 : 0.34,
      maxLife: enemy.type === "boss" ? 0.62 : 0.34,
      color: enemy.accent
    });
    for (let mote = 0; mote < (elite || enemy.type === "boss" ? 5 : 2); mote += 1) {
      run.particles.push({
        kind: "ember",
        x: enemy.x + rand(-enemy.radius * 0.6, enemy.radius * 0.6),
        y: enemy.y + rand(-enemy.radius * 0.6, enemy.radius * 0.6),
        vx: rand(-14, 14),
        vy: rand(-38, -12),
        life: rand(0.38, 0.7),
        maxLife: 0.7,
        size: rand(1.4, enemy.type === "boss" ? 5 : 2.6),
        color: mote % 2 ? enemy.accent : "#bc6e48"
      });
    }

    if (enemy.type === "boss") {
      run.camera.shake = 22;
      run.boss = null;
      run.victoryDelay = 2.4;
      run.enemies.forEach((other) => {
        if (other !== enemy && !other.dead && other.type !== "boss") killEnemy(other, false);
      });
      sfx("bell");
      return;
    }

    if (Math.random() < 0.5 || enemy.xp >= 10) {
      run.pickups.push({
        kind: "xp",
        x: enemy.x,
        y: enemy.y,
        vx: rand(-35, 35),
        vy: rand(-45, -5),
        life: 10,
        value: enemy.xp || 1
      });
    }
    if ((enemy.type === "brute" && Math.random() < 0.5) || Math.random() < 0.022) {
      run.pickups.push({
        kind: "health",
        x: enemy.x + rand(-8, 8),
        y: enemy.y + rand(-8, 8),
        vx: rand(-25, 25),
        vy: rand(-30, 0),
        life: 12,
        value: 14
      });
    }

    if (run.player.chainKillChance > 0 && allowChain && Math.random() < run.player.chainKillChance) {
      explodeAt(enemy.x, enemy.y, 76, run.player.damage * run.player.damageMult * 1.1, "#d36e46");
    }

    if (run.player.leechEvery > 0) {
      run.player.killsSinceLeech += 1;
      if (run.player.killsSinceLeech >= run.player.leechEvery) {
        run.player.killsSinceLeech = 0;
        run.player.hp = Math.min(run.player.maxHp, run.player.hp + 4);
      }
    }

    sfx("kill");
  }

  function explodeAt(x, y, radius, damage, color) {
    const run = game.run;
    if (!run) return;
    for (const enemy of [...run.enemies]) {
      if (enemy.dead || enemy.spawning > 0) continue;
      if (Math.hypot(enemy.x - x, enemy.y - y) < radius + enemy.radius) {
        damageEnemy(enemy, damage);
      }
    }
    run.particles.push({
      kind: "ring",
      x,
      y,
      radius,
      life: 0.35,
      maxLife: 0.35,
      color
    });
  }

  function gainXp(amount) {
    const p = game.run.player;
    p.xp += amount;
    let leveled = false;
    while (p.xp >= p.nextXp) {
      p.xp -= p.nextXp;
      p.level += 1;
      p.nextXp = Math.round(p.nextXp * 1.42 + 8);
      p.maxHp += 4;
      p.hp = Math.min(p.maxHp, p.hp + 7);
      leveled = true;
    }
    if (leveled) {
      showToast(`魂火升阶 · Lv.${p.level}`, 1400);
      game.run.particles.push({
        kind: "holyRing",
        x: p.x,
        y: p.y,
        radius: 68,
        life: 0.55,
        maxLife: 0.55,
        color: "#a8cbd0"
      });
    }
  }

  function updatePickups(dt) {
    const run = game.run;
    const p = run.player;
    for (const pickup of run.pickups) {
      pickup.life -= dt;
      pickup.vy += 70 * dt;
      pickup.vx *= 0.97;
      pickup.x += pickup.vx * dt;
      pickup.y += pickup.vy * dt;
      const dx = p.x - pickup.x;
      const dy = p.y - pickup.y;
      const distance = Math.hypot(dx, dy);
      if (distance < 145) {
        const pull = (1 - distance / 145) * 700 + 160;
        pickup.x += (dx / (distance || 1)) * pull * dt;
        pickup.y += (dy / (distance || 1)) * pull * dt;
      }
      if (distance < p.radius + 13) {
        pickup.life = 0;
        if (pickup.kind === "xp") {
          gainXp(pickup.value);
        } else if (pickup.kind === "health") {
          p.hp = Math.min(p.maxHp, p.hp + pickup.value);
          showToast(`残烛 · 恢复 ${pickup.value}`, 900);
        }
        run.particles.push({
          kind: "spark",
          x: pickup.x,
          y: pickup.y,
          life: 0.32,
          maxLife: 0.32,
          size: pickup.kind === "health" ? 8 : 4,
          color: pickup.kind === "health" ? "#da7560" : "#a8cbd0"
        });
      }
    }
    run.pickups = run.pickups.filter((pickup) => pickup.life > 0);
  }

  function updateParticles(dt) {
    const run = game.run;
    for (const particle of run.particles) {
      particle.life -= dt;
      if (particle.vx !== undefined) particle.x += particle.vx * dt;
      if (particle.vy !== undefined) {
        particle.y += particle.vy * dt;
        particle.vy += 80 * dt;
      }
      if (particle.spin) particle.angle = (particle.angle || 0) + particle.spin * dt;
    }
    run.particles = run.particles.filter((particle) => particle.life > 0);
    if (run.particles.length > 520) run.particles.splice(0, run.particles.length - 520);

    for (const text of run.damageTexts) {
      text.life -= dt;
      text.y -= dt * 30;
    }
    run.damageTexts = run.damageTexts.filter((text) => text.life > 0);
  }

  function updateAfterimages(dt) {
    const run = game.run;
    run.afterimages.forEach((image) => {
      image.life -= dt;
    });
    run.afterimages = run.afterimages.filter((image) => image.life > 0);
  }

  function spawnEnemy(type, forcedX, forcedY) {
    const run = game.run;
    if (!run) return;
    const template = CONTENT.enemies[type];
    const beamConfig = ENEMY_BEAM_CONFIG[type];
    const player = run.player;
    let x = forcedX;
    let y = forcedY;
    if (x === undefined || y === undefined) {
      const angle = rand(0, TAU);
      const radius = Math.max(game.width, game.height) * 0.64 + rand(140, 300);
      x = clamp(player.x + Math.cos(angle) * radius, 50, WORLD.width - 50);
      y = clamp(player.y + Math.sin(angle) * radius, 50, WORLD.height - 50);
    }
    const scale = 1 + Math.max(0, run.waveIndex) * 0.145;
    const enemy = {
      id: run.nextEnemyId++,
      type,
      x,
      y,
      hp: template.hp * scale,
      maxHp: template.hp * scale,
      speed: template.speed * rand(0.92, 1.08),
      damage: template.damage * (1 + Math.max(0, run.waveIndex) * 0.065),
      radius: template.radius,
      xp: template.xp,
      color: template.color,
      accent: template.accent,
      ranged: template.ranged || false,
      keepDistance: template.keepDistance || 0,
      shootEvery: template.shootEvery || 0,
      shootTimer: rand(0.8, 2.2),
      triple: template.triple || false,
      shotKind: template.shotKind || "",
      shotSpeed: template.shotSpeed || 0,
      shotSpread: template.shotSpread || 0.17,
      shotLife: template.shotLife || 3.4,
      homing: template.homing || false,
      homingStrength: template.homingStrength || 0,
      attackTimer: rand(0, 0.4),
      attackAnim: 0,
      shootAnim: 0,
      beamTimer: beamConfig ? rand(beamConfig.firstMin, beamConfig.firstMax) : -1,
      beamCasting: false,
      spawnTimer: 0,
      spawning: 0.34,
      flash: 0,
      hitKick: 0,
      hitSide: Math.random() < 0.5 ? -1 : 1,
      hitAngle: 0,
      healthTrail: 1,
      stunned: 0,
      dead: false,
      seed: rand(0, 20)
    };
    run.enemies.push(enemy);
    return enemy;
  }

  function spawnBoss() {
    const run = game.run;
    const template = CONTENT.enemies.boss;
    const boss = {
      id: run.nextEnemyId++,
      type: "boss",
      x: WORLD.width / 2,
      y: 340,
      hp: template.hp,
      maxHp: template.hp,
      speed: template.speed,
      damage: template.damage,
      radius: template.radius,
      xp: template.xp,
      color: template.color,
      accent: template.accent,
      ranged: false,
      attackTimer: 0.6,
      attackAnim: 0,
      shootAnim: 0,
      beamTimer: rand(ENEMY_BEAM_CONFIG.boss.firstMin, ENEMY_BEAM_CONFIG.boss.firstMax),
      beamCasting: false,
      specialTimer: 2.5,
      summonTimer: 4.8,
      pulsing: 0,
      spawnTimer: 0,
      spawning: 0,
      flash: 0,
      hitKick: 0,
      hitSide: 1,
      hitAngle: 0,
      healthTrail: 1,
      stunned: 0,
      dead: false,
      seed: 4
    };
    run.enemies.push(boss);
    run.boss = boss;
    run.bossSpawned = true;
    run.camera.shake = 12;
    showToast("执钟人·莫德雷", 2200);
    sfx("bell");
  }

  function updateSpawning(dt) {
    const run = game.run;
    if (!run.waveActive) return;
    const wave = CONTENT.waves[run.waveIndex];
    if (!wave) return;

    if (wave.boss && !run.bossSpawned && run.waveElapsed > 1.3) {
      spawnBoss();
    }
    if (wave.boss && run.boss) {
      run.spawnTimer -= dt;
      if (run.spawnTimer <= 0 && run.enemies.length < 26) {
        run.spawnTimer = wave.spawnEvery;
        spawnEnemy(pick(wave.enemies));
      }
      return;
    }

    run.spawnTimer -= dt;
    const pressure = clamp(run.waveElapsed / Math.max(run.waveTotal, 1), 0, 1);
    if (run.spawnTimer <= 0 && run.enemies.length < wave.maxAlive) {
      run.spawnTimer = wave.spawnEvery * (1 - pressure * 0.28);
      spawnEnemy(pick(wave.enemies));
    }
  }

  function updateWave(dt) {
    const run = game.run;
    if (!run.waveActive) return;
    const wave = CONTENT.waves[run.waveIndex];
    if (!wave) return;
    run.waveElapsed += dt;
    if (wave.boss) {
      if (!run.midBanterShown && run.waveElapsed > 12) {
        run.midBanterShown = true;
        queueBanter(wave.midBanter || []);
      }
      return;
    }
    run.waveTimer = Math.max(0, run.waveTimer - dt);
    if (!run.midBanterShown && run.waveTimer < run.waveTotal * 0.5) {
      run.midBanterShown = true;
      queueBanter(wave.midBanter || []);
    }
    if (run.waveTimer <= 0) {
      completeWave();
    }
  }

  function completeWave() {
    const run = game.run;
    if (!run || !run.waveActive) return;
    run.waveActive = false;
    const completedIndex = run.waveIndex;
    for (const enemy of [...run.enemies]) {
      if (!enemy.dead) killEnemy(enemy, false);
    }
    run.enemies = [];
    run.enemyProjectiles = [];
    run.enemyBeams = [];
    run.playerProjectiles = [];
    run.pickups.forEach((pickup) => {
      pickup.life = Math.min(pickup.life, 1.2);
    });
    run.banterQueue = [];
    run.activeBanter = null;
    ui.banterBox.classList.add("hidden");
    sfx("bell");

    const chapter = CONTENT.story.chapterEnds?.[completedIndex];
    const continueRun = () => advanceAfterWave(completedIndex);
    if (chapter) {
      const chapterStory = {
        ...chapter,
        chapterNo: chapter.chapterNo || CONTENT.waves[completedIndex]?.no || `第${completedIndex + 1}钟`,
        chapterTitle: chapter.chapterTitle || CONTENT.waves[completedIndex]?.name || "无名章节"
      };
      if (chapter.choices) chapterStory.onChoice = applyStoryEffect;
      playStoryFromCombat(chapterStory, continueRun);
      return;
    }
    continueRun();
  }

  function advanceAfterWave(completedIndex) {
    const nextIndex = completedIndex + 1;
    const nextWave = CONTENT.waves[nextIndex];
    if (!nextWave) return;
    if (nextWave.boss) {
      playStory(
        {
          chapterNo: "终钟",
          chapterTitle: "王冠之前",
          scenes: CONTENT.story.bossIntro
        },
        () => startWave(nextIndex)
      );
      return;
    }
    showBoon(() => startWave(nextIndex));
  }

  function showBoon(callback) {
    const run = game.run;
    if (!run) return;
    run.paused = true;
    game.renderMode = "combat";
    ui.combat.classList.add("hidden");
    ui.story.classList.add("hidden");
    ui.boon.classList.remove("hidden");
    ui.boonEyebrow.textContent = `THE ${run.waveIndex + 1}${ordinalSuffix(run.waveIndex + 1)} BELL FALLS`;
    ui.boonSubtitle.textContent = run.waveIndex === 0 ? "钟声褪去，灰烬里留下不属于你的记忆。" : "每一次喘息都必须用另一样东西交换。";
    const available = CONTENT.boons.filter((boon) => !run.boonIds.includes(boon.id));
    const pool = available.length >= 3 ? available : CONTENT.boons;
    const choices = shuffle([...pool]).slice(0, 3);
    ui.boonCards.innerHTML = "";
    choices.forEach((boon) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "boon-card";
      button.innerHTML = `
        <span class="boon-rarity">${boon.rarity}</span>
        <span class="boon-icon">${boon.glyph}</span>
        <h3>${boon.name}</h3>
        <p>${boon.desc}</p>
      `;
      button.addEventListener("click", () => chooseBoon(boon, callback));
      ui.boonCards.appendChild(button);
    });
  }

  function ordinalSuffix(number) {
    return number === 1 ? "ST" : number === 2 ? "ND" : number === 3 ? "RD" : "TH";
  }

  function shuffle(array) {
    for (let i = array.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }

  function chooseBoon(boon, callback) {
    applyBoon(boon);
    ui.boon.classList.add("hidden");
    if (game.run) game.run.paused = false;
    if (callback) callback();
  }

  function applyBoon(boon) {
    const run = game.run;
    if (!run) return;
    const p = run.player;
    run.boonIds.push(boon.id);
    if (boon.effect === "attackSpeed") p.attackSpeedMult *= 1 + boon.value;
    if (boon.effect === "damage") p.damageMult *= 1 + boon.value;
    if (boon.effect === "speed") {
      p.speedMult *= 1 + boon.value;
    }
    if (boon.effect === "health") {
      p.maxHp += boon.value;
      p.hp += boon.value;
    }
    if (boon.effect === "cooldown") p.cooldownMult *= 1 - boon.value;
    if (boon.effect === "armor") p.armor = Math.min(0.7, p.armor + boon.value);
    if (boon.effect === "chainKill") p.chainKillChance += boon.value;
    if (boon.effect === "leech") {
      p.leechEvery = p.leechEvery || boon.value;
      p.killsSinceLeech = 0;
    }
    if (boon.effect === "glass") {
      p.damageMult *= 1 + boon.value;
      p.maxHp = Math.max(28, p.maxHp - 12);
      p.hp = Math.min(p.hp, p.maxHp);
    }
    showToast(`获得 · ${boon.name}`, 1600);
    updateHud();
  }

  function beginFinalChoice() {
    const run = game.run;
    if (!run || !run.active) return;
    run.waveActive = false;
    run.active = false;
    const finalChoice = {
      ...CONTENT.story.finalChoice,
      onChoice: applyStoryEffect,
      onComplete: () => showEnding(run.finalOutcome || "break")
    };
    playStoryFromCombat(finalChoice, finalChoice.onComplete);
  }

  function showEnding(outcome) {
    const run = game.run;
    if (!run) return;
    const ending = CONTENT.endings[outcome] || CONTENT.endings.death;
    run.active = false;
    run.paused = true;
    hideAllScreens();
    game.renderMode = "ending";
    ui.endingKicker.textContent = ending.kicker;
    ui.endingHeading.textContent = ending.title;
    ui.endingStory.textContent = ending.story;
    ui.endingStats.innerHTML = `
      <span>斩灭<strong>${run.kills}</strong></span>
      <span>阶位<strong>${run.player.level}</strong></span>
      <span>刻钟<strong>${formatTime(run.elapsed)}</strong></span>
    `;
    ui.ending.classList.remove("hidden");
    stopAmbient();
    sfx("bell");
  }

  function pauseRun() {
    const run = game.run;
    if (!run || !run.active || run.paused) return;
    run.paused = true;
    ui.combat.classList.add("hidden");
    ui.pause.classList.remove("hidden");
  }

  function resumeRun() {
    const run = game.run;
    if (!run) return;
    ui.pause.classList.add("hidden");
    ui.combat.classList.remove("hidden");
    run.paused = false;
    ensureAudio();
  }

  function quitToTitle() {
    if (game.run) game.run.active = false;
    game.run = null;
    game.currentCharacter = null;
    stopAmbient();
    hideAllScreens();
    game.renderMode = "title";
    ui.title.classList.remove("hidden");
  }

  function formatTime(seconds) {
    const total = Math.max(0, Math.ceil(seconds));
    const minutes = Math.floor(total / 60);
    const rest = String(total % 60).padStart(2, "0");
    return `${minutes}:${rest}`;
  }

  function updateHud() {
    const run = game.run;
    if (!run) return;
    const p = run.player;
    const character = run.character;
    const wave = CONTENT.waves[run.waveIndex] || CONTENT.waves[0];
    const hpPercent = clamp((p.hp / p.maxHp) * 100, 0, 100);
    const xpPercent = clamp((p.xp / p.nextXp) * 100, 0, 100);
    ui.hudPlayerName.textContent = character.name;
    ui.hudLevel.textContent = `Lv.${p.level}`;
    ui.hpFill.style.width = `${hpPercent}%`;
    ui.hpText.textContent = `${Math.ceil(p.hp)} / ${p.maxHp}`;
    ui.xpFill.style.width = `${xpPercent}%`;
    ui.killCount.textContent = run.kills;
    ui.waveLabel.textContent = wave.no;
    ui.waveTitle.textContent = wave.name;

    if (wave.boss) {
      const bossPercent = run.boss ? clamp((run.boss.hp / run.boss.maxHp) * 100, 0, 100) : 0;
      ui.waveProgressFill.style.width = `${bossPercent}%`;
      ui.waveTimer.textContent = run.boss ? `BOSS ${Math.ceil(bossPercent)}%` : "钟声将止";
    } else {
      const progress = run.waveTotal > 0 ? clamp((run.waveElapsed / run.waveTotal) * 100, 0, 100) : 0;
      ui.waveProgressFill.style.width = `${progress}%`;
      ui.waveTimer.textContent = formatTime(run.waveTimer);
    }

    const baseCooldown = character.skillCooldown || 7.5;
    const cooldownRatio = clamp(p.skillTimer / (baseCooldown * p.cooldownMult), 0, 1);
    ui.skillCooldown.style.setProperty("--cooldown", `${cooldownRatio * 100}%`);
    ui.skillBtn.style.opacity = cooldownRatio > 0 ? "0.64" : "1";
    const switchRatio = clamp(run.switchCooldown / SWITCH_COOLDOWN, 0, 1);
    ui.swapCooldown.style.setProperty("--cooldown", `${switchRatio * 100}%`);
    ui.swapBtn.style.opacity = switchRatio > 0 ? "0.56" : "1";
    ui.swapBtn.setAttribute(
      "aria-label",
      switchRatio > 0 ? `换人冷却 ${run.switchCooldown.toFixed(1)} 秒` : "切换同行者"
    );
    updatePartyBar();
  }

  function updateCamera(dt, immediate) {
    const run = game.run;
    if (!run) return;
    const maxX = Math.max(0, WORLD.width - game.width);
    const maxY = Math.max(0, WORLD.height - game.height);
    const targetX = clamp(run.player.x - game.width / 2, 0, maxX);
    const targetY = clamp(run.player.y - game.height / 2, 0, maxY);
    const amount = immediate ? 1 : 1 - Math.exp(-dt * 7);
    run.camera.x = lerp(run.camera.x, targetX, amount);
    run.camera.y = lerp(run.camera.y, targetY, amount);
  }

  function angleDifference(target, current) {
    let difference = target - current;
    while (difference > Math.PI) difference -= TAU;
    while (difference < -Math.PI) difference += TAU;
    return difference;
  }

  function generateWorldBackground() {
    const background = document.createElement("canvas");
    background.width = WORLD.width;
    background.height = WORLD.height;
    const c = background.getContext("2d");
    const random = seededRandom(918273);

    const base = c.createLinearGradient(0, 0, 0, WORLD.height);
    base.addColorStop(0, "#111914");
    base.addColorStop(0.55, "#172019");
    base.addColorStop(1, "#101510");
    c.fillStyle = base;
    c.fillRect(0, 0, WORLD.width, WORLD.height);

    for (let y = 0; y < WORLD.height; y += 44) {
      const center = WORLD.width / 2 + Math.sin(y * 0.004) * 180 + Math.sin(y * 0.012) * 55;
      for (let x = center - 250; x < center + 250; x += 44) {
        const shade = Math.floor(24 + random() * 17);
        c.fillStyle = `rgba(${shade + 6}, ${shade + 12}, ${shade + 7}, ${0.38 + random() * 0.25})`;
        c.fillRect(x + random() * 7, y + random() * 7, 36 + random() * 9, 31 + random() * 8);
        if (random() > 0.72) {
          c.strokeStyle = "rgba(3, 7, 5, 0.3)";
          c.lineWidth = 1;
          c.beginPath();
          c.moveTo(x, y + random() * 30);
          c.lineTo(x + 36, y + random() * 30);
          c.stroke();
        }
      }
    }

    for (let i = 0; i < 300; i += 1) {
      const x = random() * WORLD.width;
      const y = random() * WORLD.height;
      const radius = 5 + random() * 28;
      c.fillStyle = `rgba(${32 + Math.floor(random() * 18)}, ${44 + Math.floor(random() * 18)}, ${31 + Math.floor(random() * 12)}, ${0.16 + random() * 0.22})`;
      c.beginPath();
      c.ellipse(x, y, radius, radius * 0.55, random() * Math.PI, 0, TAU);
      c.fill();
    }

    for (let i = 0; i < 130; i += 1) {
      const side = random() > 0.5 ? 1 : -1;
      const x = WORLD.width / 2 + side * (390 + random() * 740);
      const y = 90 + random() * (WORLD.height - 180);
      const width = 22 + random() * 26;
      const height = 45 + random() * 80;
      c.save();
      c.translate(x, y);
      c.rotate((random() - 0.5) * 0.25);
      c.fillStyle = "rgba(4, 7, 5, 0.38)";
      c.beginPath();
      c.ellipse(0, 4, width * 0.8, 9, 0, 0, TAU);
      c.fill();
      c.fillStyle = `rgba(${50 + Math.floor(random() * 20)}, ${55 + Math.floor(random() * 20)}, ${49 + Math.floor(random() * 18)}, 0.8)`;
      c.beginPath();
      c.moveTo(-width / 2, 0);
      c.lineTo(-width / 2 + 3, -height);
      c.quadraticCurveTo(0, -height - width * 0.48, width / 2 - 4, -height);
      c.lineTo(width / 2, 0);
      c.closePath();
      c.fill();
      c.strokeStyle = "rgba(7, 10, 8, 0.45)";
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(-width * 0.18, -height * 0.2);
      c.lineTo(width * 0.12, -height * 0.7);
      c.moveTo(width * 0.28, -height * 0.12);
      c.lineTo(width * 0.1, -height * 0.55);
      c.stroke();
      c.restore();
    }

    for (let i = 0; i < 64; i += 1) {
      const side = random() > 0.5 ? 1 : -1;
      const x = WORLD.width / 2 + side * (430 + random() * 660);
      const y = 90 + random() * (WORLD.height - 180);
      const height = 130 + random() * 160;
      c.strokeStyle = "rgba(34, 39, 33, 0.9)";
      c.lineWidth = 7 + random() * 5;
      c.lineCap = "round";
      c.beginPath();
      c.moveTo(x, y);
      c.quadraticCurveTo(x + (random() - 0.5) * 45, y - height * 0.55, x + (random() - 0.5) * 80, y - height);
      c.stroke();
      c.lineWidth = 3;
      for (let branch = 0; branch < 4; branch += 1) {
        const branchY = y - height * (0.38 + branch * 0.15);
        const direction = branch % 2 === 0 ? -1 : 1;
        c.beginPath();
        c.moveTo(x, branchY);
        c.quadraticCurveTo(x + direction * 25, branchY - 22, x + direction * (45 + random() * 34), branchY - 46);
        c.stroke();
      }
    }

    for (let i = 0; i < 160; i += 1) {
      const x = random() * WORLD.width;
      const y = random() * WORLD.height;
      c.strokeStyle = `rgba(${60 + Math.floor(random() * 30)}, ${86 + Math.floor(random() * 35)}, ${55 + Math.floor(random() * 20)}, 0.25)`;
      c.lineWidth = 1;
      c.beginPath();
      c.moveTo(x, y);
      c.quadraticCurveTo(x + 4, y - 9 - random() * 8, x + 9, y - 12 - random() * 9);
      c.moveTo(x, y);
      c.quadraticCurveTo(x - 3, y - 7, x - 7, y - 11);
      c.stroke();
    }

    const rim = c.createRadialGradient(WORLD.width / 2, WORLD.height / 2, 300, WORLD.width / 2, WORLD.height / 2, 1200);
    rim.addColorStop(0, "rgba(0,0,0,0)");
    rim.addColorStop(1, "rgba(0,0,0,0.54)");
    c.fillStyle = rim;
    c.fillRect(0, 0, WORLD.width, WORLD.height);
    worldBackground = background;
  }

  function currentWaveAtmosphere(run = game.run) {
    const waveIndex = Number.isInteger(run?.waveIndex) ? run.waveIndex : 0;
    return CONTENT.waves[waveIndex]?.atmosphere || null;
  }

  function ensureWorldDetailLayer(detail) {
    const key = detail || "none";
    if (worldDetailLayer && worldDetailKey === key) return worldDetailLayer;
    const layer = document.createElement("canvas");
    layer.width = WORLD.width;
    layer.height = WORLD.height;
    const layerContext = layer.getContext("2d");
    if (detail) paintWaveDetail(layerContext, detail);
    worldDetailLayer = layer;
    worldDetailKey = key;
    return layer;
  }

  function paintWaveDetail(c, detail) {
    const seeds = {
      graves: 4101,
      arches: 4202,
      chapel: 4303,
      spine: 4404,
      market: 4505,
      library: 4606,
      furnace: 4707,
      orrery: 4808,
      court: 4909,
      bellChamber: 5010,
      throne: 5111
    };
    const centerX = WORLD.width / 2;
    const centerY = WORLD.height / 2;
    const random = seededRandom(seeds[detail] || 4199);
    const stone = "rgba(52, 58, 50, 0.5)";
    const stoneDark = "rgba(7, 11, 8, 0.38)";
    const metal = "rgba(102, 94, 73, 0.48)";

    c.save();
    c.lineCap = "round";
    c.lineJoin = "round";

    c.strokeStyle = "rgba(4, 7, 5, 0.2)";
    c.lineWidth = 1.2;
    for (let i = 0; i < 46; i += 1) {
      const x = random() * WORLD.width;
      const y = random() * WORLD.height;
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(x + randFrom(random, -28, 28), y + randFrom(random, 8, 42));
      c.lineTo(x + randFrom(random, -46, 46), y + randFrom(random, 48, 92));
      c.stroke();
    }

    if (detail === "graves") {
      const fenceColor = "rgba(32, 39, 33, 0.62)";
      c.strokeStyle = fenceColor;
      c.lineWidth = 3;
      for (const edgeX of [130, WORLD.width - 130]) {
        for (let y = 90; y < WORLD.height; y += 64) {
          c.beginPath();
          c.moveTo(edgeX, y);
          c.lineTo(edgeX, y - 50);
          c.moveTo(edgeX - 15, y - 37);
          c.lineTo(edgeX + 15, y - 37);
          c.stroke();
        }
        c.beginPath();
        c.moveTo(edgeX, 80);
        c.lineTo(edgeX, WORLD.height - 80);
        c.moveTo(edgeX - 12, 80);
        c.lineTo(edgeX + 12, 80);
        c.moveTo(edgeX - 12, WORLD.height - 80);
        c.lineTo(edgeX + 12, WORLD.height - 80);
        c.stroke();
      }

      for (let i = 0; i < 34; i += 1) {
        const side = i % 2 ? -1 : 1;
        const x = centerX + side * randFrom(random, 370, 990);
        const y = randFrom(random, 90, WORLD.height - 60);
        const width = randFrom(random, 20, 38);
        const height = randFrom(random, 38, 74);
        c.save();
        c.translate(x, y);
        c.rotate(randFrom(random, -0.16, 0.16));
        c.fillStyle = "rgba(3, 5, 4, 0.3)";
        c.beginPath();
        c.ellipse(0, 5, width * 0.78, 9, 0, 0, TAU);
        c.fill();
        c.fillStyle = stone;
        c.beginPath();
        c.moveTo(-width / 2, 0);
        c.lineTo(-width / 2, -height * 0.72);
        c.quadraticCurveTo(0, -height, width / 2, -height * 0.72);
        c.lineTo(width / 2, 0);
        c.closePath();
        c.fill();
        c.strokeStyle = stoneDark;
        c.lineWidth = 2;
        c.beginPath();
        c.moveTo(0, -height * 0.55);
        c.lineTo(0, -height * 0.28);
        c.moveTo(-width * 0.18, -height * 0.45);
        c.lineTo(width * 0.18, -height * 0.45);
        c.stroke();
        c.restore();
      }
    } else if (detail === "arches") {
      for (let i = 0; i < 10; i += 1) {
        const side = i % 2 ? -1 : 1;
        const x = centerX + side * randFrom(random, 580, 1040);
        const y = randFrom(random, 180, WORLD.height - 140);
        const width = randFrom(random, 82, 145);
        const height = randFrom(random, 180, 330);
        c.strokeStyle = "rgba(37, 54, 61, 0.52)";
        c.lineWidth = randFrom(random, 12, 21);
        c.beginPath();
        c.moveTo(x - width / 2, y);
        c.lineTo(x - width / 2, y - height * 0.52);
        c.quadraticCurveTo(x, y - height, x + width / 2, y - height * 0.52);
        c.lineTo(x + width / 2, y);
        c.stroke();
        c.strokeStyle = "rgba(105, 132, 140, 0.12)";
        c.lineWidth = 2;
        c.beginPath();
        c.moveTo(x, y - height * 0.93);
        c.lineTo(x, y - height * 0.18);
        c.stroke();
        c.fillStyle = "rgba(68, 93, 102, 0.22)";
        c.beginPath();
        c.arc(x, y - height * 0.86, 5, 0, TAU);
        c.fill();
      }
    } else if (detail === "chapel") {
      c.fillStyle = "rgba(117, 86, 48, 0.06)";
      c.fillRect(centerX - 150, 0, 300, WORLD.height);
      c.strokeStyle = "rgba(142, 112, 64, 0.16)";
      c.lineWidth = 2;
      c.strokeRect(centerX - 132, 70, 264, WORLD.height - 140);
      for (let i = 0; i < 9; i += 1) {
        const y = 150 + i * 185;
        for (const side of [-1, 1]) {
          const x = centerX + side * (390 + (i % 2) * 105);
          c.fillStyle = "rgba(20, 25, 21, 0.4)";
          c.fillRect(x - 22, y - 118, 44, 118);
          c.fillStyle = "rgba(103, 91, 67, 0.35)";
          c.fillRect(x - 31, y - 8, 62, 14);
          c.fillRect(x - 29, y - 128, 58, 13);
          c.strokeStyle = "rgba(151, 117, 67, 0.2)";
          c.lineWidth = 1.5;
          c.beginPath();
          c.moveTo(x - 14, y - 116);
          c.lineTo(x + 13, y - 13);
          c.moveTo(x + 14, y - 116);
          c.lineTo(x - 13, y - 13);
          c.stroke();
        }
      }
      for (let side = -1; side <= 1; side += 2) {
        for (let i = 0; i < 6; i += 1) {
          const x = centerX + side * (900 + i * 70);
          const y = 150 + i * 235;
          c.fillStyle = "rgba(120, 87, 48, 0.1)";
          c.fillRect(x - 24, y, 48, 154);
          c.strokeStyle = "rgba(222, 177, 88, 0.13)";
          c.lineWidth = 2;
          c.strokeRect(x - 20, y + 5, 40, 144);
          c.beginPath();
          c.moveTo(x, y + 5);
          c.lineTo(x, y + 149);
          c.moveTo(x - 20, y + 75);
          c.lineTo(x + 20, y + 75);
          c.stroke();
        }
      }
    } else if (detail === "spine") {
      c.strokeStyle = "rgba(178, 174, 148, 0.16)";
      c.fillStyle = "rgba(174, 168, 139, 0.14)";
      c.lineWidth = 2;
      for (let y = 90; y < WORLD.height - 50; y += 74) {
        const x = centerX + Math.sin(y * 0.011) * 62;
        c.beginPath();
        c.ellipse(x, y, 18, 29, Math.sin(y * 0.01) * 0.18, 0, TAU);
        c.fill();
        c.stroke();
        for (const side of [-1, 1]) {
          c.beginPath();
          c.moveTo(x + side * 12, y - 8);
          c.quadraticCurveTo(
            x + side * (75 + (y % 3) * 9),
            y - 40,
            x + side * (126 + (y % 4) * 7),
            y - 13
          );
          c.stroke();
        }
      }
      for (const x of [200, WORLD.width - 200]) {
        c.strokeStyle = "rgba(178, 174, 148, 0.12)";
        c.lineWidth = 9;
        c.beginPath();
        c.moveTo(x, 40);
        c.lineTo(x, WORLD.height - 40);
        c.stroke();
      }
    } else if (detail === "market") {
      for (let i = 0; i < 16; i += 1) {
        const side = i % 2 ? -1 : 1;
        const x = centerX + side * randFrom(random, 360, 1020);
        const y = randFrom(random, 130, WORLD.height - 90);
        const width = randFrom(random, 76, 132);
        const height = randFrom(random, 48, 76);
        c.strokeStyle = "rgba(63, 67, 58, 0.48)";
        c.lineWidth = 4;
        c.beginPath();
        c.moveTo(x - width / 2, y);
        c.lineTo(x - width / 2, y - height);
        c.moveTo(x + width / 2, y);
        c.lineTo(x + width / 2, y - height);
        c.stroke();
        c.fillStyle = i % 2
          ? "rgba(57, 79, 83, 0.27)"
          : "rgba(103, 67, 46, 0.24)";
        c.beginPath();
        c.moveTo(x - width * 0.61, y - height);
        c.lineTo(x - width * 0.45, y - height - 24);
        c.lineTo(x + width * 0.45, y - height - 24);
        c.lineTo(x + width * 0.61, y - height);
        c.closePath();
        c.fill();
        c.fillStyle = "rgba(4, 7, 6, 0.27)";
        c.fillRect(x - width * 0.42, y - height + 3, width * 0.84, height - 5);
        c.strokeStyle = "rgba(188, 153, 80, 0.13)";
        c.lineWidth = 1;
        c.beginPath();
        c.moveTo(x, y - height + 3);
        c.lineTo(x, y - 7);
        c.moveTo(x - 13, y - 7);
        c.lineTo(x + 13, y - 7);
        c.stroke();
      }
    } else if (detail === "library") {
      for (const side of [-1, 1]) {
        for (let i = 0; i < 6; i += 1) {
          const x = centerX + side * (650 + i * 74);
          const y = 70 + (i % 2) * 35;
          c.fillStyle = "rgba(23, 20, 14, 0.45)";
          c.fillRect(x - 29, y, 58, WORLD.height - 140);
          c.strokeStyle = "rgba(151, 122, 65, 0.18)";
          c.lineWidth = 2;
          for (let shelf = y + 28; shelf < WORLD.height - 100; shelf += 54) {
            c.beginPath();
            c.moveTo(x - 26, shelf);
            c.lineTo(x + 26, shelf);
            c.stroke();
            const books = 5 + Math.floor(random() * 5);
            for (let book = 0; book < books; book += 1) {
              const bookWidth = randFrom(random, 3, 7);
              const bookHeight = randFrom(random, 17, 31);
              c.fillStyle = random() > 0.56
                ? "rgba(165, 128, 57, 0.24)"
                : "rgba(104, 67, 43, 0.24)";
              c.fillRect(
                x - 22 + book * 8,
                shelf - bookHeight,
                bookWidth,
                bookHeight
              );
            }
          }
        }
      }
      c.strokeStyle = "rgba(203, 174, 96, 0.16)";
      c.lineWidth = 2;
      for (let radius = 90; radius <= 270; radius += 60) {
        c.beginPath();
        c.arc(centerX, centerY, radius, 0, TAU);
        c.stroke();
      }
      c.beginPath();
      c.moveTo(centerX - 115, centerY);
      c.lineTo(centerX + 115, centerY);
      c.moveTo(centerX, centerY - 115);
      c.lineTo(centerX, centerY + 115);
      c.stroke();
    } else if (detail === "furnace") {
      c.strokeStyle = "rgba(87, 69, 55, 0.42)";
      c.lineWidth = 18;
      c.beginPath();
      c.moveTo(80, 360);
      c.bezierCurveTo(430, 350, 480, 80, 840, 115);
      c.moveTo(WORLD.width - 80, 1130);
      c.bezierCurveTo(1940, 1160, 1900, 1540, 1570, 1570);
      c.stroke();
      c.strokeStyle = "rgba(181, 79, 42, 0.18)";
      c.lineWidth = 3;
      c.stroke();
      for (const [x, y, radius] of [
        [340, 1300, 92],
        [2050, 420, 110],
        [1960, 1320, 64],
        [390, 390, 56]
      ]) {
        c.strokeStyle = "rgba(102, 83, 66, 0.42)";
        c.lineWidth = 10;
        c.beginPath();
        c.arc(x, y, radius, 0, TAU);
        c.stroke();
        for (let tooth = 0; tooth < 12; tooth += 1) {
          const angle = (tooth / 12) * TAU;
          c.beginPath();
          c.moveTo(
            x + Math.cos(angle) * (radius + 5),
            y + Math.sin(angle) * (radius + 5)
          );
          c.lineTo(
            x + Math.cos(angle) * (radius + 20),
            y + Math.sin(angle) * (radius + 20)
          );
          c.stroke();
        }
        c.fillStyle = "rgba(7, 8, 7, 0.48)";
        c.beginPath();
        c.arc(x, y, radius * 0.45, 0, TAU);
        c.fill();
      }
      for (let i = 0; i < 18; i += 1) {
        const x = 100 + random() * (WORLD.width - 200);
        const y = 100 + random() * (WORLD.height - 200);
        c.fillStyle = "rgba(203, 99, 47, 0.18)";
        c.beginPath();
        c.arc(x, y, randFrom(random, 2, 5), 0, TAU);
        c.fill();
      }
    } else if (detail === "orrery") {
      c.strokeStyle = "rgba(117, 136, 220, 0.19)";
      c.lineWidth = 2;
      for (let radius = 110; radius <= 580; radius += 78) {
        c.setLineDash(radius % 156 === 110 ? [] : [10, 13]);
        c.beginPath();
        c.arc(centerX, centerY, radius, 0, TAU);
        c.stroke();
      }
      c.setLineDash([]);
      for (let ray = 0; ray < 24; ray += 1) {
        const angle = (ray / 24) * TAU;
        c.beginPath();
        c.moveTo(
          centerX + Math.cos(angle) * 128,
          centerY + Math.sin(angle) * 128
        );
        c.lineTo(
          centerX + Math.cos(angle) * 575,
          centerY + Math.sin(angle) * 575
        );
        c.stroke();
      }
      c.fillStyle = "rgba(172, 190, 255, 0.28)";
      for (let i = 0; i < 42; i += 1) {
        const angle = random() * TAU;
        const distance = 135 + random() * 560;
        const x = centerX + Math.cos(angle) * distance;
        const y = centerY + Math.sin(angle) * distance;
        const radius = random() > 0.84 ? 3.5 : 1.5;
        c.beginPath();
        c.arc(x, y, radius, 0, TAU);
        c.fill();
      }
      c.strokeStyle = "rgba(210, 203, 151, 0.18)";
      c.lineWidth = 3;
      c.beginPath();
      c.arc(centerX, centerY, 72, 0, TAU);
      c.stroke();
    } else if (detail === "court") {
      c.fillStyle = "rgba(86, 27, 30, 0.24)";
      c.fillRect(centerX - 112, 0, 224, WORLD.height - 90);
      c.strokeStyle = "rgba(202, 164, 80, 0.18)";
      c.lineWidth = 3;
      c.strokeRect(centerX - 112, 0, 224, WORLD.height - 90);
      c.lineWidth = 1;
      for (let y = 40; y < WORLD.height; y += 46) {
        c.beginPath();
        c.moveTo(centerX - 112, y);
        c.lineTo(centerX + 112, y + 14);
        c.stroke();
      }
      for (let i = 0; i < 12; i += 1) {
        const side = i % 2 ? -1 : 1;
        const x = centerX + side * randFrom(random, 380, 980);
        const y = randFrom(random, 100, WORLD.height - 80);
        c.fillStyle = "rgba(7, 9, 7, 0.42)";
        c.fillRect(x - 30, y - 74, 60, 74);
        c.fillStyle = "rgba(91, 65, 40, 0.29)";
        c.fillRect(x - 40, y - 84, 80, 14);
        c.strokeStyle = "rgba(189, 150, 74, 0.18)";
        c.lineWidth = 2;
        c.beginPath();
        c.moveTo(x - 17, y - 72);
        c.lineTo(x - 24, y - 108);
        c.lineTo(x - 7, y - 91);
        c.lineTo(x, y - 111);
        c.lineTo(x + 7, y - 91);
        c.lineTo(x + 24, y - 108);
        c.lineTo(x + 17, y - 72);
        c.stroke();
      }
    } else if (detail === "bellChamber") {
      for (let i = 0; i < 7; i += 1) {
        const angle = -Math.PI / 2 + (i / 7) * TAU;
        const distance = 410 + (i % 2) * 72;
        const x = centerX + Math.cos(angle) * distance;
        const y = centerY + Math.sin(angle) * distance;
        const radius = 78 + (i % 3) * 14;
        c.fillStyle = "rgba(16, 10, 10, 0.4)";
        c.strokeStyle = "rgba(128, 94, 60, 0.34)";
        c.lineWidth = 8;
        c.beginPath();
        c.arc(x, y, radius, Math.PI * 0.12, Math.PI * 0.88, true);
        c.lineTo(x + radius * 0.52, y + radius * 0.55);
        c.quadraticCurveTo(x, y + radius * 0.94, x - radius * 0.52, y + radius * 0.55);
        c.closePath();
        c.fill();
        c.stroke();
        c.fillStyle = "rgba(153, 111, 59, 0.22)";
        c.beginPath();
        c.arc(x, y + radius * 0.78, 13, 0, TAU);
        c.fill();
        c.strokeStyle = "rgba(112, 82, 55, 0.34)";
        c.lineWidth = 3;
        c.beginPath();
        c.moveTo(x, y - radius);
        c.lineTo(x, y - radius - 95);
        c.stroke();
      }
      c.strokeStyle = "rgba(150, 61, 49, 0.22)";
      c.lineWidth = 4;
      c.beginPath();
      c.arc(centerX, centerY, 230, 0, TAU);
      c.stroke();
      c.beginPath();
      c.arc(centerX, centerY, 190, 0, TAU);
      c.stroke();
    } else if (detail === "throne") {
      c.fillStyle = "rgba(9, 8, 6, 0.46)";
      c.fillRect(centerX - 280, 0, 560, WORLD.height);
      c.fillStyle = "rgba(85, 53, 31, 0.22)";
      c.fillRect(centerX - 118, 110, 236, WORLD.height - 160);
      c.strokeStyle = "rgba(205, 164, 77, 0.22)";
      c.lineWidth = 5;
      c.beginPath();
      c.moveTo(centerX - 215, 620);
      c.lineTo(centerX - 215, 270);
      c.lineTo(centerX - 112, 170);
      c.lineTo(centerX - 48, 255);
      c.lineTo(centerX, 120);
      c.lineTo(centerX + 48, 255);
      c.lineTo(centerX + 112, 170);
      c.lineTo(centerX + 215, 270);
      c.lineTo(centerX + 215, 620);
      c.stroke();
      c.strokeStyle = "rgba(104, 91, 67, 0.4)";
      c.lineWidth = 9;
      for (const x of [260, WORLD.width - 260]) {
        c.beginPath();
        c.moveTo(x, 80);
        c.lineTo(x, WORLD.height - 90);
        c.stroke();
        c.fillStyle = "rgba(52, 48, 39, 0.42)";
        c.fillRect(x - 46, 90, 92, 34);
        c.fillRect(x - 46, WORLD.height - 125, 92, 35);
      }
      c.strokeStyle = "rgba(76, 68, 54, 0.36)";
      c.lineWidth = 4;
      for (let i = 0; i < 10; i += 1) {
        const x = centerX + randFrom(random, -310, 310);
        c.beginPath();
        c.moveTo(x, 0);
        c.quadraticCurveTo(x + randFrom(random, -22, 22), 140, x, randFrom(random, 240, 410));
        c.stroke();
      }
    }

    c.restore();
  }

  function randFrom(random, min, max) {
    return min + random() * (max - min);
  }

  function drawTitleScene() {
    const w = game.width;
    const h = game.height;
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, "#07100f");
    sky.addColorStop(0.52, "#1a2822");
    sky.addColorStop(1, "#080b09");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    const moonX = w * 0.72;
    const moonY = h * 0.23;
    const moonRadius = Math.min(w, h) * 0.105;
    const moonGlow = ctx.createRadialGradient(moonX, moonY, moonRadius * 0.4, moonX, moonY, moonRadius * 2.8);
    moonGlow.addColorStop(0, "rgba(202, 216, 194, 0.25)");
    moonGlow.addColorStop(0.25, "rgba(164, 186, 170, 0.09)");
    moonGlow.addColorStop(1, "rgba(164, 186, 170, 0)");
    ctx.fillStyle = moonGlow;
    ctx.fillRect(moonX - moonRadius * 3, moonY - moonRadius * 3, moonRadius * 6, moonRadius * 6);
    ctx.fillStyle = "rgba(202, 211, 190, 0.68)";
    ctx.beginPath();
    ctx.arc(moonX, moonY, moonRadius, 0, TAU);
    ctx.fill();
    ctx.fillStyle = "rgba(132, 150, 135, 0.15)";
    ctx.beginPath();
    ctx.arc(moonX - moonRadius * 0.22, moonY + moonRadius * 0.18, moonRadius * 0.75, 0, TAU);
    ctx.fill();

    for (let i = 0; i < 5; i += 1) {
      const cloudY = h * (0.19 + i * 0.055);
      const cloudOffset = Math.sin(game.time * 0.035 + i) * w * 0.05;
      ctx.fillStyle = `rgba(17, 28, 24, ${0.35 + i * 0.05})`;
      ctx.beginPath();
      ctx.ellipse(w * 0.5 + cloudOffset, cloudY, w * (0.5 + i * 0.04), h * 0.055, 0, 0, TAU);
      ctx.fill();
    }

    ctx.fillStyle = "#090d0b";
    ctx.beginPath();
    ctx.moveTo(0, h * 0.68);
    for (let x = 0; x <= w; x += 36) {
      const y = h * 0.68 + Math.sin(x * 0.011) * 13 + Math.sin(x * 0.027) * 5;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#0b100d";
    ctx.beginPath();
    ctx.moveTo(w * 0.52, h);
    ctx.lineTo(w * 0.535, h * 0.37);
    ctx.lineTo(w * 0.58, h * 0.31);
    ctx.lineTo(w * 0.59, h * 0.13);
    ctx.lineTo(w * 0.61, h * 0.13);
    ctx.lineTo(w * 0.618, h * 0.32);
    ctx.lineTo(w * 0.655, h * 0.38);
    ctx.lineTo(w * 0.67, h);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "rgba(195, 164, 92, 0.44)";
    ctx.fillRect(w * 0.586, h * 0.22, w * 0.006, h * 0.075);
    ctx.beginPath();
    ctx.arc(w * 0.589, h * 0.22, Math.max(1.5, w * 0.002), 0, TAU);
    ctx.fill();

    const skyline = [
      [0.02, 0.75, 0.09, 0.42],
      [0.12, 0.78, 0.055, 0.28],
      [0.18, 0.73, 0.11, 0.35],
      [0.31, 0.79, 0.075, 0.23],
      [0.76, 0.8, 0.08, 0.31],
      [0.84, 0.74, 0.11, 0.42],
      [0.94, 0.82, 0.06, 0.21]
    ];
    skyline.forEach(([x, y, width, height]) => {
      ctx.fillStyle = "rgba(7, 10, 8, 0.92)";
      ctx.fillRect(w * x, h * y, w * width, h * height);
      ctx.beginPath();
      ctx.moveTo(w * x, h * y);
      ctx.lineTo(w * (x + width * 0.5), h * (y - 0.08));
      ctx.lineTo(w * (x + width), h * y);
      ctx.closePath();
      ctx.fill();
    });

    for (let i = 0; i < 32; i += 1) {
      const seed = i * 83.7;
      const x = ((seed * 19.3 + game.time * (7 + i % 4)) % (w + 80)) - 40;
      const y = (h * 0.55 + ((seed * 13.7 + game.time * 17) % (h * 0.45))) % h;
      const alpha = 0.25 + (Math.sin(game.time * 2 + i) + 1) * 0.16;
      ctx.fillStyle = `rgba(219, 132, 69, ${alpha})`;
      ctx.beginPath();
      ctx.arc(x, y, 0.8 + (i % 3) * 0.65, 0, TAU);
      ctx.fill();
    }

    for (let i = 0; i < 4; i += 1) {
      const y = h * (0.67 + i * 0.07);
      ctx.fillStyle = `rgba(89, 110, 95, ${0.055 - i * 0.008})`;
      ctx.beginPath();
      ctx.ellipse(w * 0.5 + Math.sin(game.time * 0.1 + i) * 100, y, w * 0.8, h * 0.045, 0, 0, TAU);
      ctx.fill();
    }
  }

  function drawStoryScene() {
    const w = game.width;
    const h = game.height;
    const background = ctx.createLinearGradient(0, 0, 0, h);
    background.addColorStop(0, "#101713");
    background.addColorStop(0.58, "#1d2720");
    background.addColorStop(1, "#070b09");
    ctx.fillStyle = background;
    ctx.fillRect(0, 0, w, h);

    const windowX = w * 0.5;
    const windowY = h * 0.34;
    const windowWidth = Math.min(w * 0.5, h * 0.54);
    const windowHeight = h * 0.56;
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(windowX - windowWidth / 2, h * 0.81);
    ctx.lineTo(windowX - windowWidth / 2, windowY);
    ctx.quadraticCurveTo(windowX, windowY - windowHeight * 0.53, windowX + windowWidth / 2, windowY);
    ctx.lineTo(windowX + windowWidth / 2, h * 0.81);
    ctx.closePath();
    const windowGlow = ctx.createLinearGradient(0, windowY - windowHeight / 2, 0, h * 0.8);
    windowGlow.addColorStop(0, "rgba(129, 160, 150, 0.3)");
    windowGlow.addColorStop(1, "rgba(35, 51, 43, 0.1)");
    ctx.fillStyle = windowGlow;
    ctx.fill();
    ctx.clip();
    ctx.fillStyle = "rgba(193, 207, 187, 0.25)";
    ctx.beginPath();
    ctx.arc(windowX + windowWidth * 0.14, windowY - windowHeight * 0.12, windowWidth * 0.13, 0, TAU);
    ctx.fill();
    ctx.restore();

    ctx.strokeStyle = "rgba(13, 18, 15, 0.95)";
    ctx.lineWidth = Math.max(8, w * 0.015);
    ctx.beginPath();
    ctx.moveTo(windowX, windowY - windowHeight * 0.52);
    ctx.lineTo(windowX, h * 0.81);
    ctx.moveTo(windowX - windowWidth / 2, h * 0.44);
    ctx.lineTo(windowX + windowWidth / 2, h * 0.44);
    ctx.stroke();

    ctx.fillStyle = "rgba(7, 10, 8, 0.9)";
    ctx.fillRect(0, 0, w, h * 0.08);
    ctx.fillRect(0, h * 0.8, w, h * 0.2);

    const bellX = w * 0.5;
    const bellY = h * 0.18;
    const bellWidth = Math.min(w * 0.18, h * 0.22);
    ctx.strokeStyle = "rgba(105, 101, 79, 0.7)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(bellX, 0);
    ctx.lineTo(bellX, bellY - 10);
    ctx.stroke();
    ctx.fillStyle = "rgba(49, 53, 45, 0.88)";
    ctx.beginPath();
    ctx.moveTo(bellX - bellWidth * 0.46, bellY + bellWidth * 0.78);
    ctx.quadraticCurveTo(bellX - bellWidth * 0.38, bellY + bellWidth * 0.2, bellX - bellWidth * 0.2, bellY);
    ctx.quadraticCurveTo(bellX, bellY - bellWidth * 0.2, bellX + bellWidth * 0.2, bellY);
    ctx.quadraticCurveTo(bellX + bellWidth * 0.38, bellY + bellWidth * 0.2, bellX + bellWidth * 0.46, bellY + bellWidth * 0.78);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "rgba(8, 11, 9, 0.9)";
    ctx.beginPath();
    ctx.arc(bellX, bellY + bellWidth * 0.88, bellWidth * 0.13, 0, TAU);
    ctx.fill();

    for (let i = 0; i < 8; i += 1) {
      const x = (i < 4 ? w * 0.08 + i * w * 0.035 : w * 0.8 + (i - 4) * w * 0.035);
      const flameY = h * 0.48 + Math.sin(game.time * 3 + i) * 3;
      const glow = ctx.createRadialGradient(x, flameY, 0, x, flameY, 70);
      glow.addColorStop(0, "rgba(232, 160, 75, 0.25)");
      glow.addColorStop(1, "rgba(232, 160, 75, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(x - 70, flameY - 70, 140, 140);
      ctx.fillStyle = "rgba(229, 181, 95, 0.8)";
      ctx.beginPath();
      ctx.ellipse(x, flameY, 2.5, 7, 0, 0, TAU);
      ctx.fill();
    }

    const scene = game.story?.scenes?.[game.story.index];
    if (!scene) return;
    const left = scene.left;
    const right = scene.right;
    const portraitScale = clamp(Math.min(w / 820, h / 680), 0.68, 1.18);
    if (left && !characterForStoryId(left)) {
      drawStoryFigure(ctx, w * (right ? 0.29 : 0.37), h * 0.94, portraitScale, left, true, game.time, false);
    }
    if (right && !characterForStoryId(right)) {
      drawStoryFigure(ctx, w * 0.71, h * 0.94, portraitScale, right, true, game.time, true);
    }

    const lowerFog = ctx.createLinearGradient(0, h * 0.6, 0, h);
    lowerFog.addColorStop(0, "rgba(7, 11, 9, 0)");
    lowerFog.addColorStop(1, "rgba(7, 11, 9, 0.8)");
    ctx.fillStyle = lowerFog;
    ctx.fillRect(0, h * 0.6, w, h * 0.4);
  }

  function drawCombatScene() {
    const run = game.run;
    if (!run || !worldBackground) {
      drawTitleScene();
      return;
    }
    const shakeX = run.camera.shake > 0 ? rand(-run.camera.shake, run.camera.shake) : 0;
    const shakeY = run.camera.shake > 0 ? rand(-run.camera.shake, run.camera.shake) : 0;
    ctx.clearRect(0, 0, game.width, game.height);
    ctx.fillStyle = "#10150f";
    ctx.fillRect(0, 0, game.width, game.height);
    ctx.save();
    ctx.translate(-run.camera.x + shakeX, -run.camera.y + shakeY);
    ctx.drawImage(worldBackground, 0, 0);
    const atmosphere = currentWaveAtmosphere(run);
    const detailLayer = ensureWorldDetailLayer(atmosphere?.detail);
    if (detailLayer) ctx.drawImage(detailLayer, 0, 0);
    drawWorldLights(run);
    drawAttackTargetLock(run);
    drawPickups(run);
    drawAfterimages(run);
    drawEnemyBeams(run, "under");

    const renderables = [{ kind: "player", y: run.player.y, value: run.player }];
    run.enemies.forEach((enemy) => {
      if (enemy.x > run.camera.x - 100 && enemy.x < run.camera.x + game.width + 100 && enemy.y > run.camera.y - 100 && enemy.y < run.camera.y + game.height + 100) {
        renderables.push({ kind: "enemy", y: enemy.y, value: enemy });
      }
    });
    renderables.sort((a, b) => a.y - b.y);
    renderables.forEach((item) => {
      if (item.kind === "player") drawDetailedPlayerCharacter(item.value, run.character);
      else drawEnemy(item.value);
    });

    drawPlayerProjectiles(run);
    drawEnemyProjectiles(run);
    drawEnemyBeams(run, "over");
    drawParticles(run);
    drawDamageTexts(run);
    ctx.restore();

    drawAtmosphereOverlay(run);
    drawBossBar(run);

    if (run.player.hp / run.player.maxHp < 0.25) {
      const pulse = 0.1 + (Math.sin(game.time * 6) + 1) * 0.045;
      const danger = ctx.createRadialGradient(game.width / 2, game.height / 2, game.height * 0.25, game.width / 2, game.height / 2, game.width * 0.75);
      danger.addColorStop(0, "rgba(128, 22, 19, 0)");
      danger.addColorStop(1, `rgba(128, 22, 19, ${pulse})`);
      ctx.fillStyle = danger;
      ctx.fillRect(0, 0, game.width, game.height);
    }
  }

  function drawWorldLights(run) {
    const atmosphere = currentWaveAtmosphere(run);
    const light = atmosphere?.light || {};
    const kind = light.kind || "torch";
    const core = light.core || "rgba(221, 138, 67, 0.23)";
    const mid = light.mid || "rgba(194, 101, 47, 0.08)";
    const edge = light.edge || "rgba(194, 101, 47, 0)";
    const lightRadius = {
      torch: 128,
      bell: 174,
      blueCandle: 118,
      forge: 164,
      star: 154
    }[kind] || 128;

    WORLD_LIGHTS.forEach(([x, y], index) => {
      const flicker = 0.84
        + Math.sin(game.time * 5.2 + index * 1.7) * 0.1
        + Math.sin(game.time * 11 + index * 0.72) * 0.055;
      const radius = lightRadius * flicker;
      const glow = ctx.createRadialGradient(x, y, 0, x, y, radius);
      glow.addColorStop(0, core);
      glow.addColorStop(0.3, mid);
      glow.addColorStop(1, edge);
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.fillStyle = glow;
      ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
      ctx.restore();

      ctx.save();
      ctx.translate(x, y);
      if (kind === "bell") {
        const sway = Math.sin(game.time * 1.7 + index) * 0.025;
        ctx.rotate(sway);
        ctx.strokeStyle = "rgba(95, 113, 119, 0.62)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, -82);
        ctx.lineTo(0, -28);
        ctx.stroke();
        ctx.fillStyle = "rgba(35, 46, 51, 0.92)";
        ctx.strokeStyle = "rgba(151, 181, 184, 0.45)";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(-17, -5);
        ctx.quadraticCurveTo(-14, -23, -9, -29);
        ctx.quadraticCurveTo(0, -36, 9, -29);
        ctx.quadraticCurveTo(14, -23, 17, -5);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#8fb4b7";
        ctx.beginPath();
        ctx.arc(0, 1, 3.8, 0, TAU);
        ctx.fill();
      } else if (kind === "blueCandle") {
        ctx.fillStyle = "rgba(36, 42, 38, 0.96)";
        ctx.fillRect(-6, -2, 12, 26);
        ctx.fillStyle = "rgba(139, 127, 87, 0.82)";
        ctx.fillRect(-12, 22, 24, 3);
        ctx.fillStyle = "#d9ded0";
        ctx.fillRect(-3.5, -15, 7, 15);
        ctx.fillStyle = "#9bc7c1";
        ctx.beginPath();
        ctx.ellipse(0, -20, 3.4 * flicker, 8.5 * flicker, 0, 0, TAU);
        ctx.fill();
      } else if (kind === "forge") {
        ctx.fillStyle = "rgba(34, 28, 24, 0.96)";
        ctx.fillRect(-17, -4, 34, 28);
        ctx.strokeStyle = "rgba(145, 91, 55, 0.72)";
        ctx.lineWidth = 3;
        ctx.strokeRect(-15, -2, 30, 24);
        for (let i = -2; i <= 2; i += 1) {
          ctx.strokeStyle = i % 2 ? "rgba(97, 65, 45, 0.8)" : "rgba(224, 104, 43, 0.55)";
          ctx.beginPath();
          ctx.moveTo(i * 6, -2);
          ctx.lineTo(i * 6, 22);
          ctx.stroke();
        }
        ctx.fillStyle = "#ef9a4d";
        ctx.beginPath();
        ctx.ellipse(0, 8 + Math.sin(game.time * 4 + index) * 1.5, 4.5, 9, 0, 0, TAU);
        ctx.fill();
      } else if (kind === "star") {
        const pulse = 0.86 + Math.sin(game.time * 2.4 + index) * 0.12;
        ctx.strokeStyle = "rgba(154, 176, 235, 0.5)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(0, -14, 18 * pulse, 0, TAU);
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(0, -14, 31 * pulse, 8, -0.28, 0, TAU);
        ctx.stroke();
        ctx.fillStyle = "#c8d2ff";
        ctx.beginPath();
        ctx.arc(0, -14, 4.2 * pulse, 0, TAU);
        ctx.fill();
        ctx.strokeStyle = "rgba(116, 128, 188, 0.55)";
        ctx.beginPath();
        ctx.moveTo(0, 4);
        ctx.lineTo(0, 30);
        ctx.stroke();
      } else {
        ctx.fillStyle = "#5c4d34";
        ctx.fillRect(-1.5, -14, 3, 28);
        ctx.fillStyle = "#d9a359";
        ctx.beginPath();
        ctx.ellipse(0, -20, 3.2 * flicker, 8 * flicker, 0, 0, TAU);
        ctx.fill();
      }
      ctx.restore();
    });
  }

  function drawAttackTargetLock(run) {
    const lock = run.attackLock;
    if (!lock) return;
    const target = findEnemyById(lock.targetId);
    if (!target) return;
    const p = run.player;
    const fade = clamp(lock.time / 0.24, 0, 1);
    const pulse = 0.68 + Math.sin(game.time * 12) * 0.16;
    const radius = target.radius + 12;

    ctx.save();
    ctx.strokeStyle = "#f0d28a";
    ctx.fillStyle = "#f0d28a";
    ctx.globalAlpha = 0.2 * fade;
    ctx.setLineDash([7, 11]);
    ctx.lineDashOffset = -game.time * 28;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(p.x, p.y - 12);
    ctx.lineTo(target.x, target.y - 8);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.globalAlpha = pulse * fade;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(target.x, target.y - 8, radius, game.time * 1.8, game.time * 1.8 + Math.PI * 1.45);
    ctx.stroke();
    for (let i = 0; i < 4; i += 1) {
      const angle = i * (Math.PI / 2) + Math.PI / 4;
      const inner = radius + 4;
      const outer = radius + 10;
      ctx.beginPath();
      ctx.moveTo(target.x + Math.cos(angle) * inner, target.y - 8 + Math.sin(angle) * inner);
      ctx.lineTo(target.x + Math.cos(angle) * outer, target.y - 8 + Math.sin(angle) * outer);
      ctx.stroke();
    }
    ctx.restore();
  }

  function playerAttackMotion(p) {
    if (!p.attackAnimKind || p.attackAnimTime <= 0 || p.attackAnimDuration <= 0) return null;
    const progress = clamp(1 - p.attackAnimTime / p.attackAnimDuration, 0, 1);
    const strike = Math.sin(progress * Math.PI);
    const side = p.attackAnimSide || 1;
    const dirX = Math.cos(p.attackAnimAngle);
    const dirY = Math.sin(p.attackAnimAngle);
    const motion = {
      x: 0,
      y: 0,
      rotation: 0,
      scaleX: 1,
      scaleY: 1
    };

    if (p.attackAnimKind === "cleave") {
      motion.x = dirX * strike * 5;
      motion.y = dirY * strike * 3 - strike * 1.5;
      motion.rotation = side * strike * 0.5;
      motion.scaleX = 1 + strike * 0.09;
      motion.scaleY = 1 - strike * 0.035;
    } else if (p.attackAnimKind === "fan") {
      motion.x = dirX * strike * 3;
      motion.y = dirY * strike * 2;
      motion.rotation = side * (strike * 0.24 + Math.sin(progress * TAU) * 0.09);
      motion.scaleX = 1 + strike * 0.055;
    } else if (p.attackAnimKind === "thrust") {
      motion.x = dirX * strike * 11;
      motion.y = dirY * strike * 8;
      motion.rotation = side * strike * 0.16;
      motion.scaleX = 1 + strike * 0.12;
      motion.scaleY = 1 - strike * 0.035;
    } else if (p.attackAnimKind === "cast") {
      motion.y = -strike * 4.5;
      motion.rotation = Math.sin(progress * TAU) * (1 - progress) * 0.13;
      motion.scaleX = 1 + strike * 0.045;
      motion.scaleY = 1 + strike * 0.065;
    } else if (p.attackAnimKind === "draw") {
      motion.x = -dirX * strike * 2.5;
      motion.y = -strike * 1.8;
      motion.rotation = -side * strike * 0.2;
      motion.scaleX = 1 - strike * 0.035;
      motion.scaleY = 1 + strike * 0.05;
    } else if (p.attackAnimKind === "iai") {
      const flash = Math.sin(Math.min(1, progress * 1.35) * Math.PI);
      motion.x = dirX * flash * 9;
      motion.y = dirY * flash * 6;
      motion.rotation = side * flash * 0.68;
      motion.scaleX = 1 + flash * 0.1;
      motion.scaleY = 1 - flash * 0.04;
    } else if (p.attackAnimKind === "sweep") {
      motion.x = dirX * strike * 3;
      motion.y = dirY * strike * 2;
      motion.rotation = side * strike * 0.84;
      motion.scaleX = 1 + strike * 0.12;
      motion.scaleY = 1 - strike * 0.06;
    } else if (p.attackAnimKind === "twin") {
      motion.x = dirX * strike * 4;
      motion.y = dirY * strike * 2.5;
      motion.rotation = side * Math.sin(progress * Math.PI * 1.5) * 0.58;
      motion.scaleX = 1 + strike * 0.1;
    } else if (p.attackAnimKind === "rend") {
      motion.x = dirX * strike * 6;
      motion.y = dirY * strike * 4;
      motion.rotation = -side * strike * 0.4;
      motion.scaleX = 1 + strike * 0.14;
      motion.scaleY = 1 - strike * 0.045;
    } else if (p.attackAnimKind === "recoil") {
      motion.x = -dirX * strike * 6;
      motion.y = -dirY * strike * 3.5;
      motion.rotation = -side * strike * 0.15;
      motion.scaleX = 1 + strike * 0.1;
      motion.scaleY = 1 - strike * 0.05;
    } else if (p.attackAnimKind === "channel") {
      motion.y = -strike * 3.8 + Math.sin(progress * TAU * 2) * 0.7;
      motion.rotation = Math.sin(progress * TAU) * (1 - progress) * 0.1;
      motion.scaleX = 1 + strike * 0.035;
      motion.scaleY = 1 + strike * 0.055;
    }
    return motion;
  }

  function drawPlayerCharacter(p, character) {
    const palette = character.portrait;
    const bob = p.moving ? Math.sin(p.walkTime) * 1.8 : Math.sin(game.time * 2) * 0.7;
    const dashStretch = p.dashDuration > 0 ? 1.18 : 1;
    const attackMotion = playerAttackMotion(p);
    const id = character.id;
    const dressLike = id === "feideng" || id === "seranthia" || id === "yuki" || id === "zhuheng";
    const step = Math.sin(p.walkTime) * 2;

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.fillStyle = "rgba(3, 5, 4, 0.42)";
    ctx.beginPath();
    ctx.ellipse(0, 8, 18, 8, 0, 0, TAU);
    ctx.fill();

    ctx.save();
    ctx.globalAlpha = 0.12 + Math.sin(game.time * 4.5) * 0.025;
    ctx.fillStyle = palette.accent;
    ctx.beginPath();
    ctx.ellipse(0, 5, 27, 16, 0, 0, TAU);
    ctx.fill();
    ctx.restore();

    if (attackMotion) {
      ctx.translate(attackMotion.x, attackMotion.y - 8);
      ctx.rotate(attackMotion.rotation);
      ctx.scale(attackMotion.scaleX, attackMotion.scaleY);
      ctx.translate(0, 8);
    }
    ctx.scale(1 / dashStretch, dashStretch);
    ctx.translate(0, bob);

    const line = (x1, y1, x2, y2, color, width = 2) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    };
    const dot = (x, y, radius, color) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, TAU);
      ctx.fill();
    };
    const blade = (x1, y1, x2, y2, color = "#d9e0da", width = 2.4) => {
      line(x1, y1, x2, y2, "#111511", width + 2.6);
      line(x1, y1, x2, y2, color, width);
      line(x1 + 0.6, y1, x2 + 0.6, y2, "rgba(255,255,255,0.52)", 0.7);
    };

    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    if (id === "gensai") {
      ctx.save();
      ctx.globalAlpha = 0.34;
      ctx.strokeStyle = palette.accent;
      ctx.lineWidth = 2;
      ctx.shadowColor = palette.accent;
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.arc(0, -2, 25 + Math.sin(game.time * 5) * 2, -1.1, 1.65);
      ctx.arc(0, -2, 18, 1.85, 4.25);
      ctx.stroke();
      ctx.restore();
    } else if (id === "yuki") {
      ctx.save();
      ctx.globalAlpha = 0.34;
      dot(0, -26, 19, "#7c1e2c");
      ctx.globalAlpha = 0.8;
      dot(0, -26, 14, "#b43a45");
      ctx.restore();
    } else if (id === "valerian") {
      ctx.save();
      ctx.fillStyle = "rgba(50, 30, 21, 0.9)";
      ctx.strokeStyle = palette.accent;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-7, -9);
      ctx.quadraticCurveTo(-34, -27, -38, -5);
      ctx.quadraticCurveTo(-27, -4, -24, 9);
      ctx.quadraticCurveTo(-16, 4, -7, 6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(7, -9);
      ctx.quadraticCurveTo(34, -27, 38, -5);
      ctx.quadraticCurveTo(27, -4, 24, 9);
      ctx.quadraticCurveTo(16, 4, 7, 6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    } else if (id === "zhuheng") {
      ctx.save();
      ctx.globalAlpha = 0.72;
      ctx.strokeStyle = "#8da7cc";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(-22, -21, 14, 0.2, 2.3);
      ctx.arc(23, -7, 17, 2.8, 5.4);
      ctx.stroke();
      dot(-27, -31, 1.8, "#a9c3ff");
      dot(27, -22, 1.5, "#a9c3ff");
      ctx.restore();
    }

    if (id === "feideng") {
      ctx.fillStyle = palette.cloth;
      ctx.beginPath();
      ctx.moveTo(-10, -8);
      ctx.quadraticCurveTo(-27, 5, -20, 20 + step);
      ctx.lineTo(-9, 15);
      ctx.lineTo(0, 19);
      ctx.lineTo(10, 15);
      ctx.lineTo(20, 20 - step);
      ctx.quadraticCurveTo(27, 5, 10, -8);
      ctx.closePath();
      ctx.fill();
      line(-12, 5, -17, 18, "#ef4b63", 1);
      line(2, 7, 0, 19, "#ef4b63", 1);
      line(13, 5, 17, 18, "#ef4b63", 1);
    } else if (id === "seranthia") {
      ctx.fillStyle = palette.cloth;
      ctx.beginPath();
      ctx.moveTo(-9, -8);
      ctx.quadraticCurveTo(-24, 8, -18, 21 + step);
      ctx.lineTo(0, 17);
      ctx.lineTo(18, 21 - step);
      ctx.quadraticCurveTo(24, 8, 9, -8);
      ctx.closePath();
      ctx.fill();
      line(-9, 5, -15, 18, "rgba(239,229,184,0.45)", 1);
      line(9, 5, 15, 18, "rgba(239,229,184,0.45)", 1);
    } else if (id === "yuki") {
      ctx.fillStyle = "#2a1419";
      ctx.beginPath();
      ctx.moveTo(-11, -5);
      ctx.lineTo(-20, 18);
      ctx.lineTo(-5, 14);
      ctx.lineTo(0, 21);
      ctx.lineTo(6, 14);
      ctx.lineTo(20, 18);
      ctx.lineTo(11, -5);
      ctx.closePath();
      ctx.fill();
      line(-12, 5, -17, 15, palette.accent, 1);
      line(12, 5, 17, 15, palette.accent, 1);
    } else if (id === "zhuheng") {
      ctx.fillStyle = "#202338";
      ctx.beginPath();
      ctx.moveTo(-10, -6);
      ctx.lineTo(-17, 22);
      ctx.lineTo(0, 17);
      ctx.lineTo(17, 22);
      ctx.lineTo(10, -6);
      ctx.closePath();
      ctx.fill();
      line(-12, 5, -15, 18, "#b9c7d6", 1);
      line(12, 5, 15, 18, "#b9c7d6", 1);
    } else if (id === "seville") {
      ctx.fillStyle = "#284a66";
      ctx.beginPath();
      ctx.moveTo(-8, -9);
      ctx.lineTo(-19, 8);
      ctx.lineTo(-12, 19);
      ctx.lineTo(0, 12);
      ctx.lineTo(12, 19);
      ctx.lineTo(19, 8);
      ctx.lineTo(8, -9);
      ctx.closePath();
      ctx.fill();
    } else if (id === "auguste") {
      ctx.fillStyle = palette.cloth;
      ctx.beginPath();
      ctx.moveTo(-9, -7);
      ctx.lineTo(-15, 21);
      ctx.lineTo(-3, 14);
      ctx.lineTo(0, 5);
      ctx.lineTo(3, 14);
      ctx.lineTo(15, 21);
      ctx.lineTo(9, -7);
      ctx.closePath();
      ctx.fill();
    } else if (id === "gensai") {
      ctx.fillStyle = "#18324d";
      ctx.beginPath();
      ctx.moveTo(-9, -7);
      ctx.lineTo(-18, 18);
      ctx.lineTo(-4, 13);
      ctx.lineTo(0, 6);
      ctx.lineTo(7, 17);
      ctx.lineTo(15, 13);
      ctx.lineTo(9, -7);
      ctx.closePath();
      ctx.fill();
    } else if (id === "jesse") {
      ctx.fillStyle = "#38291f";
      ctx.beginPath();
      ctx.moveTo(-9, -6);
      ctx.lineTo(-17, 21);
      ctx.lineTo(-5, 15);
      ctx.lineTo(0, 7);
      ctx.lineTo(6, 16);
      ctx.lineTo(17, 21);
      ctx.lineTo(9, -6);
      ctx.closePath();
      ctx.fill();
    } else if (id === "admetos") {
      ctx.fillStyle = "#762c26";
      ctx.beginPath();
      ctx.moveTo(-11, -8);
      ctx.lineTo(-28, 8);
      ctx.lineTo(-20, 22);
      ctx.lineTo(0, 15);
      ctx.lineTo(20, 22);
      ctx.lineTo(28, 8);
      ctx.lineTo(11, -8);
      ctx.closePath();
      ctx.fill();
    } else if (id === "wujin") {
      ctx.fillStyle = "#0b0e0e";
      ctx.beginPath();
      ctx.moveTo(-10, -8);
      ctx.lineTo(-21, 18);
      ctx.lineTo(-8, 14);
      ctx.lineTo(0, 20);
      ctx.lineTo(9, 14);
      ctx.lineTo(21, 18);
      ctx.lineTo(10, -8);
      ctx.closePath();
      ctx.fill();
    }

    if (!dressLike) {
      ctx.strokeStyle = id === "seville" || id === "admetos" || id === "valerian" ? palette.metal : "#20221f";
      ctx.lineWidth = id === "admetos" ? 5 : 4;
      ctx.beginPath();
      ctx.moveTo(-5, 5);
      ctx.lineTo(-7 + step, 15);
      ctx.moveTo(5, 5);
      ctx.lineTo(7 - step, 15);
      ctx.stroke();
      line(-10 + step, 15, -5 + step, 15, "#11140f", 2);
      line(10 - step, 15, 5 - step, 15, "#11140f", 2);
    }

    ctx.fillStyle = palette.cloth;
    ctx.beginPath();
    ctx.moveTo(-11, -9);
    ctx.quadraticCurveTo(-17, 0, -12, 10);
    ctx.lineTo(0, 7);
    ctx.lineTo(12, 10);
    ctx.quadraticCurveTo(17, 0, 11, -9);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = palette.metal;
    ctx.beginPath();
    ctx.ellipse(0, -3, id === "admetos" ? 11 : 8.5, 11.5, 0, 0, TAU);
    ctx.fill();
    line(0, -12, 0, 7, palette.accent, id === "valerian" || id === "qasem" ? 2 : 1);

    ctx.strokeStyle = palette.cloth;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(-8, -7);
    ctx.lineTo(-13, 1);
    ctx.moveTo(8, -7);
    ctx.lineTo(13, 0);
    ctx.stroke();
    if (id === "wujin" || id === "yuki" || id === "zhuheng") {
      ctx.fillStyle = palette.cloth;
      ctx.beginPath();
      ctx.moveTo(-11, -8);
      ctx.lineTo(-19, 4);
      ctx.lineTo(-10, 2);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(11, -8);
      ctx.lineTo(19, 4);
      ctx.lineTo(10, 2);
      ctx.closePath();
      ctx.fill();
    }

    ctx.fillStyle = palette.skin;
    ctx.beginPath();
    ctx.arc(0, -16, 7.4, 0, TAU);
    ctx.fill();

    ctx.fillStyle = palette.hair;
    ctx.beginPath();
    ctx.arc(0, -18.3, 8.1, Math.PI, TAU);
    if (id === "seranthia") {
      ctx.lineTo(9, -4);
      ctx.lineTo(4, -12);
      ctx.lineTo(-2, -7);
      ctx.lineTo(-8, -13);
    } else if (id === "feideng") {
      ctx.lineTo(9, -8);
      ctx.lineTo(4, -14);
      ctx.lineTo(0, -10);
      ctx.lineTo(-7, -14);
    } else if (id === "yuki" || id === "zhuheng") {
      ctx.lineTo(8, 4);
      ctx.lineTo(4, -10);
      ctx.lineTo(-3, -6);
      ctx.lineTo(-9, 2);
    } else if (id === "wujin") {
      ctx.lineTo(7, 5);
      ctx.lineTo(3, -11);
      ctx.lineTo(-3, -15);
      ctx.lineTo(-7, -7);
    } else {
      ctx.lineTo(7, -12);
      ctx.lineTo(2, -16);
      ctx.lineTo(-3, -12);
      ctx.lineTo(-7, -15);
    }
    ctx.closePath();
    ctx.fill();

    if (id === "admetos" || id === "seville") {
      ctx.fillStyle = palette.metal;
      ctx.beginPath();
      ctx.arc(0, -18, 8, Math.PI, TAU);
      ctx.lineTo(8, -15);
      ctx.lineTo(-8, -15);
      ctx.closePath();
      ctx.fill();
    }

    const eyeColor = palette.eye;
    if (id === "gensai") {
      ctx.fillStyle = "#101820";
      ctx.fillRect(-7, -17.8, 14, 3.4);
      line(-5, -17, -1, -17, "rgba(142,216,235,0.45)", 0.7);
    } else if (id === "valerian") {
      ctx.save();
      ctx.shadowColor = "#ffc34f";
      ctx.shadowBlur = 8;
      dot(-2.7, -16.8, 1.3, eyeColor);
      dot(2.7, -16.8, 1.3, eyeColor);
      ctx.restore();
    } else if (id === "feideng") {
      dot(-2.8, -16.6, 1.2, eyeColor);
      dot(2.8, -16.6, 1.2, eyeColor);
      line(-5, -13.2, 3, -12.5, "#7b1722", 0.8);
    } else if (id !== "auguste" && id !== "jesse") {
      dot(-2.6, -16.7, 0.9, eyeColor);
      dot(2.6, -16.7, 0.9, eyeColor);
    }

    if (id === "wujin") {
      ctx.fillStyle = "#b99d54";
      ctx.beginPath();
      ctx.moveTo(-7, -25);
      ctx.lineTo(-5, -31);
      ctx.lineTo(-2, -26);
      ctx.lineTo(0, -33);
      ctx.lineTo(2, -26);
      ctx.lineTo(5, -31);
      ctx.lineTo(7, -25);
      ctx.closePath();
      ctx.fill();
      line(14, 9, 17, -49, "#b7c3be", 2.5);
      line(15, 8, 12, 13, "#6c563a", 3);
      ctx.save();
      ctx.strokeStyle = palette.accent;
      ctx.lineWidth = 0.9;
      ctx.shadowColor = palette.accent;
      ctx.shadowBlur = 7;
      ctx.beginPath();
      ctx.moveTo(17, -46);
      ctx.lineTo(13, -38);
      ctx.lineTo(18, -33);
      ctx.lineTo(14, -24);
      ctx.lineTo(19, -17);
      ctx.stroke();
      ctx.restore();
    } else if (id === "feideng") {
      dot(-11, -17, 4.6, "#e9dfd4");
      dot(-12, -18, 1, "#8f1d2d");
      dot(-9.5, -18, 1, "#8f1d2d");
      line(-14, -13, -11, -10, "#8f1d2d", 0.8);
      blade(12, 8, 15, -30, "#d9d4c8", 2);
      line(11, 7, 14, 10, "#b99d54", 3);
      ctx.fillStyle = "#e8dfcf";
      ctx.fillRect(-18, -5, 5, 8);
      ctx.fillStyle = "#9d2635";
      ctx.fillRect(-17, -4, 3, 5);
      line(-13, 1, -9, 5, "#b99d54", 0.8);
    } else if (id === "seville") {
      ctx.fillStyle = palette.metal;
      dot(-9, -8, 5.5, palette.metal);
      dot(9, -8, 5.5, palette.metal);
      dot(-12, 2, 8.5, "#7f8989");
      dot(-12, 2, 6.3, "#405260");
      line(-16, 2, -8, 2, palette.accent, 1.1);
      line(-12, -2, -12, 6, palette.accent, 1.1);
      blade(13, 8, 16, -50, "#dbe4e5", 1.8);
      ctx.strokeStyle = palette.accent;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(14, 6, 4.5, 0, TAU);
      ctx.stroke();
    } else if (id === "auguste") {
      ctx.strokeStyle = "#c7a85e";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(3.2, -17, 3, 0, TAU);
      ctx.stroke();
      line(3.2, -14.2, 3.2, -12.4, "#c7a85e", 0.7);
      line(14, 10, 18, -38, "#705f42", 3);
      ctx.strokeStyle = "#b99d54";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(18, -42, 5.5, 0.3, 5.2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(18, -42, 2.5, 0, TAU);
      ctx.stroke();
      ctx.fillStyle = "#7e6840";
      ctx.save();
      ctx.translate(-20, -15);
      ctx.rotate(-0.24);
      ctx.fillRect(-4, -3, 8, 6);
      ctx.restore();
      ctx.save();
      ctx.translate(20, -5);
      ctx.rotate(0.28);
      ctx.fillRect(-4, -3, 8, 6);
      ctx.restore();
    } else if (id === "seranthia") {
      ctx.strokeStyle = "#d6c68d";
      ctx.lineWidth = 1.2;
      line(-5, -24, -10, -31, "#d6c68d", 1.2);
      line(-8, -28, -13, -27, "#d6c68d", 1);
      line(5, -24, 10, -31, "#d6c68d", 1.2);
      line(8, -28, 13, -27, "#d6c68d", 1);
      line(0, -25, 0, -32, "#d6c68d", 1.2);
      ctx.strokeStyle = "#9d7b45";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(18, -18, 21, -1.25, 1.25);
      ctx.stroke();
      line(18, -38, 18, 2, "rgba(232,214,142,0.7)", 0.7);
      blade(12, -22, 26, -29, "#cfe5ac", 1.3);
    } else if (id === "gensai") {
      ctx.fillStyle = "#d8d9d2";
      ctx.beginPath();
      ctx.moveTo(-8, -22);
      ctx.lineTo(-6, -30);
      ctx.lineTo(-1, -25);
      ctx.lineTo(4, -32);
      ctx.lineTo(7, -24);
      ctx.closePath();
      ctx.fill();
      blade(14, 9, -7, -48, "#cfdbd9", 2.2);
      line(13, 8, 17, 12, "#23343b", 3);
      ctx.save();
      ctx.globalAlpha = 0.6;
      ctx.strokeStyle = palette.accent;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(0, -1, 30, -0.7, 0.7);
      ctx.stroke();
      ctx.restore();
    } else if (id === "yuki") {
      ctx.fillStyle = "#f0e7dc";
      ctx.beginPath();
      ctx.ellipse(-13, -14, 5.2, 4.3, -0.2, 0, TAU);
      ctx.fill();
      ctx.fillStyle = "#a92d3d";
      ctx.beginPath();
      ctx.moveTo(-16, -16);
      ctx.lineTo(-19, -23);
      ctx.lineTo(-13, -19);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-10, -16);
      ctx.lineTo(-8, -23);
      ctx.lineTo(-13, -19);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#d9c8a8";
      ctx.fillRect(8, -6, 5, 11);
      ctx.fillStyle = "#9e2432";
      ctx.fillRect(9, -3, 3, 4);
      line(15, 9, 14, -43, "#624d3c", 2.2);
      ctx.strokeStyle = "#c9c2b7";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(14, -40);
      ctx.quadraticCurveTo(23, -43, 20, -34);
      ctx.stroke();
      dot(-24, -12, 2, "#e8ae76");
      dot(23, -5, 1.5, "#e8ae76");
    } else if (id === "qasem") {
      ctx.fillStyle = palette.metal;
      ctx.beginPath();
      ctx.moveTo(-7, -22);
      ctx.lineTo(-9, -31);
      ctx.lineTo(-2, -25);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(7, -22);
      ctx.lineTo(9, -31);
      ctx.lineTo(2, -25);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = palette.accent;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(-6, -18);
      ctx.lineTo(-2, -15);
      ctx.lineTo(0, -18);
      ctx.lineTo(2, -15);
      ctx.lineTo(6, -18);
      ctx.stroke();
      ctx.strokeStyle = "#d7b55c";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(-11, 6);
      ctx.quadraticCurveTo(-24, -3, -20, -23);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(11, 6);
      ctx.quadraticCurveTo(24, -3, 20, -23);
      ctx.stroke();
      ctx.strokeStyle = "#f0d98e";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(-19, -1, 12, 0.3, 2.4);
      ctx.arc(19, 4, 10, 3.4, 5.6);
      ctx.stroke();
    } else if (id === "admetos") {
      ctx.fillStyle = palette.metal;
      ctx.beginPath();
      ctx.arc(0, -19, 8.3, Math.PI, TAU);
      ctx.lineTo(6, -14);
      ctx.lineTo(-6, -14);
      ctx.closePath();
      ctx.fill();
      line(0, -27, 0, -20, "#b54b3d", 4);
      ctx.strokeStyle = "#66473a";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(-13, 0, 10, 0, TAU);
      ctx.stroke();
      ctx.fillStyle = "#805f46";
      ctx.beginPath();
      ctx.arc(-13, 0, 8.5, 0, TAU);
      ctx.fill();
      dot(-13, 0, 3, "#b9905d");
      line(14, 11, 18, -52, "#806c59", 2.4);
      ctx.fillStyle = "#cdd3ca";
      ctx.beginPath();
      ctx.moveTo(18, -54);
      ctx.lineTo(15, -44);
      ctx.lineTo(21, -44);
      ctx.closePath();
      ctx.fill();
    } else if (id === "valerian") {
      ctx.fillStyle = "#1b1713";
      ctx.beginPath();
      ctx.moveTo(-7, -21);
      ctx.lineTo(-13, -34);
      ctx.lineTo(-2, -25);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(7, -21);
      ctx.lineTo(13, -34);
      ctx.lineTo(2, -25);
      ctx.closePath();
      ctx.fill();
      line(-7, -9, -13, -30, palette.accent, 1.1);
      line(7, -9, 13, -30, palette.accent, 1.1);
      ctx.strokeStyle = "#ba8d3d";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(12, 9);
      ctx.lineTo(20, -46);
      ctx.stroke();
      ctx.fillStyle = "#d9b451";
      ctx.beginPath();
      ctx.moveTo(20, -54);
      ctx.lineTo(16, -44);
      ctx.lineTo(23, -44);
      ctx.closePath();
      ctx.fill();
    } else if (id === "jesse") {
      ctx.fillStyle = "#31251e";
      ctx.beginPath();
      ctx.ellipse(0, -24, 14, 4.7, 0, 0, TAU);
      ctx.fill();
      ctx.fillRect(-7, -31, 14, 7);
      ctx.fillStyle = "#9d3f35";
      line(-7, -11, 7, -9, "#9d3f35", 3);
      ctx.fillStyle = "#9a8c7d";
      ctx.fillRect(9, 2, 8, 5);
      line(16, 3, 22, -1, "#2b2925", 2.2);
      line(16, 6, 19, 9, "#6b4d36", 3);
      blade(-13, 8, -19, -15, "#c8c1b3", 1.5);
    } else if (id === "zhuheng") {
      ctx.fillStyle = "#b9c7d6";
      ctx.beginPath();
      ctx.moveTo(-9, -24);
      ctx.lineTo(-7, -34);
      ctx.lineTo(-3, -27);
      ctx.lineTo(0, -37);
      ctx.lineTo(3, -27);
      ctx.lineTo(7, -34);
      ctx.lineTo(9, -24);
      ctx.closePath();
      ctx.fill();
      line(-10, -25, 10, -25, "#d8e1e8", 1.2);
      line(-8, -28, -12, -23, "#d8e1e8", 0.8);
      line(8, -28, 12, -23, "#d8e1e8", 0.8);
      ctx.fillStyle = "#7e8ea8";
      ctx.beginPath();
      ctx.arc(-13, -2, 5.2, 0, TAU);
      ctx.fill();
      ctx.strokeStyle = "#b5c9e4";
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.arc(-13, -2, 7.5, 0.2, 5.4);
      ctx.stroke();
      dot(-20, -8, 1.5, "#93b7ff");
      dot(-23, 3, 1.2, "#93b7ff");
      blade(12, 9, 15, -27, "#dce4ea", 1.5);
    }
    ctx.restore();

    if (p.invulnerable > 0) {
      ctx.strokeStyle = `rgba(196, 224, 220, ${0.18 + Math.sin(game.time * 22) * 0.1})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 24, 0, TAU);
      ctx.stroke();
    }
  }

  function characterVisualSeed(id) {
    return [...id].reduce((total, letter) => total + letter.charCodeAt(0), 0) * 0.17;
  }

  function playerHandMotion(p, character) {
    const attacking = Boolean(p.attackAnimKind && p.attackAnimTime > 0 && p.attackAnimDuration > 0);
    const progress = attacking ? clamp(1 - p.attackAnimTime / p.attackAnimDuration, 0, 1) : 0;
    const strike = attacking ? Math.sin(progress * Math.PI) : 0;
    const seed = characterVisualSeed(character.id);
    const idle = Math.sin(game.time * 2.45 + seed) * 0.045;
    const walk = p.moving ? Math.sin(p.walkTime + seed) * 0.055 : 0;
    const side = p.attackAnimSide || 1;
    const attackAngle = Number.isFinite(p.attackAnimAngle) ? p.attackAnimAngle : -Math.PI / 2;
    let sweep = 0;
    let reachBonus = 0;

    if (attacking) {
      if (p.attackAnimKind === "sweep" || p.attackAnimKind === "cleave") {
        sweep = side * (0.34 - progress * 0.68);
        reachBonus = 4;
      } else if (p.attackAnimKind === "thrust" || p.attackAnimKind === "recoil") {
        sweep = side * strike * 0.08;
        reachBonus = 8;
      } else if (p.attackAnimKind === "iai") {
        sweep = side * (0.2 - progress * 0.4);
        reachBonus = 6;
      } else if (p.attackAnimKind === "fan" || p.attackAnimKind === "twin") {
        sweep = side * Math.sin(progress * TAU) * 0.44;
        reachBonus = 4;
      } else if (p.attackAnimKind === "cast" || p.attackAnimKind === "channel" || p.attackAnimKind === "draw") {
        sweep = Math.sin(progress * Math.PI) * 0.12;
        reachBonus = 2;
      } else {
        sweep = side * (0.2 - progress * 0.4);
        reachBonus = 4;
      }
    }

    const shoulder = { x: 6.5, y: -27.5 };
    const restAngle = 0.78 + idle + walk;
    const aimAngle = attacking ? attackAngle : restAngle;
    const reach = attacking ? 8.5 + strike * (8 + reachBonus) : 8.4;
    const hand = {
      x: shoulder.x + Math.cos(aimAngle) * reach,
      y: shoulder.y + Math.sin(aimAngle) * reach * 0.72
    };
    const elbow = {
      x: lerp(shoulder.x, hand.x, 0.48) + Math.cos(aimAngle + 1.15) * 1.4,
      y: lerp(shoulder.y, hand.y, 0.48) + Math.sin(aimAngle + 1.15) * 1.4
    };
    const weaponAngle = attacking
      ? attackAngle + Math.PI / 2 + sweep
      : -0.24 + idle * 0.75 + walk * 0.55;

    return {
      attacking,
      progress,
      strike,
      shoulder,
      elbow,
      hand,
      aimAngle,
      weaponAngle,
      bodyX: 0,
      bodyY: 0,
      bodyRotation: 0
    };
  }

  function drawDetailedPlayerCharacter(p, character) {
    const palette = character.portrait;
    const id = character.id;
    const seed = characterVisualSeed(id);
    const handMotion = playerHandMotion(p, character);
    const step = p.moving ? Math.sin(p.walkTime + seed) * 1.9 : 0;
    const idleWave = Math.sin(game.time * 2.2 + seed);
    const dressLike = id === "feideng" || id === "seranthia" || id === "yuki" || id === "zhuheng";
    const heavy = id === "admetos" || id === "qasem" || id === "valerian";
    const renderScale = heavy ? 1.16 : dressLike ? 1.12 : 1.14;
    const ink = "#090c0a";

    const path = (points, fill, stroke = null, width = 1) => {
      ctx.beginPath();
      points.forEach(([x, y], index) => {
        if (index === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
      if (stroke) {
        ctx.strokeStyle = stroke;
        ctx.lineWidth = width;
        ctx.stroke();
      }
    };
    const line = (x1, y1, x2, y2, color, width = 1) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    };
    const dot = (x, y, radius, color) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, TAU);
      ctx.fill();
    };
    const ellipse = (x, y, rx, ry, rotation, fill) => {
      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.ellipse(x, y, rx, ry, rotation, 0, TAU);
      ctx.fill();
    };

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.scale(renderScale, renderScale);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    const contact = ctx.createRadialGradient(0, 3, 1, 0, 3, 25);
    contact.addColorStop(0, "rgba(0, 0, 0, 0.62)");
    contact.addColorStop(0.48, "rgba(0, 0, 0, 0.28)");
    contact.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = contact;
    ctx.beginPath();
    ctx.ellipse(0, 3, 24, 8, 0, 0, TAU);
    ctx.fill();

    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.globalAlpha = 0.1 + Math.sin(game.time * 3 + seed) * 0.016;
    ctx.fillStyle = palette.accent;
    ctx.beginPath();
    ctx.ellipse(0, -2, 20, 11, 0, 0, TAU);
    ctx.fill();
    ctx.restore();

    const cloakSway = p.moving ? Math.sin(p.walkTime + seed) * 1.5 : idleWave * 0.55;
    if (dressLike) {
      path([
        [-8, -25],
        [-18 - cloakSway, -1 + Math.abs(step) * 0.35],
        [-5, 2],
        [0, -1],
        [5, 2],
        [18 + cloakSway, -1 + Math.abs(step) * 0.35],
        [8, -25]
      ], palette.cloth, ink, 1.1);
      line(-12, -13, -16 - cloakSway, -1, palette.accent, 0.7);
      line(12, -13, 16 + cloakSway, -1, palette.accent, 0.7);
    } else {
      path([
        [-9, -27],
        [-14 + cloakSway, -8],
        [-7, -11],
        [-3, -2],
        [0, -5],
        [3, -2],
        [7, -11],
        [14 - cloakSway, -8],
        [9, -27]
      ], id === "auguste" ? "#152a20" : palette.cloth, ink, 1);
    }

    ctx.strokeStyle = ink;
    ctx.lineWidth = heavy ? 3.8 : 3.1;
    ctx.beginPath();
    ctx.moveTo(-4.5, -9);
    ctx.lineTo(-5.4 + step, -2);
    ctx.moveTo(4.5, -9);
    ctx.lineTo(5.4 - step, -2);
    ctx.stroke();
    ctx.strokeStyle = palette.metal;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-7 + step, 0);
    ctx.lineTo(-3 + step, 0);
    ctx.moveTo(3 - step, 0);
    ctx.lineTo(7 - step, 0);
    ctx.stroke();
    ctx.fillStyle = "#111511";
    roundRectPath(ctx, -7 + step, -2.2, 5, 3.4, 1.2);
    ctx.fill();
    roundRectPath(ctx, 2 - step, -2.2, 5, 3.4, 1.2);
    ctx.fill();

    const rearSwing = p.moving ? Math.sin(p.walkTime + seed + Math.PI) * 1.2 : idleWave * 0.55;
    line(-7.5, -27, -9.2 + rearSwing, -20.5, palette.cloth, 3.2);
    line(-9.2 + rearSwing, -20.5, -8.3 + rearSwing, -16.2, palette.skin, 1.8);
    dot(-8.3 + rearSwing, -16.1, 1.35, palette.skin);

    const bodyGradient = ctx.createLinearGradient(-10, -33, 11, -10);
    bodyGradient.addColorStop(0, palette.cloth);
    bodyGradient.addColorStop(0.54, id === "jesse" ? "#49382c" : palette.cloth);
    bodyGradient.addColorStop(1, "#111612");
    path([
      [-8.5, -31],
      [-11.5, -20],
      [-9, -10.5],
      [0, -8.3],
      [9, -10.5],
      [11.5, -20],
      [8.5, -31]
    ], bodyGradient, ink, 1.2);

    path([
      [-7.4, -29],
      [-4.4, -25.4],
      [0, -23.7],
      [4.5, -25.3],
      [7.4, -29],
      [4.7, -31.4],
      [0, -29.5],
      [-4.6, -31.4]
    ], palette.metal, "rgba(235, 226, 198, 0.24)", 0.7);
    line(0, -28, 0, -11, "rgba(238, 225, 192, 0.2)", 0.65);
    line(-8.3, -20.5, 8.3, -20.5, id === "jesse" ? "#9a4e36" : palette.metal, heavy ? 2 : 1.4);
    line(-7.6, -13.3, 7.8, -13.3, "rgba(8, 10, 9, 0.72)", 1.5);
    dot(0, -13.3, 1.55, palette.accent);

    if (dressLike) {
      line(-7, -25, -10, -11, palette.accent, 0.75);
      line(7, -25, 10, -11, palette.accent, 0.75);
      line(-3, -26, -5, -10, "rgba(242,232,206,0.16)", 0.55);
    }
    if (heavy) {
      path([[-11, -29], [-13, -25], [-10.6, -21], [-7.8, -24]], palette.metal, ink, 0.8);
      path([[11, -29], [13, -25], [10.6, -21], [7.8, -24]], palette.metal, ink, 0.8);
    }

    if (id === "wujin") {
      line(-7, -26, 7, -14, "#c5b276", 1);
      path([[-4, -15], [0, -12], [4, -15], [0, -10]], "#8e2731", ink, 0.6);
    } else if (id === "feideng") {
      line(-7, -24, 6, -12, "#d7b66e", 0.8);
      dot(7.8, -17, 2.2, "#d7b66e");
      dot(7.8, -17, 1.1, "#a72d3d");
    } else if (id === "seville") {
      path([[-6, -28], [0, -22], [6, -28], [3.2, -30], [0, -26], [-3.2, -30]], "#d0d8d6", ink, 0.55);
      dot(0, -25.8, 1.2, palette.accent);
    } else if (id === "auguste") {
      line(-6, -27, 6, -14, "#bda367", 0.9);
      for (let index = 0; index < 3; index += 1) {
        ctx.strokeStyle = "rgba(204, 182, 112, 0.48)";
        ctx.lineWidth = 0.55;
        ctx.beginPath();
        ctx.arc(0, -20, 6 + index * 1.6, 0.2, Math.PI * 1.55);
        ctx.stroke();
      }
    } else if (id === "seranthia") {
      line(-7, -28, -2, -12, "#dbc77d", 1);
      line(7, -28, 2, -12, "#dbc77d", 1);
      path([[-2, -13], [0, -10], [2, -13], [0, -16]], palette.accent, ink, 0.5);
    } else if (id === "gensai") {
      line(-8, -26, 8, -14, "#7699a0", 0.9);
      path([[-7, -27], [-9, -21], [-5, -23]], "#d7dfdc", ink, 0.5);
    } else if (id === "yuki") {
      line(-7, -25, 7, -14, "#e4d6bd", 0.8);
      line(0, -23, 0, -10, "#a82c3b", 1.4);
      line(-5, -18, 5, -18, "#a82c3b", 1);
    } else if (id === "qasem") {
      line(-8, -26, 8, -14, "#d5ae4d", 1.3);
      dot(0, -20, 2.2, "#b98e38");
      dot(0, -20, 1.1, "#f1d681");
    } else if (id === "admetos") {
      path([[-8, -27], [0, -23], [8, -27], [7, -13], [0, -10], [-7, -13]], "#7c382e", ink, 0.8);
      line(-8, -19, 8, -19, "#c39b68", 1.3);
      dot(0, -18.8, 2.2, "#d8bc8e");
    } else if (id === "valerian") {
      for (let index = -2; index <= 2; index += 1) {
        path([[index * 2.7 - 1.4, -26], [index * 2.7, -22], [index * 2.7 + 1.5, -26]], index % 2 ? "#d2a444" : "#8a6930", ink, 0.35);
      }
      line(-8, -17, 8, -25, "#dcad49", 0.9);
    } else if (id === "jesse") {
      path([[-9, -29], [0, -24], [9, -29], [8, -12], [0, -8], [-8, -12]], "#513b2c", ink, 0.75);
      for (let index = -2; index <= 2; index += 1) dot(index * 2.6, -17 + Math.abs(index) * 0.5, 0.75, "#d3aa64");
    } else if (id === "zhuheng") {
      line(-7, -28, 7, -14, "#b9cbe0", 0.9);
      line(0, -24, 0, -11, "#7f76a9", 0.9);
      dot(-5, -17, 1.1, "#b8d6ff");
      dot(5, -20, 0.9, "#b8d6ff");
    }

    line(handMotion.shoulder.x, handMotion.shoulder.y, handMotion.elbow.x, handMotion.elbow.y, palette.cloth, 3.2);
    line(handMotion.elbow.x, handMotion.elbow.y, handMotion.hand.x, handMotion.hand.y, palette.skin, 1.9);
    dot(handMotion.hand.x, handMotion.hand.y, 1.45, palette.skin);
    drawDetailedWeapon(id, palette, handMotion, p);

    ctx.fillStyle = palette.skin;
    ctx.beginPath();
    ctx.ellipse(0, -39.4, 7.35, 8.25, 0, 0, TAU);
    ctx.fill();
    ctx.fillStyle = "rgba(90, 54, 42, 0.2)";
    ctx.beginPath();
    ctx.ellipse(0, -35.7, 4.2, 2.6, 0, 0, TAU);
    ctx.fill();
    line(-1.8, -35.2, 1.8, -35.2, "rgba(74, 30, 29, 0.7)", 0.55);

    if (id === "seranthia") {
      path([[-7, -41], [-10.8, -47], [-8.2, -38.8]], palette.skin, ink, 0.55);
      path([[7, -41], [10.8, -47], [8.2, -38.8]], palette.skin, ink, 0.55);
    } else {
      dot(-7.2, -39.2, 1.2, palette.skin);
      dot(7.2, -39.2, 1.2, palette.skin);
    }

    drawDetailedHair(id, palette, seed);
    drawDetailedAccessory(id, palette, handMotion);

    if (p.invulnerable > 0) {
      ctx.strokeStyle = `rgba(196, 224, 220, ${0.18 + Math.sin(game.time * 22) * 0.1})`;
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.arc(0, -20, 22, 0, TAU);
      ctx.stroke();
    }

    ctx.restore();
  }

  function drawDetailedHair(id, palette, seed) {
    const ink = "#090c0a";
    const hair = palette.hair;
    const wave = Math.sin(game.time * 1.6 + seed) * 0.35;
    const path = (points, fill, stroke = null, width = 0.6) => {
      ctx.beginPath();
      points.forEach(([x, y], index) => {
        if (index === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
      if (stroke) {
        ctx.strokeStyle = stroke;
        ctx.lineWidth = width;
        ctx.stroke();
      }
    };

    if (id === "feideng" || id === "yuki" || id === "zhuheng") {
      path([[-7.5, -43], [-9 + wave, -24], [-4.5, -31], [-1, -23], [3.5, -29], [9 - wave, -23], [7.5, -43]], hair, ink, 0.7);
    } else if (id === "seranthia") {
      path([[-7, -44], [-12 + wave, -22], [-5, -30], [-1, -19], [3, -29], [12 - wave, -22], [7, -44]], hair, ink, 0.65);
      ctx.globalAlpha = 0.55;
      ctx.strokeStyle = "#f4df91";
      ctx.lineWidth = 0.55;
      ctx.beginPath();
      ctx.moveTo(-5, -44);
      ctx.quadraticCurveTo(-8 + wave, -34, -6, -27);
      ctx.moveTo(4, -44);
      ctx.quadraticCurveTo(7 - wave, -34, 5, -28);
      ctx.stroke();
      ctx.globalAlpha = 1;
    } else if (id === "gensai") {
      path([[-7.5, -45], [-9, -35], [-5, -39], [-3, -32], [1, -40], [5, -33], [9, -38], [7, -45]], hair, ink, 0.7);
    } else if (id === "jesse") {
      path([[-7, -43], [-8, -37], [-4, -40], [0, -37], [4, -40], [8, -37], [7, -43]], hair, ink, 0.55);
    } else {
      path([[-7.5, -43], [-8.2, -38], [-4.5, -42], [-1.5, -38], [2.2, -42], [5.5, -38], [8, -42], [7.5, -43]], hair, ink, 0.65);
    }

    ctx.strokeStyle = "rgba(255,255,255,0.12)";
    ctx.lineWidth = 0.55;
    ctx.beginPath();
    ctx.arc(-1.2, -43.5, 5.6, Math.PI * 1.04, Math.PI * 1.72);
    ctx.stroke();
  }

  function drawDetailedAccessory(id, palette, handMotion) {
    const path = (points, fill, stroke = null, width = 0.65) => {
      ctx.beginPath();
      points.forEach(([x, y], index) => {
        if (index === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
      if (stroke) {
        ctx.strokeStyle = stroke;
        ctx.lineWidth = width;
        ctx.stroke();
      }
    };
    const line = (x1, y1, x2, y2, color, width = 1) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    };
    const dot = (x, y, radius, color) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, TAU);
      ctx.fill();
    };

    if (id === "wujin") {
      path([[-4, -46], [-2.5, -51], [0, -47], [2.4, -52], [4.5, -46]], "#bca25c", "#0a0c0b", 0.5);
      ctx.strokeStyle = palette.accent;
      ctx.globalAlpha = 0.55;
      ctx.lineWidth = 0.55;
      ctx.beginPath();
      ctx.arc(1.5, -41, 9.5, -1.8, 0.3);
      ctx.stroke();
      ctx.globalAlpha = 1;
    } else if (id === "feideng") {
      dot(-7.7, -44.2, 2.3, "#b62c40");
      dot(-8.6, -45, 1.25, "#e4cb8c");
      path([[6, -43], [9.4, -47], [8.1, -41.5]], "#efe4cf", "#7b2230", 0.45);
      ctx.strokeStyle = "#d7bc7d";
      ctx.lineWidth = 0.5;
      ctx.beginPath();
      ctx.arc(11.5, -16.5, 3.8, 0.2, 5.5);
      ctx.stroke();
    } else if (id === "seville") {
      path([[-7.8, -46], [0, -49.2], [7.8, -46], [6.4, -42.4], [-6.4, -42.4]], palette.metal, "#0a0c0b", 0.55);
      path([[-1.4, -49.4], [1.7, -55], [2.8, -48.5]], palette.accent, "#0a0c0b", 0.45);
      line(-7, -44, -4.5, -44, palette.accent, 0.55);
    } else if (id === "auguste") {
      ctx.strokeStyle = "#c8ab66";
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      ctx.arc(3.2, -40, 2.5, 0, TAU);
      ctx.stroke();
      line(3.2, -37.5, 3.2, -35.5, "#c8ab66", 0.55);
      path([[-8, -42], [-5.5, -46], [-3, -41]], "#1b3829", "#aa925f", 0.45);
      path([[8, -42], [5.5, -46], [3, -41]], "#1b3829", "#aa925f", 0.45);
      ctx.globalAlpha = 0.48;
      ctx.strokeStyle = palette.accent;
      ctx.lineWidth = 0.55;
      ctx.beginPath();
      ctx.moveTo(10, -29);
      ctx.bezierCurveTo(16, -25, 10, -20, 16, -16);
      ctx.stroke();
      ctx.globalAlpha = 1;
    } else if (id === "seranthia") {
      path([[-6, -47], [0, -50.5], [6, -47], [3.5, -44.6], [0, -46], [-3.5, -44.6]], "#ddc87f", "#5e562e", 0.5);
      dot(0, -47.2, 1.45, "#e9df9b");
      path([[-4.5, -51], [-2, -54], [-1, -49]], "#e9dc95", null);
      path([[4.5, -51], [2, -54], [1, -49]], "#e9dc95", null);
    } else if (id === "gensai") {
      ctx.fillStyle = "rgba(10, 16, 18, 0.95)";
      ctx.fillRect(-7.2, -41.7, 14.4, 2.4);
      line(-5.6, -40.5, -1.2, -40.5, "rgba(121,207,225,0.46)", 0.55);
      line(5, -43, 8.2, -51, "#d9ded9", 0.75);
    } else if (id === "yuki") {
      path([[-5.4, -46], [-8.6, -51], [-2.8, -47], [0, -52], [2.8, -47], [8.6, -51], [5.4, -46]], "#eee4d4", "#8e2535", 0.55);
      line(-7, -42.5, -12, -34, "#b52d3f", 0.8);
      line(7, -42.5, 12, -34, "#b52d3f", 0.8);
      ctx.globalAlpha = 0.32;
      ctx.strokeStyle = "#e7d9c5";
      ctx.lineWidth = 0.65;
      ctx.beginPath();
      ctx.arc(0, -38, 13, 0.25, Math.PI * 1.65);
      ctx.stroke();
      ctx.globalAlpha = 1;
    } else if (id === "qasem") {
      path([[-7.5, -45], [-9.2, -52], [-3.2, -47.5], [0, -49], [3.2, -47.5], [9.2, -52], [7.5, -45]], "#d1a843", "#342818", 0.55);
      line(-8, -42, -3.5, -44.2, palette.accent, 0.75);
      line(8, -42, 3.5, -44.2, palette.accent, 0.75);
      ctx.strokeStyle = "rgba(240,206,113,0.58)";
      ctx.lineWidth = 0.55;
      ctx.beginPath();
      ctx.arc(-10, -24, 6, 0.4, 2.6);
      ctx.stroke();
    } else if (id === "admetos") {
      path([[-7, -46], [0, -49.5], [7, -46], [5.5, -42.4], [-5.5, -42.4]], palette.metal, "#080a09", 0.65);
      path([[-1.1, -48.5], [0, -55], [1.2, -48.5]], "#8b342c", "#2a1714", 0.45);
      line(-5.5, -42.5, 5.5, -42.5, "#c3a47a", 0.7);
      ctx.fillStyle = "#3b231d";
      ctx.fillRect(-6.5, -41.8, 13, 2.2);
      dot(-13.5, -20, 7.2, "#755947");
      dot(-13.5, -20, 5.2, "#9d7d5f");
      dot(-13.5, -20, 2.2, "#d4b17c");
    } else if (id === "valerian") {
      path([[-6, -44], [-10.5, -54], [-3.7, -47]], "#33271d", "#11100d", 0.55);
      path([[6, -44], [10.5, -54], [3.7, -47]], "#33271d", "#11100d", 0.55);
      ctx.save();
      ctx.shadowColor = "#efb845";
      ctx.shadowBlur = 5;
      dot(-2.5, -39.2, 1.1, "#ffd56b");
      dot(2.5, -39.2, 1.1, "#ffd56b");
      ctx.restore();
      ctx.strokeStyle = "#b78a36";
      ctx.lineWidth = 0.75;
      ctx.beginPath();
      ctx.moveTo(8, -12);
      ctx.quadraticCurveTo(15, -6, 12, 1);
      ctx.quadraticCurveTo(10, 5, 7, 2);
      ctx.stroke();
    } else if (id === "jesse") {
      ctx.fillStyle = "#34271f";
      ctx.beginPath();
      ctx.ellipse(0, -47, 11, 3.3, -0.04, 0, TAU);
      ctx.fill();
      roundRectPath(ctx, -6.2, -54, 12.4, 7.4, 2);
      ctx.fill();
      line(-7, -47.5, 7, -47.5, "#b88450", 1);
      ctx.fillStyle = "#a74637";
      ctx.fillRect(-6.2, -48.8, 12.4, 1.4);
      for (let index = -2; index <= 2; index += 1) dot(index * 2.3, -15.5, 0.65, "#d5ad6c");
    } else if (id === "zhuheng") {
      path([[-7, -46], [-4.5, -52], [-1.5, -47], [0, -54], [1.5, -47], [4.5, -52], [7, -46]], "#b9c8d7", "#273241", 0.55);
      line(-7, -45.5, 7, -45.5, "#d5e2eb", 0.6);
      ctx.strokeStyle = "rgba(151,177,255,0.55)";
      ctx.lineWidth = 0.55;
      ctx.beginPath();
      ctx.arc(-12, -22, 5.5, 0.3, 2.8);
      ctx.arc(12, -17, 4, 3.4, 5.8);
      ctx.stroke();
    }

    if (handMotion.strike > 0) {
      ctx.globalAlpha = 0.24 + handMotion.strike * 0.2;
      ctx.strokeStyle = palette.accent;
      ctx.lineWidth = 0.65;
      ctx.beginPath();
      ctx.arc(handMotion.shoulder.x, handMotion.shoulder.y, 17 + handMotion.strike * 5, handMotion.aimAngle - 0.75, handMotion.aimAngle + 0.48);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
  }

  function drawDetailedWeapon(id, palette, handMotion, p) {
    const ink = "#080a09";
    const steel = palette.metal || "#d8dfd8";
    const accent = palette.accent;
    const line = (x1, y1, x2, y2, color, width = 1) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    };
    const dot = (x, y, radius, color) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, TAU);
      ctx.fill();
    };
    const path = (points, fill, stroke = null, width = 0.6) => {
      ctx.beginPath();
      points.forEach(([x, y], index) => {
        if (index === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
      if (stroke) {
        ctx.strokeStyle = stroke;
        ctx.lineWidth = width;
        ctx.stroke();
      }
    };
    const blade = (length, width, color = steel, curve = 0, glow = accent) => {
      ctx.save();
      ctx.shadowColor = handMotion.attacking ? glow : "transparent";
      ctx.shadowBlur = handMotion.attacking ? 5 : 0;
      path([
        [-width / 2, -2],
        [-width / 2, -length + 4],
        [curve, -length],
        [width / 2, -length + 4],
        [width / 2, -2]
      ], color, ink, 0.65);
      ctx.strokeStyle = "rgba(255,255,255,0.55)";
      ctx.lineWidth = 0.45;
      ctx.beginPath();
      ctx.moveTo(0, -4);
      ctx.lineTo(curve * 0.72, -length + 3);
      ctx.stroke();
      ctx.restore();
    };
    const hilt = (length = 7, color = "#8d6b3d") => {
      line(0, 0, 0, length, color, 1.7);
      line(-2.5, -0.5, 2.5, -0.5, accent, 0.9);
    };

    if (handMotion.attacking && (handMotion.progress < 0.75 || id === "gensai")) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.globalAlpha = Math.sin(handMotion.progress * Math.PI) * 0.17;
      ctx.strokeStyle = accent;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(handMotion.shoulder.x, handMotion.shoulder.y, 24, handMotion.aimAngle - 0.75, handMotion.aimAngle + 0.72);
      ctx.stroke();
      ctx.globalAlpha *= 0.55;
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.arc(handMotion.shoulder.x, handMotion.shoulder.y, 23, handMotion.aimAngle - 0.65, handMotion.aimAngle + 0.6);
      ctx.stroke();
      ctx.restore();
    }

    ctx.save();
    ctx.translate(handMotion.hand.x, handMotion.hand.y);
    ctx.rotate(handMotion.weaponAngle);

    if (id === "wujin") {
      hilt(10, "#715637");
      blade(40, 2.3, "#dce4de", -1.8, "#eef9f6");
      line(-1, -8, 1, -8, "#c8aa60", 0.75);
    } else if (id === "feideng") {
      for (let index = -2; index <= 2; index += 1) {
        ctx.save();
        ctx.rotate(index * 0.17);
        ctx.fillStyle = index % 2 ? "#d8c69a" : "#e6d9c2";
        ctx.fillRect(-2.2, -14 - Math.abs(index) * 1.2, 4.4, 10.5);
        ctx.strokeStyle = "#7f2532";
        ctx.lineWidth = 0.65;
        ctx.strokeRect(-2.1, -13.9 - Math.abs(index) * 1.2, 4.2, 10.3);
        ctx.restore();
      }
      line(-2.4, 2, 2.4, 2, "#c8aa66", 1);
      ctx.fillStyle = "#a83243";
      ctx.beginPath();
      ctx.arc(0, 1, 2.1, 0, TAU);
      ctx.fill();
    } else if (id === "seville") {
      hilt(9, "#d3d7ca");
      blade(45, 1.45, "#eef4f2", 0, "#d9ffff");
      ctx.strokeStyle = accent;
      ctx.lineWidth = 0.55;
      ctx.beginPath();
      ctx.arc(0, -1.5, 3.7, 0, TAU);
      ctx.stroke();
    } else if (id === "auguste") {
      line(0, 4, 0, -34, "#62533b", 2.4);
      ctx.strokeStyle = "#b99b5d";
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.arc(0, -38, 5, 0.25, 5.3);
      ctx.stroke();
      dot(0, -38, 1.7, accent);
      dot(0, -29, 1.15, "#d8c48b");
    } else if (id === "seranthia") {
      ctx.strokeStyle = "#b89b59";
      ctx.lineWidth = 1.45;
      ctx.beginPath();
      ctx.arc(0, -18, 16, -1.18, 1.18);
      ctx.stroke();
      line(13.5, -34, 13.5, -2, "rgba(232,216,145,0.76)", 0.55);
      line(13.5, -34, 0, -18, "#d6e7b0", 0.6);
      line(13.5, -34, 0, -18, "#8ca765", 0.45);
      path([[14, -34], [18, -36], [17, -32]], "#dce9ba", ink, 0.35);
    } else if (id === "gensai") {
      hilt(12, "#253a42");
      blade(42, 1.7, "#dce9e8", -4.2, "#91e5f4");
      line(-1.8, 3, 1.8, 3, "#9ab3b5", 0.8);
    } else if (id === "yuki") {
      line(0, 4, 0, -34, "#71533f", 2.1);
      ctx.strokeStyle = "#d2c4b0";
      ctx.lineWidth = 1.15;
      ctx.beginPath();
      ctx.arc(0, -37, 5, 0.3, 5.35);
      ctx.stroke();
      dot(0, -37, 1.8, "#c33744");
      ctx.fillStyle = "#eee1c8";
      ctx.fillRect(-2.8, -29, 5.6, 9);
      line(0, -27, 0, -22, "#aa2d3c", 0.65);
    } else if (id === "qasem") {
      line(0, 5, 0, -8, "#8f6630", 2);
      ctx.save();
      ctx.shadowColor = "#e6bf59";
      ctx.shadowBlur = handMotion.attacking ? 4 : 0;
      ctx.strokeStyle = "#e0b958";
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(0, -6);
      ctx.quadraticCurveTo(-13, -24, -3, -38);
      ctx.quadraticCurveTo(4, -44, 6, -35);
      ctx.stroke();
      ctx.restore();
    } else if (id === "admetos") {
      line(0, 8, 0, -47, "#76634e", 2.2);
      path([[0, -55], [-4, -44], [0, -47], [4, -44]], "#d9dfd5", ink, 0.6);
      line(-2.8, -42, 2.8, -42, accent, 0.8);
    } else if (id === "valerian") {
      line(0, 9, 0, -6, "#382b20", 2.2);
      blade(43, 3.2, "#b59a5a", 0, "#ffbd49");
      path([[-2, -8], [0, -17], [2, -8]], "#813526", null);
      line(-7, -14, 7, -14, "#c08d3e", 0.65);
    } else if (id === "jesse") {
      path([[-2.5, 1], [-2.5, -9], [1.8, -12], [7, -10], [8, -6], [3, -5], [2.2, 1]], "#4b4740", ink, 0.55);
      line(2, -8.5, 10, -8.5, "#2c2c29", 2.3);
      line(2.4, -10, 7.7, -10, "#b89b68", 0.8);
      ctx.strokeStyle = "#92764e";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(1.4, -6, 3, -1.4, 1.4);
      ctx.stroke();
    } else if (id === "zhuheng") {
      ctx.strokeStyle = "#b7c9dd";
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      ctx.moveTo(0, 3);
      ctx.bezierCurveTo(-7, -9, 8, -18, -1, -31);
      ctx.stroke();
      for (let index = 0; index < 3; index += 1) {
        ctx.save();
        ctx.translate((index - 1) * 4.2, -28 - Math.abs(index - 1) * 3);
        ctx.rotate((index - 1) * 0.32);
        path([[0, -5], [2.5, 0], [0, 5], [-2.5, 0]], index === 1 ? "#d7e4ef" : "#9ebde6", ink, 0.35);
        ctx.restore();
      }
    }
    ctx.restore();
  }

  function drawEnemyBeams(run, layer) {
    if (!run?.enemyBeams?.length) return;

    for (const beam of run.enemyBeams) {
      const end = beamEndpoint(beam);
      const fireStart = beam.telegraph + beam.charge;
      const fireEnd = fireStart + beam.fire;

      if (layer === "under" && beam.elapsed < fireStart) {
        const chargeProgress = clamp(beam.elapsed / Math.max(0.001, fireStart), 0, 1);
        const lockProgress = clamp(beam.elapsed / Math.max(0.001, beam.telegraph), 0, 1);
        const pulse = 0.72 + Math.sin(game.time * 18 + beam.seed) * 0.16;
        const dx = end.x - beam.x;
        const dy = end.y - beam.y;
        const length = Math.max(1, Math.hypot(dx, dy));
        const normalX = -dy / length;
        const normalY = dx / length;

        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        ctx.lineCap = "round";
        ctx.globalAlpha = 0.11 + lockProgress * 0.1;
        ctx.strokeStyle = beam.color;
        ctx.lineWidth = Math.max(1, beam.width * 0.22);
        ctx.setLineDash([9, 11]);
        ctx.lineDashOffset = -game.time * 34;
        ctx.beginPath();
        ctx.moveTo(beam.x, beam.y);
        ctx.lineTo(end.x, end.y);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.globalAlpha = 0.035 + lockProgress * 0.045;
        ctx.fillStyle = beam.color;
        ctx.beginPath();
        ctx.moveTo(
          beam.x + normalX * beam.width * (0.35 + lockProgress * 0.22),
          beam.y + normalY * beam.width * (0.35 + lockProgress * 0.22)
        );
        ctx.lineTo(
          end.x + normalX * beam.width * 0.7,
          end.y + normalY * beam.width * 0.7
        );
        ctx.lineTo(
          end.x - normalX * beam.width * 0.7,
          end.y - normalY * beam.width * 0.7
        );
        ctx.lineTo(
          beam.x - normalX * beam.width * (0.35 + lockProgress * 0.22),
          beam.y - normalY * beam.width * (0.35 + lockProgress * 0.22)
        );
        ctx.closePath();
        ctx.fill();

        if (beam.elapsed > beam.telegraph * 0.7) {
          const coreAlpha = clamp((chargeProgress - 0.55) / 0.45, 0, 1);
          ctx.globalAlpha = coreAlpha * 0.44 * pulse;
          ctx.strokeStyle = beam.coreColor;
          ctx.lineWidth = Math.max(0.8, beam.width * 0.18 * coreAlpha);
          ctx.beginPath();
          ctx.moveTo(beam.x, beam.y);
          ctx.lineTo(end.x, end.y);
          ctx.stroke();
        }

        const originRadius = beam.width * (1.3 + chargeProgress * 1.8);
        const originGlow = ctx.createRadialGradient(beam.x, beam.y, 0, beam.x, beam.y, originRadius);
        originGlow.addColorStop(0, beam.coreColor);
        originGlow.addColorStop(0.22, beam.color);
        originGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.globalAlpha = (0.25 + chargeProgress * 0.5) * pulse;
        ctx.fillStyle = originGlow;
        ctx.fillRect(beam.x - originRadius, beam.y - originRadius, originRadius * 2, originRadius * 2);

        ctx.globalAlpha = 0.22 + chargeProgress * 0.35;
        ctx.strokeStyle = beam.color;
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 8]);
        ctx.lineDashOffset = game.time * 30;
        ctx.beginPath();
        ctx.arc(beam.x, beam.y, originRadius * (0.72 + chargeProgress * 0.18), 0, TAU);
        ctx.stroke();
        ctx.setLineDash([]);

        if (beam.elapsed >= beam.telegraph) {
          const chargePulse = 0.5 + Math.sin(game.time * 45 + beam.seed) * 0.5;
          ctx.globalAlpha = 0.3 + chargePulse * 0.35;
          ctx.fillStyle = beam.coreColor;
          ctx.beginPath();
          ctx.arc(beam.x, beam.y, beam.width * 0.25 + chargePulse * 2.2, 0, TAU);
          ctx.fill();
        }
        ctx.restore();
      }

      if (layer === "over" && beam.elapsed >= fireStart && beam.elapsed < fireEnd + beam.fade) {
        const firing = beam.elapsed < fireEnd;
        const fadeProgress = firing ? 0 : clamp((beam.elapsed - fireEnd) / Math.max(0.001, beam.fade), 0, 1);
        const rise = clamp((beam.elapsed - fireStart) / 0.045, 0, 1);
        const flicker = 0.9 + Math.sin(game.time * 58 + beam.seed) * 0.06 + Math.sin(game.time * 91 + beam.seed * 2) * 0.035;
        const intensity = (firing ? rise : 1 - fadeProgress) * flicker;
        const dx = end.x - beam.x;
        const dy = end.y - beam.y;
        const length = Math.max(1, Math.hypot(dx, dy));
        const normalX = -dy / length;
        const normalY = dx / length;
        const beamGradient = ctx.createLinearGradient(beam.x, beam.y, end.x, end.y);
        beamGradient.addColorStop(0, beam.color);
        beamGradient.addColorStop(0.08, beam.coreColor);
        beamGradient.addColorStop(0.78, beam.color);
        beamGradient.addColorStop(1, "rgba(255, 244, 214, 0.22)");

        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        ctx.lineCap = "round";
        ctx.strokeStyle = beamGradient;
        ctx.globalAlpha = 0.1 * intensity;
        ctx.lineWidth = beam.width * 3.25;
        ctx.beginPath();
        ctx.moveTo(beam.x, beam.y);
        ctx.lineTo(end.x, end.y);
        ctx.stroke();
        ctx.globalAlpha = 0.24 * intensity;
        ctx.lineWidth = beam.width * 1.72;
        ctx.beginPath();
        ctx.moveTo(beam.x, beam.y);
        ctx.lineTo(end.x, end.y);
        ctx.stroke();
        ctx.globalAlpha = 0.78 * intensity;
        ctx.lineWidth = Math.max(2, beam.width * 0.58);
        ctx.beginPath();
        ctx.moveTo(beam.x, beam.y);
        ctx.lineTo(end.x, end.y);
        ctx.stroke();
        ctx.globalAlpha = 0.96 * intensity;
        ctx.strokeStyle = beam.coreColor;
        ctx.lineWidth = Math.max(1, beam.width * 0.2);
        ctx.beginPath();
        ctx.moveTo(beam.x, beam.y);
        ctx.lineTo(end.x, end.y);
        ctx.stroke();

        ctx.globalAlpha = 0.35 * intensity;
        ctx.strokeStyle = beam.coreColor;
        ctx.lineWidth = 0.9;
        const edgeOffset = 0.7 + Math.sin(game.time * 36 + beam.seed) * 0.45;
        for (const side of [-1, 1]) {
          ctx.beginPath();
          ctx.moveTo(beam.x + normalX * edgeOffset * side, beam.y + normalY * edgeOffset * side);
          ctx.lineTo(end.x + normalX * edgeOffset * side, end.y + normalY * edgeOffset * side);
          ctx.stroke();
        }

        const flareRadius = beam.width * (1.45 + intensity * 0.75);
        const flare = ctx.createRadialGradient(beam.x, beam.y, 0, beam.x, beam.y, flareRadius);
        flare.addColorStop(0, beam.coreColor);
        flare.addColorStop(0.23, beam.color);
        flare.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.globalAlpha = intensity;
        ctx.fillStyle = flare;
        ctx.fillRect(beam.x - flareRadius, beam.y - flareRadius, flareRadius * 2, flareRadius * 2);

        const impactRadius = beam.width * (1.2 + Math.sin(game.time * 42 + beam.seed) * 0.18);
        ctx.globalAlpha = intensity * 0.68;
        ctx.strokeStyle = beam.coreColor;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(end.x, end.y, impactRadius, 0, TAU);
        ctx.stroke();

        if (beam.impactLife > 0) {
          const impactProgress = 1 - beam.impactLife / 0.34;
          ctx.globalAlpha = (1 - impactProgress) * 0.8;
          ctx.strokeStyle = beam.coreColor;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(beam.impactX, beam.impactY, 8 + impactProgress * 31, 0, TAU);
          ctx.stroke();
        }
        ctx.restore();
      }
    }
  }

  function drawEnemyEyeGlow(x, y, color, size = 1.6, strength = 1) {
    const glow = ctx.createRadialGradient(x, y, 0, x, y, size * 5.2);
    glow.addColorStop(0, color);
    glow.addColorStop(0.22, color);
    glow.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.globalAlpha = strength * 0.72;
    ctx.fillStyle = glow;
    ctx.fillRect(x - size * 5.2, y - size * 5.2, size * 10.4, size * 10.4);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, size, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  function drawEnemyChain(x1, y1, x2, y2, links, color, phase = 0) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.25;
    for (let index = 0; index < links; index += 1) {
      const amount = (index + 0.5) / links;
      const sway = Math.sin(game.time * 2.4 + phase + index * 0.72) * 1.2;
      const x = lerp(x1, x2, amount) + sway;
      const y = lerp(y1, y2, amount) + Math.cos(game.time * 2.1 + phase + index) * 0.8;
      const angle = Math.atan2(y2 - y1, x2 - x1) + Math.PI / 2;
      ctx.beginPath();
      ctx.ellipse(x, y, 1.8, 3.2, angle, 0, TAU);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawEnemyHalo(y, radius, color, phase = 0, strength = 1) {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.strokeStyle = color;
    ctx.globalAlpha = 0.2 * strength;
    ctx.lineWidth = 1;
    ctx.setLineDash([5, 7]);
    ctx.lineDashOffset = game.time * 18 + phase;
    ctx.beginPath();
    ctx.arc(0, y, radius + Math.sin(game.time * 2.2 + phase) * 1.5, 0, TAU);
    ctx.stroke();
    ctx.globalAlpha = 0.52 * strength;
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.arc(0, y, radius, game.time * 0.7 + phase, game.time * 0.7 + phase + Math.PI * 1.22);
    ctx.stroke();
    ctx.restore();
  }

  function drawEnemy(enemy) {
    const alpha = enemy.spawning > 0 ? clamp(1 - enemy.spawning / 0.34, 0.15, 1) : 1;
    const dx = game.run.player.x - enemy.x;
    const dy = game.run.player.y - enemy.y;
    const angle = Math.atan2(dy, dx);
    const hitKick = clamp(enemy.hitKick || 0, 0, 1);
    const hitX = Math.cos(enemy.hitAngle || angle) * hitKick * 3.2;
    const hitY = Math.sin(enemy.hitAngle || angle) * hitKick * 3.2;
    const castStrength = enemy.beamCasting ? 0.65 + Math.sin(game.time * 18 + enemy.seed) * 0.18 : 0;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(enemy.x, enemy.y);
    ctx.fillStyle = "rgba(2, 4, 3, 0.5)";
    ctx.beginPath();
    ctx.ellipse(0, enemy.radius * 0.55, enemy.radius * 1.28, enemy.radius * 0.54, 0, 0, TAU);
    ctx.fill();
    if (enemy.spawning > 0) {
      const spawnProgress = 1 - enemy.spawning / 0.34;
      ctx.strokeStyle = enemy.accent;
      ctx.globalAlpha = alpha * (1 - spawnProgress) * 0.7;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(0, 0, enemy.radius * (0.55 + spawnProgress * 1.8), 0, TAU);
      ctx.stroke();
      ctx.globalAlpha = alpha;
    }
    if (castStrength > 0) {
      const castGlow = ctx.createRadialGradient(0, 0, 0, 0, 0, enemy.radius * 2.7);
      castGlow.addColorStop(0, enemy.accent);
      castGlow.addColorStop(0.28, "rgba(225, 192, 111, 0.24)");
      castGlow.addColorStop(1, "rgba(225, 192, 111, 0)");
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.globalAlpha = castStrength * 0.42;
      ctx.fillStyle = castGlow;
      ctx.fillRect(-enemy.radius * 2.7, -enemy.radius * 2.7, enemy.radius * 5.4, enemy.radius * 5.4);
      ctx.restore();
    }
    ctx.translate(hitX, hitY);
    ctx.rotate(angle + Math.PI / 2);
    ctx.translate(enemy.hitSide * Math.sin(hitKick * Math.PI) * 1.8, 0);

    if (enemy.type === "hollow") {
      const stride = Math.sin(game.time * 5 + enemy.seed) * 1.2;
      const lunge = enemy.attackAnim > 0 ? Math.sin((1 - enemy.attackAnim / 0.25) * Math.PI) * 3 : 0;
      ctx.translate(0, -lunge);
      ctx.fillStyle = "rgba(21, 28, 24, 0.72)";
      ctx.beginPath();
      ctx.moveTo(-10, 9);
      ctx.lineTo(-15, -5);
      ctx.lineTo(-8, -20);
      ctx.lineTo(-3, -14);
      ctx.lineTo(2, -23);
      ctx.lineTo(8, -15);
      ctx.lineTo(14, -7);
      ctx.lineTo(10, 11);
      ctx.lineTo(3, 7);
      ctx.lineTo(-2, 13);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = "#70766a";
      ctx.lineWidth = 2.1;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-3.5, 5);
      ctx.lineTo(-6 + stride, 12);
      ctx.lineTo(-9 + stride, 14);
      ctx.moveTo(3.5, 5);
      ctx.lineTo(6 - stride, 12);
      ctx.lineTo(9 - stride, 13);
      ctx.moveTo(0, -2);
      ctx.lineTo(-1, -8);
      ctx.stroke();

      ctx.fillStyle = enemy.color;
      ctx.beginPath();
      ctx.moveTo(-7, -3);
      ctx.quadraticCurveTo(-9, 7, -3, 9);
      ctx.quadraticCurveTo(1, 5, 2, 9);
      ctx.quadraticCurveTo(9, 6, 7, -4);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = "#a6a28c";
      ctx.lineWidth = 1.15;
      ctx.beginPath();
      for (let rib = 0; rib < 3; rib += 1) {
        const y = -5 + rib * 3.4;
        ctx.moveTo(-5.5, y);
        ctx.quadraticCurveTo(0, y + 2.4, 5.5, y);
      }
      ctx.stroke();

      const armSwing = enemy.attackAnim > 0 ? Math.sin((1 - enemy.attackAnim / 0.25) * Math.PI) * 8 : 0;
      ctx.strokeStyle = "#555e53";
      ctx.lineWidth = 2.7;
      ctx.beginPath();
      ctx.moveTo(-5, -3);
      ctx.lineTo(-12, 1 + stride * 0.4);
      ctx.lineTo(-15, -5 - armSwing);
      ctx.moveTo(5, -3);
      ctx.lineTo(12, 0 - stride * 0.4);
      ctx.lineTo(14, -7 + armSwing * 0.7);
      ctx.stroke();

      ctx.strokeStyle = "#b7ad92";
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.moveTo(-15, -5 - armSwing);
      ctx.lineTo(-21, -14 - armSwing);
      ctx.moveTo(14, -7 + armSwing * 0.7);
      ctx.lineTo(19, -15 + armSwing * 0.7);
      ctx.stroke();

      const skullGradient = ctx.createLinearGradient(0, -22, 0, -10);
      skullGradient.addColorStop(0, "#c7bea2");
      skullGradient.addColorStop(1, "#797767");
      ctx.fillStyle = skullGradient;
      ctx.beginPath();
      ctx.moveTo(-6, -16);
      ctx.quadraticCurveTo(-6, -23, 0, -23);
      ctx.quadraticCurveTo(6, -23, 6, -16);
      ctx.lineTo(4.5, -11);
      ctx.lineTo(2, -14);
      ctx.lineTo(0, -10.5);
      ctx.lineTo(-2, -14);
      ctx.lineTo(-4.5, -11);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#3b4039";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-4.5, -15);
      ctx.lineTo(-1, -17);
      ctx.lineTo(-2.5, -20);
      ctx.moveTo(4.5, -17);
      ctx.lineTo(1.5, -19);
      ctx.stroke();
      drawEnemyEyeGlow(-2.5, -17.3, enemy.accent, 1.1, 0.75);
      drawEnemyEyeGlow(2.5, -17.3, enemy.accent, 1.1, 0.75);
    } else if (enemy.type === "hound") {
      ctx.rotate(-Math.PI / 2);
      const runPhase = game.time * 11 + enemy.seed;
      const lunge = enemy.attackAnim > 0 ? Math.sin((1 - enemy.attackAnim / 0.25) * Math.PI) * 5 : 0;
      ctx.translate(lunge, 0);
      ctx.strokeStyle = "#342821";
      ctx.lineWidth = 2.3;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-9, 1);
      ctx.lineTo(-12 + Math.sin(runPhase) * 2.2, 8);
      ctx.lineTo(-14 + Math.sin(runPhase) * 2.6, 10);
      ctx.moveTo(-4, 2);
      ctx.lineTo(-5 - Math.sin(runPhase) * 2, 9);
      ctx.lineTo(-8 - Math.sin(runPhase) * 2.4, 11);
      ctx.moveTo(7, 1);
      ctx.lineTo(8 - Math.sin(runPhase) * 2.4, 8);
      ctx.lineTo(6 - Math.sin(runPhase) * 2.8, 11);
      ctx.moveTo(11, 0);
      ctx.lineTo(14 + Math.sin(runPhase) * 2, 7);
      ctx.lineTo(17 + Math.sin(runPhase) * 2.3, 9);
      ctx.stroke();

      ctx.strokeStyle = "#b6a88b";
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      ctx.moveTo(-14 + Math.sin(runPhase) * 2.6, 10);
      ctx.lineTo(-17 + Math.sin(runPhase) * 2.6, 10);
      ctx.moveTo(-8 - Math.sin(runPhase) * 2.4, 11);
      ctx.lineTo(-11 - Math.sin(runPhase) * 2.4, 11);
      ctx.moveTo(6 - Math.sin(runPhase) * 2.8, 11);
      ctx.lineTo(3 - Math.sin(runPhase) * 2.8, 11);
      ctx.moveTo(17 + Math.sin(runPhase) * 2.3, 9);
      ctx.lineTo(20 + Math.sin(runPhase) * 2.3, 9);
      ctx.stroke();

      const bodyGradient = ctx.createLinearGradient(0, -12, 0, 7);
      bodyGradient.addColorStop(0, "#756052");
      bodyGradient.addColorStop(0.42, enemy.color);
      bodyGradient.addColorStop(1, "#251d1a");
      ctx.fillStyle = bodyGradient;
      ctx.beginPath();
      ctx.moveTo(-15, -4);
      ctx.quadraticCurveTo(-8, -11, 7, -7);
      ctx.lineTo(13, -4);
      ctx.lineTo(12, 3);
      ctx.quadraticCurveTo(2, 8, -11, 4);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = "#b9aa8e";
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      for (let rib = 0; rib < 3; rib += 1) {
        ctx.moveTo(-5 + rib * 4, -5);
        ctx.quadraticCurveTo(-3 + rib * 4, -1, -5 + rib * 4, 3);
      }
      ctx.stroke();

      ctx.fillStyle = "#392b25";
      for (let spike = 0; spike < 4; spike += 1) {
        const x = -9 + spike * 5;
        ctx.beginPath();
        ctx.moveTo(x - 2.2, -6);
        ctx.lineTo(x, -12 - (spike % 2) * 2);
        ctx.lineTo(x + 2.2, -5);
        ctx.closePath();
        ctx.fill();
      }

      ctx.fillStyle = "#4e382f";
      ctx.beginPath();
      ctx.moveTo(9, -8);
      ctx.lineTo(17, -13);
      ctx.lineTo(24, -11);
      ctx.lineTo(27, -7);
      ctx.lineTo(20, -2);
      ctx.lineTo(13, -2);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#31231f";
      ctx.beginPath();
      ctx.moveTo(15, -12);
      ctx.lineTo(13, -19);
      ctx.lineTo(19, -15);
      ctx.moveTo(21, -12);
      ctx.lineTo(24, -18);
      ctx.lineTo(25, -10);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(17, -3);
      ctx.lineTo(27, -2);
      ctx.lineTo(22, 3);
      ctx.lineTo(14, 1);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#c9b48f";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(18, -1);
      ctx.lineTo(20, 1);
      ctx.moveTo(22, -1);
      ctx.lineTo(24, 1);
      ctx.stroke();

      ctx.strokeStyle = "#6e5144";
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(-13, -3);
      ctx.quadraticCurveTo(-22, -10, -25, -4);
      ctx.quadraticCurveTo(-27, 1, -20, 1);
      ctx.stroke();
      ctx.fillStyle = "#342721";
      ctx.beginPath();
      ctx.arc(-25, -4, 2.4, 0, TAU);
      ctx.fill();

      drawEnemyEyeGlow(20, -9, enemy.accent, 1.35, 1);
      const emberPulse = 0.5 + Math.sin(game.time * 12 + enemy.seed) * 0.25;
      ctx.fillStyle = `rgba(226, 105, 61, ${0.2 + emberPulse * 0.24})`;
      ctx.beginPath();
      ctx.ellipse(25, -1, 5 + emberPulse * 2, 1.5 + emberPulse, 0.1, 0, TAU);
      ctx.fill();
    } else if (enemy.type === "archer") {
      const shoot = enemy.shootAnim > 0 ? Math.sin((1 - enemy.shootAnim / 0.22) * Math.PI) : 0;
      const breath = Math.sin(game.time * 2.7 + enemy.seed) * 0.7;
      ctx.translate(0, shoot * 1.6);
      ctx.fillStyle = "rgba(17, 24, 20, 0.74)";
      ctx.beginPath();
      ctx.moveTo(-13, 11);
      ctx.quadraticCurveTo(-15, -7, -7, -19);
      ctx.lineTo(-2, -12);
      ctx.lineTo(3, -20);
      ctx.quadraticCurveTo(14, -7, 12, 11);
      ctx.lineTo(6, 15);
      ctx.lineTo(1, 11);
      ctx.lineTo(-5, 15);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = "#29332c";
      ctx.lineWidth = 3.2;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-5, 5);
      ctx.lineTo(-8, 14);
      ctx.moveTo(5, 5);
      ctx.lineTo(8, 14);
      ctx.stroke();

      const armorGradient = ctx.createLinearGradient(0, -15, 0, 7);
      armorGradient.addColorStop(0, "#77806d");
      armorGradient.addColorStop(0.35, enemy.color);
      armorGradient.addColorStop(1, "#273128");
      ctx.fillStyle = armorGradient;
      ctx.beginPath();
      ctx.moveTo(-8, -13);
      ctx.lineTo(-11, -3);
      ctx.lineTo(-6, 6);
      ctx.lineTo(0, 9);
      ctx.lineTo(7, 5);
      ctx.lineTo(10, -3);
      ctx.lineTo(7, -14);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#a99a74";
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.moveTo(-7, -5);
      ctx.lineTo(0, -1);
      ctx.lineTo(7, -5);
      ctx.moveTo(0, -1);
      ctx.lineTo(0, 6);
      ctx.stroke();

      ctx.fillStyle = "#202824";
      ctx.beginPath();
      ctx.moveTo(-8, -15);
      ctx.quadraticCurveTo(-8, -25, 0, -27);
      ctx.quadraticCurveTo(9, -23, 8, -14);
      ctx.lineTo(4, -8);
      ctx.lineTo(0, -11);
      ctx.lineTo(-4, -8);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#0e1411";
      ctx.fillRect(-6.5, -18.5 - breath * 0.2, 13, 3.1);
      ctx.fillStyle = "rgba(200, 179, 108, 0.16)";
      ctx.fillRect(-5.5, -17.8, 11, 0.8);

      const stringPull = 1.2 + shoot * 3.2;
      ctx.strokeStyle = "#8e734a";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-10, -23);
      ctx.quadraticCurveTo(0, -33 - breath, 10, -23);
      ctx.stroke();
      ctx.strokeStyle = "rgba(218, 205, 166, 0.72)";
      ctx.lineWidth = 0.75;
      ctx.beginPath();
      ctx.moveTo(-9.3, -23);
      ctx.lineTo(0, -20 + stringPull);
      ctx.lineTo(9.3, -23);
      ctx.stroke();
      ctx.strokeStyle = "#d2c69e";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, -18 + stringPull);
      ctx.lineTo(0, -34 - shoot * 2);
      ctx.stroke();
      ctx.fillStyle = enemy.accent;
      ctx.beginPath();
      ctx.moveTo(0, -37 - shoot * 2);
      ctx.lineTo(-2.2, -32 - shoot * 2);
      ctx.lineTo(2.2, -32 - shoot * 2);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = "#4c574d";
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(-7, -10);
      ctx.lineTo(-11, -18);
      ctx.lineTo(-9, -23);
      ctx.moveTo(7, -10);
      ctx.lineTo(11, -16);
      ctx.lineTo(9, -22);
      ctx.stroke();

      ctx.strokeStyle = "#8e7652";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(7, -11);
      ctx.lineTo(12, -4);
      ctx.stroke();
      ctx.fillStyle = "#252a24";
      ctx.beginPath();
      ctx.moveTo(8, -15);
      ctx.lineTo(13, -21);
      ctx.lineTo(11, -10);
      ctx.closePath();
      ctx.fill();
      for (let arrow = 0; arrow < 3; arrow += 1) {
        ctx.strokeStyle = "#c6b58b";
        ctx.lineWidth = 0.7;
        ctx.beginPath();
        ctx.moveTo(11 + arrow * 0.3, -18 + arrow);
        ctx.lineTo(17, -26 + arrow * 2);
        ctx.stroke();
      }
    } else if (enemy.type === "brute") {
      const stride = Math.sin(game.time * 4.2 + enemy.seed) * 1.2;
      const slam = enemy.attackAnim > 0 ? Math.sin((1 - enemy.attackAnim / 0.25) * Math.PI) : 0;
      ctx.translate(0, slam * 2.3);

      ctx.strokeStyle = "#392d26";
      ctx.lineWidth = 7;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-8, 5);
      ctx.lineTo(-10 + stride, 20);
      ctx.moveTo(8, 5);
      ctx.lineTo(10 - stride, 20);
      ctx.stroke();
      ctx.strokeStyle = "#8f7454";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-11 + stride, 20);
      ctx.lineTo(-16 + stride, 23);
      ctx.moveTo(11 - stride, 20);
      ctx.lineTo(16 - stride, 23);
      ctx.stroke();

      ctx.strokeStyle = "#7a6044";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-14, -12);
      ctx.lineTo(-23, 12);
      ctx.stroke();
      ctx.fillStyle = "#402d28";
      ctx.beginPath();
      ctx.moveTo(-27, 10);
      ctx.quadraticCurveTo(-31, 5, -27, 0);
      ctx.lineTo(-17, 8);
      ctx.lineTo(-21, 14);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#9d3e31";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-27, 2);
      ctx.lineTo(-21, 6);
      ctx.lineTo(-25, 12);
      ctx.stroke();

      const bodyGradient = ctx.createLinearGradient(0, -22, 0, 13);
      bodyGradient.addColorStop(0, "#8b6d59");
      bodyGradient.addColorStop(0.36, enemy.color);
      bodyGradient.addColorStop(1, "#302724");
      ctx.fillStyle = bodyGradient;
      ctx.beginPath();
      ctx.moveTo(-16, -17);
      ctx.lineTo(-21, -7);
      ctx.lineTo(-17, 11);
      ctx.lineTo(-8, 15);
      ctx.lineTo(9, 14);
      ctx.lineTo(17, 9);
      ctx.lineTo(20, -8);
      ctx.lineTo(14, -19);
      ctx.quadraticCurveTo(0, -25, -16, -17);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "#5c4940";
      ctx.beginPath();
      ctx.ellipse(-17, -13, 10, 8, -0.3, 0, TAU);
      ctx.ellipse(17, -13, 10, 8, 0.3, 0, TAU);
      ctx.fill();
      ctx.strokeStyle = "#a98b68";
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(-25, -16);
      ctx.lineTo(-18, -10);
      ctx.moveTo(25, -16);
      ctx.lineTo(18, -10);
      ctx.stroke();
      for (const side of [-1, 1]) {
        ctx.fillStyle = "#3b302a";
        ctx.beginPath();
        ctx.moveTo(side * 18, -17);
        ctx.lineTo(side * 29, -20);
        ctx.lineTo(side * 24, -8);
        ctx.closePath();
        ctx.fill();
      }

      drawEnemyChain(-13, -7, 12, 8, 7, "#a18861", enemy.seed);
      ctx.strokeStyle = "#c3a275";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-9, -11);
      ctx.lineTo(8, -9);
      ctx.moveTo(-12, 7);
      ctx.lineTo(-4, 11);
      ctx.moveTo(4, 11);
      ctx.lineTo(12, 6);
      ctx.stroke();

      ctx.fillStyle = "#242520";
      ctx.beginPath();
      ctx.moveTo(-10, -24);
      ctx.lineTo(-7, -33);
      ctx.lineTo(0, -29);
      ctx.lineTo(8, -33);
      ctx.lineTo(11, -22);
      ctx.lineTo(5, -16);
      ctx.lineTo(-5, -16);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#8f7659";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-7, -25);
      ctx.lineTo(7, -24);
      ctx.stroke();
      drawEnemyEyeGlow(-3.3, -24, enemy.accent, 1.15, 0.8);
      drawEnemyEyeGlow(3.3, -24, enemy.accent, 1.15, 0.8);

      ctx.strokeStyle = "#5a4033";
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(16, -9);
      ctx.lineTo(23, 2 + slam * 2);
      ctx.stroke();
      ctx.strokeStyle = "#9b7b53";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(20, 2 + slam * 3);
      ctx.lineTo(25, -30 + slam * 8);
      ctx.stroke();
      ctx.save();
      ctx.translate(24, -31 + slam * 8);
      ctx.rotate(-0.12 + slam * 0.45);
      ctx.fillStyle = "#6c6256";
      ctx.beginPath();
      ctx.moveTo(-4, -7);
      ctx.lineTo(6, -11);
      ctx.lineTo(13, -2);
      ctx.lineTo(7, 6);
      ctx.lineTo(15, 12);
      ctx.lineTo(4, 10);
      ctx.lineTo(-2, 16);
      ctx.lineTo(-4, 7);
      ctx.lineTo(-12, 6);
      ctx.lineTo(-7, 0);
      ctx.lineTo(-12, -7);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = enemy.accent;
      ctx.beginPath();
      ctx.arc(1, 2, 3, 0, TAU);
      ctx.fill();
      ctx.restore();

      ctx.strokeStyle = "rgba(220, 205, 170, 0.45)";
      ctx.lineWidth = 0.8;
      ctx.setLineDash([2, 3]);
      ctx.beginPath();
      ctx.moveTo(-6, 13);
      ctx.lineTo(-4, 17);
      ctx.moveTo(2, 14);
      ctx.lineTo(4, 18);
      ctx.stroke();
      ctx.setLineDash([]);
    } else if (enemy.type === "bellpriest") {
      const swing = Math.sin(game.time * 3.4 + enemy.seed) * 0.16;
      const castLift = enemy.beamCasting ? 1.2 + Math.sin(game.time * 12) * 0.5 : 0;
      drawEnemyHalo(-9, 25 + Math.sin(game.time * 3 + enemy.seed) * 1.2, enemy.accent, enemy.seed, 0.9);

      ctx.fillStyle = "rgba(17, 26, 24, 0.8)";
      ctx.beginPath();
      ctx.moveTo(-14, 11);
      ctx.quadraticCurveTo(-17, -5, -9, -19);
      ctx.lineTo(-3, -14);
      ctx.lineTo(1, -22);
      ctx.lineTo(7, -14);
      ctx.quadraticCurveTo(16, -3, 14, 12);
      ctx.lineTo(8, 17);
      ctx.lineTo(2, 12);
      ctx.lineTo(-4, 18);
      ctx.closePath();
      ctx.fill();

      const robeGradient = ctx.createLinearGradient(0, -25, 0, 16);
      robeGradient.addColorStop(0, "#71807a");
      robeGradient.addColorStop(0.32, enemy.color);
      robeGradient.addColorStop(1, "#1e2c2a");
      ctx.fillStyle = robeGradient;
      ctx.beginPath();
      ctx.moveTo(-10, -20);
      ctx.quadraticCurveTo(-15, -6, -13, 13);
      ctx.lineTo(-6, 10);
      ctx.lineTo(-2, 16);
      ctx.lineTo(4, 10);
      ctx.lineTo(12, 14);
      ctx.quadraticCurveTo(14, -5, 9, -20);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = "rgba(209, 196, 158, 0.48)";
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.moveTo(-7, -15);
      ctx.quadraticCurveTo(-9, -2, -7, 11);
      ctx.moveTo(1, -13);
      ctx.quadraticCurveTo(3, -1, 0, 12);
      ctx.moveTo(7, -15);
      ctx.quadraticCurveTo(9, -3, 8, 10);
      ctx.stroke();

      ctx.fillStyle = enemy.accent;
      ctx.beginPath();
      ctx.moveTo(-9, -18);
      ctx.lineTo(-4, -26);
      ctx.lineTo(0, -18);
      ctx.lineTo(4, -26);
      ctx.lineTo(9, -18);
      ctx.lineTo(7, -12);
      ctx.lineTo(-7, -12);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#17211f";
      ctx.beginPath();
      ctx.ellipse(0, -18, 7.5, 8.5, 0, 0, TAU);
      ctx.fill();
      ctx.fillStyle = "rgba(216, 192, 128, 0.74)";
      ctx.fillRect(-5, -19, 10, 1.2);
      drawEnemyEyeGlow(-2.7, -20, enemy.accent, 1.05, 0.8);
      drawEnemyEyeGlow(2.7, -20, enemy.accent, 1.05, 0.8);

      ctx.strokeStyle = "#3c504b";
      ctx.lineWidth = 3.2;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-9, -12);
      ctx.lineTo(-18, -5);
      ctx.lineTo(-22, 5);
      ctx.moveTo(9, -12);
      ctx.lineTo(18, -8 - castLift);
      ctx.lineTo(24, 3 - castLift);
      ctx.stroke();
      ctx.fillStyle = "#c9b47a";
      ctx.beginPath();
      ctx.arc(-23, 6, 2.3, 0, TAU);
      ctx.arc(25, 4 - castLift, 2.3, 0, TAU);
      ctx.fill();

      const bellX = 26 + Math.sin(game.time * 4.4 + enemy.seed) * 3;
      const bellY = 10 - castLift + Math.cos(game.time * 3.7 + enemy.seed) * 2;
      drawEnemyChain(25, 4 - castLift, bellX, bellY - 4, 4, "#a68a55", enemy.seed);
      ctx.save();
      ctx.translate(bellX, bellY);
      ctx.rotate(swing);
      ctx.fillStyle = "#c8a75e";
      ctx.beginPath();
      ctx.moveTo(-4, -3);
      ctx.quadraticCurveTo(-5, 1, -7, 6);
      ctx.lineTo(7, 6);
      ctx.quadraticCurveTo(5, 1, 4, -3);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#6a5635";
      ctx.beginPath();
      ctx.arc(0, 8, 2, 0, TAU);
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = "rgba(218, 188, 108, 0.72)";
      ctx.fillRect(-1.3, -10, 2.6, 19);
      ctx.fillStyle = "#303e3a";
      ctx.beginPath();
      ctx.arc(0, -3, 3.7, 0, TAU);
      ctx.fill();
      ctx.strokeStyle = enemy.accent;
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.arc(0, -3, 4.4, 0, TAU);
      ctx.stroke();
    } else if (enemy.type === "debtor") {
      const stride = Math.sin(game.time * 9 + enemy.seed) * 2.2;
      const reach = enemy.attackAnim > 0 ? Math.sin((1 - enemy.attackAnim / 0.25) * Math.PI) * 8 : 0;
      ctx.strokeStyle = "#1d3237";
      ctx.lineWidth = 3.4;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-5, 6);
      ctx.lineTo(-8 + stride, 16);
      ctx.moveTo(5, 6);
      ctx.lineTo(9 - stride, 15);
      ctx.stroke();
      ctx.strokeStyle = "#8bb4b6";
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(-8 + stride, 16);
      ctx.lineTo(-12 + stride, 16);
      ctx.moveTo(9 - stride, 15);
      ctx.lineTo(13 - stride, 15);
      ctx.stroke();

      ctx.fillStyle = "#1d363d";
      ctx.beginPath();
      ctx.moveTo(-13, 10);
      ctx.quadraticCurveTo(-15, -7, -8, -19);
      ctx.lineTo(-2, -14);
      ctx.lineTo(3, -20);
      ctx.quadraticCurveTo(14, -8, 13, 11);
      ctx.lineTo(7, 14);
      ctx.lineTo(2, 10);
      ctx.lineTo(-3, 15);
      ctx.closePath();
      ctx.fill();

      const coatGradient = ctx.createLinearGradient(0, -18, 0, 13);
      coatGradient.addColorStop(0, "#58747a");
      coatGradient.addColorStop(0.35, enemy.color);
      coatGradient.addColorStop(1, "#172d33");
      ctx.fillStyle = coatGradient;
      ctx.beginPath();
      ctx.moveTo(-9, -15);
      ctx.quadraticCurveTo(-13, -2, -10, 12);
      ctx.lineTo(-3, 8);
      ctx.lineTo(2, 13);
      ctx.lineTo(10, 9);
      ctx.quadraticCurveTo(13, -4, 8, -16);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "rgba(160, 209, 210, 0.55)";
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.moveTo(0, -12);
      ctx.lineTo(0, 10);
      ctx.moveTo(-7, -7);
      ctx.lineTo(-4, -3);
      ctx.moveTo(7, -7);
      ctx.lineTo(4, -3);
      ctx.stroke();

      ctx.fillStyle = "#142c31";
      ctx.beginPath();
      ctx.moveTo(-9, -16);
      ctx.lineTo(-7, -28);
      ctx.lineTo(0, -32);
      ctx.lineTo(8, -27);
      ctx.lineTo(10, -14);
      ctx.lineTo(3, -9);
      ctx.lineTo(-3, -9);
      ctx.closePath();
      ctx.fill();
      const maskGradient = ctx.createLinearGradient(0, -28, 0, -11);
      maskGradient.addColorStop(0, "#90b9b8");
      maskGradient.addColorStop(1, enemy.accent);
      ctx.fillStyle = maskGradient;
      ctx.beginPath();
      ctx.moveTo(-7, -25);
      ctx.lineTo(-4, -30);
      ctx.lineTo(4, -30);
      ctx.lineTo(8, -24);
      ctx.lineTo(6, -12);
      ctx.lineTo(-6, -12);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#10252a";
      ctx.fillRect(-5, -23, 10, 3.2);
      ctx.fillRect(-1, -19, 2, 5);
      drawEnemyEyeGlow(-3, -21.4, "#d7ffff", 0.9, 0.85);
      drawEnemyEyeGlow(3, -21.4, "#d7ffff", 0.9, 0.85);

      ctx.strokeStyle = "#8badac";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-7, -2);
      ctx.lineTo(-17, 6);
      ctx.lineTo(-21 - reach, 13);
      ctx.stroke();
      ctx.fillStyle = "#1a3439";
      ctx.beginPath();
      ctx.arc(-20 - reach, 15, 3.3, 0, TAU);
      ctx.fill();
      ctx.strokeStyle = "#8dc3c4";
      ctx.beginPath();
      ctx.arc(-20 - reach, 15, 3.8, -0.7, 1.8);
      ctx.stroke();

      const scaleSwing = Math.sin(game.time * 4.1 + enemy.seed) * 0.1;
      ctx.save();
      ctx.translate(15, -3);
      ctx.rotate(scaleSwing);
      ctx.strokeStyle = "#9bc9c8";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, -9);
      ctx.lineTo(0, 12);
      ctx.moveTo(-8, -5);
      ctx.lineTo(8, -5);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-8, -5);
      ctx.lineTo(-11, 3);
      ctx.quadraticCurveTo(-8, 8, -5, 3);
      ctx.closePath();
      ctx.moveTo(8, -5);
      ctx.lineTo(5, 3);
      ctx.quadraticCurveTo(8, 8, 11, 3);
      ctx.closePath();
      ctx.stroke();
      ctx.fillStyle = "rgba(141, 195, 196, 0.2)";
      ctx.fill();
      ctx.restore();

      ctx.strokeStyle = "#5b4640";
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(-8, 6);
      ctx.quadraticCurveTo(0, 16, 10, 7);
      ctx.stroke();
      ctx.fillStyle = "#963f39";
      ctx.beginPath();
      ctx.arc(1, 7, 3.2, 0, TAU);
      ctx.fill();
      ctx.strokeStyle = "#d4b47a";
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      ctx.arc(1, 7, 2.1, 0, TAU);
      ctx.stroke();
    } else if (enemy.type === "lector") {
      const float = Math.sin(game.time * 2.8 + enemy.seed) * 1.1;
      const pagePulse = enemy.shootAnim > 0 ? Math.sin((1 - enemy.shootAnim / 0.22) * Math.PI) : 0;
      ctx.translate(0, float);
      drawEnemyHalo(-28, 17 + Math.sin(game.time * 2.3 + enemy.seed) * 1.1, enemy.accent, enemy.seed, 0.8);

      for (let page = 0; page < 5; page += 1) {
        const angle = game.time * (0.52 + page * 0.04) + enemy.seed + page * 1.25;
        const radius = 22 + page * 1.8;
        const px = Math.cos(angle) * radius;
        const py = -13 + Math.sin(angle) * radius * 0.7;
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(angle + Math.PI / 2);
        ctx.globalAlpha = 0.35 + page * 0.08;
        ctx.fillStyle = "#d2c18e";
        ctx.fillRect(-3.5, -5, 7, 10);
        ctx.strokeStyle = "#6f6142";
        ctx.lineWidth = 0.45;
        ctx.beginPath();
        ctx.moveTo(-2, -2);
        ctx.lineTo(2, -2);
        ctx.moveTo(-2, 1);
        ctx.lineTo(2, 1);
        ctx.stroke();
        ctx.restore();
      }

      ctx.fillStyle = "rgba(27, 25, 22, 0.82)";
      ctx.beginPath();
      ctx.moveTo(-15, 12);
      ctx.quadraticCurveTo(-17, -4, -9, -21);
      ctx.lineTo(-3, -16);
      ctx.lineTo(0, -25);
      ctx.lineTo(6, -17);
      ctx.quadraticCurveTo(17, -3, 15, 12);
      ctx.lineTo(8, 17);
      ctx.lineTo(2, 11);
      ctx.lineTo(-4, 17);
      ctx.closePath();
      ctx.fill();

      const robeGradient = ctx.createLinearGradient(0, -25, 0, 15);
      robeGradient.addColorStop(0, "#78694b");
      robeGradient.addColorStop(0.4, enemy.color);
      robeGradient.addColorStop(1, "#29261f");
      ctx.fillStyle = robeGradient;
      ctx.beginPath();
      ctx.moveTo(-11, -19);
      ctx.quadraticCurveTo(-15, -2, -13, 13);
      ctx.lineTo(-7, 10);
      ctx.lineTo(-2, 15);
      ctx.lineTo(4, 9);
      ctx.lineTo(12, 13);
      ctx.quadraticCurveTo(15, -2, 10, -19);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = "#c9b887";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(-9, -15);
      ctx.lineTo(-12, 11);
      ctx.moveTo(9, -15);
      ctx.lineTo(12, 11);
      ctx.stroke();
      for (let rib = 0; rib < 4; rib += 1) {
        const y = -12 + rib * 4;
        ctx.strokeStyle = rib % 2 ? "#9b8c68" : "#b9a77a";
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(-8, y);
        ctx.quadraticCurveTo(0, y + 2.4, 8, y);
        ctx.stroke();
      }

      ctx.fillStyle = "#c8b987";
      ctx.beginPath();
      ctx.moveTo(-7, -28);
      ctx.lineTo(-4, -35);
      ctx.lineTo(0, -31);
      ctx.lineTo(5, -35);
      ctx.lineTo(8, -26);
      ctx.lineTo(5, -19);
      ctx.lineTo(0, -17);
      ctx.lineTo(-5, -20);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#211f1a";
      ctx.beginPath();
      ctx.ellipse(-3, -26, 2.4, 3.2, -0.2, 0, TAU);
      ctx.ellipse(3, -26, 2.4, 3.2, 0.2, 0, TAU);
      ctx.fill();
      ctx.strokeStyle = "#5b4f38";
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(-2, -21);
      ctx.lineTo(-1, -18);
      ctx.lineTo(2, -18);
      ctx.moveTo(-5, -22);
      ctx.lineTo(5, -22);
      ctx.stroke();
      drawEnemyEyeGlow(-3, -26, enemy.accent, 0.9, 0.75);
      drawEnemyEyeGlow(3, -26, enemy.accent, 0.9, 0.75);

      ctx.save();
      ctx.translate(0, -4 + pagePulse * 2);
      ctx.rotate(-0.06);
      ctx.fillStyle = "#b9a36f";
      ctx.beginPath();
      ctx.moveTo(-14, -10);
      ctx.lineTo(0, -3);
      ctx.lineTo(-1, 10);
      ctx.lineTo(-16, 3);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(14, -10);
      ctx.lineTo(0, -3);
      ctx.lineTo(1, 10);
      ctx.lineTo(16, 3);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#ded0a6";
      ctx.beginPath();
      ctx.moveTo(-13, -9);
      ctx.lineTo(-1, -3);
      ctx.lineTo(-2, 8);
      ctx.lineTo(-14, 2);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(13, -9);
      ctx.lineTo(1, -3);
      ctx.lineTo(2, 8);
      ctx.lineTo(14, 2);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#6f5b39";
      ctx.lineWidth = 0.55;
      for (let lineIndex = 0; lineIndex < 4; lineIndex += 1) {
        ctx.beginPath();
        ctx.moveTo(-11, -6 + lineIndex * 2);
        ctx.lineTo(-4, -3.5 + lineIndex * 1.8);
        ctx.moveTo(11, -6 + lineIndex * 2);
        ctx.lineTo(4, -3.5 + lineIndex * 1.8);
        ctx.stroke();
      }
      ctx.restore();

      ctx.strokeStyle = "#7e6b48";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(11, 12);
      ctx.lineTo(18, -38);
      ctx.stroke();
      ctx.strokeStyle = enemy.accent;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(18, -42, 5, 0, TAU);
      ctx.moveTo(14, -42);
      ctx.lineTo(22, -42);
      ctx.moveTo(18, -46);
      ctx.lineTo(18, -38);
      ctx.stroke();
    } else if (enemy.type === "automaton") {
      const piston = Math.sin(game.time * 5.2 + enemy.seed) * 1.8;
      const charge = enemy.beamCasting ? 1 + Math.sin(game.time * 16) * 0.45 : 0;
      const strike = enemy.attackAnim > 0 ? Math.sin((1 - enemy.attackAnim / 0.25) * Math.PI) : 0;

      ctx.strokeStyle = "#211f1d";
      ctx.lineWidth = 7;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-10, 12);
      ctx.lineTo(-12, 23 + piston);
      ctx.moveTo(10, 12);
      ctx.lineTo(13, 23 - piston);
      ctx.stroke();
      ctx.strokeStyle = "#7d6a58";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-13, 21 + piston);
      ctx.lineTo(-17, 24 + piston);
      ctx.moveTo(14, 21 - piston);
      ctx.lineTo(18, 24 - piston);
      ctx.stroke();

      ctx.strokeStyle = "#665749";
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(-15, -13);
      ctx.lineTo(-27, -8 + piston * 0.4);
      ctx.lineTo(-30, 7);
      ctx.moveTo(15, -13);
      ctx.lineTo(27, -7 - piston * 0.4);
      ctx.lineTo(31, 8);
      ctx.stroke();
      ctx.fillStyle = "#2f2924";
      ctx.beginPath();
      ctx.arc(-31, 8, 5.2, 0, TAU);
      ctx.arc(32, 9, 5.2, 0, TAU);
      ctx.fill();
      ctx.strokeStyle = enemy.accent;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(-31, 8, 2.1 + charge * 0.5, 0, TAU);
      ctx.arc(32, 9, 2.1 + charge * 0.5, 0, TAU);
      ctx.stroke();

      ctx.fillStyle = "#24211f";
      ctx.beginPath();
      ctx.moveTo(-21, -15);
      ctx.lineTo(-17, -27);
      ctx.lineTo(-8, -31);
      ctx.lineTo(8, -31);
      ctx.lineTo(17, -27);
      ctx.lineTo(21, -15);
      ctx.lineTo(19, 13);
      ctx.lineTo(11, 18);
      ctx.lineTo(-11, 18);
      ctx.lineTo(-19, 13);
      ctx.closePath();
      ctx.fill();

      const shellGradient = ctx.createLinearGradient(0, -29, 0, 18);
      shellGradient.addColorStop(0, "#746356");
      shellGradient.addColorStop(0.28, enemy.color);
      shellGradient.addColorStop(0.72, "#3b3029");
      shellGradient.addColorStop(1, "#191817");
      ctx.fillStyle = shellGradient;
      ctx.beginPath();
      ctx.moveTo(-17, -12);
      ctx.lineTo(-13, -24);
      ctx.lineTo(-5, -28);
      ctx.lineTo(5, -28);
      ctx.lineTo(13, -24);
      ctx.lineTo(17, -12);
      ctx.lineTo(15, 11);
      ctx.lineTo(8, 14);
      ctx.lineTo(-8, 14);
      ctx.lineTo(-15, 11);
      ctx.closePath();
      ctx.fill();

      const furnace = ctx.createRadialGradient(0, -2, 0, 0, -2, 17 + charge * 2);
      furnace.addColorStop(0, "rgba(255, 236, 174, 0.95)");
      furnace.addColorStop(0.22, enemy.accent);
      furnace.addColorStop(0.5, "rgba(213, 79, 37, 0.4)");
      furnace.addColorStop(1, "rgba(213, 79, 37, 0)");
      ctx.fillStyle = furnace;
      ctx.fillRect(-20, -21, 40, 38);
      ctx.fillStyle = "#171716";
      ctx.beginPath();
      ctx.arc(0, -2, 9 + charge * 0.35, 0, TAU);
      ctx.fill();
      ctx.strokeStyle = "#a97948";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, -2, 8, 0, TAU);
      ctx.stroke();
      ctx.strokeStyle = enemy.accent;
      ctx.lineWidth = 1.1;
      for (let spoke = 0; spoke < 6; spoke += 1) {
        const spokeAngle = spoke / 6 * TAU + game.time * 0.5;
        ctx.beginPath();
        ctx.moveTo(Math.cos(spokeAngle) * 4, -2 + Math.sin(spokeAngle) * 4);
        ctx.lineTo(Math.cos(spokeAngle) * 7.5, -2 + Math.sin(spokeAngle) * 7.5);
        ctx.stroke();
      }

      ctx.fillStyle = "#171616";
      roundRectPath(ctx, -10, -27, 20, 15, 4);
      ctx.fill();
      ctx.fillStyle = "#5b4d40";
      ctx.beginPath();
      ctx.moveTo(-8, -25);
      ctx.lineTo(-5, -29);
      ctx.lineTo(5, -29);
      ctx.lineTo(8, -25);
      ctx.lineTo(7, -14);
      ctx.lineTo(-7, -14);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "rgba(227, 202, 169, 0.52)";
      ctx.beginPath();
      ctx.ellipse(0, -21.5, 4.8, 5.7, 0, 0, TAU);
      ctx.fill();
      ctx.fillStyle = "#2e2823";
      ctx.beginPath();
      ctx.arc(-1.8, -22, 0.75, 0, TAU);
      ctx.arc(1.8, -22, 0.75, 0, TAU);
      ctx.fill();
      ctx.strokeStyle = enemy.accent;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(-7, -18);
      ctx.lineTo(-2, -21);
      ctx.lineTo(2, -17);
      ctx.lineTo(8, -20);
      ctx.stroke();
      drawEnemyEyeGlow(-2, -22, "#ffcf86", 0.65, 0.75);
      drawEnemyEyeGlow(2, -22, "#ffcf86", 0.65, 0.75);

      ctx.fillStyle = "#3a312b";
      roundRectPath(ctx, -22, -15, 7, 18, 3);
      ctx.fill();
      roundRectPath(ctx, 15, -15, 7, 18, 3);
      ctx.fill();
      ctx.fillStyle = "#a97042";
      for (const side of [-1, 1]) {
        for (let vent = 0; vent < 3; vent += 1) {
          ctx.fillRect(side * 17 - 2, -11 + vent * 5, 4, 1.6);
        }
      }

      ctx.strokeStyle = "#a88662";
      ctx.lineWidth = 0.65;
      for (let rivet = 0; rivet < 10; rivet += 1) {
        const side = rivet % 2 ? -1 : 1;
        const y = -22 + Math.floor(rivet / 2) * 7;
        ctx.beginPath();
        ctx.arc(side * 13, y, 0.9, 0, TAU);
        ctx.stroke();
      }

      ctx.strokeStyle = "rgba(242, 130, 58, 0.76)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-11, -9);
      ctx.lineTo(-8, -4);
      ctx.lineTo(-12, 2);
      ctx.moveTo(11, -10);
      ctx.lineTo(8, -5);
      ctx.lineTo(12, 2);
      ctx.stroke();

      ctx.strokeStyle = "#604f40";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(-15, -9);
      ctx.lineTo(-25, -1 + strike * 3);
      ctx.moveTo(15, -9);
      ctx.lineTo(25 + strike * 5, -1 + strike * 6);
      ctx.stroke();
      ctx.fillStyle = "#292521";
      ctx.beginPath();
      ctx.moveTo(-28, -3 + strike * 3);
      ctx.lineTo(-34, 2 + strike * 3);
      ctx.lineTo(-30, 7 + strike * 3);
      ctx.lineTo(-24, 3 + strike * 3);
      ctx.closePath();
      ctx.moveTo(28 + strike * 5, -3 + strike * 6);
      ctx.lineTo(35 + strike * 5, 2 + strike * 6);
      ctx.lineTo(31 + strike * 5, 8 + strike * 6);
      ctx.lineTo(25 + strike * 5, 3 + strike * 6);
      ctx.closePath();
      ctx.fill();

      for (const side of [-1, 1]) {
        ctx.strokeStyle = "#5a4b3e";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(side * 8, 13);
        ctx.lineTo(side * 9, 20);
        ctx.stroke();
      }
    } else if (enemy.type === "moth") {
      const flap = 0.52 + Math.sin(game.time * 10.5 + enemy.seed) * 0.18;
      const hover = Math.sin(game.time * 3.5 + enemy.seed) * 1.2;
      ctx.translate(0, hover);

      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const wingGlow = ctx.createRadialGradient(0, -1, 0, 0, -1, 28);
      wingGlow.addColorStop(0, "rgba(177, 190, 255, 0.2)");
      wingGlow.addColorStop(0.6, "rgba(111, 126, 206, 0.1)");
      wingGlow.addColorStop(1, "rgba(70, 78, 150, 0)");
      ctx.fillStyle = wingGlow;
      ctx.fillRect(-30, -29, 60, 58);
      ctx.restore();

      ctx.fillStyle = "rgba(72, 79, 135, 0.38)";
      ctx.beginPath();
      ctx.ellipse(-12, -8, 18 * flap, 12, -0.48, 0, TAU);
      ctx.ellipse(12, -8, 18 * flap, 12, 0.48, 0, TAU);
      ctx.ellipse(-10, 7, 13 * flap, 8, 0.38, 0, TAU);
      ctx.ellipse(10, 7, 13 * flap, 8, -0.38, 0, TAU);
      ctx.fill();

      const wingGradientLeft = ctx.createLinearGradient(-24, -18, -2, 4);
      wingGradientLeft.addColorStop(0, "#9ba8dd");
      wingGradientLeft.addColorStop(0.45, enemy.color);
      wingGradientLeft.addColorStop(1, "#1d203a");
      ctx.fillStyle = wingGradientLeft;
      ctx.beginPath();
      ctx.moveTo(-2, -10);
      ctx.bezierCurveTo(-9, -26, -25, -26, -27 * flap - 2, -12);
      ctx.bezierCurveTo(-25, -3, -14, 0, -2, 3);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-2, 2);
      ctx.bezierCurveTo(-12, 6, -22, 8, -20 * flap - 2, 16);
      ctx.bezierCurveTo(-12, 18, -5, 12, 0, 8);
      ctx.closePath();
      ctx.fill();

      const wingGradientRight = ctx.createLinearGradient(24, -18, 2, 4);
      wingGradientRight.addColorStop(0, "#a8b4e9");
      wingGradientRight.addColorStop(0.45, enemy.color);
      wingGradientRight.addColorStop(1, "#1d203a");
      ctx.fillStyle = wingGradientRight;
      ctx.beginPath();
      ctx.moveTo(2, -10);
      ctx.bezierCurveTo(9, -26, 25, -26, 27 * flap + 2, -12);
      ctx.bezierCurveTo(25, -3, 14, 0, 2, 3);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(2, 2);
      ctx.bezierCurveTo(12, 6, 22, 8, 20 * flap + 2, 16);
      ctx.bezierCurveTo(12, 18, 5, 12, 0, 8);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = "rgba(225, 230, 255, 0.58)";
      ctx.lineWidth = 0.7;
      for (const side of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(side * 2, -8);
        ctx.quadraticCurveTo(side * 11, -15, side * 24 * flap, -13);
        ctx.moveTo(side * 2, -5);
        ctx.quadraticCurveTo(side * 13, -7, side * 22 * flap, -4);
        ctx.moveTo(side * 1.5, 5);
        ctx.quadraticCurveTo(side * 10, 9, side * 18 * flap, 14);
        ctx.stroke();
      }

      for (const side of [-1, 1]) {
        ctx.save();
        ctx.translate(side * 14 * flap, -9);
        ctx.rotate(side * 0.15);
        ctx.fillStyle = "rgba(31, 34, 61, 0.78)";
        ctx.beginPath();
        ctx.ellipse(0, 0, 6.8, 4.4, 0, 0, TAU);
        ctx.fill();
        ctx.fillStyle = enemy.accent;
        ctx.beginPath();
        ctx.ellipse(0, 0, 3.1, 2.2, 0, 0, TAU);
        ctx.fill();
        ctx.fillStyle = "#24273e";
        ctx.beginPath();
        ctx.ellipse(0, 0, 1.2, 2, 0, 0, TAU);
        ctx.fill();
        ctx.restore();
      }

      const bodyGradient = ctx.createLinearGradient(0, -18, 0, 17);
      bodyGradient.addColorStop(0, "#8994c8");
      bodyGradient.addColorStop(0.28, "#363b5c");
      bodyGradient.addColorStop(1, "#171a2b");
      ctx.fillStyle = bodyGradient;
      ctx.beginPath();
      ctx.ellipse(0, 0, 4.4, 12, 0, 0, TAU);
      ctx.fill();
      ctx.strokeStyle = "rgba(218, 222, 255, 0.62)";
      ctx.lineWidth = 0.65;
      ctx.beginPath();
      for (let segment = 0; segment < 5; segment += 1) {
        const y = -9 + segment * 4.2;
        ctx.moveTo(-3.6, y);
        ctx.quadraticCurveTo(0, y + 2, 3.6, y);
      }
      ctx.stroke();

      ctx.fillStyle = "#1c2034";
      ctx.beginPath();
      ctx.arc(0, -14, 4.6, 0, TAU);
      ctx.fill();
      drawEnemyEyeGlow(-2, -14.5, enemy.accent, 1.1, 0.85);
      drawEnemyEyeGlow(2, -14.5, enemy.accent, 1.1, 0.85);
      ctx.strokeStyle = enemy.accent;
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      ctx.moveTo(-2, -17);
      ctx.bezierCurveTo(-8, -24, -14, -23, -18, -19);
      ctx.moveTo(2, -17);
      ctx.bezierCurveTo(8, -24, 14, -23, 18, -19);
      ctx.stroke();
      ctx.fillStyle = enemy.accent;
      ctx.beginPath();
      ctx.arc(-18, -19, 1.2, 0, TAU);
      ctx.arc(18, -19, 1.2, 0, TAU);
      ctx.fill();

      ctx.strokeStyle = "#4b4f73";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      for (const side of [-1, 1]) {
        ctx.moveTo(side * 2.5, -5);
        ctx.lineTo(side * 9, -11 + Math.sin(game.time * 7 + side) * 1.2);
        ctx.moveTo(side * 3, 1);
        ctx.lineTo(side * 10, 3 + Math.cos(game.time * 8 + side) * 1.2);
        ctx.moveTo(side * 2.5, 7);
        ctx.lineTo(side * 8, 13 + Math.sin(game.time * 7.5 + side) * 1.1);
      }
      ctx.stroke();
    } else if (enemy.type === "royalguard") {
      const stride = Math.sin(game.time * 5.8 + enemy.seed) * 1.5;
      const thrust = enemy.attackAnim > 0 ? Math.sin((1 - enemy.attackAnim / 0.25) * Math.PI) : 0;
      ctx.fillStyle = "rgba(21, 19, 18, 0.82)";
      ctx.beginPath();
      ctx.moveTo(-19, 14);
      ctx.lineTo(-13, -18);
      ctx.quadraticCurveTo(0, -31, 13, -18);
      ctx.lineTo(19, 14);
      ctx.lineTo(10, 18);
      ctx.lineTo(4, 12);
      ctx.lineTo(-5, 19);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = "#2a2522";
      ctx.lineWidth = 5.5;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-8, 10);
      ctx.lineTo(-10 + stride, 22);
      ctx.moveTo(8, 10);
      ctx.lineTo(10 - stride, 22);
      ctx.stroke();
      ctx.fillStyle = "#a78651";
      ctx.fillRect(-15 + stride, 21, 9, 2.2);
      ctx.fillRect(6 - stride, 21, 9, 2.2);

      const plateGradient = ctx.createLinearGradient(0, -22, 0, 15);
      plateGradient.addColorStop(0, "#80725f");
      plateGradient.addColorStop(0.34, enemy.color);
      plateGradient.addColorStop(1, "#251e1d");
      ctx.fillStyle = plateGradient;
      ctx.beginPath();
      ctx.moveTo(-12, -18);
      ctx.lineTo(-16, -7);
      ctx.lineTo(-12, 11);
      ctx.lineTo(-5, 14);
      ctx.lineTo(0, 9);
      ctx.lineTo(6, 14);
      ctx.lineTo(13, 10);
      ctx.lineTo(16, -6);
      ctx.lineTo(11, -19);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = "#c0a36b";
      ctx.lineWidth = 1.15;
      ctx.beginPath();
      ctx.moveTo(-10, -11);
      ctx.lineTo(0, -6);
      ctx.lineTo(10, -11);
      ctx.moveTo(0, -6);
      ctx.lineTo(0, 10);
      ctx.moveTo(-12, 2);
      ctx.quadraticCurveTo(0, 7, 12, 2);
      ctx.stroke();
      for (let rib = 0; rib < 3; rib += 1) {
        ctx.strokeStyle = "rgba(218, 195, 146, 0.48)";
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(-8, 3 + rib * 3);
        ctx.quadraticCurveTo(0, 6 + rib * 2, 8, 3 + rib * 3);
        ctx.stroke();
      }

      ctx.fillStyle = "#25201d";
      ctx.beginPath();
      ctx.moveTo(-10, -21);
      ctx.lineTo(-7, -31);
      ctx.lineTo(0, -36);
      ctx.lineTo(8, -31);
      ctx.lineTo(11, -20);
      ctx.lineTo(5, -14);
      ctx.lineTo(-5, -14);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#c1a15f";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-8, -22);
      ctx.lineTo(8, -22);
      ctx.moveTo(0, -35);
      ctx.lineTo(0, -15);
      ctx.stroke();
      ctx.fillStyle = "#0d1110";
      ctx.fillRect(-6, -24, 12, 3.5);
      drawEnemyEyeGlow(-3, -22.3, enemy.accent, 0.85, 0.75);
      drawEnemyEyeGlow(3, -22.3, enemy.accent, 0.85, 0.75);

      ctx.fillStyle = enemy.accent;
      ctx.beginPath();
      ctx.moveTo(-2, -34);
      ctx.bezierCurveTo(-11, -43, -12, -50, -1, -46);
      ctx.bezierCurveTo(0, -51, 1, -51, 2, -46);
      ctx.bezierCurveTo(12, -50, 11, -42, 2, -34);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "rgba(111, 35, 31, 0.72)";
      ctx.beginPath();
      ctx.moveTo(0, -35);
      ctx.quadraticCurveTo(-7, -43, -3, -47);
      ctx.quadraticCurveTo(2, -43, 4, -35);
      ctx.closePath();
      ctx.fill();

      ctx.save();
      ctx.translate(-18 - thrust * 4, -1);
      ctx.rotate(-0.08);
      ctx.fillStyle = "#302824";
      ctx.beginPath();
      ctx.moveTo(-13, -18);
      ctx.lineTo(0, -14);
      ctx.lineTo(12, -19);
      ctx.lineTo(15, -12);
      ctx.lineTo(10, 12);
      ctx.lineTo(-8, 16);
      ctx.lineTo(-15, 2);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#b79861";
      ctx.lineWidth = 1.1;
      ctx.stroke();
      ctx.fillStyle = "#d1ae67";
      ctx.beginPath();
      ctx.moveTo(-1, -9);
      ctx.lineTo(4, -2);
      ctx.lineTo(1, 2);
      ctx.lineTo(5, 8);
      ctx.lineTo(-1, 6);
      ctx.lineTo(-6, 11);
      ctx.lineTo(-5, 3);
      ctx.lineTo(-9, -2);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#3c2926";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-5, -1);
      ctx.lineTo(-10, 1);
      ctx.moveTo(4, 1);
      ctx.lineTo(9, 3);
      ctx.stroke();
      ctx.restore();

      ctx.strokeStyle = "#b99a61";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(15, 17);
      ctx.lineTo(20 + thrust * 8, -42 + thrust * 12);
      ctx.stroke();
      ctx.fillStyle = "#d5b26c";
      ctx.beginPath();
      ctx.moveTo(20 + thrust * 8, -50 + thrust * 12);
      ctx.lineTo(15 + thrust * 8, -36 + thrust * 12);
      ctx.lineTo(20 + thrust * 8, -40 + thrust * 12);
      ctx.lineTo(25 + thrust * 8, -36 + thrust * 12);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#9b3e31";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(20 + thrust * 8, -38 + thrust * 12);
      ctx.lineTo(14 + thrust * 8, -32 + thrust * 12);
      ctx.lineTo(18 + thrust * 8, -28 + thrust * 12);
      ctx.stroke();

      ctx.strokeStyle = "#604b35";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(12, -7);
      ctx.lineTo(18 + thrust * 4, -16 + thrust * 5);
      ctx.stroke();
    } else if (enemy.type === "boss") {
      drawBossEnemy(enemy);
    }

    if (enemy.flash > 0) {
      const flash = clamp(enemy.flash / 0.1, 0, 1);
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.globalAlpha = flash * 0.28;
      ctx.strokeStyle = "#ffe8b2";
      ctx.lineWidth = enemy.type === "boss" ? 2.2 : 1.2;
      ctx.beginPath();
      ctx.ellipse(0, -enemy.radius * 0.24, enemy.radius * 0.72, enemy.radius * 0.96, 0, 0, TAU);
      ctx.stroke();
      ctx.globalAlpha = flash * 0.16;
      ctx.fillStyle = "#f3d9a3";
      ctx.beginPath();
      ctx.ellipse(0, -enemy.radius * 0.2, enemy.radius * 0.66, enemy.radius * 0.86, 0, 0, TAU);
      ctx.fill();
      ctx.globalAlpha = flash * 0.42;
      ctx.strokeStyle = enemy.accent;
      ctx.lineWidth = 0.8;
      for (let spark = 0; spark < 3; spark += 1) {
        const sparkAngle = enemy.hitAngle + Math.PI + (spark - 1) * 0.46;
        ctx.beginPath();
        ctx.moveTo(Math.cos(sparkAngle) * enemy.radius * 0.35, -4 + Math.sin(sparkAngle) * enemy.radius * 0.35);
        ctx.lineTo(Math.cos(sparkAngle) * enemy.radius * 0.88, -4 + Math.sin(sparkAngle) * enemy.radius * 0.88);
        ctx.stroke();
      }
      ctx.restore();
    }
    ctx.restore();

    const eliteTypes = new Set(["brute", "automaton", "royalguard"]);
    if ((enemy.hp < enemy.maxHp || eliteTypes.has(enemy.type) || enemy.type === "boss") && enemy.type !== "boss") {
      const width = enemy.type === "automaton" ? 52 : eliteTypes.has(enemy.type) ? 42 : 28;
      const y = enemy.y - enemy.radius - 12;
      ctx.fillStyle = "rgba(5, 7, 6, 0.75)";
      ctx.fillRect(enemy.x - width / 2, y, width, 3);
      ctx.fillStyle = "#9e493c";
      ctx.fillRect(enemy.x - width / 2, y, width * clamp(enemy.hp / enemy.maxHp, 0, 1), 3);
    }
  }

  function drawBossEnemy(enemy) {
    const pulse = enemy.pulse || 0;
    const cast = enemy.beamCasting ? 1 : 0;
    const castPulse = cast ? 0.65 + Math.sin(game.time * 14 + enemy.seed) * 0.25 : 0;
    const slam = enemy.attackAnim > 0 ? Math.sin((1 - enemy.attackAnim / 0.34) * Math.PI) : 0;

    if (pulse > 0) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.strokeStyle = `rgba(220, 186, 102, ${pulse * 0.82})`;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(0, 0, 58 + (0.55 - pulse) * 170, 0, TAU);
      ctx.stroke();
      ctx.strokeStyle = `rgba(255, 239, 190, ${pulse * 0.42})`;
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.arc(0, 0, 44 + (0.55 - pulse) * 120, 0, TAU);
      ctx.stroke();
      ctx.restore();
    }

    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.strokeStyle = `rgba(210, 181, 104, ${0.12 + castPulse * 0.2})`;
    ctx.lineWidth = 1.2;
    ctx.setLineDash([7, 9]);
    ctx.lineDashOffset = game.time * 22;
    ctx.beginPath();
    ctx.arc(0, -11, 56 + Math.sin(game.time * 2.2) * 2.5, 0, TAU);
    ctx.stroke();
    ctx.setLineDash([]);
    for (let sigil = 0; sigil < 6; sigil += 1) {
      const sigilAngle = game.time * 0.45 + sigil / 6 * TAU;
      const sigilRadius = 49 + Math.sin(game.time * 2 + sigil) * 2;
      const sx = Math.cos(sigilAngle) * sigilRadius;
      const sy = -11 + Math.sin(sigilAngle) * sigilRadius * 0.74;
      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate(sigilAngle + game.time * 0.8);
      ctx.globalAlpha = 0.18 + castPulse * 0.2;
      ctx.strokeStyle = enemy.accent;
      ctx.beginPath();
      ctx.moveTo(0, -4);
      ctx.lineTo(3.4, 0);
      ctx.lineTo(0, 4);
      ctx.lineTo(-3.4, 0);
      ctx.closePath();
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
    drawEnemyHalo(-43, 32 + Math.sin(game.time * 2.6) * 1.8, enemy.accent, enemy.seed, 0.85 + castPulse * 0.45);

    const cloakGradient = ctx.createLinearGradient(0, -54, 0, 36);
    cloakGradient.addColorStop(0, "#596059");
    cloakGradient.addColorStop(0.3, "#2b342f");
    cloakGradient.addColorStop(0.74, "#17201c");
    cloakGradient.addColorStop(1, "#090d0b");
    ctx.fillStyle = cloakGradient;
    ctx.beginPath();
    ctx.moveTo(-30, -39);
    ctx.quadraticCurveTo(-46, -20, -44, 18);
    ctx.lineTo(-38, 34);
    ctx.lineTo(-27, 27);
    ctx.lineTo(-20, 38);
    ctx.lineTo(-9, 29);
    ctx.lineTo(0, 39);
    ctx.lineTo(10, 28);
    ctx.lineTo(21, 37);
    ctx.lineTo(28, 26);
    ctx.lineTo(39, 33);
    ctx.lineTo(44, 16);
    ctx.quadraticCurveTo(45, -20, 30, -39);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = "rgba(186, 166, 116, 0.3)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-29, -27);
    ctx.quadraticCurveTo(-34, -5, -31, 25);
    ctx.moveTo(-17, -33);
    ctx.quadraticCurveTo(-21, 0, -16, 29);
    ctx.moveTo(0, -42);
    ctx.quadraticCurveTo(0, 0, 0, 31);
    ctx.moveTo(18, -33);
    ctx.quadraticCurveTo(22, 0, 17, 29);
    ctx.moveTo(30, -27);
    ctx.quadraticCurveTo(35, -4, 31, 24);
    ctx.stroke();

    ctx.fillStyle = "#1a211d";
    ctx.beginPath();
    ctx.moveTo(-23, -31);
    ctx.lineTo(-15, -48);
    ctx.lineTo(0, -55);
    ctx.lineTo(16, -47);
    ctx.lineTo(24, -28);
    ctx.lineTo(15, -4);
    ctx.lineTo(0, 9);
    ctx.lineTo(-15, -4);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#7c6846";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-18, -31);
    ctx.lineTo(0, -21);
    ctx.lineTo(18, -31);
    ctx.moveTo(-14, -18);
    ctx.lineTo(0, -9);
    ctx.lineTo(14, -18);
    ctx.moveTo(0, -21);
    ctx.lineTo(0, 7);
    ctx.stroke();

    ctx.strokeStyle = "#777060";
    ctx.lineWidth = 2;
    for (let rib = 0; rib < 4; rib += 1) {
      const ribY = -21 + rib * 5.7;
      ctx.beginPath();
      ctx.moveTo(-11, ribY);
      ctx.quadraticCurveTo(0, ribY + 3.8, 11, ribY);
      ctx.stroke();
    }
    ctx.strokeStyle = "rgba(225, 197, 126, 0.5)";
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.moveTo(-6, -27);
    ctx.lineTo(-9, -16);
    ctx.lineTo(-4, -9);
    ctx.moveTo(9, -23);
    ctx.lineTo(5, -14);
    ctx.lineTo(10, -5);
    ctx.moveTo(-2, 1);
    ctx.lineTo(3, 7);
    ctx.stroke();

    const chestGlow = ctx.createRadialGradient(0, -9, 0, 0, -9, 19 + castPulse * 7);
    chestGlow.addColorStop(0, "rgba(255, 238, 184, 0.94)");
    chestGlow.addColorStop(0.2, enemy.accent);
    chestGlow.addColorStop(0.52, "rgba(181, 129, 54, 0.28)");
    chestGlow.addColorStop(1, "rgba(181, 129, 54, 0)");
    ctx.fillStyle = chestGlow;
    ctx.fillRect(-25, -34, 50, 50);
    ctx.fillStyle = "#17201c";
    ctx.beginPath();
    ctx.moveTo(-8, -16);
    ctx.quadraticCurveTo(-10, -4, 0, 5);
    ctx.quadraticCurveTo(10, -4, 8, -16);
    ctx.lineTo(0, -22);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = enemy.accent;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = "#0a0d0b";
    ctx.beginPath();
    ctx.arc(0, -6, 3 + castPulse * 0.8, 0, TAU);
    ctx.fill();

    const armLift = cast ? 12 + Math.sin(game.time * 8) * 2 : slam * 11;
    ctx.strokeStyle = "#7f7461";
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-28, -28);
    ctx.lineTo(-40, -16 - armLift * 0.35);
    ctx.lineTo(-51, 18 - armLift * 0.18 + slam * 5);
    ctx.moveTo(28, -28);
    ctx.lineTo(40, -16 - armLift * 0.35);
    ctx.lineTo(51, 18 - armLift * 0.18 + slam * 5);
    ctx.stroke();
    ctx.strokeStyle = "#b2a180";
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(-39, -16 - armLift * 0.35);
    ctx.lineTo(-45, -11 - armLift * 0.25);
    ctx.moveTo(39, -16 - armLift * 0.35);
    ctx.lineTo(45, -11 - armLift * 0.25);
    ctx.stroke();

    for (const side of [-1, 1]) {
      const handX = side * 52;
      const handY = 19 - armLift * 0.18 + slam * 5;
      drawEnemyChain(handX, handY - 4, handX + side * 2, handY + 15, 5, "#9e8350", enemy.seed + side);
      ctx.save();
      ctx.translate(handX + side * 2, handY + 17);
      ctx.rotate(Math.sin(game.time * 2.2 + side) * 0.12);
      ctx.fillStyle = "#8e7547";
      ctx.beginPath();
      ctx.moveTo(-5, -4);
      ctx.quadraticCurveTo(-6, 1, -9, 7);
      ctx.lineTo(9, 7);
      ctx.quadraticCurveTo(6, 1, 5, -4);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = enemy.accent;
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(-6, 1);
      ctx.lineTo(6, 1);
      ctx.stroke();
      ctx.fillStyle = "#2b2418";
      ctx.beginPath();
      ctx.arc(0, 9, 2.2, 0, TAU);
      ctx.fill();
      ctx.restore();
    }

    ctx.fillStyle = "#111714";
    ctx.beginPath();
    ctx.ellipse(0, -44, 17, 18, 0, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = "#766749";
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.arc(0, -44, 15.5, 0, TAU);
    ctx.stroke();
    const maskGradient = ctx.createLinearGradient(0, -55, 0, -33);
    maskGradient.addColorStop(0, "#c3ad7a");
    maskGradient.addColorStop(1, "#65583e");
    ctx.fillStyle = maskGradient;
    ctx.beginPath();
    ctx.moveTo(-10, -53);
    ctx.lineTo(-5, -59);
    ctx.lineTo(5, -59);
    ctx.lineTo(11, -52);
    ctx.lineTo(8, -36);
    ctx.lineTo(2, -31);
    ctx.lineTo(-2, -31);
    ctx.lineTo(-9, -37);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#0d1210";
    ctx.fillRect(-7, -49, 14, 4);
    ctx.beginPath();
    ctx.moveTo(-4, -43);
    ctx.lineTo(0, -38);
    ctx.lineTo(4, -43);
    ctx.lineTo(0, -46);
    ctx.closePath();
    ctx.fill();
    drawEnemyEyeGlow(-4.2, -47, enemy.accent, 1.25, 1);
    drawEnemyEyeGlow(4.2, -47, enemy.accent, 1.25, 1);

    ctx.fillStyle = enemy.accent;
    ctx.beginPath();
    ctx.moveTo(-15, -57);
    ctx.lineTo(-23, -70);
    ctx.lineTo(-13, -66);
    ctx.lineTo(-8, -80);
    ctx.lineTo(-2, -66);
    ctx.lineTo(3, -82);
    ctx.lineTo(9, -66);
    ctx.lineTo(19, -75);
    ctx.lineTo(16, -56);
    ctx.lineTo(8, -61);
    ctx.lineTo(0, -58);
    ctx.lineTo(-8, -62);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#fff0bd";
    ctx.lineWidth = 0.7;
    ctx.beginPath();
    ctx.moveTo(-13, -65);
    ctx.lineTo(-8, -61);
    ctx.moveTo(3, -68);
    ctx.lineTo(9, -63);
    ctx.stroke();

    ctx.fillStyle = "#171d19";
    ctx.beginPath();
    ctx.moveTo(-26, 24);
    ctx.lineTo(-23, 34);
    ctx.lineTo(-12, 34);
    ctx.lineTo(-9, 25);
    ctx.closePath();
    ctx.moveTo(26, 24);
    ctx.lineTo(23, 34);
    ctx.lineTo(12, 34);
    ctx.lineTo(9, 25);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#9a865b";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-24, 30);
    ctx.lineTo(-12, 30);
    ctx.moveTo(24, 30);
    ctx.lineTo(12, 30);
    ctx.stroke();

    ctx.strokeStyle = "rgba(211, 181, 102, 0.62)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-9, -25);
    ctx.lineTo(-5, -20);
    ctx.lineTo(-9, -14);
    ctx.moveTo(8, -24);
    ctx.lineTo(12, -18);
    ctx.lineTo(8, -12);
    ctx.moveTo(-5, 2);
    ctx.lineTo(-2, 8);
    ctx.moveTo(4, 1);
    ctx.lineTo(7, 7);
    ctx.stroke();
  }

  function drawPickups(run) {
    for (const pickup of run.pickups) {
      const pulse = 1 + Math.sin(game.time * 5 + pickup.x * 0.02) * 0.12;
      ctx.save();
      ctx.translate(pickup.x, pickup.y);
      ctx.scale(pulse, pulse);
      if (pickup.kind === "health") {
        const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, 16);
        glow.addColorStop(0, "rgba(213, 87, 65, 0.3)");
        glow.addColorStop(1, "rgba(213, 87, 65, 0)");
        ctx.fillStyle = glow;
        ctx.fillRect(-18, -18, 36, 36);
        ctx.fillStyle = "#c46655";
        ctx.beginPath();
        ctx.arc(0, 0, 5, 0, TAU);
        ctx.fill();
        ctx.strokeStyle = "#f0c5a6";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(0, 0, 8, 0, TAU);
        ctx.stroke();
      } else {
        ctx.fillStyle = "#91bbc0";
        ctx.beginPath();
        ctx.moveTo(0, -5);
        ctx.lineTo(4, 0);
        ctx.lineTo(0, 5);
        ctx.lineTo(-4, 0);
        ctx.closePath();
        ctx.fill();
        ctx.globalAlpha = 0.38;
        ctx.strokeStyle = "#c1e1e1";
        ctx.beginPath();
        ctx.arc(0, 0, 8, 0, TAU);
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  function drawAfterimages(run) {
    for (const image of run.afterimages) {
      ctx.save();
      ctx.globalAlpha = (image.life / image.maxLife) * 0.22;
      ctx.translate(image.x, image.y);
      ctx.fillStyle = "#94c1c0";
      ctx.beginPath();
      ctx.ellipse(0, -3, 10, 15, 0, 0, TAU);
      ctx.fill();
      ctx.fillStyle = "#d1e8df";
      ctx.beginPath();
      ctx.arc(0, -15, 7, 0, TAU);
      ctx.fill();
      ctx.restore();
    }
  }

  function drawPlayerProjectiles(run) {
    for (const projectile of run.playerProjectiles) {
      ctx.save();
      ctx.translate(projectile.x, projectile.y);
      ctx.rotate(projectile.angle);
      if (projectile.kind === "orb") {
        const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, 20);
        glow.addColorStop(0, "rgba(213, 237, 229, 0.55)");
        glow.addColorStop(1, "rgba(129, 190, 184, 0)");
        ctx.fillStyle = glow;
        ctx.fillRect(-22, -22, 44, 44);
        ctx.fillStyle = "#d4e6d9";
        ctx.beginPath();
        ctx.arc(0, 0, 6, 0, TAU);
        ctx.fill();
      } else if (projectile.kind === "card") {
        ctx.rotate(Math.sin(game.time * 12 + projectile.x * 0.02) * 0.35);
        ctx.fillStyle = "rgba(25, 8, 12, 0.9)";
        roundRectPath(ctx, -6, -9, 12, 18, 2);
        ctx.fill();
        ctx.strokeStyle = "#d9bd7c";
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.fillStyle = "#d94b5e";
        ctx.beginPath();
        ctx.moveTo(0, -4);
        ctx.lineTo(2.8, 0);
        ctx.lineTo(0, 4);
        ctx.lineTo(-2.8, 0);
        ctx.closePath();
        ctx.fill();
        ctx.globalAlpha = 0.22;
        ctx.strokeStyle = "#ef6c77";
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(-18, 0);
        ctx.lineTo(-7, 0);
        ctx.stroke();
      } else if (projectile.kind === "dagger") {
        ctx.fillStyle = "#d9c9aa";
        ctx.beginPath();
        ctx.moveTo(15, 0);
        ctx.lineTo(2, -3.2);
        ctx.lineTo(-3, 0);
        ctx.lineTo(2, 3.2);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = "#b18747";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(-4, 0);
        ctx.lineTo(-9, 0);
        ctx.moveTo(-9, -4);
        ctx.lineTo(-9, 4);
        ctx.stroke();
        ctx.globalAlpha = 0.2;
        ctx.strokeStyle = "#ed6d7a";
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(-24, 0);
        ctx.lineTo(-7, 0);
        ctx.stroke();
      } else if (projectile.kind === "tentacle") {
        const pulse = Math.sin(game.time * 13 + projectile.y * 0.04) * 2;
        ctx.strokeStyle = "rgba(150, 203, 178, 0.2)";
        ctx.lineWidth = 13;
        ctx.beginPath();
        ctx.moveTo(-18, Math.sin(game.time * 11) * 3);
        ctx.bezierCurveTo(-8, -8 + pulse, 6, 8 - pulse, 15, 0);
        ctx.stroke();
        ctx.strokeStyle = "#88bfaa";
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(-18, Math.sin(game.time * 11) * 3);
        ctx.bezierCurveTo(-8, -8 + pulse, 6, 8 - pulse, 15, 0);
        ctx.stroke();
        ctx.fillStyle = "#d9c57c";
        ctx.beginPath();
        ctx.ellipse(5, 0, 4, 2.4, 0, 0, TAU);
        ctx.fill();
        ctx.fillStyle = "#18211c";
        ctx.fillRect(5, -0.8, 1.5, 1.6);
      } else if (projectile.kind === "thorn") {
        ctx.strokeStyle = "rgba(189, 222, 163, 0.22)";
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(-28, 0);
        ctx.lineTo(10, 0);
        ctx.stroke();
        ctx.strokeStyle = "#a8c27d";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(-13, 0);
        ctx.lineTo(15, 0);
        ctx.stroke();
        ctx.fillStyle = "#dce6a9";
        ctx.beginPath();
        ctx.moveTo(17, 0);
        ctx.lineTo(8, -4);
        ctx.lineTo(9, 0);
        ctx.lineTo(8, 4);
        ctx.closePath();
        ctx.fill();
        ctx.lineWidth = 1.3;
        ctx.strokeStyle = "#77945c";
        for (const offset of [-7, -1, 5]) {
          ctx.beginPath();
          ctx.moveTo(offset, 0);
          ctx.lineTo(offset + 4, -5);
          ctx.moveTo(offset + 1, 0);
          ctx.lineTo(offset + 5, 5);
          ctx.stroke();
        }
      } else if (projectile.kind === "leaf") {
        ctx.fillStyle = "rgba(185, 220, 132, 0.22)";
        ctx.beginPath();
        ctx.ellipse(-11, 0, 20, 7, 0, 0, TAU);
        ctx.fill();
        ctx.fillStyle = "#b9d98e";
        ctx.beginPath();
        ctx.moveTo(14, 0);
        ctx.bezierCurveTo(4, -8, -9, -5, -12, 0);
        ctx.bezierCurveTo(-5, 7, 5, 7, 14, 0);
        ctx.fill();
        ctx.strokeStyle = "#637d4b";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(-10, 0);
        ctx.lineTo(11, 0);
        ctx.stroke();
      } else if (projectile.kind === "foxfire") {
        const flicker = Math.sin(game.time * 17 + projectile.x) * 2;
        const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, 23);
        glow.addColorStop(0, "rgba(225, 245, 255, 0.65)");
        glow.addColorStop(0.4, "rgba(104, 178, 223, 0.25)");
        glow.addColorStop(1, "rgba(74, 115, 190, 0)");
        ctx.fillStyle = glow;
        ctx.fillRect(-24, -24, 48, 48);
        ctx.fillStyle = "#dcecf4";
        ctx.beginPath();
        ctx.moveTo(13, 0);
        ctx.bezierCurveTo(5, -9 - flicker, -7, -5, -10, 0);
        ctx.bezierCurveTo(-5, 7 + flicker, 5, 8, 13, 0);
        ctx.fill();
        ctx.fillStyle = "#80b9df";
        ctx.beginPath();
        ctx.ellipse(-2, 0, 9, 4, 0, 0, TAU);
        ctx.fill();
      } else if (projectile.kind === "talisman") {
        ctx.globalAlpha = 0.26;
        ctx.fillStyle = "#e6d7b0";
        ctx.fillRect(-22, -8, 34, 16);
        ctx.globalAlpha = 1;
        ctx.fillStyle = "#e8dfc7";
        ctx.fillRect(-10, -12, 20, 24);
        ctx.strokeStyle = "#a32f35";
        ctx.lineWidth = 1.5;
        ctx.strokeRect(-8.5, -10.5, 17, 21);
        ctx.beginPath();
        ctx.moveTo(0, -7);
        ctx.lineTo(0, 7);
        ctx.moveTo(-5, -3);
        ctx.lineTo(5, 3);
        ctx.moveTo(5, -3);
        ctx.lineTo(-5, 3);
        ctx.stroke();
        ctx.fillStyle = "#d64246";
        ctx.beginPath();
        ctx.arc(0, 0, 2.2, 0, TAU);
        ctx.fill();
      } else if (projectile.kind === "sand") {
        ctx.strokeStyle = "rgba(228, 188, 85, 0.18)";
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(-30, 0);
        ctx.lineTo(10, 0);
        ctx.stroke();
        for (let i = 0; i < 6; i += 1) {
          const size = 1 + (i % 3);
          ctx.globalAlpha = 0.32 + i * 0.1;
          ctx.fillStyle = i % 2 ? "#f0ce75" : "#b98a3f";
          ctx.beginPath();
          ctx.arc(-24 + i * 7, Math.sin(game.time * 18 + i) * 5, size, 0, TAU);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        ctx.strokeStyle = "#f0d07d";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(-8, -5);
        ctx.lineTo(15, 0);
        ctx.lineTo(-8, 5);
        ctx.stroke();
      } else if (projectile.kind === "wolf") {
        ctx.fillStyle = "rgba(224, 175, 65, 0.2)";
        ctx.beginPath();
        ctx.ellipse(-12, 0, 27, 12, 0, 0, TAU);
        ctx.fill();
        ctx.fillStyle = "#e0b34c";
        ctx.beginPath();
        ctx.moveTo(16, 0);
        ctx.lineTo(7, -8);
        ctx.lineTo(-9, -6);
        ctx.lineTo(-18, 0);
        ctx.lineTo(-7, 6);
        ctx.lineTo(8, 7);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = "#e7ca82";
        ctx.beginPath();
        ctx.moveTo(4, -6);
        ctx.lineTo(6, -13);
        ctx.lineTo(11, -7);
        ctx.moveTo(4, 6);
        ctx.lineTo(6, 13);
        ctx.lineTo(11, 7);
        ctx.fill();
        ctx.fillStyle = "#72d8ef";
        ctx.beginPath();
        ctx.arc(11, -3, 1.3, 0, TAU);
        ctx.arc(11, 3, 1.3, 0, TAU);
        ctx.fill();
      } else if (projectile.kind === "dragon") {
        const flame = ctx.createRadialGradient(0, 0, 0, 0, 0, 26);
        flame.addColorStop(0, "rgba(255, 236, 168, 0.8)");
        flame.addColorStop(0.35, "rgba(239, 163, 54, 0.45)");
        flame.addColorStop(1, "rgba(171, 63, 24, 0)");
        ctx.fillStyle = flame;
        ctx.fillRect(-28, -28, 56, 56);
        ctx.fillStyle = "#f1c45e";
        ctx.beginPath();
        ctx.moveTo(18, 0);
        ctx.lineTo(4, -9);
        ctx.lineTo(-7, -5);
        ctx.lineTo(-19, -2);
        ctx.lineTo(-7, 3);
        ctx.lineTo(4, 9);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = "#a84326";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(13, -5);
        ctx.lineTo(-2, -1);
        ctx.moveTo(13, 5);
        ctx.lineTo(-2, 1);
        ctx.stroke();
        ctx.fillStyle = "#fff2bb";
        ctx.beginPath();
        ctx.arc(10, 0, 2, 0, TAU);
        ctx.fill();
      } else if (projectile.kind === "bullet") {
        ctx.strokeStyle = "rgba(246, 223, 164, 0.28)";
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(-38, 0);
        ctx.lineTo(15, 0);
        ctx.stroke();
        ctx.strokeStyle = "#fff0c7";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(-17, 0);
        ctx.lineTo(17, 0);
        ctx.stroke();
        ctx.fillStyle = "#fff8dc";
        ctx.beginPath();
        ctx.arc(17, 0, 2.2, 0, TAU);
        ctx.fill();
      } else if (projectile.kind === "gu") {
        ctx.fillStyle = "rgba(136, 157, 232, 0.2)";
        ctx.beginPath();
        ctx.ellipse(-10, 0, 20, 9, 0, 0, TAU);
        ctx.fill();
        ctx.fillStyle = "#93a9e9";
        ctx.beginPath();
        ctx.ellipse(2, 0, 8, 4.5, 0, 0, TAU);
        ctx.fill();
        ctx.fillStyle = "rgba(205, 224, 255, 0.68)";
        ctx.beginPath();
        ctx.ellipse(-2, -4, 7, 2.5, -0.55, 0, TAU);
        ctx.ellipse(-2, 4, 7, 2.5, 0.55, 0, TAU);
        ctx.fill();
        ctx.strokeStyle = "#c8d7ff";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(7, 0);
        ctx.lineTo(13, -3);
        ctx.moveTo(7, 0);
        ctx.lineTo(13, 3);
        ctx.stroke();
      } else {
        ctx.strokeStyle = "rgba(213, 205, 167, 0.45)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-13, 0);
        ctx.lineTo(11, 0);
        ctx.stroke();
        ctx.strokeStyle = "#e0d19d";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(7, 0);
        ctx.lineTo(14, 0);
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  function drawEnemyProjectiles(run) {
    for (const projectile of run.enemyProjectiles) {
      const projectileAngle = projectile.angle || Math.atan2(projectile.vy, projectile.vx);
      const speed = Math.hypot(projectile.vx || 0, projectile.vy || 0);
      if ((projectile.age || 0) > 0.015 && speed > 20) {
        const trailLength =
          projectile.kind === "bell"
            ? 30
            : projectile.kind === "moth"
              ? 34
              : projectile.kind === "bone"
                ? 38
                : 31;
        const trailWidth = projectile.kind === "bell" ? 5.5 : projectile.kind === "moth" ? 6 : 3.2;
        const directionX = Math.cos(projectileAngle);
        const directionY = Math.sin(projectileAngle);
        const normalX = -directionY;
        const normalY = directionX;
        const tailX = projectile.x - directionX * trailLength;
        const tailY = projectile.y - directionY * trailLength;
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        ctx.fillStyle = projectile.color;
        ctx.globalAlpha = projectile.kind === "moth" ? 0.16 : 0.2;
        ctx.beginPath();
        ctx.moveTo(
          projectile.x + normalX * trailWidth,
          projectile.y + normalY * trailWidth
        );
        ctx.lineTo(tailX, tailY);
        ctx.lineTo(
          projectile.x - normalX * trailWidth,
          projectile.y - normalY * trailWidth
        );
        ctx.closePath();
        ctx.fill();
        ctx.globalAlpha = projectile.kind === "bell" ? 0.56 : 0.42;
        ctx.strokeStyle = projectile.kind === "moth" ? "#dde6ff" : "#f4e6bd";
        ctx.lineWidth = projectile.kind === "bell" ? 1.2 : 0.8;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(projectile.x - directionX * 3, projectile.y - directionY * 3);
        ctx.lineTo(
          projectile.x - directionX * trailLength * 0.72,
          projectile.y - directionY * trailLength * 0.72
        );
        ctx.stroke();
        ctx.restore();
      }
      ctx.save();
      ctx.translate(projectile.x, projectile.y);
      ctx.rotate(projectileAngle);
      if (projectile.kind === "bell") {
        const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, 18);
        glow.addColorStop(0, "rgba(218, 179, 91, 0.38)");
        glow.addColorStop(1, "rgba(218, 179, 91, 0)");
        ctx.fillStyle = glow;
        ctx.fillRect(-20, -20, 40, 40);
        ctx.fillStyle = projectile.color;
        ctx.beginPath();
        ctx.moveTo(-4, -6);
        ctx.quadraticCurveTo(0, -10, 4, -6);
        ctx.lineTo(6, 4);
        ctx.quadraticCurveTo(0, 8, -6, 4);
        ctx.closePath();
        ctx.fill();
      } else if (projectile.kind === "bone") {
        ctx.globalCompositeOperation = "lighter";
        ctx.fillStyle = projectile.color;
        ctx.beginPath();
        ctx.moveTo(8, 0);
        ctx.lineTo(-2, -4);
        ctx.lineTo(-7, 0);
        ctx.lineTo(-2, 4);
        ctx.closePath();
        ctx.fill();
        ctx.globalAlpha = 0.35;
        ctx.strokeStyle = projectile.color;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(-14, 0);
        ctx.lineTo(-5, 0);
        ctx.stroke();
      } else if (projectile.kind === "moth") {
        const wing = 5 + Math.sin(game.time * 18 + projectile.x * 0.02) * 2;
        ctx.globalCompositeOperation = "lighter";
        ctx.fillStyle = projectile.color;
        ctx.beginPath();
        ctx.ellipse(-2, -wing, 6, wing, -0.45, 0, TAU);
        ctx.ellipse(-2, wing, 6, wing, 0.45, 0, TAU);
        ctx.fill();
        ctx.globalAlpha = 0.34;
        ctx.strokeStyle = projectile.color;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(-8, 0);
        ctx.lineTo(-21, 0);
        ctx.stroke();
      } else {
        ctx.strokeStyle = projectile.color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-10, 0);
        ctx.lineTo(9, 0);
        ctx.stroke();
        ctx.fillStyle = projectile.color;
        ctx.beginPath();
        ctx.moveTo(9, 0);
        ctx.lineTo(4, -3);
        ctx.lineTo(4, 3);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }
  }

  function drawSimpleRadialBasicAttackVfx(particle, alpha) {
    const progress = clamp(1 - alpha, 0, 1);
    const eased = 1 - Math.pow(1 - progress, 2.4);
    const radius = particle.radius * (0.22 + eased * 0.72);
    const direction = Number.isFinite(particle.angle) ? particle.angle : 0;
    const primary = particle.color || "#e8dcc0";
    const secondary = particle.secondary || "#f1dfb0";

    ctx.save();
    ctx.translate(particle.x, particle.y);
    ctx.globalCompositeOperation = "lighter";
    ctx.lineCap = "round";
    ctx.shadowColor = primary;
    ctx.shadowBlur = 4;
    ctx.strokeStyle = secondary;
    ctx.globalAlpha = alpha * 0.32;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.88, direction - 1.2, direction + 1.2);
    ctx.stroke();

    for (let index = 0; index < 6; index += 1) {
      const angle = direction + (index / 6) * TAU + particle.seed * 0.03;
      const inner = radius * (index % 2 === 0 ? 0.24 : 0.38);
      const outer = radius * (index % 2 === 0 ? 0.78 : 0.62);
      ctx.globalAlpha = alpha * (index % 2 === 0 ? 0.24 : 0.16);
      ctx.strokeStyle = index % 2 === 0 ? primary : secondary;
      ctx.lineWidth = index % 2 === 0 ? 1.15 : 0.7;
      ctx.beginPath();
      ctx.moveTo(Math.cos(angle) * inner, Math.sin(angle) * inner);
      ctx.lineTo(Math.cos(angle) * outer, Math.sin(angle) * outer);
      ctx.stroke();
    }

    ctx.globalAlpha = alpha * 0.18;
    ctx.strokeStyle = primary;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.9, direction - 0.28, direction + 0.28);
    ctx.stroke();
    ctx.restore();
  }

  function drawRadialBasicAttackVfx(particle, alpha) {
    if (particle.simple !== false) {
      drawSimpleRadialBasicAttackVfx(particle, alpha);
      return;
    }
    const progress = clamp(1 - alpha, 0, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const radius = particle.radius * (0.14 + eased * 0.86);
    const inner = Math.max(7, particle.radius * (0.06 + eased * 0.32));
    const spin = particle.seed + progress * (particle.motif === "gensai" ? 1.8 : 0.72);
    const primary = particle.color;
    const secondary = particle.secondary || "#f1dfb0";
    const ray = (angle, from, to, width = 1.4, opacity = 0.8) => {
      ctx.globalAlpha = alpha * opacity;
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.moveTo(Math.cos(angle) * from, Math.sin(angle) * from);
      ctx.lineTo(Math.cos(angle) * to, Math.sin(angle) * to);
      ctx.stroke();
    };
    const ring = (r, width = 2, opacity = 0.7, start = 0, end = TAU) => {
      ctx.globalAlpha = alpha * opacity;
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.arc(0, 0, Math.max(1, r), start, end);
      ctx.stroke();
    };

    ctx.save();
    ctx.translate(particle.x, particle.y);
    ctx.rotate(particle.angle * 0.08);
    ctx.globalCompositeOperation = "lighter";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.shadowColor = primary;
    ctx.shadowBlur = 13;
    ctx.strokeStyle = primary;
    ctx.fillStyle = primary;

    ctx.globalAlpha = alpha * 0.13;
    ctx.lineWidth = Math.max(8, particle.radius * 0.07);
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.96, 0, TAU);
    ctx.stroke();
    ring(inner, 1, 0.55, -spin, TAU - spin);
    ring(radius, 1.5, 0.65);

    if (particle.motif === "wujin") {
      ctx.lineCap = "butt";
      for (let i = 0; i < 6; i += 1) {
        const angle = spin + (i / 6) * TAU;
        ray(angle - 0.11, inner * 0.7, radius * 0.98, 5.5, 0.22);
        ctx.globalAlpha = alpha * 0.88;
        ctx.strokeStyle = i % 2 === 0 ? "#f7f1df" : primary;
        ctx.lineWidth = i % 2 === 0 ? 2.2 : 1.2;
        ctx.beginPath();
        ctx.arc(0, 0, radius * (0.48 + i * 0.075), angle - 0.42, angle + 0.34);
        ctx.stroke();
      }
      ctx.strokeStyle = secondary;
      ray(spin - 0.7, inner, radius * 1.02, 1.2, 0.7);
      ray(spin + 2.25, inner, radius * 1.02, 1.2, 0.7);
    } else if (particle.motif === "feideng") {
      ctx.strokeStyle = secondary;
      for (let i = 0; i < 12; i += 1) {
        const angle = spin + (i / 12) * TAU;
        ctx.save();
        ctx.rotate(angle);
        ctx.translate(radius * 0.76, 0);
        ctx.globalAlpha = alpha * (i % 3 === 0 ? 0.9 : 0.62);
        ctx.lineWidth = 1;
        ctx.fillStyle = i % 3 === 0 ? secondary : primary;
        ctx.fillRect(-2.2, -4.2, 4.4, 8.4);
        ctx.strokeRect(-2.2, -4.2, 4.4, 8.4);
        ctx.restore();
      }
      ctx.strokeStyle = primary;
      for (let i = 0; i < 8; i += 1) {
        const angle = spin - i * 0.12;
        ctx.globalAlpha = alpha * 0.48;
        ctx.beginPath();
        ctx.arc(0, 0, radius * 0.92, angle, angle + 0.16);
        ctx.stroke();
      }
      for (let i = 0; i < 5; i += 1) {
        const angle = -spin * 0.8 + (i / 5) * TAU;
        ctx.globalAlpha = alpha * (0.65 + (i % 2) * 0.2);
        ctx.beginPath();
        ctx.arc(Math.cos(angle) * radius * 0.36, Math.sin(angle) * radius * 0.36, 2.4, 0, TAU);
        ctx.fill();
      }
    } else if (particle.motif === "seville") {
      ctx.strokeStyle = "#eef5ef";
      for (let i = 0; i < 12; i += 1) {
        const angle = spin + (i / 12) * TAU;
        ray(angle, inner, radius * (i % 2 === 0 ? 1.02 : 0.87), i % 2 === 0 ? 1.8 : 0.9, 0.82);
      }
      ctx.strokeStyle = primary;
      for (let i = 0; i < 4; i += 1) {
        const angle = spin * 0.55 + i * (TAU / 4);
        ctx.globalAlpha = alpha * 0.8;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(0, 0, radius * 0.64, angle, angle + 0.72);
        ctx.stroke();
        ctx.globalAlpha = alpha * 0.34;
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.arc(0, 0, radius * 0.62, angle + 0.06, angle + 0.62);
        ctx.stroke();
      }
      ring(radius * 0.48, 1, 0.8, spin, spin + Math.PI * 1.55);
    } else if (particle.motif === "auguste") {
      ctx.strokeStyle = secondary;
      ctx.setLineDash([5, 9]);
      ctx.lineDashOffset = -game.time * 28;
      ring(radius * 0.82, 1.6, 0.62, spin, TAU + spin);
      ctx.setLineDash([]);
      for (let i = 0; i < 10; i += 1) {
        const angle = -spin + (i / 10) * TAU;
        ctx.save();
        ctx.rotate(angle);
        ctx.translate(radius * 0.68, 0);
        ctx.globalAlpha = alpha * 0.78;
        ctx.strokeStyle = i % 2 ? secondary : primary;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(-4, -3);
        ctx.lineTo(0, -6);
        ctx.lineTo(4, -2);
        ctx.lineTo(1, 4);
        ctx.lineTo(-3, 5);
        ctx.lineTo(-1, 0);
        ctx.stroke();
        ctx.restore();
      }
      ctx.strokeStyle = primary;
      for (let i = 0; i < 5; i += 1) {
        const angle = spin + (i / 5) * TAU;
        const sideAngle = angle + Math.PI / 2;
        ctx.globalAlpha = alpha * 0.46;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(Math.cos(angle) * inner, Math.sin(angle) * inner);
        ctx.quadraticCurveTo(
          Math.cos(sideAngle) * radius * 0.42,
          Math.sin(sideAngle) * radius * 0.42,
          Math.cos(angle) * radius * 0.94,
          Math.sin(angle) * radius * 0.94
        );
        ctx.stroke();
      }
    } else if (particle.motif === "seranthia") {
      ctx.strokeStyle = primary;
      for (let i = 0; i < 10; i += 1) {
        const angle = spin + (i / 10) * TAU;
        ray(angle, radius * 0.48, radius * 0.99, 2.2, 0.58);
        ray(angle + 0.07, radius * 0.7, radius * 0.82, 1, 0.85);
        ray(angle - 0.07, radius * 0.74, radius * 0.86, 1, 0.85);
      }
      for (let i = 0; i < 8; i += 1) {
        const angle = -spin * 0.7 + (i / 8) * TAU;
        ctx.save();
        ctx.rotate(angle);
        ctx.translate(radius * 0.72, 0);
        ctx.globalAlpha = alpha * 0.58;
        ctx.fillStyle = i % 2 ? "#e9e0ad" : primary;
        ctx.beginPath();
        ctx.ellipse(0, 0, 7, 2.8, 0.5, 0, TAU);
        ctx.fill();
        ctx.restore();
      }
      ring(radius * 0.5, 1.4, 0.72, spin, TAU + spin);
      ring(radius * 0.68, 0.8, 0.4, -spin, Math.PI * 1.7 - spin);
    } else if (particle.motif === "gensai") {
      ctx.strokeStyle = "#ecf8f5";
      for (let i = 0; i < 4; i += 1) {
        const angle = spin + i * (TAU / 4);
        ctx.globalAlpha = alpha * 0.9;
        ctx.lineWidth = i % 2 ? 2 : 3.4;
        ctx.beginPath();
        ctx.arc(0, 0, radius * 0.79, angle - 0.5, angle + 0.54);
        ctx.stroke();
        ctx.globalAlpha = alpha * 0.26;
        ctx.lineWidth = 13;
        ctx.beginPath();
        ctx.arc(0, 0, radius * 0.77, angle - 0.42, angle + 0.48);
        ctx.stroke();
      }
      ctx.strokeStyle = primary;
      ray(spin - Math.PI * 0.72, inner, radius * 1.06, 1.4, 0.7);
      ray(spin + Math.PI * 0.28, inner, radius * 1.06, 1.4, 0.7);
      ctx.globalAlpha = alpha * 0.38;
      ctx.lineWidth = 1;
      for (let i = -2; i <= 2; i += 1) {
        const offset = i * 13;
        ctx.beginPath();
        ctx.moveTo(-radius * 0.64, offset);
        ctx.lineTo(radius * 0.64, offset - 5);
        ctx.stroke();
      }
    } else if (particle.motif === "yuki") {
      ctx.strokeStyle = primary;
      ring(radius * 0.9, 2.4, 0.7, spin, Math.PI * 1.7 + spin);
      ctx.strokeStyle = "#f0a15c";
      for (let i = 0; i < 8; i += 1) {
        const angle = spin + (i / 8) * TAU;
        const x = Math.cos(angle) * radius * 0.67;
        const y = Math.sin(angle) * radius * 0.67;
        ctx.globalAlpha = alpha * (0.62 + (i % 2) * 0.2);
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.quadraticCurveTo(x + Math.cos(angle + 0.9) * 15, y + Math.sin(angle + 0.9) * 15, x - Math.cos(angle) * 9, y - Math.sin(angle) * 9);
        ctx.stroke();
        ctx.fillStyle = i % 3 === 0 ? "#f3e3bd" : primary;
        ctx.beginPath();
        ctx.arc(x, y, 2.8, 0, TAU);
        ctx.fill();
      }
      ctx.strokeStyle = "#f0e6ca";
      for (let i = 0; i < 6; i += 1) {
        const angle = -spin + (i / 6) * TAU;
        ctx.save();
        ctx.rotate(angle);
        ctx.translate(radius * 0.43, 0);
        ctx.globalAlpha = alpha * 0.75;
        ctx.strokeRect(-3, -6, 6, 12);
        ctx.beginPath();
        ctx.moveTo(-2, -2);
        ctx.lineTo(2, 2);
        ctx.moveTo(2, -2);
        ctx.lineTo(-2, 3);
        ctx.stroke();
        ctx.restore();
      }
    } else if (particle.motif === "qasem") {
      ctx.strokeStyle = secondary;
      for (let i = 0; i < 16; i += 1) {
        const angle = spin + (i / 16) * TAU;
        ray(angle, radius * (i % 2 ? 0.78 : 0.64), radius * (i % 2 ? 1.02 : 0.9), i % 2 ? 1 : 2, 0.72);
      }
      ctx.fillStyle = "#f0cd72";
      for (let i = 0; i < 18; i += 1) {
        const angle = particle.seed + i * 2.399 + progress * (0.8 + (i % 3) * 0.12);
        const r = radius * (0.22 + (i % 7) * 0.1);
        ctx.globalAlpha = alpha * (0.35 + (i % 4) * 0.12);
        ctx.beginPath();
        ctx.arc(Math.cos(angle) * r, Math.sin(angle) * r, 1.4 + (i % 2), 0, TAU);
        ctx.fill();
      }
      ctx.strokeStyle = primary;
      for (let branch = 0; branch < 3; branch += 1) {
        const angle = -spin * 0.5 + branch * (TAU / 3);
        ctx.globalAlpha = alpha * 0.76;
        ctx.lineWidth = 2.2 - branch * 0.35;
        ctx.beginPath();
        ctx.arc(0, 0, radius * (0.62 + branch * 0.08), angle, angle + 0.54);
        ctx.stroke();
      }
    } else if (particle.motif === "admetos") {
      ring(radius * 0.93, 12, 0.19);
      ring(radius * 0.93, 2.4, 0.8);
      ring(radius * 0.66, 1, 0.52, spin, Math.PI * 1.76 + spin);
      ctx.strokeStyle = secondary;
      for (let i = 0; i < 16; i += 1) {
        const angle = spin + (i / 16) * TAU;
        ray(angle, radius * (i % 4 === 0 ? 0.7 : 0.84), radius * 0.99, i % 4 === 0 ? 2.2 : 0.9, 0.76);
      }
      for (let i = 0; i < 4; i += 1) {
        const angle = spin + i * (TAU / 4);
        ray(angle, inner, radius * 1.06, 1.6, 0.74);
        ctx.save();
        ctx.rotate(angle);
        ctx.translate(radius * 1.06, 0);
        ctx.globalAlpha = alpha * 0.9;
        ctx.fillStyle = "#e5d8bd";
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(-7, -3.8);
        ctx.lineTo(-7, 3.8);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
    } else if (particle.motif === "valerian") {
      ctx.strokeStyle = primary;
      for (let layer = 0; layer < 3; layer += 1) {
        ctx.globalAlpha = alpha * (0.76 - layer * 0.17);
        ctx.lineWidth = 3.2 - layer * 0.65;
        ctx.beginPath();
        const r = radius * (0.92 - layer * 0.12);
        for (let i = 0; i <= 48; i += 1) {
          const angle = (i / 48) * TAU;
          const jag = Math.sin(angle * 9 + layer * 1.8 + spin) * (5 + layer * 2);
          const x = Math.cos(angle) * (r + jag);
          const y = Math.sin(angle) * (r + jag);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.stroke();
      }
      ctx.strokeStyle = "#f0c85e";
      for (let i = 0; i < 6; i += 1) {
        const angle = spin + (i / 6) * TAU;
        ray(angle, radius * 0.38, radius * 0.96, 2, 0.72);
        ray(angle + 0.13, radius * 0.48, radius * 0.88, 1.1, 0.62);
        ray(angle - 0.13, radius * 0.45, radius * 0.84, 1.1, 0.62);
      }
    } else if (particle.motif === "jesse") {
      ctx.strokeStyle = "#f6dfb0";
      for (let i = 0; i < 10; i += 1) {
        const angle = spin + (i / 10) * TAU;
        ray(angle, inner, radius * 1.04, i % 2 ? 0.9 : 1.8, 0.78);
      }
      ctx.strokeStyle = primary;
      ctx.setLineDash([13, 5]);
      ctx.lineDashOffset = -game.time * 44;
      ring(radius * 0.84, 1.6, 0.72, spin, TAU + spin);
      ctx.setLineDash([]);
      for (let i = 0; i < 5; i += 1) {
        const angle = -spin + (i / 5) * TAU;
        const smokeRadius = radius * (0.32 + i * 0.1);
        ctx.globalAlpha = alpha * (0.2 + i * 0.06);
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(Math.cos(angle) * smokeRadius, Math.sin(angle) * smokeRadius, 8 + i * 2, angle, angle + 2.2);
        ctx.stroke();
      }
      ctx.strokeStyle = secondary;
      ctx.globalAlpha = alpha * 0.9;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-radius * 0.12, 0);
      ctx.lineTo(radius * 0.12, 0);
      ctx.moveTo(0, -radius * 0.12);
      ctx.lineTo(0, radius * 0.12);
      ctx.stroke();
    } else if (particle.motif === "zhuheng") {
      ctx.strokeStyle = primary;
      for (let layer = 0; layer < 3; layer += 1) {
        ring(radius * (0.84 + layer * 0.08), 1.8 - layer * 0.35, 0.62 - layer * 0.14, spin + layer, TAU + spin + layer);
      }
      ctx.strokeStyle = secondary;
      for (let i = 0; i < 16; i += 1) {
        const angle = -spin + (i / 16) * TAU;
        ray(angle, radius * 0.7, radius * 0.92, i % 4 === 0 ? 2 : 0.8, 0.72);
      }
      for (let i = 0; i < 12; i += 1) {
        const angle = particle.seed * 0.3 + i * 2.399 + progress * (0.6 + (i % 2) * 0.3);
        const r = radius * (0.24 + (i % 5) * 0.13);
        ctx.globalAlpha = alpha * (0.42 + (i % 3) * 0.16);
        ctx.strokeStyle = i % 2 ? "#c8e2ff" : primary;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(Math.cos(angle) * r, Math.sin(angle) * r, 3.8, 1.8, angle, 0, TAU);
        ctx.stroke();
      }
      ctx.strokeStyle = "#b8d7ff";
      ctx.globalAlpha = alpha * 0.46;
      ctx.lineWidth = 1;
      for (let i = 0; i < 4; i += 1) {
        const angle = spin + (i / 4) * TAU;
        ctx.beginPath();
        ctx.moveTo(Math.cos(angle) * inner, Math.sin(angle) * inner);
        ctx.bezierCurveTo(
          Math.cos(angle + 0.5) * radius * 0.42,
          Math.sin(angle + 0.5) * radius * 0.42,
          Math.cos(angle - 0.5) * radius * 0.72,
          Math.sin(angle - 0.5) * radius * 0.72,
          Math.cos(angle) * radius * 0.96,
          Math.sin(angle) * radius * 0.96
        );
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  function drawParticles(run) {
    for (const particle of run.particles) {
      const alpha = clamp(particle.life / particle.maxLife, 0, 1);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = particle.color;
      ctx.fillStyle = particle.color;
      if (particle.kind === "beam") {
        const width = particle.width || 3;
        ctx.lineCap = "round";
        ctx.globalAlpha = alpha * 0.18;
        ctx.lineWidth = width * 5;
        ctx.beginPath();
        ctx.moveTo(particle.x1, particle.y1);
        ctx.lineTo(particle.x2, particle.y2);
        ctx.stroke();
        ctx.globalAlpha = alpha * 0.7;
        ctx.lineWidth = width * 1.8;
        ctx.beginPath();
        ctx.moveTo(particle.x1, particle.y1);
        ctx.lineTo(particle.x2, particle.y2);
        ctx.stroke();
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = "#f6f0df";
        ctx.lineWidth = Math.max(1, width * 0.42);
        ctx.beginPath();
        ctx.moveTo(particle.x1, particle.y1);
        ctx.lineTo(particle.x2, particle.y2);
        ctx.stroke();
      } else if (particle.kind === "tether") {
        const bendX = (particle.x1 + particle.x2) / 2 + Math.sin(game.time * 9 + particle.y1) * 13;
        const bendY = (particle.y1 + particle.y2) / 2 + Math.cos(game.time * 8 + particle.x1) * 9;
        ctx.globalAlpha = alpha * 0.22;
        ctx.lineWidth = 9;
        ctx.beginPath();
        ctx.moveTo(particle.x1, particle.y1);
        ctx.quadraticCurveTo(bendX, bendY, particle.x2, particle.y2);
        ctx.stroke();
        ctx.globalAlpha = alpha;
        ctx.lineWidth = 1.5;
        ctx.setLineDash([5, 6]);
        ctx.lineDashOffset = -game.time * 18;
        ctx.beginPath();
        ctx.moveTo(particle.x1, particle.y1);
        ctx.quadraticCurveTo(bendX, bendY, particle.x2, particle.y2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.beginPath();
        ctx.arc(particle.x2, particle.y2, 3.5, 0, TAU);
        ctx.fill();
      } else if (particle.kind === "slash") {
        ctx.translate(particle.x, particle.y);
        ctx.rotate(particle.angle);
        ctx.lineWidth = 10;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.arc(0, 0, particle.radius, -0.75, 0.75);
        ctx.stroke();
        ctx.globalAlpha = alpha * 0.35;
        ctx.lineWidth = 28;
        ctx.beginPath();
        ctx.arc(0, 0, particle.radius - 7, -0.68, 0.68);
        ctx.stroke();
      } else if (particle.kind === "ring" || particle.kind === "holyRing") {
        ctx.translate(particle.x, particle.y);
        ctx.lineWidth = particle.kind === "holyRing" ? 4 : 2;
        ctx.beginPath();
        ctx.arc(0, 0, particle.radius * (0.88 + (1 - alpha) * 0.18), 0, TAU);
        ctx.stroke();
        if (particle.kind === "holyRing") {
          ctx.globalAlpha = alpha * 0.4;
          ctx.setLineDash([12, 9]);
          ctx.beginPath();
          ctx.arc(0, 0, particle.radius * 0.72, game.time, game.time + Math.PI * 1.4);
          ctx.stroke();
          ctx.setLineDash([]);
        }
      } else if (particle.kind === "radialWave") {
        drawRadialBasicAttackVfx(particle, alpha);
      } else if (particle.kind === "radialMote") {
        ctx.translate(particle.x, particle.y);
        ctx.rotate(particle.angle);
        ctx.globalAlpha = alpha * 0.14;
        ctx.lineWidth = (particle.size || 1.2) * 2;
        ctx.beginPath();
        ctx.moveTo(-particle.size * 2.2, 0);
        ctx.lineTo(particle.size * 1.1, 0);
        ctx.stroke();
        ctx.globalAlpha = alpha * 0.72;
        ctx.lineWidth = Math.max(0.65, particle.size * 0.55);
        ctx.beginPath();
        ctx.moveTo(-particle.size * 1.4, 0);
        ctx.lineTo(particle.size * 1.6, 0);
        ctx.stroke();
      } else if (particle.kind === "shard") {
        ctx.translate(particle.x, particle.y);
        ctx.rotate(particle.angle || 0);
        ctx.globalAlpha = alpha * 0.78;
        ctx.lineWidth = Math.max(0.7, particle.size * 0.42);
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(-particle.size * 1.8, 0);
        ctx.lineTo(particle.size * 2.1, 0);
        ctx.stroke();
        ctx.globalAlpha = alpha * 0.42;
        ctx.lineWidth = Math.max(1.4, particle.size * 0.9);
        ctx.beginPath();
        ctx.moveTo(-particle.size * 0.9, 0);
        ctx.lineTo(particle.size * 0.9, 0);
        ctx.stroke();
      } else if (particle.kind === "ember") {
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, TAU);
        ctx.fill();
        ctx.globalAlpha = alpha * 0.25;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size * 2.4, 0, TAU);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size || 2, 0, TAU);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  function drawDamageTexts(run) {
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    for (const text of run.damageTexts) {
      const alpha = clamp(text.life / text.maxLife, 0, 1);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = "rgba(0, 0, 0, 0.65)";
      ctx.font = "700 13px Georgia, serif";
      ctx.fillText(text.text, text.x + 1, text.y + 1);
      ctx.fillStyle = text.color;
      ctx.font = "700 12px Georgia, serif";
      ctx.fillText(text.text, text.x, text.y);
    }
    ctx.globalAlpha = 1;
  }

  function drawAtmosphereOverlay(run) {
    const w = game.width;
    const h = game.height;
    const atmosphere = currentWaveAtmosphere(run);
    const fogColor = atmosphere?.fog || "117, 139, 125";
    const fogAlpha = atmosphere?.fogAlpha || 0.034;

    ctx.save();
    ctx.fillStyle = atmosphere?.tint || "rgba(25, 40, 31, 0.1)";
    ctx.fillRect(0, 0, w, h);

    for (let i = 0; i < 4; i += 1) {
      const x = ((game.time * (8 + i * 4) + i * w * 0.33) % (w + 400)) - 200;
      const y = h * (0.2 + i * 0.19) + Math.sin(game.time * 0.19 + i) * h * 0.035;
      const fog = ctx.createRadialGradient(x, y, 0, x, y, w * (0.29 + i * 0.025));
      fog.addColorStop(0, `rgba(${fogColor}, ${fogAlpha + i * 0.004})`);
      fog.addColorStop(1, `rgba(${fogColor}, 0)`);
      ctx.fillStyle = fog;
      ctx.fillRect(x - w * 0.35, y - h * 0.2, w * 0.7, h * 0.4);
    }

    const mote = atmosphere?.mote || "ash";
    const moteCount = clamp(Number(atmosphere?.moteCount) || 24, 8, 80);
    const moteColor = atmosphere?.moteColor || "#cfc3a8";
    for (let i = 0; i < moteCount; i += 1) {
      const phase = Math.abs(Math.sin(i * 91.73 + 11.37));
      const phase2 = Math.abs(Math.sin(i * 47.11 + 29.83));
      let x = ((phase * w + game.time * (5 + (i % 7) * 1.8)) % (w + 70)) - 35;
      let y = ((phase2 * h + game.time * (12 + (i % 5) * 4)) % (h + 70)) - 35;
      const alpha = 0.18 + (Math.sin(game.time * 1.9 + i * 2.3) + 1) * 0.12;
      ctx.fillStyle = moteColor;
      ctx.strokeStyle = moteColor;

      if (mote === "rain") {
        x = phase * w;
        y = ((phase2 * h + game.time * (150 + (i % 4) * 24)) % (h + 40)) - 20;
        ctx.globalAlpha = 0.18 + (i % 5) * 0.025;
        ctx.lineWidth = 0.8 + (i % 3) * 0.25;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x - 3, y + 12 + (i % 4) * 3);
        ctx.stroke();
      } else if (mote === "stars") {
        const twinkle = 0.25 + (Math.sin(game.time * 2.8 + i) + 1) * 0.3;
        ctx.globalAlpha = twinkle;
        const radius = i % 13 === 0 ? 2.2 : 1.05;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, TAU);
        ctx.fill();
        if (i % 13 === 0) {
          ctx.globalAlpha = twinkle * 0.5;
          ctx.beginPath();
          ctx.moveTo(x - 5, y);
          ctx.lineTo(x + 5, y);
          ctx.moveTo(x, y - 5);
          ctx.lineTo(x, y + 5);
          ctx.stroke();
        }
      } else if (mote === "pages") {
        ctx.globalAlpha = alpha * 0.82;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(Math.sin(game.time * 1.3 + i) * 0.55 + phase);
        ctx.fillRect(-4.5, -2.5, 9, 5);
        ctx.restore();
      } else if (mote === "sparks") {
        x = phase * w + Math.sin(game.time * 1.7 + i) * 18;
        y = h - ((phase2 * h + game.time * (40 + (i % 6) * 11)) % (h + 80));
        ctx.globalAlpha = alpha * 1.4;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + Math.sin(game.time + i) * 4, y - 5 - (i % 4) * 2);
        ctx.stroke();
      } else if (mote === "shadows") {
        x = phase * w + Math.sin(game.time * 0.7 + i) * 34;
        y = h * (0.18 + phase2 * 0.7);
        ctx.globalAlpha = 0.07 + alpha * 0.17;
        ctx.beginPath();
        ctx.ellipse(x, y, 10 + (i % 5) * 3, 45 + (i % 4) * 8, 0.12, 0, TAU);
        ctx.fill();
      } else if (mote === "candle") {
        x = phase * w;
        y = h - ((phase2 * h + game.time * (9 + (i % 4) * 3)) % h);
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.ellipse(x, y, 1.1, 3.2, 0, 0, TAU);
        ctx.fill();
      } else if (mote === "boneDust") {
        x = phase * w + Math.sin(game.time * 0.8 + i) * 16;
        y = ((phase2 * h - game.time * (7 + (i % 5) * 2)) % (h + 60) + h + 60) % (h + 60) - 30;
        ctx.globalAlpha = alpha * 0.75;
        ctx.fillRect(x, y, i % 4 === 0 ? 2 : 1, i % 4 === 0 ? 5 : 3);
      } else if (mote === "crown") {
        const shimmer = 0.2 + (Math.sin(game.time * 3 + i * 1.9) + 1) * 0.2;
        ctx.globalAlpha = shimmer;
        ctx.beginPath();
        ctx.moveTo(x, y - 3);
        ctx.lineTo(x + 3, y);
        ctx.lineTo(x, y + 3);
        ctx.lineTo(x - 3, y);
        ctx.closePath();
        ctx.fill();
      } else if (mote === "toll" || mote === "eighthBell") {
        const anchorX = phase * w;
        const anchorY = phase2 * h;
        const progress = (game.time * (0.22 + (i % 4) * 0.025) + phase) % 1;
        ctx.globalAlpha = (1 - progress) * (mote === "eighthBell" ? 0.24 : 0.16);
        ctx.lineWidth = mote === "eighthBell" ? 1.4 : 1;
        ctx.beginPath();
        ctx.arc(anchorX, anchorY, 8 + progress * (48 + (i % 5) * 9), 0, TAU);
        ctx.stroke();
      } else {
        x = phase * w + Math.sin(game.time * 0.8 + i) * 20;
        y = ((phase2 * h - game.time * (5 + (i % 4) * 2)) % (h + 60) + h + 60) % (h + 60) - 30;
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(x, y, 0.8 + (i % 4) * 0.35, 0, TAU);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;

    if (atmosphere?.detail === "orrery") {
      ctx.strokeStyle = "rgba(147, 165, 229, 0.055)";
      ctx.lineWidth = 1;
      for (let i = 0; i < 3; i += 1) {
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.52, Math.min(w, h) * (0.24 + i * 0.09), game.time * 0.05 + i, game.time * 0.05 + i + Math.PI * 1.55);
        ctx.stroke();
      }
    } else if (atmosphere?.detail === "bellChamber") {
      const pulse = (Math.sin(game.time * 1.1) + 1) * 0.5;
      ctx.strokeStyle = `rgba(192, 71, 54, ${0.04 + pulse * 0.035})`;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(w * 0.5, h * 0.55, Math.min(w, h) * (0.24 + pulse * 0.07), 0, TAU);
      ctx.stroke();
    } else if (atmosphere?.detail === "throne") {
      const lowerShade = ctx.createLinearGradient(0, h * 0.68, 0, h);
      lowerShade.addColorStop(0, "rgba(5, 5, 4, 0)");
      lowerShade.addColorStop(1, "rgba(5, 5, 4, 0.42)");
      ctx.fillStyle = lowerShade;
      ctx.fillRect(0, h * 0.68, w, h * 0.32);
    }

    if (run.activeBanter) {
      ctx.fillStyle = "rgba(11, 15, 12, 0.08)";
      ctx.fillRect(0, 0, w, h);
    }
    ctx.restore();
  }

  function drawBossBar(run) {
    if (!run.boss) return;
    const boss = run.boss;
    const width = Math.min(320, game.width * 0.64);
    const x = (game.width - width) / 2;
    const y = Math.max(110, game.height * 0.16);
    ctx.fillStyle = "rgba(5, 8, 6, 0.78)";
    ctx.fillRect(x - 1, y - 1, width + 2, 18);
    ctx.fillStyle = "rgba(233, 223, 199, 0.15)";
    ctx.fillRect(x, y, width, 5);
    const hpGradient = ctx.createLinearGradient(x, 0, x + width, 0);
    hpGradient.addColorStop(0, "#8f3e35");
    hpGradient.addColorStop(0.55, "#bb5a45");
    hpGradient.addColorStop(1, "#d4ae62");
    ctx.fillStyle = hpGradient;
    ctx.fillRect(x, y, width * clamp(boss.hp / boss.maxHp, 0, 1), 5);
    ctx.textAlign = "center";
    ctx.textBaseline = "bottom";
    ctx.fillStyle = "rgba(233, 223, 199, 0.68)";
    ctx.font = "10px 'Songti SC', serif";
    ctx.fillText("执钟人 · 莫德雷", game.width / 2, y - 7);
    ctx.fillStyle = "rgba(197, 168, 99, 0.55)";
    ctx.font = "8px Georgia, serif";
    ctx.fillText("THE BELLKEEPER", game.width / 2, y + 19);
  }

  function drawStoryFigure(c, x, groundY, scale, id, front, time, mirrored) {
    const character = CONTENT.characters.find((item) => item.id === id);
    const npcPalettes = {
      osric: {
        skin: "#9d907c",
        hair: "#6e6b61",
        eye: "#777466",
        cloth: "#303932",
        metal: "#756d58",
        accent: "#b99b60"
      },
      child: {
        skin: "#151b18",
        hair: "#0b0e0c",
        eye: "#d9dbc9",
        cloth: "#111713",
        metal: "#29322c",
        accent: "#a0a997"
      },
      servant: {
        skin: "#9a7f48",
        hair: "#5f482c",
        eye: "#e0c178",
        cloth: "#43392b",
        metal: "#b59a5b",
        accent: "#d4ba72"
      },
      mordred: {
        skin: "#3b433c",
        hair: "#171d19",
        eye: "#e0c173",
        cloth: "#202a24",
        metal: "#525d51",
        accent: "#c9a95e"
      },
      debtor: {
        skin: "#6d8a82",
        hair: "#182b2d",
        eye: "#9dd6d1",
        cloth: "#17333a",
        metal: "#6e806d",
        accent: "#9fc9c1"
      },
      lector: {
        skin: "#b7ab8d",
        hair: "#d0c3a3",
        eye: "#dfbf6b",
        cloth: "#3b3022",
        metal: "#aa8d55",
        accent: "#d7bd76"
      },
      automaton: {
        skin: "#4c4b44",
        hair: "#222522",
        eye: "#f09a4d",
        cloth: "#292d29",
        metal: "#77705e",
        accent: "#c1743e"
      },
      astronomer: {
        skin: "#c8c0ae",
        hair: "#b9bfce",
        eye: "#aabfff",
        cloth: "#18223f",
        metal: "#7f829a",
        accent: "#9fb1ef"
      },
      palequeen: {
        skin: "#d8d0bb",
        hair: "#ddd7c8",
        eye: "#83636a",
        cloth: "#b7ad93",
        metal: "#b99a54",
        accent: "#9b393a"
      }
    };
    const palette = character?.portrait || npcPalettes[id] || npcPalettes.osric;
    const isChild = id === "child";
    const isPaleQueen = id === "palequeen";
    const isAutomaton = id === "automaton";
    const effectiveScale = scale * (
      isChild
        ? 0.72
        : id === "mordred"
          ? 1.08
          : id === "automaton"
            ? 1.14
            : id === "palequeen"
              ? 1.07
              : 1
    );
    const bob = Math.sin(time * 1.6 + (id === "mordred" ? 1.2 : 0)) * 1.4;

    c.save();
    c.translate(x, groundY);
    if (mirrored) c.scale(-1, 1);
    c.scale(effectiveScale, effectiveScale);

    c.fillStyle = "rgba(2, 4, 3, 0.52)";
    c.beginPath();
    c.ellipse(0, -3, 64, 15, 0, 0, TAU);
    c.fill();

    c.translate(0, bob);

    c.fillStyle = "rgba(12, 16, 13, 0.92)";
    c.beginPath();
    c.moveTo(-34, -98);
    c.quadraticCurveTo(-65, -74, -57, -9);
    c.lineTo(-22, -18);
    c.lineTo(0, -56);
    c.lineTo(24, -18);
    c.lineTo(61, -7);
    c.quadraticCurveTo(65, -76, 34, -99);
    c.closePath();
    c.fill();

    c.strokeStyle = palette.metal;
    c.lineWidth = 9;
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(-19, -96);
    c.lineTo(-28, -119);
    c.moveTo(19, -96);
    c.lineTo(28, -117);
    c.stroke();

    c.fillStyle = "#171913";
    c.beginPath();
    c.moveTo(-20, -93);
    c.lineTo(-14, -12);
    c.lineTo(-2, -3);
    c.lineTo(1, -73);
    c.lineTo(9, -3);
    c.lineTo(25, -13);
    c.lineTo(18, -95);
    c.closePath();
    c.fill();

    c.fillStyle = palette.cloth;
    c.beginPath();
    c.moveTo(-34, -183);
    c.quadraticCurveTo(-43, -128, -28, -92);
    c.quadraticCurveTo(0, -76, 28, -92);
    c.quadraticCurveTo(43, -128, 34, -183);
    c.quadraticCurveTo(0, -205, -34, -183);
    c.closePath();
    c.fill();

    c.fillStyle = palette.metal;
    c.beginPath();
    c.moveTo(-33, -180);
    c.lineTo(-52, -146);
    c.lineTo(-37, -127);
    c.lineTo(-22, -163);
    c.closePath();
    c.fill();
    c.beginPath();
    c.moveTo(33, -180);
    c.lineTo(52, -146);
    c.lineTo(37, -127);
    c.lineTo(22, -163);
    c.closePath();
    c.fill();

    c.fillStyle = palette.accent;
    c.fillRect(-3, -184, 6, 56);
    c.strokeStyle = "rgba(233, 223, 199, 0.17)";
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(-18, -154);
    c.quadraticCurveTo(0, -147, 18, -154);
    c.stroke();

    c.strokeStyle = palette.metal;
    c.lineWidth = 12;
    c.beginPath();
    c.moveTo(-35, -175);
    c.lineTo(-51, -123);
    c.moveTo(35, -175);
    c.lineTo(49, -128);
    c.stroke();
    c.fillStyle = palette.skin;
    c.beginPath();
    c.arc(-53, -116, 7, 0, TAU);
    c.arc(51, -121, 7, 0, TAU);
    c.fill();

    if (!isPaleQueen) {
      c.fillStyle = palette.skin;
      c.beginPath();
      c.ellipse(0, -213, 24, 29, 0, 0, TAU);
      c.fill();
      c.fillStyle = "rgba(92, 57, 43, 0.22)";
      c.beginPath();
      c.ellipse(0, -197, 14, 8, 0, 0, TAU);
      c.fill();
    } else {
      c.fillStyle = "rgba(16, 14, 12, 0.78)";
      c.beginPath();
      c.ellipse(0, -202, 17, 8, 0, 0, TAU);
      c.fill();
    }

    if (id === "osric") {
      c.fillStyle = palette.cloth;
      c.beginPath();
      c.moveTo(-30, -214);
      c.quadraticCurveTo(-20, -250, 0, -252);
      c.quadraticCurveTo(23, -250, 31, -211);
      c.lineTo(20, -203);
      c.lineTo(0, -223);
      c.lineTo(-19, -203);
      c.closePath();
      c.fill();
    } else if (id === "mordred") {
      c.fillStyle = "#1a211c";
      c.beginPath();
      c.moveTo(-31, -220);
      c.quadraticCurveTo(-20, -261, 0, -266);
      c.quadraticCurveTo(20, -261, 31, -220);
      c.closePath();
      c.fill();
      c.fillStyle = palette.accent;
      c.beginPath();
      c.moveTo(-27, -247);
      c.lineTo(-32, -274);
      c.lineTo(-13, -258);
      c.lineTo(0, -284);
      c.lineTo(14, -258);
      c.lineTo(32, -274);
      c.lineTo(27, -247);
      c.closePath();
      c.fill();
      c.fillStyle = "rgba(10, 13, 11, 0.88)";
      c.fillRect(-24, -228, 48, 18);
      c.strokeStyle = palette.accent;
      c.lineWidth = 1;
      c.beginPath();
      c.moveTo(-21, -220);
      c.lineTo(21, -220);
      c.stroke();
    } else if (isPaleQueen) {
      c.strokeStyle = "rgba(212, 187, 111, 0.62)";
      c.lineWidth = 2;
      c.beginPath();
      c.arc(0, -226, 34, Math.PI * 1.08, Math.PI * 1.92);
      c.stroke();
      c.strokeStyle = "rgba(140, 49, 48, 0.5)";
      c.lineWidth = 1;
      c.beginPath();
      c.arc(0, -226, 42, Math.PI * 1.13, Math.PI * 1.87);
      c.stroke();
    } else if (id === "debtor") {
      c.fillStyle = "#10282d";
      c.beginPath();
      c.ellipse(0, -236, 39, 9, -0.03, 0, TAU);
      c.fill();
      c.fillStyle = palette.cloth;
      c.beginPath();
      c.moveTo(-24, -234);
      c.lineTo(-18, -263);
      c.lineTo(17, -266);
      c.lineTo(25, -234);
      c.closePath();
      c.fill();
      c.fillStyle = palette.accent;
      c.fillRect(-20, -242, 39, 3);
    } else if (id === "lector") {
      c.fillStyle = "#30281d";
      c.beginPath();
      c.moveTo(-31, -221);
      c.quadraticCurveTo(-25, -260, 0, -269);
      c.quadraticCurveTo(25, -260, 31, -221);
      c.closePath();
      c.fill();
      c.strokeStyle = palette.accent;
      c.lineWidth = 1.5;
      for (let i = -2; i <= 2; i += 1) {
        c.beginPath();
        c.moveTo(i * 7, -262 + Math.abs(i) * 3);
        c.lineTo(i * 10, -280 + Math.abs(i) * 5);
        c.stroke();
      }
    } else if (isAutomaton) {
      c.fillStyle = "#292b27";
      roundRectPath(c, -22, -232, 44, 35, 7);
      c.fill();
      c.strokeStyle = "#857a63";
      c.lineWidth = 2;
      c.stroke();
      c.fillStyle = "rgba(13, 15, 14, 0.92)";
      c.fillRect(-16, -218, 32, 10);
      c.fillStyle = palette.eye;
      c.beginPath();
      c.arc(-8, -213, 2.6, 0, TAU);
      c.arc(8, -213, 2.6, 0, TAU);
      c.fill();
      c.strokeStyle = "#8a7357";
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(0, -232);
      c.lineTo(0, -252);
      c.stroke();
      c.fillStyle = palette.accent;
      c.beginPath();
      c.arc(0, -255, 4, 0, TAU);
      c.fill();
    } else if (id === "astronomer") {
      c.fillStyle = "#111a31";
      c.beginPath();
      c.moveTo(-33, -216);
      c.quadraticCurveTo(-29, -259, 0, -267);
      c.quadraticCurveTo(29, -259, 33, -216);
      c.lineTo(19, -199);
      c.lineTo(0, -226);
      c.lineTo(-19, -199);
      c.closePath();
      c.fill();
      c.strokeStyle = "rgba(159, 177, 239, 0.65)";
      c.lineWidth = 1;
      c.beginPath();
      c.arc(13, -228, 8, 0, TAU);
      c.stroke();
      c.fillStyle = palette.accent;
      c.beginPath();
      c.arc(13, -228, 2.2, 0, TAU);
      c.fill();
    } else if (character?.id === "mir") {
      c.fillStyle = palette.hair;
      c.beginPath();
      c.arc(0, -222, 28, Math.PI, TAU);
      c.quadraticCurveTo(35, -199, 19, -177);
      c.quadraticCurveTo(4, -201, -24, -190);
      c.quadraticCurveTo(-31, -208, 0, -222);
      c.fill();
      c.strokeStyle = "rgba(201, 226, 220, 0.46)";
      c.lineWidth = 2;
      c.beginPath();
      c.arc(0, -231, 40, Math.PI * 1.08, Math.PI * 1.92);
      c.stroke();
    } else {
      c.fillStyle = palette.hair;
      c.beginPath();
      c.moveTo(-26, -222);
      c.quadraticCurveTo(-17, -249, 5, -244);
      c.quadraticCurveTo(27, -242, 27, -218);
      c.lineTo(18, -197);
      c.lineTo(7, -232);
      c.lineTo(-7, -210);
      c.lineTo(-20, -199);
      c.closePath();
      c.fill();
    }

    if (id === "servant") {
      c.fillStyle = "#a1844d";
      c.beginPath();
      c.ellipse(0, -210, 25, 28, 0, 0, TAU);
      c.fill();
      c.strokeStyle = "#5f4e30";
      c.lineWidth = 1.5;
      c.beginPath();
      c.arc(0, -210, 13, 0, TAU);
      c.stroke();
    } else if (id === "child") {
      c.fillStyle = "#050706";
      c.beginPath();
      c.ellipse(0, -209, 22, 27, 0, 0, TAU);
      c.fill();
      c.fillStyle = "rgba(231, 233, 220, 0.72)";
      c.fillRect(-10, -215, 4, 2);
      c.fillRect(6, -215, 4, 2);
    } else if (isPaleQueen) {
      c.strokeStyle = palette.metal;
      c.lineWidth = 2;
      c.beginPath();
      c.arc(0, -201, 12, Math.PI * 0.08, Math.PI * 0.92);
      c.stroke();
      c.fillStyle = "rgba(154, 49, 51, 0.65)";
      c.beginPath();
      c.arc(0, -201, 3.2, 0, TAU);
      c.fill();
    } else if (isAutomaton) {
      c.strokeStyle = "rgba(232, 183, 112, 0.65)";
      c.lineWidth = 1.2;
      c.beginPath();
      c.moveTo(-13, -204);
      c.lineTo(-5, -204);
      c.moveTo(5, -204);
      c.lineTo(13, -204);
      c.stroke();
      c.fillStyle = "rgba(232, 183, 112, 0.45)";
      c.fillRect(-2, -207, 4, 8);
    } else if (id === "astronomer") {
      c.strokeStyle = "rgba(159, 177, 239, 0.78)";
      c.lineWidth = 1.2;
      c.beginPath();
      c.moveTo(-13, -214);
      c.lineTo(-5, -215);
      c.moveTo(5, -215);
      c.lineTo(13, -214);
      c.stroke();
      c.fillStyle = "rgba(7, 11, 22, 0.66)";
      c.beginPath();
      c.ellipse(0, -200, 9, 3, 0, 0, TAU);
      c.fill();
    } else if (id === "lector") {
      c.strokeStyle = palette.accent;
      c.lineWidth = 1.2;
      c.beginPath();
      c.moveTo(-13, -214);
      c.lineTo(-5, -216);
      c.moveTo(5, -216);
      c.lineTo(13, -214);
      c.stroke();
      c.fillStyle = "rgba(31, 25, 18, 0.72)";
      c.fillRect(-10, -204, 20, 2);
    } else {
      c.strokeStyle = palette.eye;
      c.lineWidth = 1.5;
      c.beginPath();
      c.moveTo(-13, -214);
      c.lineTo(-5, -215);
      c.moveTo(5, -215);
      c.lineTo(13, -214);
      c.stroke();
      c.fillStyle = "rgba(34, 24, 20, 0.65)";
      c.beginPath();
      c.ellipse(0, -198, 7, 2, 0, 0, TAU);
      c.fill();
    }

    if (character?.id === "ilya") {
      c.save();
      c.translate(51, -121);
      c.rotate(-0.16);
      c.strokeStyle = "#6f583b";
      c.lineWidth = 9;
      c.beginPath();
      c.moveTo(0, 12);
      c.lineTo(7, -82);
      c.stroke();
      c.fillStyle = "#d8d0b4";
      c.beginPath();
      c.moveTo(7, -73);
      c.lineTo(19, -89);
      c.lineTo(13, -148);
      c.lineTo(1, -132);
      c.closePath();
      c.fill();
      c.strokeStyle = "#8f7441";
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(7, -84);
      c.lineTo(12, -140);
      c.stroke();
      c.fillStyle = palette.accent;
      c.beginPath();
      c.moveTo(-4, -7);
      c.lineTo(-17, 5);
      c.lineTo(-2, 10);
      c.lineTo(6, 1);
      c.closePath();
      c.fill();
      c.restore();
    } else if (character?.id === "seren") {
      c.strokeStyle = "#795f3a";
      c.lineWidth = 3;
      c.beginPath();
      c.arc(-48, -143, 33, Math.PI * 0.34, Math.PI * 1.66);
      c.stroke();
      c.beginPath();
      c.moveTo(-28, -170);
      c.lineTo(-24, -113);
      c.stroke();
      c.strokeStyle = "#9fc6c1";
      c.lineWidth = 1;
      c.beginPath();
      c.moveTo(-58, -143);
      c.lineTo(-13, -143);
      c.stroke();
      c.fillStyle = "#1b2523";
      c.beginPath();
      c.moveTo(16, -238);
      c.quadraticCurveTo(56, -280, 74, -226);
      c.quadraticCurveTo(46, -241, 20, -212);
      c.closePath();
      c.fill();
    } else if (character?.id === "mir") {
      c.strokeStyle = "#7a6347";
      c.lineWidth = 4;
      c.beginPath();
      c.moveTo(-51, -119);
      c.lineTo(-57, -267);
      c.stroke();
      const flameY = -273 + Math.sin(time * 3) * 2;
      const glow = c.createRadialGradient(-58, flameY, 0, -58, flameY, 37);
      glow.addColorStop(0, "rgba(211, 238, 229, 0.34)");
      glow.addColorStop(1, "rgba(211, 238, 229, 0)");
      c.fillStyle = glow;
      c.fillRect(-98, flameY - 40, 80, 80);
      c.fillStyle = "#d7e7dc";
      c.beginPath();
      c.ellipse(-57, flameY, 4, 10, 0, 0, TAU);
      c.fill();
    } else if (id === "osric") {
      c.strokeStyle = "#655a44";
      c.lineWidth = 4;
      c.beginPath();
      c.moveTo(51, -120);
      c.lineTo(58, -256);
      c.stroke();
      c.strokeStyle = "#ad8f55";
      c.beginPath();
      c.arc(59, -267, 16, 0, TAU);
      c.stroke();
    } else if (id === "debtor") {
      c.save();
      c.translate(53, -116);
      c.rotate(-0.18);
      c.fillStyle = "rgba(9, 17, 18, 0.9)";
      c.fillRect(-19, -41, 38, 52);
      c.strokeStyle = palette.metal;
      c.lineWidth = 2;
      c.strokeRect(-19, -41, 38, 52);
      c.strokeStyle = "rgba(158, 201, 193, 0.7)";
      c.lineWidth = 1;
      for (let line = 0; line < 5; line += 1) {
        c.beginPath();
        c.moveTo(-12, -31 + line * 8);
        c.lineTo(line % 2 ? 10 : 13, -31 + line * 8);
        c.stroke();
      }
      c.fillStyle = palette.accent;
      c.beginPath();
      c.arc(0, 21, 4, 0, TAU);
      c.fill();
      c.restore();
    } else if (id === "lector") {
      c.save();
      c.translate(-53, -117);
      c.rotate(0.2);
      c.fillStyle = "rgba(226, 214, 181, 0.7)";
      c.beginPath();
      c.moveTo(-15, -20);
      c.lineTo(12, -27);
      c.lineTo(19, 23);
      c.lineTo(-8, 29);
      c.closePath();
      c.fill();
      c.strokeStyle = palette.metal;
      c.lineWidth = 1.5;
      c.beginPath();
      c.moveTo(-8, -18);
      c.lineTo(8, 21);
      c.moveTo(4, -22);
      c.lineTo(14, 10);
      c.stroke();
      c.restore();
    } else if (isAutomaton) {
      c.save();
      c.translate(51, -118);
      c.strokeStyle = palette.metal;
      c.lineWidth = 6;
      c.beginPath();
      c.moveTo(0, 5);
      c.lineTo(11, -64);
      c.stroke();
      c.strokeStyle = palette.accent;
      c.lineWidth = 3;
      c.beginPath();
      c.arc(15, -71, 15, Math.PI * 0.18, Math.PI * 1.65);
      c.stroke();
      c.fillStyle = "rgba(232, 183, 112, 0.5)";
      c.beginPath();
      c.arc(-5, -75, 5, 0, TAU);
      c.fill();
      c.restore();
    } else if (id === "astronomer") {
      c.save();
      c.translate(53, -117);
      c.strokeStyle = "#776e58";
      c.lineWidth = 4;
      c.beginPath();
      c.moveTo(0, 7);
      c.lineTo(15, -112);
      c.stroke();
      c.strokeStyle = "rgba(159, 177, 239, 0.82)";
      c.lineWidth = 1.5;
      c.beginPath();
      c.arc(15, -116, 22, 0, TAU);
      c.stroke();
      c.beginPath();
      c.ellipse(15, -116, 34, 9, -0.35, 0, TAU);
      c.stroke();
      c.fillStyle = palette.accent;
      c.beginPath();
      c.arc(15, -116, 3.5, 0, TAU);
      c.fill();
      c.restore();
    } else if (isPaleQueen) {
      c.strokeStyle = "#9e874f";
      c.lineWidth = 4;
      c.beginPath();
      c.moveTo(51, -116);
      c.lineTo(61, -257);
      c.stroke();
      c.fillStyle = "rgba(210, 180, 91, 0.76)";
      c.beginPath();
      c.moveTo(52, -257);
      c.lineTo(61, -275);
      c.lineTo(69, -257);
      c.closePath();
      c.fill();
      c.strokeStyle = "rgba(151, 46, 48, 0.52)";
      c.lineWidth = 1;
      c.beginPath();
      c.arc(62, -262, 12, 0, TAU);
      c.stroke();
    } else if (id === "mordred") {
      c.strokeStyle = "#987b48";
      c.lineWidth = 4;
      c.beginPath();
      c.moveTo(51, -118);
      c.lineTo(63, -243);
      c.stroke();
      c.fillStyle = "#5e5137";
      c.beginPath();
      c.moveTo(47, -241);
      c.quadraticCurveTo(63, -260, 79, -241);
      c.lineTo(84, -214);
      c.quadraticCurveTo(63, -201, 42, -214);
      c.closePath();
      c.fill();
    }

    if (front) {
      c.fillStyle = "rgba(0, 0, 0, 0.08)";
      c.beginPath();
      c.ellipse(0, -212, 23, 28, 0, 0, TAU);
      c.fill();
    }
    c.restore();
  }

  function drawHudFace(c, character, size) {
    c.clearRect(0, 0, size, size);
    const gradient = c.createLinearGradient(0, 0, 0, size);
    gradient.addColorStop(0, "#253029");
    gradient.addColorStop(1, "#0b0f0d");
    c.fillStyle = gradient;
    c.fillRect(0, 0, size, size);
    c.globalAlpha = 0.5;
    c.strokeStyle = character.accent;
    c.beginPath();
    c.arc(size / 2, size * 0.45, size * 0.35, Math.PI, TAU);
    c.stroke();
    c.globalAlpha = 1;
    drawStoryFigure(c, size / 2, size * 1.05, size / 280, character.id, true, 0, false);
  }

  function drawEndingScene() {
    const w = game.width;
    const h = game.height;
    const run = game.run;
    const outcome = run?.finalOutcome || "death";
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    if (outcome === "break") {
      sky.addColorStop(0, "#17221e");
      sky.addColorStop(0.55, "#4b5f50");
      sky.addColorStop(1, "#151c17");
    } else if (outcome === "crown") {
      sky.addColorStop(0, "#1d1713");
      sky.addColorStop(0.55, "#482d21");
      sky.addColorStop(1, "#100d0a");
    } else if (outcome === "give") {
      sky.addColorStop(0, "#121a1c");
      sky.addColorStop(0.55, "#273c40");
      sky.addColorStop(1, "#0a1011");
    } else {
      sky.addColorStop(0, "#0a100e");
      sky.addColorStop(0.6, "#202b25");
      sky.addColorStop(1, "#070a08");
    }
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    const horizon = h * 0.68;
    ctx.fillStyle = "rgba(7, 10, 8, 0.82)";
    ctx.beginPath();
    ctx.moveTo(0, horizon);
    for (let x = 0; x <= w; x += 28) {
      ctx.lineTo(x, horizon + Math.sin(x * 0.012) * 11 + Math.sin(x * 0.031) * 4);
    }
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();

    if (outcome === "break") {
      const dawn = ctx.createRadialGradient(w * 0.5, h * 0.48, 0, w * 0.5, h * 0.48, w * 0.45);
      dawn.addColorStop(0, "rgba(217, 217, 173, 0.34)");
      dawn.addColorStop(0.35, "rgba(201, 185, 130, 0.12)");
      dawn.addColorStop(1, "rgba(201, 185, 130, 0)");
      ctx.fillStyle = dawn;
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 14; i += 1) {
        const angle = (i / 14) * TAU;
        const x = w * 0.5 + Math.cos(angle) * (60 + i * 5);
        const y = h * 0.52 + Math.sin(angle) * (34 + i * 3);
        ctx.fillStyle = `rgba(218, 200, 139, ${0.4 - i * 0.02})`;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(angle);
        ctx.fillRect(-5, -1.5, 10, 3);
        ctx.restore();
      }
    } else if (outcome === "crown") {
      const redGlow = ctx.createRadialGradient(w * 0.5, h * 0.42, 0, w * 0.5, h * 0.42, w * 0.5);
      redGlow.addColorStop(0, "rgba(167, 73, 48, 0.2)");
      redGlow.addColorStop(1, "rgba(167, 73, 48, 0)");
      ctx.fillStyle = redGlow;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "rgba(13, 16, 13, 0.88)";
      ctx.fillRect(w * 0.5 - 43, h * 0.37, 86, h * 0.55);
      ctx.beginPath();
      ctx.arc(w * 0.5, h * 0.37, 43, Math.PI, TAU);
      ctx.fill();
      ctx.fillStyle = "#b59555";
      ctx.beginPath();
      ctx.moveTo(w * 0.5 - 23, h * 0.34);
      ctx.lineTo(w * 0.5 - 28, h * 0.3);
      ctx.lineTo(w * 0.5 - 10, h * 0.324);
      ctx.lineTo(w * 0.5, h * 0.29);
      ctx.lineTo(w * 0.5 + 10, h * 0.324);
      ctx.lineTo(w * 0.5 + 28, h * 0.3);
      ctx.lineTo(w * 0.5 + 23, h * 0.34);
      ctx.closePath();
      ctx.fill();
    } else if (outcome === "give") {
      ctx.strokeStyle = "rgba(164, 191, 193, 0.22)";
      ctx.lineWidth = 2;
      for (let i = 0; i < 4; i += 1) {
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.53, 48 + i * 34 + Math.sin(game.time + i) * 3, 0, TAU);
        ctx.stroke();
      }
    } else {
      ctx.strokeStyle = "rgba(10, 13, 11, 0.94)";
      ctx.lineWidth = 14;
      ctx.beginPath();
      ctx.moveTo(w * 0.5, 0);
      ctx.lineTo(w * 0.5, h * 0.22);
      ctx.stroke();
      ctx.fillStyle = "rgba(45, 51, 43, 0.82)";
      ctx.beginPath();
      ctx.moveTo(w * 0.5 - 70, h * 0.36);
      ctx.quadraticCurveTo(w * 0.5, h * 0.2, w * 0.5 + 70, h * 0.36);
      ctx.lineTo(w * 0.5 + 58, h * 0.49);
      ctx.quadraticCurveTo(w * 0.5, h * 0.54, w * 0.5 - 58, h * 0.49);
      ctx.closePath();
      ctx.fill();
    }

    const veil = ctx.createRadialGradient(w / 2, h * 0.5, h * 0.08, w / 2, h * 0.5, w * 0.72);
    veil.addColorStop(0, "rgba(3, 6, 5, 0.08)");
    veil.addColorStop(0.6, "rgba(3, 6, 5, 0.42)");
    veil.addColorStop(1, "rgba(3, 6, 5, 0.84)");
    ctx.fillStyle = veil;
    ctx.fillRect(0, 0, w, h);
  }

  function render() {
    ctx.setTransform(game.dpr, 0, 0, game.dpr, 0, 0);
    if (game.renderMode === "combat") {
      drawCombatScene();
    } else if (game.renderMode === "story") {
      drawStoryScene();
    } else if (game.renderMode === "ending") {
      drawEndingScene();
    } else {
      drawTitleScene();
    }
  }

  function loop(timestamp) {
    if (!game.lastFrame) game.lastFrame = timestamp;
    const dt = clamp((timestamp - game.lastFrame) / 1000, 0, 0.045);
    game.lastFrame = timestamp;
    game.time += dt;
    if (game.story) updateStoryTyping(dt);
    if (game.run?.active && !game.run.paused && game.renderMode === "combat") {
      updateRun(dt);
    }
    render();
    window.requestAnimationFrame(loop);
  }

  function prepareDemo() {
    const params = new URLSearchParams(window.location.search);
    const demo = params.get("demo");
    if (!demo) return;
    const characterId = params.get("char") || CONTENT.characters[0].id;
    if (CONTENT.characters.some((character) => character.id === characterId)) {
      game.selectedCharacterId = characterId;
    }
    if (demo === "story") {
      startRun(false);
      return;
    }
    const primary = CONTENT.characters.find((character) => character.id === game.selectedCharacterId) || CONTENT.characters[0];
    const demoTeam = [
      primary,
      ...CONTENT.characters.filter((character) => character.id !== primary.id).slice(0, 2)
    ];
    game.selectedTeamIds = demoTeam.map((character) => character.id);
    game.currentCharacter = primary;
    game.run = createRun(demoTeam);
    buildHudPortrait(primary);
    buildPartyBar();
    ui.skillGlyph.textContent = primary.glyph;
    ui.skillBtn.setAttribute("aria-label", `技能：${primary.skill}`);
    hideAllScreens();
    if (demo === "ending") {
      game.run.kills = 187;
      game.run.elapsed = 244;
      game.run.finalOutcome = params.get("ending") || "break";
      showEnding(game.run.finalOutcome);
      return;
    }
    showCombat();
    startWave(Math.max(0, Math.min(CONTENT.waves.length - 1, Number(params.get("wave") || 1) - 1)));
    if (demo === "boon") {
      showBoon(() => {});
    }
  }

  function init() {
    resize();
    generateWorldBackground();
    buildCharacterCards();
    buildArchive();
    bindEvents();
    prepareDemo();
    window.requestAnimationFrame(loop);
  }

  init();
})();
