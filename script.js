(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const chars = DATA.characters;
  const cells = DATA.rooms.filter(r => r.kind === "cell");
  const inRoom = id => chars.filter(c => c.room === id);
  const roomTitle = id => (DATA.rooms.find(r => r.id === id) || {}).title || "";
  const revealed = chars.filter(c => c.revealed);
  const show = d => { if (typeof d.showModal === "function") d.showModal(); else d.setAttribute("open", ""); };

  /* ---------- 제목 / 상단 ---------- */
  const [t1, t2] = DATA.title;
  const fullTitle = t1 + " " + t2;
  document.title = fullTitle;
  $("#brandA").textContent = t1;
  $("#brandB").textContent = t2;
  $("#footTitle").textContent = fullTitle;
  $("#dateline").textContent = DATA.dateline;
  $("#tagline").textContent = DATA.tagline;
  const logo = $("#logo");
  logo.setAttribute("aria-label", fullTitle);
  logo.innerHTML = DATA.logo
    ? `<img class="logo-img" src="${DATA.logo}" alt="${fullTitle}">`
    : `<span class="t1">${t1}</span><span class="t2">${t2}</span>`;

  /* 크랙 버튼: 링크가 없으면 '공개 예정'으로 */
  ["ctaTop", "ctaHero"].forEach(id => {
    const a = $("#" + id);
    if (DATA.crackUrl) { a.href = DATA.crackUrl; }
    else {
      a.removeAttribute("href"); a.removeAttribute("target");
      a.classList.add("soon"); a.setAttribute("aria-disabled", "true");
      a.textContent = "크랙 공개 예정";
    }
  });

  $("#stats").innerHTML =
    `<span>입소자 <b>${chars.length}</b>명</span>` +
    `<span>호실 <b>${cells.length}</b>개</span>` +
    `<span>공개 <b>${revealed.length}</b> / ${chars.length}</span>`;

  /* ---------- 웹툰 ---------- */
  const wt = DATA.webtoon || {};
  const hasPages = !!(wt.pages && wt.pages.length);
  const wtCard = $("#wtCard"), wtDlg = $("#wtDlg"), wtBody = $("#wtBody");
  wtCard.innerHTML = wt.cover
    ? `<img src="${wt.cover}" alt="${wt.title} 표지">`
    : `<span class="ph"><i>✦</i><b>WEBTOON</b><small>준비 중</small></span>`;
  $("#wtHint").textContent = hasPages ? "누르면 바로 열린다" : "곧 공개돼요";
  wtCard.addEventListener("click", () => {
    wtBody.innerHTML = `<p class="eyebrow">WEBTOON</p><h3>${wt.title}</h3>` + (hasPages
      ? `<div class="wt-pages">${wt.pages.map(p => `<img src="${p}" alt="" loading="lazy">`).join("")}</div>`
      : `<p class="muted">웹툰은 현재 제작 중이에요. 조금만 기다려 주세요.</p>`);
    show(wtDlg);
  });
  wtDlg.addEventListener("click", e => { if (e.target === wtDlg) wtDlg.close(); });

  /* ---------- 공통 조각 ---------- */
  const dot = c => c.revealed
    ? `<span class="dot"><img src="${c.avatar}" alt="${c.name}"></span>`
    : `<span class="dot">?</span>`;

  const card = c => c.revealed
    ? `<article class="card clickable" data-char="${c.id}" tabindex="0" role="button" aria-label="${c.name} 표정 보기">
         <div class="avatar"><img src="${c.avatar}" alt="${c.name}" loading="lazy"></div>
         <h4>${c.name}</h4>
         <ul class="tags">${(c.tags || []).map(t => `<li>${t}</li>`).join("")}</ul>
         <p class="note">눌러서 표정 보기</p>
       </article>`
    : `<article class="card locked">
         <div class="avatar">?</div>
         <h4>???</h4>
         <p class="note">기록 열람 제한</p>
       </article>`;

  /* ---------- 배치도 ---------- */
  const plan = $("#plan");
  let html = "";
  cells.forEach(r => {
    const rs = inRoom(r.id);
    html += `<button class="tile room ${r.tone}" style="grid-area:r${r.id}" data-room="${r.id}" aria-label="${r.title} 열기">
      <span class="bars"></span>
      <span><span class="no">${r.id}</span><br><span class="meta">수감 ${rs.length}명</span></span>
      <span class="occ">${rs.map(dot).join("")}</span>
      <span class="door"></span>
    </button>`;
  });
  html += `<div class="hall" style="grid-area:hall">복 도</div>`;
  DATA.rooms.filter(r => r.kind === "office").forEach(r => {
    html += `<button class="tile office" style="grid-area:${r.id}" data-room="${r.id}" aria-label="${r.title} 열기">
      <span class="bars"></span>
      <span><span class="name">${r.title}</span><br><span class="meta">호명된 순서대로, 한 명씩</span></span>
      <span class="door"></span>
    </button>`;
  });
  html += `<div class="tile gate" style="grid-area:gate">
      <span><span class="name">출입구</span><br><span class="meta"><i class="pulse"></i>정오, 새로운 입소자 도착 예정</span></span>
    </div>`;
  plan.innerHTML = html;

  const dlg = $("#dlg"), body = $("#dlgBody");
  function openRoom(id) {
    const r = DATA.rooms.find(x => x.id === id);
    if (!r) return;
    let inner = `<p class="eyebrow">${r.kind === "office" ? "FACILITY" : "CELL"}</p><h3>${r.title}</h3><p>${r.desc}</p>`;
    if (r.kind === "cell") {
      const rs = inRoom(id);
      inner += `<h4>수감자 ${rs.length}명</h4><div class="cards">${rs.map(card).join("")}</div>`;
    } else if (r.note) {
      inner += `<p class="muted">${r.note}</p>`;
    }
    body.innerHTML = inner;
    show(dlg);
  }
  plan.addEventListener("click", e => {
    const t = e.target.closest("[data-room]");
    if (t) openRoom(t.dataset.room);
  });
  dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });

  /* ---------- 인물 섹션 ---------- */
  $("#residentsWrap").innerHTML = cells.map(r => {
    const rs = inRoom(r.id);
    return `<div class="group"><h3>${r.title}<span>${rs.length}명</span></h3><div class="cards">${rs.map(card).join("")}</div></div>`;
  }).join("");

  /* ---------- 인물 팝업: 표정 넘기기 ---------- */
  const charDlg = $("#charDlg"), charBody = $("#charBody");
  const st = { c: null, key: null };
  /* 공통 표정 10종 + 캐릭터 고유 표정(c.extras) */
  const exprList = c => DATA.expressions.concat(c.extras || []);
  const unlocked = c => exprList(c).filter(e => c.expressions && c.expressions[e.key]);
  const labelOf = (c, k) => (exprList(c).find(e => e.key === k) || {}).label || "";

  function paintChar() {
    const c = st.c, keys = unlocked(c).map(e => e.key);
    const multi = keys.length > 1;
    charBody.innerHTML = `
      <p class="eyebrow">${roomTitle(c.room)}</p>
      <h3>${c.name}</h3>
      <ul class="tags">${(c.tags || []).map(t => `<li>${t}</li>`).join("")}</ul>
      <div class="viewer">
        <img src="${c.expressions[st.key]}" alt="${c.name} · ${labelOf(c, st.key)}">
        <span class="cap">${c.name} · ${labelOf(c, st.key)}</span>
        ${multi ? `<button class="navbtn prev" data-step="-1" aria-label="이전 표정">‹</button><button class="navbtn next" data-step="1" aria-label="다음 표정">›</button>` : ""}
      </div>
      <div class="thumbs">${exprList(c).map(e => {
        const src = c.expressions && c.expressions[e.key];
        return src
          ? `<button class="thumb ${e.key === st.key ? "on" : ""} ${e.extra ? "extra" : ""}" data-k="${e.key}" aria-label="${e.label}"><img src="${src}" alt="${e.label}"><span>${e.label}</span></button>`
          : `<button class="thumb locked" disabled aria-label="${e.label} (준비 중)"><span>${e.label}</span></button>`;
      }).join("")}</div>
      <p class="note-line">${c.note || ""}</p>`;
  }
  function openChar(id) {
    const c = chars.find(x => x.id === id);
    if (!c || !c.revealed || !c.expressions) return;
    st.c = c;
    st.key = (unlocked(c)[0] || {}).key;
    paintChar();
    if (dlg.open) dlg.close();
    show(charDlg);
  }
  document.addEventListener("click", e => {
    const t = e.target.closest("[data-char]");
    if (t) openChar(t.dataset.char);
  });
  document.addEventListener("keydown", e => {
    if ((e.key === "Enter" || e.key === " ") && e.target.matches && e.target.matches("[data-char]")) {
      e.preventDefault(); openChar(e.target.dataset.char);
    }
    if (charDlg.open && (e.key === "ArrowLeft" || e.key === "ArrowRight")) step(e.key === "ArrowRight" ? 1 : -1);
  });
  function step(d) {
    const keys = unlocked(st.c).map(e => e.key);
    if (keys.length < 2) return;
    const i = keys.indexOf(st.key);
    st.key = keys[(i + d + keys.length) % keys.length];
    paintChar();
  }
  charBody.addEventListener("click", e => {
    const s = e.target.closest("[data-step]");
    if (s) return step(+s.dataset.step);
    const k = e.target.closest("[data-k]");
    if (k) { st.key = k.dataset.k; paintChar(); }
  });
  charDlg.addEventListener("click", e => { if (e.target === charDlg) charDlg.close(); });
})();
