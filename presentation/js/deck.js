/* GOADS x Bizman — compact presentation deck (~25 slides) + searchable library of all 155 feature images */
(function () {
  "use strict";

  const SHOWCASE = {
    mod01: [["mod01-01", "mod01-06"]],
    mod02: [["mod02-04", "mod02-10"]],
    mod03: [["mod03-02", "mod03-12"]],
    mod04: [["mod04-08", "mod04-09"]],
    mod05: [["mod05-04", "mod05-08"]],
    mod06: [["mod06-01", "mod06-02"]],
    mod07: [["mod07-02", "mod07-06"]],
    mod08: [["mod08-07", "mod08-02"], ["mod08-13", "mod08-17"]],
    mod09: [["mod09-06", "mod09-08"], ["mod09-16", "mod09-20"]],
  };
  const STAGES = [
    { n: "01", t: "Bán hàng", p: "Từ khách hàng, cơ hội đến hợp đồng DOOH", mods: ["mod05"] },
    { n: "02", t: "Triển khai", p: "Dự án, sản xuất, mua hàng và thi công vị trí", mods: ["mod04", "mod06", "mod07"] },
    { n: "03", t: "Vận hành & phát", p: "Màn hình LED và nội dung phát theo lịch", mods: ["mod08", "mod09"] },
    { n: "04", t: "Quản trị", p: "Điều hành, nhân sự và tài chính kế toán", mods: ["mod01", "mod02", "mod03"] },
  ];

  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const pad = (n) => String(n).padStart(2, "0");

  const st = { data: null, slides: [], idx: 0, feats: [], byId: {}, view: [], vi: 0, libMod: "all", libQ: "" };

  // ---------- slide builders ----------
  function brandbar(label) {
    return `<div class="brandbar"><span><b>GOADS</b> × Bizman Media</span><span>${esc(label)}</span></div>`;
  }
  const PT = [["Làm gì", "what"], ["Lợi ích", "value"], ["Ví dụ", "eg"]];
  function pointsHtml(f) {
    const p = (window.FEATURE_POINTS || {})[f.id];
    if (!p) return `<p>${esc(f.description)}</p>`;
    return `<dl class="pts">${PT.map(([l, c], i) => `<div class="${c}"><dt>${l}</dt><dd>${esc(p[i])}</dd></div>`).join("")}</dl>`;
  }
  function featCard(f) {
    return `<div class="feat"><div class="shot" data-open="${f.id}"><img src="${esc(f.image)}" alt="${esc(f.name)}" /></div>
      <div class="code">${esc(f.code)}</div><h3>${esc(f.name)}</h3>${pointsHtml(f)}</div>`;
  }

  function buildSlides(d) {
    const sys = d.system; const S = [];
    S.push({ id: "cover", title: "Giới thiệu giải pháp", depth: 0, html: `
      <div class="cover" style="height:100%">
        <div>
          <div class="logos"><img src="${esc(sys.logo)}" alt="GOADS" /><span class="x">×</span><img src="${esc(sys.logoClient)}" alt="Bizman Media" /></div>
          <div class="eyebrow">Hồ sơ giải pháp</div>
          <h1>WorkForce<br /><span class="grad">Enterprise Platform</span></h1>
          <p class="lead">${esc(sys.slogan)}</p>
          <div class="meta"><div>Kính gửi<b>Ban lãnh đạo Bizman Media</b></div><div>Số báo giá<b>${esc(sys.quoteNo)}</b></div><div>Ngày lập<b>02/12/2026</b></div></div>
        </div>
        <div class="hero"><img src="${esc(sys.hero)}" alt="" /></div>
      </div>` });

    S.push({ id: "overview", title: "Tổng quan 9 module", depth: 0, html: `${brandbar("Tổng quan giải pháp")}
      <div style="padding-top:40px"><div class="eyebrow">Toàn bộ trong một nền tảng</div>
      <h2 class="t" style="margin-top:12px">9 module · 13 phân hệ · 155 chức năng</h2>
      <div class="grid9">${d.modules.map((m, i) => `
        <button class="mcard" data-goto="${m.id}"><div class="th"><img src="${esc(m.cover)}" alt="" /></div>
          <div><div class="c">${esc(m.code)}${m.highlight ? ' <span class="star">★ TRỌNG ĐIỂM</span>' : ""}</div><h4>${esc(m.name)}</h4><p>${m.featureCount} chức năng</p></div></button>`).join("")}</div></div>` });

    S.push({ id: "arch", light: true, title: "Kiến trúc tổng thể", depth: 0, html: `${brandbar("Kiến trúc")}
      <div class="imgslide" style="padding-top:34px"><div class="eyebrow">Kiến trúc hệ thống</div><h2 class="t" style="margin-top:12px;font-size:54px">Một nền tảng, nhiều lớp kết nối</h2>
      <div class="frame"><img src="${esc(sys.architecture)}" alt="Kiến trúc" data-zoom /></div></div>` });

    const byMod = Object.fromEntries(d.modules.map((m) => [m.id, m]));
    S.push({ id: "flow", light: true, title: "Vòng đời nghiệp vụ OOH/DOOH", depth: 0, html: `${brandbar("Hành trình nghiệp vụ")}
      <div style="padding-top:40px"><div class="eyebrow">Vòng đời một chiến dịch</div><h2 class="t" style="margin-top:12px">Từ ký hợp đồng đến nghiệm thu</h2>
      <div class="flow">${STAGES.map((s) => `<div class="stagebox"><div class="n">BƯỚC ${s.n}</div><h3>${esc(s.t)}</h3><p>${esc(s.p)}</p>
        <ul>${s.mods.map((id) => `<li><span>${esc(byMod[id].name)}</span><em>${byMod[id].featureCount}</em></li>`).join("")}</ul></div>`).join("")}</div>
      <div class="linkline"><span>Hợp đồng</span><i>→</i><span>Dự án</span><i>→</i><span>Thiết bị</span><i>→</i><span>Nội dung phát</span><i>→</i><span>Đối soát</span><i>→</i><span>Công nợ & báo cáo</span></div></div>` });

    d.modules.forEach((m, mi) => {
      const feats = m.subsystems.flatMap((s) => s.features);
      const shown = feats.slice(0, 7);
      const pairs = SHOWCASE[m.id] || [];
      S.push({ id: m.id, title: `${pad(mi + 1)}. ${m.name}`, depth: 1, mod: m.id, html: `${brandbar(`Module ${pad(mi + 1)} / 09`)}
        <div class="mod">
          <div>
            <div class="eyebrow">${esc(m.code)}${m.highlight ? ' <span class="star">★ module trọng điểm</span>' : ""}</div>
            <h2 class="t">${esc(m.name)}</h2>
            <div class="tag">${esc(m.tagline)}</div>
            <p class="desc">${esc(m.desc)}</p>
            <ul class="ben">${(m.benefits || []).map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
            <div class="pill-row"><span class="pill"><b>${m.featureCount}</b>chức năng</span><span class="pill"><b>${m.subsystemCount}</b>phân hệ</span></div>
          </div>
          <div class="shot" data-zoom><img src="${esc(m.cover)}" alt="${esc(m.name)}" /></div>
          <div class="chips"><div class="chips-h"><span>Chức năng trong module · bấm để xem ảnh</span><button data-lib="${m.id}">Xem cả ${feats.length} chức năng →</button></div>
            <div class="chiplist">${shown.map((f) => `<button class="chip" data-open="${f.id}"><i>${esc(f.code.replace("MOD", "").replace(".", "·"))}</i><span>${esc(f.name)}</span></button>`).join("")}
            <button class="chip more" data-lib="${m.id}">+ ${feats.length - shown.length} chức năng khác</button></div></div>
        </div>` });

      pairs.forEach((pair, pi) => {
        const fs = pair.map((id) => feats.find((f) => f.id === id)).filter(Boolean);
        if (!fs.length) return;
        const tocTitle = pairs.length > 1 ? `Chức năng tiêu biểu · ${pi + 1}` : "Chức năng tiêu biểu";
        S.push({ id: `${m.id}-s${pi + 1}`, light: true, title: `${pad(mi + 1)}. ${m.name} — chức năng tiêu biểu`, tocTitle, depth: 2, mod: m.id, html: `${brandbar(`${m.code} · ${m.name}`)}
          <div class="show" style="padding-top:34px"><div class="eyebrow">Chức năng tiêu biểu</div><h2 class="t">${esc(m.name)}</h2>
          <div class="duo">${fs.map(featCard).join("")}</div></div>` });
      });
    });

    const pick = ["mod08-07", "mod09-06", "mod05-04", "mod04-09"].map((id) => st.byId[id]).filter(Boolean);
    S.push({ id: "end", title: "Hỏi đáp & thư viện chức năng", depth: 0, html: `
      <div class="end" style="height:100%">
        <div><div class="eyebrow">Cảm ơn Quý Ban lãnh đạo</div><h1 style="font-size:84px;margin-top:20px">Cùng trao đổi<br /><span class="grad">chi tiết từng chức năng</span></h1>
          <p class="lead" style="margin-top:24px">Toàn bộ 155 chức năng đều có ảnh minh họa giao diện. Bấm nút bên dưới hoặc phím <b>L</b> để tra cứu ngay khi cần.</p>
          <button class="btn" data-lib="all">Mở thư viện 155 chức năng</button>
          <div class="meta"><b>${esc(sys.provider)}</b><br />Số báo giá ${esc(sys.quoteNo)} · Ngày lập 02/12/2026</div></div>
        <div class="collage">${pick.map((f) => `<img src="${esc(f.image)}" alt="" />`).join("")}</div>
      </div>` });
    return S;
  }

  function tocBranch(items, i) {
    const depth = items[i].depth || 0;
    if (depth === 0) return { branch: "", last: false, cont: false };
    // last among same-depth peers within the current parent group
    let last = true;
    for (let k = i + 1; k < items.length; k++) {
      const d = items[k].depth || 0;
      if (d < depth) break;
      if (d === depth) { last = false; break; }
    }
    const cont = depth === 2 && items.slice(i + 1).some((x) => (x.depth || 0) === 1);
    return { branch: last ? "└" : "├", last, cont };
  }

  function renderToc() {
    const items = st.slides;
    $("toc-list").innerHTML = items.map((s, i) => {
      const depth = s.depth || 0;
      const label = s.tocTitle || s.title;
      const { branch, cont } = tocBranch(items, i);
      const gutter = depth > 0
        ? `<span class="toc-gutter" aria-hidden="true"><span class="toc-branch">${branch}</span></span>`
        : "";
      return `<button type="button" data-i="${i}" data-depth="${depth}" data-mod="${esc(s.mod || "")}"${cont ? ' data-cont="1"' : ""}>
        ${gutter}<i>${pad(i + 1)}</i><span class="toc-label">${esc(label)}</span>
      </button>`;
    }).join("");
  }

  function markToc(i) {
    const cur = st.slides[i];
    const mod = cur && cur.mod;
    document.querySelectorAll("#toc-list button").forEach((b) => {
      const bi = +b.dataset.i;
      const s = st.slides[bi];
      b.classList.toggle("on", bi === i);
      b.classList.toggle("anc", !!(mod && s && s.mod === mod && bi !== i && (s.depth || 0) < (cur.depth || 0)));
    });
  }

  // ---------- rendering ----------
  function mount() {
    const stage = $("stage");
    stage.innerHTML = st.slides.map((s, i) => `<section class="slide${s.light ? " light" : ""}" data-i="${i}" data-id="${s.id}">${s.html}<div class="pageno">${i + 1} / ${st.slides.length}</div></section>`).join("");
    stage.querySelectorAll("img").forEach((img) => img.addEventListener("error", () => { img.style.visibility = "hidden"; }));
  }
  function show(i, push = true) {
    i = Math.max(0, Math.min(st.slides.length - 1, i)); st.idx = i;
    document.querySelectorAll(".slide").forEach((el, k) => { el.classList.toggle("on", k === i); el.classList.toggle("past", k < i); });
    $("count").textContent = `${i + 1} / ${st.slides.length}`;
    $("progress").style.width = `${((i + 1) / st.slides.length) * 100}%`;
    if (push) { try { history.replaceState(null, "", `#${st.slides[i].id}`); } catch (_) {} }
    markToc(i); notesSync();
  }
  // ---------- ghi chú trình bày ----------
  const chan = typeof BroadcastChannel !== "undefined" ? new BroadcastChannel("goads-deck") : null;
  function notesSync() {
    const s = st.slides[st.idx]; if (!s) return;
    if ($("notes") && !$("notes").hidden) $("notes-body").innerHTML = window.DECK_NOTES.html(s.id, st.byId);
    if ($("notes-title")) $("notes-title").textContent = `Ghi chú · slide ${st.idx + 1}/${st.slides.length}`;
    if (chan) chan.postMessage({ type: "slide", i: st.idx, id: s.id, order: st.slides.map((x) => x.id), titles: Object.fromEntries(st.slides.map((x) => [x.id, x.title])) });
  }
  function toggleNotes() { const n = $("notes"); n.hidden = !n.hidden; document.body.classList.toggle("with-notes", !n.hidden); notesSync(); fit(); }
  function openPresenter() { window.open("presenter.html", "goads-presenter", "width=760,height=900"); setTimeout(notesSync, 800); }
  const goId = (id) => { const k = st.slides.findIndex((s) => s.id === id); if (k >= 0) show(k); };
  function fit() {
    const w = window.innerWidth - (document.body.classList.contains("with-notes") ? 440 : 0);
    const s = Math.min(w / 1920, window.innerHeight / 1080);
    $("stage").style.transform = `scale(${s})`;
  }

  // ---------- library / viewer ----------
  function renderLib() {
    const q = st.libQ.trim().toLowerCase();
    st.view = st.feats.filter((f) => (st.libMod === "all" || f.mod === st.libMod) && (!q || (f.name + " " + f.code + " " + f.description).toLowerCase().includes(q)));
    $("lib-n").textContent = `${st.view.length} / ${st.feats.length}`;
    $("lib-grid").innerHTML = st.view.length
      ? st.view.map((f, i) => `<button class="lcard" data-vi="${i}"><div class="i"><img loading="lazy" src="${esc(f.image)}" alt="" /></div><div class="b"><small>${esc(f.code)}</small><div>${esc(f.name)}</div></div></button>`).join("")
      : `<div class="lib-empty">Không tìm thấy chức năng phù hợp.</div>`;
  }
  function openLib(mod = "all") {
    st.libMod = mod; st.libQ = ""; $("lib-q").value = "";
    $("lib-tabs").innerHTML = `<button data-m="all">Tất cả</button>` + st.data.modules.map((m) => `<button data-m="${m.id}">${esc(m.code)} · ${esc(m.name)}</button>`).join("");
    markTabs(); renderLib(); $("lib").hidden = false; $("lib-q").focus();
  }
  function markTabs() { $("lib-tabs").querySelectorAll("button").forEach((b) => b.classList.toggle("on", b.dataset.m === st.libMod)); }
  function openViewer(list, i) { st.view = list; st.vi = i; paintViewer(); $("viewer").hidden = false; }
  function paintViewer() {
    const f = st.view[st.vi]; if (!f) return;
    $("v-img").src = f.image; $("v-name").textContent = f.name; $("v-desc").innerHTML = f.id ? pointsHtml(f) : esc(f.description);
    $("v-tags").innerHTML = [f.code, f.modName, f.group].filter(Boolean).map((t) => `<span>${esc(t)}</span>`).join("");
    $("v-foot").textContent = `${st.vi + 1} / ${st.view.length} · dùng phím ← → để chuyển, Esc để đóng`;
  }
  function openFeature(id) {
    const f = st.byId[id]; if (!f) return;
    const list = st.feats.filter((x) => x.mod === f.mod);
    openViewer(list, list.findIndex((x) => x.id === id));
  }
  function zoomImg(src) { openViewer([{ image: src, name: "", description: "", code: "", modName: "", group: "" }], 0); $("v-name").textContent = ""; $("v-foot").textContent = "Esc để đóng"; }

  const anyOpen = () => !$("viewer").hidden || !$("lib").hidden || !$("toc").hidden;
  function closeTop() {
    if (!$("viewer").hidden) { $("viewer").hidden = true; return; }
    if (!$("lib").hidden) { $("lib").hidden = true; return; }
    if (!$("toc").hidden) { $("toc").hidden = true; }
  }

  // ---------- events ----------
  function bind() {
    document.addEventListener("click", (e) => {
      const t = e.target.closest("[data-goto],[data-open],[data-lib],[data-zoom],[data-close],[data-vi],[data-m]");
      if (!t) return;
      if (t.dataset.close !== undefined) { const ov = t.closest(".overlay"); if (ov) ov.hidden = true; return; }
      if (t.dataset.goto) { goId(t.dataset.goto); return; }
      if (t.dataset.open) { openFeature(t.dataset.open); return; }
      if (t.dataset.lib) { openLib(t.dataset.lib); return; }
      if (t.dataset.vi !== undefined) { openViewer(st.view.slice(), +t.dataset.vi); return; }
      if (t.dataset.m) { st.libMod = t.dataset.m; markTabs(); renderLib(); return; }
      if (t.hasAttribute("data-zoom")) { const img = t.tagName === "IMG" ? t : t.querySelector("img"); if (img) zoomImg(img.src); }
    });
    $("lib-q").addEventListener("input", (e) => { st.libQ = e.target.value; renderLib(); });
    $("btn-prev").onclick = () => show(st.idx - 1);
    $("btn-next").onclick = () => show(st.idx + 1);
    $("btn-lib").onclick = () => openLib("all");
    $("btn-toc").onclick = () => { $("toc").hidden = false; };
    $("btn-full").onclick = toggleFull;
    $("btn-notes").onclick = toggleNotes; $("btn-pres").onclick = openPresenter; $("notes-close").onclick = toggleNotes;
    $("v-prev").onclick = () => { st.vi = (st.vi - 1 + st.view.length) % st.view.length; paintViewer(); };
    $("v-next").onclick = () => { st.vi = (st.vi + 1) % st.view.length; paintViewer(); };
    $("viewer").addEventListener("click", (e) => { if (e.target.id === "viewer" || e.target.classList.contains("v-body")) $("viewer").hidden = true; });
    $("lib").addEventListener("click", (e) => { if (e.target.id === "lib") $("lib").hidden = true; });
    window.addEventListener("resize", fit);
    window.addEventListener("keydown", (e) => {
      const typing = /INPUT|TEXTAREA/.test(e.target.tagName);
      if (e.key === "Escape") { if (anyOpen()) { e.preventDefault(); closeTop(); } return; }
      if (!$("viewer").hidden) {
        if (e.key === "ArrowRight") { $("v-next").click(); } else if (e.key === "ArrowLeft") { $("v-prev").click(); }
        return;
      }
      if (typing) return;
      if (!$("lib").hidden || !$("toc").hidden) return;
      if (e.key === "ArrowRight" || e.key === "PageDown" || e.key === " ") { e.preventDefault(); show(st.idx + 1); }
      else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); show(st.idx - 1); }
      else if (e.key === "Home") show(0);
      else if (e.key === "End") show(st.slides.length - 1);
      else if (e.key === "l" || e.key === "L" || e.key === "/") { e.preventDefault(); openLib("all"); }
      else if (e.key === "m" || e.key === "M") { $("toc").hidden = false; }
      else if (e.key === "f" || e.key === "F") toggleFull();
      else if (e.key === "n" || e.key === "N") toggleNotes();
      else if (e.key === "p" || e.key === "P") openPresenter();
    });
    let hideT; const dock = $("dock");
    const wake = () => { dock.classList.add("show"); clearTimeout(hideT); hideT = setTimeout(() => dock.classList.remove("show"), 2600); };
    window.addEventListener("mousemove", wake); wake();
  }
  function toggleFull() { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen().catch(() => {}); }

  if (chan) chan.onmessage = (e) => { const m = e.data; if (m.type === "go") show(st.idx + m.d); else if (m.type === "hello") notesSync(); };
  async function init() {
    const d = await (await fetch("data/system.json", { cache: "no-store" })).json(); st.data = d;
    const ts = Date.now(); // cache-bust every asset path so regenerated images always show
    (function bust(o) { for (const k in o) { const v = o[k]; if (typeof v === "string" && /^assets\/.+\.(jpg|png)$/.test(v)) o[k] = v + "?v=" + ts; else if (v && typeof v === "object") bust(v); } })(d);
    d.modules.forEach((m) => m.subsystems.forEach((s) => s.features.forEach((f) => { const o = { ...f, mod: m.id, modName: `${m.code} · ${m.name}` }; st.feats.push(o); st.byId[f.id] = o; })));
    st.feats.sort((a, b) => a.id.localeCompare(b.id));
    st.slides = buildSlides(d);
    // slide builders look features up by id from module data; keep same objects
    mount(); fit(); bind();
    renderToc();
    $("toc-list").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { $("toc").hidden = true; show(+b.dataset.i); } });
    const h = decodeURIComponent((location.hash || "").slice(1)); const k = st.slides.findIndex((s) => s.id === h);
    show(k >= 0 ? k : 0, false);
  }
  document.addEventListener("DOMContentLoaded", init);
})();
