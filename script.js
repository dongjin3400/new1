(function () {
  const $ = s => document.querySelector(s);
  const C = DATA.characters, X = DATA.expressions;
  const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const sig = c => `<span class="sig"><svg class="em" viewBox="0 0 100 100" aria-hidden="true">${EMBLEMS[c.id] || ""}</svg></span>`;
  const given = c => c.name.split(" ").pop();
  const src = (c, k) => `assets/${c.id}-${k}.${c.ext || "webp"}`;
  const tint = c => `--c:${c.color};--deep:${c.deep}`;

  /* 제목 · 버튼 */
  const [a, b] = DATA.title, full = `${a} ${b}`;
  document.title = full;
  $(".brand").innerHTML = `${esc(a)} <em style="font-style:normal">${esc(b)}</em>`;
  $("#logo").innerHTML = `<span>${esc(a)}</span> <span class="b">${esc(b)}</span>`;
  $("#footTitle").textContent = full;
  document.querySelectorAll("[data-play]").forEach(el => {
    if (DATA.crackUrl) { el.href = DATA.crackUrl; el.target = "_blank"; el.rel = "noopener"; el.textContent = "크랙에서 플레이"; }
    else { el.classList.add("soon"); el.textContent = "크랙 공개 예정"; }
  });
  const nav = $(".nav");
  const onScroll = () => nav.classList.toggle("on", scrollY > innerHeight * .7);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* 첫 화면: 한 명씩 불이 켜지는 점호 */
  const slits = $("#slits"), roll = $("#rollcall");
  slits.innerHTML = C.map((c, i) =>
    `<button class="slit${c.art ? " hasart" : ""}" type="button" data-open="${c.id}" data-i="${i}" style="${tint(c)}" aria-label="${esc(c.name)}, ${esc(c.title)} 기록부 열기">
      ${c.art ? `<img src="${src(c, "neutral")}" alt="" style="object-position:${c.focus || "50% 30%"}">` : sig(c)}
      <span class="who">${esc(c.name)}</span></button>`).join("");
  const doors = [...slits.children];
  let lit = -1, hover = false;
  function light(i) {
    lit = i;
    doors.forEach((d, k) => d.classList.toggle("lit", k === i));
    roll.textContent = C[i].title;
    roll.style.color = C[i].color;
  }
  light(0);
  if (!calm) setInterval(() => {
    if (!hover && !document.hidden && scrollY < innerHeight) light((lit + 1) % C.length);
  }, 2600);
  slits.addEventListener("pointerover", e => {
    const d = e.target.closest(".slit");
    if (d && e.pointerType === "mouse") { hover = true; light(+d.dataset.i); }
  });
  slits.addEventListener("pointerleave", () => { hover = false; });
  slits.addEventListener("focusin", e => {
    const d = e.target.closest(".slit");
    if (d && d.matches(":focus-visible")) { hover = true; light(+d.dataset.i); }
  });
  slits.addEventListener("focusout", () => { hover = false; });

  /* 배치도 */
  const places = [...DATA.rooms, DATA.office];
  const door = r => `<h3><button class="view" type="button" data-scene="${r.id}" aria-label="${esc(r.title)} 풍경 보기">` +
    `<img src="assets/place-${r.id}-bg.webp" alt="" width="800" height="400" loading="lazy"><span>${esc(r.title)}</span></button></h3>`;
  $("#planGrid").innerHTML = DATA.rooms.map(r =>
    `<div class="cell">${door(r)}<p>${esc(r.desc)}</p><div class="beds">` +
    C.filter(c => c.room === r.id).map(c =>
      `<button class="bed" type="button" data-open="${c.id}" style="${tint(c)}">` +
      (c.art ? `<img src="${src(c, "neutral")}" alt="" loading="lazy" style="object-position:${c.focus}">` : sig(c)) +
      `<span><b>${esc(c.name)}</b><small>${esc(c.title)}</small></span></button>`).join("") +
    `</div></div>`).join("") +
    `<div class="hall">복도</div>
     <div class="office">${door(DATA.office)}<p>${esc(DATA.office.desc)}</p></div>
     <div class="gate"><h3>출입구</h3><p>교화가 끝난 뒤의 문.</p></div>`;

  /* 방 풍경 */
  const scene = $("#scene");
  document.addEventListener("click", e => {
    const t = e.target.closest("[data-scene]");
    const r = t && places.find(p => p.id === t.dataset.scene);
    if (!r) return;
    $("#sceneImg").src = `assets/place-${r.id}.webp`;
    $("#sceneImg").alt = `${r.title} 풍경`;
    $("#sceneTitle").textContent = r.title;
    $("#sceneDesc").textContent = r.desc;
    scene.showModal();
  });
  scene.addEventListener("click", e => { if (e.target === scene || e.target.closest(".scene-close")) scene.close(); });

  /* 기록부 */
  const rec = $("#record"), art = $("#art"), exprs = $("#exprs"), rail = $("#rail");
  let cur = null, ex = 0;
  rail.innerHTML = C.map(c =>
    `<button type="button" role="tab" data-tab="${c.id}" style="${tint(c)}" aria-label="${esc(c.name)}">${sig(c)}${esc(given(c))}</button>`).join("");

  function setExpr(i) {
    ex = (i + X.length) % X.length;
    const x = X[ex];
    art.innerHTML = cur.art
      ? `<img src="${src(cur, x.key)}" alt="${esc(cur.name)}, ${esc(x.label)}">`
      : `${sig(cur)}<p class="wait">${esc(x.label)} 이미지 준비 중</p>`;
    [...exprs.children].forEach((el, k) => el.setAttribute("aria-pressed", k === ex));
  }
  function openChar(id, o) {
    const c = C.find(v => v.id === id);
    if (!c) return;
    const jump = o && o.jump;
    cur = c;
    rec.style.cssText = tint(c);
    [...rail.children].forEach(t => {
      const on = t.dataset.tab === id;
      t.setAttribute("aria-selected", on);
      t.tabIndex = on ? 0 : -1;
      if (on && rail.scrollWidth > rail.clientWidth)
        rail.scrollTo({ left: t.offsetLeft - rail.clientWidth / 2 + 33, behavior: calm ? "auto" : "smooth" });
    });
    const rows = Object.entries(c.profile || {}).filter(([, v]) => v);
    $("#file").innerHTML =
      `<p class="ti">${esc(c.title)}</p><h2>${esc(c.name)}</h2>` +
      (c.quote ? `<blockquote>“${esc(c.quote)}”</blockquote>` : "") +
      `<dl><div><dt>호실</dt><dd>${esc((DATA.rooms.find(r => r.id === c.room) || {}).title || "불명")}</dd></div>` +
      rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("") +
      `<div><dt>트라우마</dt><dd class="black"><i></i><i></i><small>기록으로는 열람할 수 없음. 본인이 스스로 말할 때까지.</small></dd></div></dl>`;
    exprs.innerHTML = X.map((x, i) =>
      `<button type="button" data-ex="${i}"${c.art ? ' class="pic"' : ""}>` +
      (c.art ? `<img src="${src(c, x.key)}" alt="" loading="lazy">` : "") + `<span>${esc(x.label)}</span></button>`).join("");
    setExpr(0);
    fx.start(c);
    if (jump) {
      history.replaceState(null, "", "#" + id);
      rec.scrollIntoView({ behavior: calm ? "auto" : "smooth" });
    }
  }
  document.addEventListener("click", e => {
    const t = e.target.closest("[data-open]");
    if (t) openChar(t.dataset.open, { jump: true });
  });
  rail.addEventListener("click", e => { const t = e.target.closest("[data-tab]"); if (t) openChar(t.dataset.tab); });
  rail.addEventListener("keydown", e => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!d) return;
    const n = C[(C.indexOf(cur) + d + C.length) % C.length];
    openChar(n.id);
    rail.querySelector(`[data-tab="${n.id}"]`).focus();
  });
  exprs.addEventListener("click", e => { const t = e.target.closest("[data-ex]"); if (t) setExpr(+t.dataset.ex); });
  $(".prev").onclick = () => setExpr(ex - 1);
  $(".next").onclick = () => setExpr(ex + 1);
  let sx = null;
  const stage = $("#stage");
  stage.addEventListener("pointerdown", e => { sx = e.target.closest(".arrow") ? null : e.clientX; });
  addEventListener("pointerup", e => {
    if (sx === null) return;
    const d = e.clientX - sx; sx = null;
    if (Math.abs(d) > 45) setExpr(ex + (d < 0 ? 1 : -1));
  });
  addEventListener("pointercancel", () => { sx = null; });
  stage.addEventListener("dragstart", e => e.preventDefault());

  /* 문양 입자 */
  const fx = (function () {
    const cv = $("#fx"), g = cv.getContext("2d");
    const down = { yukina: 1, miori: 1, kokoro: -1, akari: -1 };
    let ps = [], stamp = null, on = false, raf = 0, dir = 0;
    function makeStamp(c) {
      const s = document.createElement("canvas"); s.width = s.height = 64;
      const im = new Image();
      im.onload = () => { s.getContext("2d").drawImage(im, 0, 0, 64, 64); stamp = s; };
      im.src = "data:image/svg+xml," + encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 100 100" fill="${c.color}" color="${c.color}">${EMBLEMS[c.id] || ""}</svg>`);
    }
    function size() { cv.width = cv.clientWidth; cv.height = cv.clientHeight; }
    function frame() {
      raf = 0;
      if (!on) return;
      g.clearRect(0, 0, cv.width, cv.height);
      if (stamp) ps.forEach(p => {
        p.t += p.s;
        p.y += dir * p.v; p.x += Math.sin(p.t) * .25; p.r += p.w;
        if (p.y > 1.1 * cv.height) p.y = -30;
        if (p.y < -40) p.y = cv.height + 30;
        g.save(); g.globalAlpha = p.o * (.55 + .45 * Math.sin(p.t * 1.7));
        g.translate(p.x, p.y); g.rotate(p.r);
        g.drawImage(stamp, -p.z / 2, -p.z / 2, p.z, p.z); g.restore();
      });
      raf = requestAnimationFrame(frame);
    }
    if (!calm) new IntersectionObserver(es => {
      on = es[0].isIntersecting;
      if (on && !raf) raf = requestAnimationFrame(frame);
    }).observe(cv);
    addEventListener("resize", size);
    return { start(c) {
      if (calm) return;
      size(); stamp = null; dir = down[c.id] || 0; makeStamp(c);
      const R = Math.random;
      ps = Array.from({ length: 22 }, () => ({ x: R() * cv.width, y: R() * cv.height, z: 6 + R() * 18, v: .2 + R() * .5,
        o: .2 + R() * .5, t: R() * 6, s: .006 + R() * .016, r: dir ? R() * 6 : 0, w: dir ? (R() - .5) * .012 : 0 }));
    } };
  })();

  /* 속마음 읽기 */
  const toggle = $(".mind-toggle"), root = document.documentElement, worldSub = $("#worldSub");
  function mind(on) {
    root.classList.toggle("mind", on);
    toggle.setAttribute("aria-pressed", on);
    document.querySelectorAll(".official").forEach(p => p.setAttribute("aria-hidden", on));
    document.querySelectorAll(".truth").forEach(p => p.setAttribute("aria-hidden", !on));
    worldSub.textContent = on ? "기록 아래에 묻힌 말들이 들립니다."
      : root.classList.contains("known") ? "속마음 읽기를 켜면 다르게 읽힙니다." : "정부 공식 기록.";
  }
  function learn() {
    if (root.classList.contains("known")) return;
    root.classList.add("known");
    toggle.hidden = false;
    $("#holdAfter").textContent = "이제 들립니다. 위쪽 스위치로 언제든 켜고 끌 수 있습니다.";
    mind(true);
  }
  $("#docs").innerHTML = DATA.world.map((w, i) =>
    `<li style="--i:${i}"><h3>${esc(w.head)}</h3><div class="both"><p class="official">${esc(w.official)}</p><p class="truth">${esc(w.truth)}</p></div></li>`).join("");
  toggle.onclick = () => mind(!root.classList.contains("mind"));
  const hold = $("#hold"); let timer = 0;
  const up = () => { clearTimeout(timer); hold.classList.remove("down"); };
  hold.addEventListener("pointerdown", e => { if (e.button) return; hold.classList.add("down"); timer = setTimeout(learn, 900); });
  ["pointerup", "pointerleave", "pointercancel"].forEach(n => hold.addEventListener(n, up));
  hold.addEventListener("contextmenu", e => e.preventDefault());
  hold.addEventListener("click", e => { if (e.detail === 0) learn(); });
  mind(false);

  /* 웹툰 */
  const W = DATA.webtoon || [], wt = $("#wt"), reader = $("#reader"), readerBody = $("#readerBody");
  const cut = (n, k) => `assets/wt${n + 1}-${String(k).padStart(2, "0")}.${W[n].ext || "webp"}`;
  $("#wtSub").textContent = W.length ? "회차를 누르면 이어서 볼 수 있습니다." : "첫 화를 그리는 중입니다.";
  if (W.length) {
    wt.className = "eps";
    wt.innerHTML = W.map((e, n) =>
      `<button class="ep" type="button" data-ep="${n}"><img src="${esc(e.thumb || cut(n, 1))}" alt="" loading="lazy">` +
      `<span><small>${n + 1}화</small><b>${esc(e.title)}</b></span></button>`).join("");
  } else {
    wt.className = "eps-wait";
    wt.innerHTML = ["102", "counsel", "104"].map(p => `<i style="--p:url('assets/place-${p}-bg.webp')"></i>`).join("") + "<p>준비 중</p>";
  }
  let epNow = 0;
  function openEp(n) {
    epNow = n;
    $("#readerTitle").textContent = `${n + 1}화. ${W[n].title}`;
    readerBody.innerHTML = Array.from({ length: W[n].cuts }, (_, k) =>
      `<img src="${esc(cut(n, k + 1))}" alt="${n + 1}화 ${k + 1}번째 장면"${k > 2 ? ' loading="lazy"' : ""}>`).join("");
    $(".reader-prev").disabled = n === 0;
    $(".reader-next").disabled = n === W.length - 1;
    if (!reader.open) reader.showModal();
    reader.scrollTop = 0;
  }
  wt.addEventListener("click", e => { const t = e.target.closest("[data-ep]"); if (t) openEp(+t.dataset.ep); });
  $(".reader-prev").onclick = () => openEp(epNow - 1);
  $(".reader-next").onclick = () => openEp(epNow + 1);
  $(".reader-close").onclick = () => reader.close();
  reader.addEventListener("close", () => { readerBody.innerHTML = ""; });

  /* 주소 뒤에 #suzu 처럼 붙이면 그 인물이 바로 열림 */
  const byHash = () => { const id = location.hash.slice(1); return C.some(c => c.id === id) ? id : null; };
  openChar(byHash() || C[0].id, { jump: !!byHash() });
  addEventListener("hashchange", () => { if (byHash()) openChar(byHash(), { jump: true }); });
})();
