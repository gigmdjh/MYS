(() => {
  const $ = (id) => document.getElementById(id);
  const STORAGE_KEY = "after-hours-save-v1";
  const freshRelationships = () => Object.fromEntries(Object.keys(window.STORY.characters || {}).map((id) => [id, { affection: 0, trust: 0, obsession: 0, training: 0 }]));
  const state = { node: window.STORY.start, affection: 0, relationships: freshRelationships(), history: [], seen: [], textSize: "normal" };
  const els = {
    sceneArt: $("scene-art"), character: $("character-layer"), chapter: $("chapter-label"),
    scene: $("scene-label"), date: $("date-pill"), affection: $("affection-value"),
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
    els.speaker.textContent = scene.speaker || "";
    els.text.textContent = scene.text || "";
    els.progress.textContent = scene.ending ? "DEMO COMPLETE" : "DAY 01 · STORY";
    els.sceneArt.style.backgroundImage = scene.background
      ? "linear-gradient(180deg, #0002, #0002), url('" + scene.background.replace(/'/g, "%27") + "')"
      : "";
    els.sceneArt.classList.toggle("has-image", Boolean(scene.background));
    els.character.replaceChildren();
    if (scene.character) {
      const img = document.createElement("img");
      img.className = "character-sprite " + (scene.character.position || "right");
      img.src = scene.character.image || "";
      img.alt = scene.character.name || "캐릭터";
      img.onerror = () => {
        img.remove();
        const fallback = document.createElement("div");
        fallback.className = "character-fallback";
        fallback.textContent = scene.character.fallback || "♙";
        els.character.appendChild(fallback);
      };
      els.character.appendChild(img);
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
        state.relationships[id][key] = Math.max(0, Math.min(10, state.relationships[id][key] + Number(delta || 0)));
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
  function saveGame() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...state, savedAt: new Date().toISOString() }));
      setStatus("현재 진행 상황을 이 기기에 저장했습니다.");
    } catch (e) { setStatus("저장할 수 없습니다. 브라우저 저장 공간 설정을 확인해 주세요."); }
  }
  function loadGame() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) { setStatus("저장 데이터가 없습니다."); return; }
      const data = JSON.parse(raw);
      if (!window.STORY.scenes[data.node]) throw new Error("invalid node");
      state.node = data.node;
      state.relationships = data.relationships && typeof data.relationships === "object" ? data.relationships : freshRelationships();
      Object.keys(freshRelationships()).forEach((id) => { if (!state.relationships[id]) state.relationships[id] = { affection: 0, trust: 0, obsession: 0 }; });
      state.affection = Number(data.affection || 0);
      state.history = Array.isArray(data.history) ? data.history : [];
      state.seen = Array.isArray(data.seen) ? data.seen : [];
      render(); closeOverlay(); setStatus("저장 데이터를 불러왔습니다.");
    } catch (e) { setStatus("저장 데이터를 읽지 못했습니다."); }
  }
  function showSaveMenu() {
    const box = document.createElement("div");
    const p = document.createElement("p"); p.className = "overlay-note";
    p.textContent = "세이브 데이터는 현재 브라우저의 로컬 저장 공간에 보관됩니다. 다른 기기와 자동으로 공유되지 않습니다.";
    box.append(p, button("현재 진행 상황 저장", () => { saveGame(); closeOverlay(); }), button("저장 데이터 불러오기", loadGame));
    openOverlay("저장 / 불러오기", box);
  }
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
    note.textContent = "수치는 0~10 범위입니다. 호감이 높아도 신뢰가 낮거나 집착이 높으면 다른 결말이 나올 수 있습니다.";
    box.appendChild(note);
    Object.entries(window.STORY.characters || {}).forEach(([id, character]) => {
      const r = state.relationships[id] || { affection: 0, trust: 0, obsession: 0 };
      const section = document.createElement("section");
      section.style.cssText = "padding:12px 0;border-bottom:1px solid var(--line)";
      const title = document.createElement("strong"); title.textContent = character.name + " · " + character.role;
      title.style.color = "var(--accent)";
      const desc = document.createElement("p"); desc.className = "overlay-note"; desc.textContent = character.description;
      const stats = document.createElement("p"); stats.style.cssText = "font-size:12px;line-height:1.9;margin:8px 0 0";
      stats.textContent = "호감도 " + r.affection + "/10　신뢰도 " + r.trust + "/10　조교도 " + r.training + "/10　집착도 " + r.obsession + "/10";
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
      document.body.classList.toggle("large-text", state.textSize === "large");
    });
    textRow.appendChild(select);
    const motionRow = document.createElement("label"); motionRow.className = "setting-row";
    motionRow.textContent = "움직임 줄이기";
    const check = document.createElement("input"); check.type = "checkbox";
    check.addEventListener("change", () => document.body.classList.toggle("reduce-motion", check.checked));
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
})();