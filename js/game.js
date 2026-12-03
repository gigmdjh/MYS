(() => {
  const $ = (id) => document.getElementById(id);
  const STORAGE_KEY = "after-hours-save-v1";
  const AUTOSAVE_KEY = "after-hours-autosave-v1";
  const SLOT_PREFIX = "after-hours-slot-v1-";
  const freshRelationships = () => Object.fromEntries(Object.keys(window.STORY.characters || {}).map((id) => [id, { affection: 0, trust: 0, obsession: 0, training: 0 }]));
  const state = { node: window.STORY.start, affection: 0, relationships: freshRelationships(), history: [], seen: [], textSize: "normal", reduceMotion: false };
  const els = {
    sceneArt: $("scene-art"), character: $("character-layer"), chapter: $("chapter-label"),
    scene: $("scene-label"), date: $("date-pill"), affection: $("affection-value"), gauges: $("relationship-gauges"),
    speaker: $("speaker-name"), text: $("dialogue-text"), progress: $("progress-label"),
    next: $("next-btn"), choices: $("choice-layer"), overlay: $("overlay"),
    overlayTitle: $("overlay-title"), overlayContent: $("overlay-content"),
    status: $("status-message")
  };

  function setStatus(message) { els.status.textContent = message; }
  function currentScene() { return window.STORY.scenes[state.node]; }
  function render() {
    const scene = currentScene();
    if (!scene) { setStatus("장면 데이터를 찾을 수 없습니다."); return; }
    els.chapter.textContent = scene.chapter || "CHAPTER";
    els.scene.textContent = scene.location || "";
    els.date.textContent = scene.date || "";
    state.affection = Object.values(state.relationships).reduce((sum, r) => sum + r.affection, 0);
    els.affection.textContent = state.affection;
    renderRelationshipGauges();
    els.speaker.textContent = scene.speaker || "";
    els.text.textContent = scene.text || "";
    els.progress.textContent = scene.ending ? "DEMO COMPLETE" : "DAY 01 · STORY";
    els.sceneArt.style.backgroundImage = scene.background
      ? "linear-gradient(180deg, #0002, #0002), url('" + scene.background.replace(/'/g, "%27") + "')"
      : "";
    els.sceneArt.classList.toggle("has-image", Boolean(scene.background));
    els.character.replaceChildren();
    if (scene.character) {
      const cast = Array.isArray(scene.character) ? scene.character : [scene.character];
      cast.forEach((person) => {
        const img = document.createElement("img");
        img.className = "character-sprite " + (person.position || "center");
        const characterFolders = {
          "요코카와 하루": "요코카와 하루",
          "미나세 미오": "미나세 미오",
          "쿠로카와 린": "쿠로카와 린"
        };
        const folder = characterFolders[person.name];
        const requestedImage = person.image || "";
        // 각 캐릭터는 자기 폴더의 이미지로만 표시한다. 다른 캐릭터의 이미지로 대체하지 않는다.
        img.src = folder && requestedImage
          ? requestedImage.replace("assets/characters/요코카와 하루/", "assets/characters/" + folder + "/")
          : requestedImage;
        img.alt = person.name || "캐릭터";
        img.onerror = () => {
          img.remove();
          const fallback = document.createElement("div");
          fallback.className = "character-fallback";
          fallback.textContent = person.fallback || "♙";
          els.character.appendChild(fallback);
        };
        els.character.appendChild(img);
      });
    }
    els.choices.hidden = true;
    els.choices.replaceChildren();
    els.next.hidden = Boolean(scene.choices);
    els.next.textContent = scene.ending ? "처음부터 다시" : "다음 ↗";
    if (scene.choices) renderChoices(scene.choices);
    if (scene.ending) {
      els.progress.textContent = scene.ending;
      els.next.hidden = false;
    }
    if (!state.seen.includes(state.node)) state.seen.push(state.node);
    autoSave();
  }

  function renderRelationshipGauges() {
    if (!els.gauges) return;
    els.gauges.replaceChildren();
    const metrics = [
      ["affection", "호감도"],
      ["trust", "신뢰도"],
      ["obsession", "집착도"],
      ["training", "조교도"]
    ];
    const scene = currentScene();
    const cast = scene && scene.character
      ? (Array.isArray(scene.character) ? scene.character : [scene.character])
      : [];
    const presentIds = new Set(cast.map((person) => {
      return Object.entries(window.STORY.characters || {}).find(([, character]) => character.name === person.name)?.[0];
    }).filter(Boolean));
    Object.entries(window.STORY.characters || {}).forEach(([id, character]) => {
      if (!presentIds.has(id)) return;
      const values = state.relationships[id] || { affection: 0, trust: 0, obsession: 0, training: 0 };
      const card = document.createElement("section");
      card.className = "relationship-mini-card";
      const name = document.createElement("div");
      name.className = "relationship-mini-name";
      name.textContent = character.name;
      card.appendChild(name);
      const grid = document.createElement("div");
      grid.className = "relationship-mini-grid";
      metrics.forEach(([key, label]) => {
        const item = document.createElement("div");
        item.className = "relationship-mini-stat stat-" + key;
        item.title = label + " " + values[key] + "/100";
        const tag = document.createElement("span");
        tag.className = "relationship-mini-tag";
        tag.textContent = label;
        const track = document.createElement("span");
        track.className = "relationship-mini-track";
        const fill = document.createElement("span");
        fill.className = "relationship-mini-fill";
        fill.style.width = (Math.max(0, Math.min(100, Number(values[key]) || 0))) + "%";
        track.appendChild(fill);
        const number = document.createElement("span");
        number.className = "relationship-mini-number";
        number.textContent = values[key] + "";
        item.append(tag, track, number);
        grid.appendChild(item);
      });
      card.append(name, grid);
      els.gauges.appendChild(card);
    });
  }

  function renderChoices(choices) {
    els.choices.hidden = false;
    const heading = document.createElement("div");
    heading.className = "choice-heading";
    heading.textContent = "어떤 선택을 할까?";
    els.choices.appendChild(heading);
    choices.forEach((choice) => {
      const button = document.createElement("button");
      button.className = "choice-button";
      button.type = "button";
      button.innerHTML = "";
      const label = document.createElement("span");
      label.textContent = choice.label;
      button.appendChild(label);
      if (choice.hint) {
        const hint = document.createElement("small");
        hint.textContent = choice.hint;
        button.appendChild(hint);
      }
      button.addEventListener("click", () => {
        state.history.push({ speaker: els.speaker.textContent, text: els.text.textContent });
        applyEffects(choice.effects || {});
        state.node = choice.next;
        render();
      });
      els.choices.appendChild(button);
    });
  }

  function applyEffects(effects) {
    Object.entries(effects).forEach(([id, changes]) => {
      if (!state.relationships[id]) return;
      Object.entries(changes).forEach(([key, delta]) => {
        if (!(key in state.relationships[id])) return;
        const scaledDelta = Number(delta || 0) === 0 ? 0 : Math.sign(Number(delta)) * Math.max(1, Math.round(Math.abs(Number(delta)) * 2.5));
        state.relationships[id][key] = Math.max(0, Math.min(100, state.relationships[id][key] + scaledDelta));
      });
    });
  }
  function resolveEnding() {
    const r = state.relationships;
    if (r.mio && r.mio.obsession >= 4 && r.mio.trust <= 1) return "ending_obsession";
    const scores = Object.entries(r).map(([id, v]) => [id, v.affection + v.trust]).sort((a, b) => b[1] - a[1]);
    if (!scores.length || scores[0][1] < 3) return "ending_lonely";
    const [id] = scores[0];
    const v = r[id];
    if (id === "haru") {
      if (v.affection >= 5 && v.trust >= 4) return "ending_haru";
      if (v.affection >= 2) return "ending_haru_friend";
      return "ending_haru_bad";
    }
    if (id === "mio") {
      if (v.affection >= 5 && v.trust >= 3 && v.obsession < 4) return "ending_mio";
      return "ending_mio_friend";
    }
    if (id === "rin") {
      if (v.affection >= 5 && v.trust >= 4) return "ending_rin";
      if (v.affection >= 2) return "ending_rin_friend";
      return "ending_rin_bad";
    }
    return "ending_lonely";
  }
  function advance() {
    const scene = currentScene();
    if (scene.choices) return;
    if (scene.resolveEnding) {
      state.node = resolveEnding();
      render();
      setStatus("관계 수치와 선택에 따라 엔딩이 결정되었습니다.");
      return;
    }
    if (scene.ending || !scene.next) {
      state.node = window.STORY.start;
      state.affection = 0;
      state.relationships = freshRelationships();
      state.history = [];
      state.seen = [];
      render();
      setStatus("새 게임을 시작했습니다.");
      return;
    }
    state.history.push({ speaker: scene.speaker, text: scene.text });
    state.node = scene.next;
    render();
  }

  function openOverlay(title, content) {
    els.overlayTitle.textContent = title;
    els.overlayContent.replaceChildren();
    els.overlayContent.appendChild(content);
    els.overlay.hidden = false;
    $("overlay-close").focus();
  }
  function closeOverlay() { els.overlay.hidden = true; }
  function button(label, action) {
    const b = document.createElement("button");
    b.className = "overlay-action"; b.type = "button"; b.textContent = label;
    b.addEventListener("click", action); return b;
  }
  function snapshot() { return { ...state, relationships: JSON.parse(JSON.stringify(state.relationships)), history: state.history.slice(), seen: state.seen.slice(), savedAt: new Date().toISOString() }; }
  function autoSave() {
    try { localStorage.setItem(AUTOSAVE_KEY, JSON.stringify(snapshot())); } catch (e) { /* best effort */ }
  }
  function saveGame() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot())); setStatus("빠른 저장을 완료했습니다."); }
    catch (e) { setStatus("저장할 수 없습니다. 브라우저 저장 공간 설정을 확인해 주세요."); }
  }
  function hasSave(key) { try { return Boolean(localStorage.getItem(key)); } catch (e) { return false; } }
  function restoreFromKey(key) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) { setStatus("해당 저장 데이터가 없습니다."); return false; }
      const data = JSON.parse(raw);
      if (!data || !window.STORY.scenes[data.node]) throw new Error("invalid node");
      state.node = data.node;
      const defaults = freshRelationships();
      state.relationships = defaults;
      Object.keys(defaults).forEach((id) => {
        const old = data.relationships && data.relationships[id];
        if (old) Object.keys(defaults[id]).forEach((k) => { defaults[id][k] = Math.max(0, Math.min(100, Number(old[k]) || 0)); });
      });
      state.affection = Number(data.affection || 0);
      state.history = Array.isArray(data.history) ? data.history : [];
      state.seen = Array.isArray(data.seen) ? data.seen : [];
      state.textSize = data.textSize === "large" ? "large" : "normal";
      state.reduceMotion = Boolean(data.reduceMotion);
      document.body.classList.toggle("large-text", state.textSize === "large");
      document.body.classList.toggle("reduce-motion", state.reduceMotion);
      render(); closeOverlay(); setStatus("저장 데이터를 불러왔습니다."); return true;
    } catch (e) { setStatus("저장 데이터를 읽지 못했습니다."); return false; }
  }
  function saveSlot(slot) {
    try { localStorage.setItem(SLOT_PREFIX + slot, JSON.stringify(snapshot())); setStatus("저장 슬롯 " + slot + "에 저장했습니다."); showSaveSlots("save"); }
    catch (e) { setStatus("저장 공간이 부족하거나 브라우저에서 저장을 차단했습니다."); }
  }
  function showSaveSlots(mode) {
    const box = document.createElement("div");
    const note = document.createElement("p"); note.className = "overlay-note";
    note.textContent = mode === "save" ? "슬롯을 선택하면 현재 진행 상황을 저장합니다. 기존 저장 데이터는 덮어씁니다." : "선택한 슬롯의 진행 상황을 불러옵니다.";
    box.appendChild(note);
    for (let slot = 1; slot <= 3; slot++) {
      const key = SLOT_PREFIX + slot;
      let data = null; try { data = JSON.parse(localStorage.getItem(key) || "null"); } catch (e) {}
      const card = document.createElement("section"); card.className = "slot-card";
      const title = document.createElement("div"); title.className = "slot-title"; title.textContent = "저장 슬롯 " + slot;
      const meta = document.createElement("p"); meta.className = "slot-meta";
      meta.textContent = data ? ((window.STORY.scenes[data.node]?.location || data.node) + " · " + (data.savedAt ? new Date(data.savedAt).toLocaleString("ko-KR") : "저장 시간 정보 없음")) : "비어 있음";
      const actions = document.createElement("div"); actions.className = "slot-actions";
      if (mode === "save") actions.appendChild(button("여기에 저장", () => saveSlot(slot)));
      else {
        const load = button("불러오기", () => restoreFromKey(key)); if (!data) load.disabled = true;
        const del = button("삭제", () => { localStorage.removeItem(key); showSaveSlots(mode); }); del.classList.add("danger-action"); if (!data) del.disabled = true;
        actions.append(load, del);
      }
      card.append(title, meta, actions); box.appendChild(card);
    }
    openOverlay(mode === "save" ? "저장 슬롯" : "불러오기", box);
  }
  function showMainMenu() {
    const box = document.createElement("div");
    const grid = document.createElement("div"); grid.className = "main-menu-grid";
    const action = (label, fn) => { const b = button(label, fn); grid.appendChild(b); };
    action("이어서 하기", () => {
      if (!restoreFromKey(AUTOSAVE_KEY) && hasSave(STORAGE_KEY)) restoreFromKey(STORAGE_KEY);
      else if (!hasSave(AUTOSAVE_KEY) && !hasSave(STORAGE_KEY)) setStatus("불러올 진행 상황이 없습니다.");
    });
    action("새 게임", () => {
      if (!confirm("처음부터 새 게임을 시작할까요? 기존 저장 슬롯은 유지됩니다.")) return;
      state.node = window.STORY.start; state.affection = 0; state.relationships = freshRelationships(); state.history = []; state.seen = [];
      render(); closeOverlay(); setStatus("새 게임을 시작했습니다.");
    });
    action("게임 저장", () => showSaveSlots("save"));
    action("저장 불러오기", () => showSaveSlots("load"));
    action("설정", showSettings); action("계속하기", closeOverlay);
    box.append(grid); openOverlay("AFTER HOURS", box);
  }
  function loadGame() { if (hasSave(STORAGE_KEY)) restoreFromKey(STORAGE_KEY); else setStatus("빠른 저장 데이터가 없습니다."); }
  function showLog() {
    const list = document.createElement("ol"); list.className = "log-list";
    const entries = [...state.history, { speaker: els.speaker.textContent, text: els.text.textContent }];
    entries.forEach((entry) => {
      const li = document.createElement("li");
      const name = document.createElement("strong"); name.textContent = entry.speaker || "나레이션";
      const body = document.createElement("span"); body.textContent = entry.text || "";
      li.append(name, body); list.appendChild(li);
    });
    if (!entries.length) list.textContent = "아직 대화 기록이 없습니다.";
    openOverlay("대화 기록", list);
  }
  function showRelationships() {
    const box = document.createElement("div");
    const note = document.createElement("p"); note.className = "overlay-note";
    note.textContent = "수치는 0~100 범위입니다. 호감이 높아도 신뢰가 낮거나 집착이 높으면 다른 결말이 나올 수 있습니다.";
    box.appendChild(note);
    Object.entries(window.STORY.characters || {}).forEach(([id, character]) => {
      const r = state.relationships[id] || { affection: 0, trust: 0, obsession: 0 };
      const section = document.createElement("section");
      section.style.cssText = "padding:12px 0;border-bottom:1px solid var(--line)";
      const title = document.createElement("strong"); title.textContent = character.name + " · " + character.role;
      title.style.color = "var(--accent)";
      const desc = document.createElement("p"); desc.className = "overlay-note"; desc.textContent = character.description;
      const stats = document.createElement("p"); stats.style.cssText = "font-size:12px;line-height:1.9;margin:8px 0 0";
      stats.textContent = "호감도 " + r.affection + "/100　신뢰도 " + r.trust + "/100　조교도 " + r.training + "/100　집착도 " + r.obsession + "/100";
      section.append(title, desc, stats); box.appendChild(section);
    });
    openOverlay("관계 상태", box);
  }
  function showSettings() {
    const box = document.createElement("div");
    const textRow = document.createElement("label"); textRow.className = "setting-row";
    textRow.textContent = "대사 글자 크기";
    const select = document.createElement("select");
    [["normal","기본"],["large","크게"]].forEach(([v, label]) => {
      const option = document.createElement("option"); option.value = v; option.textContent = label; select.appendChild(option);
    });
    select.value = state.textSize;
    select.addEventListener("change", () => {
      state.textSize = select.value;
      document.body.classList.toggle("large-text", state.textSize === "large"); autoSave();
    });
    textRow.appendChild(select);
    const motionRow = document.createElement("label"); motionRow.className = "setting-row";
    motionRow.textContent = "움직임 줄이기";
    const check = document.createElement("input"); check.type = "checkbox";
    check.checked = state.reduceMotion;
    check.addEventListener("change", () => { state.reduceMotion = check.checked; document.body.classList.toggle("reduce-motion", state.reduceMotion); autoSave(); });
    motionRow.appendChild(check);
    const note = document.createElement("p"); note.className = "overlay-note";
    note.textContent = "이미지 교체는 assets 폴더에 파일을 넣고 js/story.js의 경로를 수정하면 됩니다.";
    box.append(textRow, motionRow, note);
    openOverlay("설정", box);
  }

  const relationButton = document.createElement("button");
  relationButton.className = "quiet-button"; relationButton.type = "button"; relationButton.textContent = "관계 상태";
  relationButton.addEventListener("click", showRelationships);
  document.querySelector(".top-actions").insertBefore(relationButton, document.querySelector(".top-actions").firstChild);
  els.next.addEventListener("click", advance);
  $("menu-btn").addEventListener("click", showMainMenu);
  $("save-btn").addEventListener("click", saveGame);
  $("load-btn").addEventListener("click", loadGame);
  $("log-btn").addEventListener("click", showLog);
  $("settings-btn").addEventListener("click", showSettings);
  $("overlay-close").addEventListener("click", closeOverlay);
  els.overlay.addEventListener("click", (event) => { if (event.target === els.overlay) closeOverlay(); });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeOverlay();
    if ((event.key === " " || event.key === "Enter") && els.overlay.hidden && !event.target.closest("button, a, select, input")) {
      event.preventDefault(); advance();
    }
  });
  render();
  showMainMenu();
})();