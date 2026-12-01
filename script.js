(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const chars = DATA.characters;
  const cells = DATA.rooms.filter(r => r.kind === "cell");
  const inRoom = id => chars.filter(c => c.room === id);
  const revealed = chars.filter(c => c.revealed);

  /* 제목 / 링크 */
  const plainTitle = DATA.title.replace(/\s*\(가제\)\s*$/, "");
  document.title = DATA.title;
  ["brandTitle", "heroTitle"].forEach(id => { $("#" + id).textContent = plainTitle; });
  $("#footTitle").textContent = DATA.title;
  if (DATA.crackUrl) {
    const b = $("#crackBtn");
    b.href = DATA.crackUrl;
    b.hidden = false;
  }

  /* 히어로 통계 */
  $("#stats").innerHTML =
    `<span>입소자 <b>${chars.length}</b>명</span>` +
    `<span>호실 <b>${cells.length}</b>개</span>` +
    `<span>공개 <b>${revealed.length}</b> / ${chars.length}</span>`;

  /* 공통 조각 */
  const dot = c => c.revealed
    ? `<span class="dot"><img src="${c.avatar}" alt="${c.name}"></span>`
    : `<span class="dot">?</span>`;

  const card = c => c.revealed
    ? `<article class="card">
         <div class="avatar"><img src="${c.avatar}" alt="${c.name}" loading="lazy"></div>
         <h4>${c.name}</h4>
         <ul class="tags">${(c.tags || []).map(t => `<li>${t}</li>`).join("")}</ul>
         <p class="note">${c.note || ""}</p>
       </article>`
    : `<article class="card locked">
         <div class="avatar">?</div>
         <h4>???</h4>
         <p class="note">기록 열람 제한</p>
       </article>`;

  /* 배치도 */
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

  /* 다이얼로그 */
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
    if (typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open", "");
  }
  plan.addEventListener("click", e => {
    const t = e.target.closest("[data-room]");
    if (t) openRoom(t.dataset.room);
  });
  dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });

  /* 입소자 섹션 */
  $("#residentsWrap").innerHTML = cells.map(r => {
    const rs = inRoom(r.id);
    return `<div class="group"><h3>${r.title}<span>${rs.length}명</span></h3><div class="cards">${rs.map(card).join("")}</div></div>`;
  }).join("");

  /* 표정 갤러리 */
  const gchars = revealed.filter(c => c.expressions);
  const chipsEl = $("#galleryChars"), thumbsEl = $("#thumbs");
  const viewerImg = $("#viewerImg"), viewerCap = $("#viewerCap");
  let cur = { c: gchars[0], key: null };
  const firstKey = c => (DATA.expressions.find(e => c.expressions[e.key]) || {}).key;

  function paintGallery() {
    if (!cur.c) { $("#gallery").hidden = true; return; }
    chipsEl.innerHTML = gchars.map(c =>
      `<button class="chip ${c === cur.c ? "on" : ""}" data-c="${c.id}">${c.name}</button>`).join("");
    thumbsEl.innerHTML = DATA.expressions.map(e => {
      const src = cur.c.expressions[e.key];
      return src
        ? `<button class="thumb ${e.key === cur.key ? "on" : ""}" data-k="${e.key}" aria-label="${e.label}"><img src="${src}" alt="${e.label}" loading="lazy"><span>${e.label}</span></button>`
        : `<button class="thumb locked" disabled aria-label="${e.label} (준비 중)"><span>${e.label}</span></button>`;
    }).join("");
    const label = (DATA.expressions.find(e => e.key === cur.key) || {}).label || "";
    viewerImg.src = cur.c.expressions[cur.key];
    viewerImg.alt = `${cur.c.name} · ${label}`;
    viewerCap.textContent = `${cur.c.name} · ${label}`;
  }
  if (cur.c) cur.key = firstKey(cur.c);
  paintGallery();
  chipsEl.addEventListener("click", e => {
    const b = e.target.closest("[data-c]");
    if (!b) return;
    cur.c = gchars.find(c => c.id === b.dataset.c);
    cur.key = firstKey(cur.c);
    paintGallery();
  });
  thumbsEl.addEventListener("click", e => {
    const b = e.target.closest("[data-k]");
    if (!b) return;
    cur.key = b.dataset.k;
    paintGallery();
  });

  /* 프롤로그 순차 등장 */
  const lines = document.querySelectorAll(".line");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => es.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    }), { threshold: .35 });
    lines.forEach((l, i) => { l.style.transitionDelay = (i % 3) * 90 + "ms"; io.observe(l); });
  } else {
    lines.forEach(l => l.classList.add("in"));
  }
})();
