(() => {
  const $ = (id) => document.getElementById(id);
  const STORY = window.STORY;
  const STORAGE_KEY = "after-hours-save-v1";
  const AUTOSAVE_KEY = "after-hours-autosave-v1";
  const SLOT_PREFIX = "after-hours-slot-v1-";
  const SETTINGS_KEY = "after-hours-settings-v1";
  const METRICS = [["affection", "호감도"], ["trust", "신뢰도"], ["obsession", "집착도"], ["training", "조교도"]];
  const TEXT_SPEEDS = { slow: 45, normal: 25, fast: 10, instant: 0 };

  const freshRelationships = () => Object.fromEntries(Object.keys(STORY.characters || {}).map((id) => [id, { affection: 0, trust: 0, obsession: 0, training: 0 }]));
  const state = { node: STORY.start, relationships: freshRelationships(), history: [], seen: [] };
  const settings = { textSize: "normal", textSpeed: "normal", reduceMotion: false };

  // started 전에는 자동 저장하지 않습니다. 첫 화면이 이전 진행 상황을 덮어쓰지 않도록 합니다.
  let started = false;
  let pages = [""], page = 0, typingTimer = null, autoTimer = null, toastTimer = null, autoMode = false, lastDeltas = {};

  const els = {
    stage: $("stage"), sceneArt: $("scene-art"), character: $("character-layer"), chapter: $("chapter-label"),
    scene: $("scene-label"), date: $("date-pill"), gauges: $("relationship-gauges"), panel: $("dialogue-panel"),
    speaker: $("speaker-name"), text: $("dialogue-text"), reader: $("dialogue-reader"), progress: $("progress-label"),
    next: $("next-btn"), auto: $("auto-btn"), choices: $("choice-layer"), overlay: $("overlay"),
    overlayTitle: $("overlay-title"), overlayContent: $("overlay-content"), toast: $("toast")
  };

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function toast(message) {
    clearTimeout(toastTimer);
    els.toast.textContent = message;
    els.toast.classList.add("show");
    toastTimer = setTimeout(() => els.toast.classList.remove("show"), 2200);
  }
  function currentScene() { return STORY.scenes[state.node]; }
  function castOf(scene) {
    if (!scene || !scene.character) return [];
    return Array.isArray(scene.character) ? scene.character : [scene.character];
  }
  function moodOf(scene) {
    const hour = Number((/(\d{1,2}):\d{2}/.exec(scene.date || "") || [])[1]);
    if (Number.isNaN(hour)) return "day";
    if (hour >= 20 || hour < 6) return "night";
    if (hour >= 16) return "evening";
    return "day";
  }

  /* ---------- 장면 ---------- */
  function render() {
    const scene = currentScene();
    if (!scene) { toast("장면 데이터를 찾을 수 없습니다."); return; }
    els.chapter.textContent = scene.chapter || "CHAPTER";
    els.scene.textContent = scene.location || "";
    els.date.textContent = scene.date || "";
    els.date.hidden = !scene.date;
    els.stage.dataset.mood = moodOf(scene);
    els.sceneArt.style.backgroundImage = scene.background
      ? "url('" + scene.background.replace(/'/g, "%27") + "')"
      : "";
    renderCharacters(scene);
    renderGauges();
    els.speaker.textContent = scene.speaker || "";
    els.panel.classList.toggle("narration", scene.speaker === "나레이션");
    els.choices.hidden = true;
    els.choices.replaceChildren();
    pages = (scene.text || "").split(/\n{2,}/);
    page = 0;
    showPage();
    if (!state.seen.includes(state.node)) state.seen.push(state.node);
    autoSave();
    preload(scene);
  }

  // 각 캐릭터는 자기 이미지로만 표시합니다. 이미지가 없으면 이름이 적힌 실루엣을 보여 줍니다.
  function silhouette(person) {
    const box = el("div", "character-fallback " + (person.position || "center"));
    box.append(el("span", "fallback-icon", person.fallback || "♙"), el("span", "fallback-name", person.name || "캐릭터"), el("small", "", "이미지 준비 중"));
    return box;
  }
  function renderCharacters(scene) {
    const cast = castOf(scene);
    const key = JSON.stringify(cast);
    if (els.character.dataset.key === key) return; // 같은 인물·표정이면 다시 그리지 않아 깜빡임을 막습니다.
    els.character.dataset.key = key;
    els.character.replaceChildren();
    cast.forEach((person) => {
      if (!person.image) { els.character.appendChild(silhouette(person)); return; }
      const img = el("img", "character-sprite " + (person.position || "center"));
      img.alt = person.name || "캐릭터";
      img.onerror = () => img.replaceWith(silhouette(person));
      img.src = person.image;
      els.character.appendChild(img);
    });
  }
  function preload(scene) {
    const ids = scene.choices ? scene.choices.map((c) => c.next) : [scene.next];
    ids.forEach((id) => castOf(STORY.scenes[id]).forEach((p) => { if (p.image) new Image().src = p.image; }));
  }

  function renderGauges() {
    els.gauges.replaceChildren();
    const present = new Set(castOf(currentScene()).map((p) => p.name));
    Object.entries(STORY.characters || {}).forEach(([id, character]) => {
      if (!present.has(character.name)) return;
      const card = el("section", "gauge-card");
      card.appendChild(el("div", "gauge-name", character.name));
      METRICS.forEach(([key, label]) => {
        const value = state.relationships[id][key];
        const delta = lastDeltas[id] && lastDeltas[id][key];
        const row = el("div", "gauge-row stat-" + key);
        const track = el("span", "gauge-track");
        const fill = el("span", "gauge-fill");
        fill.style.width = value + "%";
        track.appendChild(fill);
        const number = el("span", "gauge-number", String(value));
        if (delta) number.classList.add(delta > 0 ? "up" : "down");
        row.append(el("span", "gauge-tag", label), track, number);
        card.appendChild(row);
      });
      els.gauges.appendChild(card);
    });
  }

  /* ---------- 대사 ---------- */
  function showPage() {
    stopTyping();
    clearTimeout(autoTimer);
    const full = pages[page];
    const speed = settings.reduceMotion ? 0 : TEXT_SPEEDS[settings.textSpeed];
    els.reader.textContent = full; // 화면 낭독기에는 완성된 문장을 한 번만 전달합니다.
    els.text.scrollTop = 0;
    els.next.hidden = false;
    els.choices.hidden = true;
    updateFooter();
    if (!speed) { els.text.textContent = full; finishPage(); return; }
    let i = 0;
    els.text.textContent = "";
    typingTimer = setInterval(() => {
      els.text.textContent = full.slice(0, ++i);
      els.text.scrollTop = els.text.scrollHeight;
      if (i >= full.length) { stopTyping(); finishPage(); }
    }, speed);
  }
  function stopTyping() { clearInterval(typingTimer); typingTimer = null; }
  function isLastPage() { return page >= pages.length - 1; }
  function updateFooter() {
    const scene = currentScene();
    els.progress.textContent = scene.ending || (pages.length > 1 ? (page + 1) + " / " + pages.length : "");
    els.next.textContent = scene.ending && isLastPage() ? "처음부터 다시" : "다음 ▸";
  }
  function finishPage() {
    const scene = currentScene();
    if (isLastPage() && scene.choices) {
      els.next.hidden = true;
      renderChoices(scene.choices);
      return;
    }
    scheduleAuto();
  }
  function scheduleAuto() {
    clearTimeout(autoTimer);
    const scene = currentScene();
    if (!autoMode || !els.overlay.hidden || typingTimer) return;
    if (isLastPage() && (scene.choices || scene.ending)) return;
    autoTimer = setTimeout(advance, 1200 + pages[page].length * 35);
  }
  function setAuto(on) {
    autoMode = on;
    els.auto.setAttribute("aria-pressed", String(on));
    if (on) scheduleAuto(); else clearTimeout(autoTimer);
  }

  function renderChoices(choices) {
    els.choices.replaceChildren(el("div", "choice-heading", "어떤 선택을 할까?"));
    choices.forEach((choice, index) => {
      const button = el("button", "choice-button");
      button.type = "button";
      button.append(el("kbd", "", String(index + 1)), el("span", "choice-label", choice.label));
      if (choice.hint) button.appendChild(el("small", "", choice.hint));
      button.addEventListener("click", () => choose(choice));
      els.choices.appendChild(button);
    });
    els.choices.hidden = false;
  }
  function choose(choice) {
    started = true;
    state.history.push({ speaker: currentScene().speaker, text: currentScene().text }, { speaker: "선택", text: choice.label });
    lastDeltas = applyEffects(choice.effects || {});
    state.node = choice.next;
    render();
    const summary = Object.entries(lastDeltas).map(([id, changes]) => {
      const parts = METRICS.filter(([k]) => changes[k]).map(([k, label]) => label + (changes[k] > 0 ? " ▲" : " ▼") + Math.abs(changes[k]));
      return parts.length ? STORY.characters[id].name + " " + parts.join(" · ") : "";
    }).filter(Boolean);
    if (summary.length) toast(summary.join("\n"));
  }

  function applyEffects(effects) {
    const applied = {};
    Object.entries(effects).forEach(([id, changes]) => {
      if (!state.relationships[id]) return;
      Object.entries(changes).forEach(([key, delta]) => {
        if (!(key in state.relationships[id])) return;
        const scaledDelta = Number(delta || 0) === 0 ? 0 : Math.sign(Number(delta)) * Math.max(1, Math.round(Math.abs(Number(delta)) * 2.5));
        const before = state.relationships[id][key];
        state.relationships[id][key] = Math.max(0, Math.min(100, before + scaledDelta));
        (applied[id] = applied[id] || {})[key] = state.relationships[id][key] - before;
      });
    });
    return applied;
  }

  // 기준값은 게이지에 보이는 수치(0~100)와 같은 단위입니다. 밸런스는 여기서 조정합니다.
  const ENDING_RULES = {
    darkObsession: 14, darkGap: 8,    // 미오: 집착도가 높고, 신뢰도보다 이만큼 앞서면 어두운 결말
    minBond: 22,                      // 호감+신뢰가 가장 높은 인물도 이보다 낮으면 혼자 결말
    loveAffection: 15, loveTrust: 12,
    friendAffection: 8, friendTrust: 10
  };
  function resolveEnding() {
    const r = state.relationships;
    const rule = ENDING_RULES;
    if (r.mio && r.mio.obsession >= rule.darkObsession && r.mio.obsession - r.mio.trust >= rule.darkGap) return "ending_obsession";
    const scores = Object.entries(r).map(([id, v]) => [id, v.affection + v.trust]).sort((a, b) => b[1] - a[1]);
    if (!scores.length || scores[0][1] < rule.minBond) return "ending_lonely";
    const [id] = scores[0];
    const v = r[id];
    if (v.affection >= rule.loveAffection && v.trust >= rule.loveTrust) return "ending_" + id;
    if (id === "mio" || (v.affection >= rule.friendAffection && v.trust >= rule.friendTrust)) return "ending_" + id + "_friend";
    return "ending_" + id + "_bad";
  }

  function advance() {
    const scene = currentScene();
    if (typingTimer) { stopTyping(); els.text.textContent = pages[page]; finishPage(); return; }
    if (!isLastPage()) { page += 1; showPage(); return; }
    if (scene.choices) return;
    started = true;
    lastDeltas = {};
    if (scene.resolveEnding) {
      state.history.push({ speaker: scene.speaker, text: scene.text });
      state.node = resolveEnding();
      setAuto(false);
      render();
      toast("관계 수치와 선택에 따라 엔딩이 결정되었습니다.");
      return;
    }
    if (scene.ending || !scene.next) { newGame(); return; }
    state.history.push({ speaker: scene.speaker, text: scene.text });
    state.node = scene.next;
    render();
  }
  function newGame() {
    started = true;
    lastDeltas = {};
    Object.assign(state, { node: STORY.start, relationships: freshRelationships(), history: [], seen: [] });
    setAuto(false);
    render();
    closeOverlay();
    toast("새 게임을 시작했습니다.");
  }

  /* ---------- 저장 ---------- */
  function readJSON(key) { try { return JSON.parse(localStorage.getItem(key) || "null"); } catch (e) { return null; } }
  function readSave(key) { const data = readJSON(key); return data && STORY.scenes[data.node] ? data : null; }
  function writeJSON(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch (e) { return false; } }
  function snapshot() { return { ...state, savedAt: new Date().toISOString() }; }
  function autoSave() { if (started) writeJSON(AUTOSAVE_KEY, snapshot()); }
  function saveTo(key, message) {
    toast(writeJSON(key, snapshot()) ? message : "저장할 수 없습니다. 브라우저 저장 공간 설정을 확인해 주세요.");
  }
  function restoreFromKey(key) {
    const data = readSave(key);
    if (!data) { toast("불러올 수 있는 저장 데이터가 없습니다."); return false; }
    const relationships = freshRelationships();
    Object.keys(relationships).forEach((id) => {
      const old = data.relationships && data.relationships[id];
      if (old) Object.keys(relationships[id]).forEach((k) => { relationships[id][k] = Math.max(0, Math.min(100, Number(old[k]) || 0)); });
    });
    Object.assign(state, {
      node: data.node, relationships,
      history: Array.isArray(data.history) ? data.history : [],
      seen: Array.isArray(data.seen) ? data.seen : []
    });
    started = true;
    lastDeltas = {};
    setAuto(false);
    closeOverlay();
    render();
    toast("저장 데이터를 불러왔습니다.");
    return true;
  }

  /* ---------- 창 ---------- */
  let returnFocus = null;
  function openOverlay(title, content) {
    clearTimeout(autoTimer);
    if (els.overlay.hidden) returnFocus = document.activeElement;
    els.overlayTitle.textContent = title;
    els.overlayContent.replaceChildren(content);
    els.overlay.hidden = false;
    (els.overlayContent.querySelector("button:not(:disabled), select") || $("overlay-close")).focus();
  }
  function closeOverlay() {
    if (els.overlay.hidden) return;
    els.overlay.hidden = true;
    if (returnFocus && returnFocus.isConnected) returnFocus.blur();
    scheduleAuto();
  }
  function button(label, action, className) {
    const b = el("button", "overlay-action" + (className ? " " + className : ""), label);
    b.type = "button";
    b.addEventListener("click", action);
    return b;
  }
  function slotSummary(data) {
    if (!data) return "비어 있음";
    const scene = STORY.scenes[data.node];
    const when = data.savedAt ? new Date(data.savedAt).toLocaleString("ko-KR") : "저장 시간 정보 없음";
    return [scene.chapter, scene.location].filter(Boolean).join(" · ") + "\n" + when;
  }
  function showSaveSlots(mode) {
    const box = el("div");
    box.appendChild(el("p", "overlay-note", mode === "save" ? "저장할 위치를 선택하세요." : "불러올 데이터를 선택하세요."));
    const slots = [[STORAGE_KEY, "빠른 저장"], [SLOT_PREFIX + 1, "저장 슬롯 1"], [SLOT_PREFIX + 2, "저장 슬롯 2"], [SLOT_PREFIX + 3, "저장 슬롯 3"]];
    if (mode === "load") slots.unshift([AUTOSAVE_KEY, "자동 저장"]);
    slots.forEach(([key, name]) => {
      const data = readSave(key);
      const card = el("section", "slot-card");
      const actions = el("div", "slot-actions");
      if (mode === "save") {
        actions.appendChild(button(data ? "덮어쓰기" : "여기에 저장", () => {
          if (data && !confirm(name + "의 기존 데이터를 덮어쓸까요?")) return;
          started = true;
          saveTo(key, name + "에 저장했습니다.");
          showSaveSlots(mode);
        }));
      } else {
        const load = button("불러오기", () => restoreFromKey(key));
        const del = button("삭제", () => {
          if (!confirm(name + " 데이터를 삭제할까요?")) return;
          try { localStorage.removeItem(key); } catch (e) { toast("삭제하지 못했습니다."); }
          showSaveSlots(mode);
        }, "danger-action");
        load.disabled = del.disabled = !data;
        actions.append(load, del);
      }
      card.append(el("div", "slot-title", name), el("p", "slot-meta", slotSummary(data)), actions);
      box.appendChild(card);
    });
    openOverlay(mode === "save" ? "저장하기" : "불러오기", box);
  }
  function showMainMenu() {
    const box = el("div", "main-menu-grid");
    const auto = readSave(AUTOSAVE_KEY) ? AUTOSAVE_KEY : STORAGE_KEY;
    const resume = button(started ? "계속하기" : "이어서 하기", () => { if (started) closeOverlay(); else restoreFromKey(auto); }, "primary-action");
    resume.disabled = !started && !readSave(auto);
    box.append(
      resume,
      button("새 게임", () => {
        const hasProgress = started || readSave(AUTOSAVE_KEY);
        if (hasProgress && !confirm("처음부터 시작할까요? 자동 저장은 새 진행 상황으로 바뀌고, 저장 슬롯은 유지됩니다.")) return;
        newGame();
      }),
      button("저장하기", () => showSaveSlots("save")),
      button("불러오기", () => showSaveSlots("load")),
      button("설정", showSettings),
      el("p", "menu-note", "모든 등장인물은 성인입니다. 저장 데이터는 이 기기의 브라우저에 보관됩니다.")
    );
    openOverlay("메뉴", box);
  }
  function showLog() {
    const list = el("ol", "log-list");
    [...state.history, { speaker: currentScene().speaker, text: currentScene().text }].forEach((entry) => {
      const li = el("li", entry.speaker === "선택" ? "log-choice" : "");
      li.append(el("strong", "", entry.speaker || "나레이션"), el("span", "", entry.text || ""));
      list.appendChild(li);
    });
    openOverlay("대화 기록", list);
    list.scrollTop = list.scrollHeight;
  }
  function showRelationships() {
    const box = el("div");
    box.appendChild(el("p", "overlay-note", "수치는 0~100 범위입니다. 호감이 높아도 신뢰가 낮거나 집착이 높으면 다른 결말이 나올 수 있습니다."));
    Object.entries(STORY.characters || {}).forEach(([id, character]) => {
      const r = state.relationships[id];
      const section = el("section", "relation-section");
      section.append(
        el("strong", "", character.name + " · " + character.role),
        el("p", "overlay-note", character.description),
        el("p", "relation-stats", METRICS.map(([k, label]) => label + " " + r[k]).join("　"))
      );
      box.appendChild(section);
    });
    openOverlay("관계 상태", box);
  }
  function applySettings() {
    document.body.classList.toggle("large-text", settings.textSize === "large");
    document.body.classList.toggle("reduce-motion", settings.reduceMotion);
  }
  function settingRow(label, control) {
    const row = el("label", "setting-row", label);
    row.appendChild(control);
    return row;
  }
  function selectControl(key, options) {
    const select = el("select");
    options.forEach(([value, label]) => { const o = el("option", "", label); o.value = value; select.appendChild(o); });
    select.value = settings[key];
    select.addEventListener("change", () => { settings[key] = select.value; applySettings(); writeJSON(SETTINGS_KEY, settings); });
    return select;
  }
  function showSettings() {
    const check = el("input");
    check.type = "checkbox";
    check.checked = settings.reduceMotion;
    check.addEventListener("change", () => { settings.reduceMotion = check.checked; applySettings(); writeJSON(SETTINGS_KEY, settings); });
    const box = el("div");
    box.append(
      settingRow("대사 글자 크기", selectControl("textSize", [["normal", "기본"], ["large", "크게"]])),
      settingRow("글자 출력 속도", selectControl("textSpeed", [["slow", "느리게"], ["normal", "보통"], ["fast", "빠르게"], ["instant", "즉시"]])),
      settingRow("움직임 줄이기", check),
      el("p", "overlay-note", "단축키: Space·Enter 다음 / 1~3 선택 / A 자동 진행 / L 대화 기록 / H 화면 가리기 / Esc 메뉴")
    );
    openOverlay("설정", box);
  }

  /* ---------- 입력 ---------- */
  function setUiHidden(hidden) {
    document.body.classList.toggle("ui-hidden", hidden);
    if (hidden) setAuto(false);
  }
  els.next.addEventListener("click", advance);
  els.auto.addEventListener("click", () => setAuto(!autoMode));
  $("menu-btn").addEventListener("click", showMainMenu);
  $("save-btn").addEventListener("click", () => showSaveSlots("save"));
  $("load-btn").addEventListener("click", () => showSaveSlots("load"));
  $("log-btn").addEventListener("click", showLog);
  $("relation-btn").addEventListener("click", showRelationships);
  $("hide-btn").addEventListener("click", (event) => { event.stopPropagation(); setUiHidden(true); });
  $("overlay-close").addEventListener("click", closeOverlay);
  els.overlay.addEventListener("click", (event) => { if (event.target === els.overlay) closeOverlay(); });
  els.stage.addEventListener("click", (event) => {
    if (event.target.closest("button, a, select, input, .overlay, .choice-layer")) return;
    if (document.body.classList.contains("ui-hidden")) { setUiHidden(false); return; }
    // 엔딩에서는 화면을 잘못 눌러 새 게임이 시작되지 않도록 버튼으로만 진행합니다.
    if (currentScene().ending && isLastPage() && !typingTimer) return;
    advance();
  });
  document.addEventListener("keydown", (event) => {
    if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
    if (document.body.classList.contains("ui-hidden")) { event.preventDefault(); setUiHidden(false); return; }
    if (event.key === "Escape") { if (els.overlay.hidden) showMainMenu(); else closeOverlay(); return; }
    if (!els.overlay.hidden || event.target.closest("select, input")) return;
    if (event.code === "KeyA") setAuto(!autoMode);
    else if (event.code === "KeyL") showLog();
    else if (event.code === "KeyH") setUiHidden(true);
    else if (/^[1-9]$/.test(event.key) && !els.choices.hidden) {
      const choice = currentScene().choices[Number(event.key) - 1];
      if (choice) choose(choice);
    } else if ((event.key === " " || event.key === "Enter") && !event.target.closest("button, a")) {
      event.preventDefault();
      if (currentScene().ending && isLastPage() && !typingTimer) return;
      advance();
    }
  });

  const savedSettings = readJSON(SETTINGS_KEY);
  if (savedSettings) {
    if (["normal", "large"].includes(savedSettings.textSize)) settings.textSize = savedSettings.textSize;
    if (savedSettings.textSpeed in TEXT_SPEEDS) settings.textSpeed = savedSettings.textSpeed;
    settings.reduceMotion = Boolean(savedSettings.reduceMotion);
  } else {
    settings.reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }
  applySettings();
  render();
  showMainMenu();
})();
