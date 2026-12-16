/**
 * GOADS × Bizman — Interactive System Presentation
 * Single-page deck: Overview → Modules → Subsystems → Features
 */
(function () {
  "use strict";

  const EXT_CANDIDATES = ["jpg", "jpeg", "png", "webp", "svg"];
  const imageCache = new Map();
  const PAGE_LOAD_TS = Date.now();

  /** Resolve first existing image for a base path without extension or with any extension. */
  function resolveImage(pathHint) {
    if (!pathHint) return Promise.resolve("");
    const cleaned = pathHint.replace(/\.(jpg|jpeg|png|webp|svg)$/i, "");
    if (imageCache.has(cleaned)) return Promise.resolve(imageCache.get(cleaned));

    const tryNext = (i) => {
      if (i >= EXT_CANDIDATES.length) {
        imageCache.set(cleaned, "");
        return Promise.resolve("");
      }
      // ?v= bypasses the browser cache so freshly generated images show up immediately
      const url = `${cleaned}.${EXT_CANDIDATES[i]}?v=${PAGE_LOAD_TS}`;
      return probe(url).then((ok) => {
        if (ok) {
          imageCache.set(cleaned, url);
          return url;
        }
        return tryNext(i + 1);
      });
    };
    return tryNext(0);
  }

  function probe(url) {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve(true);
      img.onerror = () => resolve(false);
      img.src = url;
    });
  }

  async function setImg(el, pathHint, alt) {
    if (!el) return;
    const url = await resolveImage(pathHint);
    if (url) {
      el.src = url;
      el.alt = alt || "";
      el.hidden = false;
    } else {
      el.removeAttribute("src");
      el.hidden = true;
    }
  }

  function esc(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  const THEME_KEY = "goads-presentation-theme";

  const state = {
    data: null,
    slides: [],
    index: 0,
    navCollapsed: false,
    presentation: false,
    theme: "dark",
    jumpOpen: false,
    jumpActive: 0,
    jumpItems: [],
    syncingSelectors: false,
  };

  const els = {};

  function buildSlides(data) {
    const slides = [];
    slides.push({
      type: "overview",
      id: "overview",
      label: "System Overview",
      position: "OVERVIEW",
    });

    data.modules.forEach((mod, mi) => {
      slides.push({
        type: "module",
        id: mod.id,
        module: mod,
        moduleIndex: mi + 1,
        moduleTotal: data.modules.length,
        label: mod.name,
        position: `MODULE ${String(mi + 1).padStart(2, "0")} / ${String(data.modules.length).padStart(2, "0")}`,
      });

      mod.subsystems.forEach((ss, si) => {
        const globalSsIndex =
          data.subsystemsCatalog.findIndex((x) => x.id === ss.subsystemId) + 1;
        slides.push({
          type: "subsystem",
          id: ss.id,
          module: mod,
          subsystem: ss,
          moduleIndex: mi + 1,
          moduleTotal: data.modules.length,
          subsystemIndex: si + 1,
          subsystemTotalInModule: mod.subsystems.length,
          globalSubsystemIndex: globalSsIndex,
          label: ss.short || ss.name,
          position: `SUBSYSTEM ${String(globalSsIndex).padStart(2, "0")} / 13`,
        });

        ss.features.forEach((feat, fi) => {
          slides.push({
            type: "feature",
            id: feat.id,
            module: mod,
            subsystem: ss,
            feature: feat,
            moduleIndex: mi + 1,
            featureIndex: fi + 1,
            featureTotal: ss.features.length,
            label: feat.name,
            position: `FEATURE ${String(fi + 1).padStart(2, "0")} / ${String(ss.features.length).padStart(2, "0")}`,
          });
        });
      });
    });

    return slides;
  }

  function currentSlide() {
    return state.slides[state.index];
  }

  function findSiblingIndex(type, dir) {
    const from = state.index;
    if (dir > 0) {
      for (let i = from + 1; i < state.slides.length; i++) {
        if (state.slides[i].type === type) return i;
      }
    } else {
      for (let i = from - 1; i >= 0; i--) {
        if (state.slides[i].type === type) return i;
      }
    }
    return -1;
  }

  function stepBy(mode, dir) {
    if (mode === "slide") {
      goTo(state.index + dir);
      return;
    }
    const type = mode === "module" ? "module" : mode === "subsystem" ? "subsystem" : "feature";
    let idx = findSiblingIndex(type, dir);
    if (idx < 0 && mode === "module" && dir > 0 && currentSlide().type === "overview") {
      idx = state.slides.findIndex((s) => s.type === "module");
    }
    if (idx >= 0) goTo(idx);
  }

  function fillOptions(select, options, placeholder) {
    const html = [`<option value="">${esc(placeholder)}</option>`]
      .concat(
        options.map(
          (o) =>
            `<option value="${esc(o.value)}"${o.selected ? " selected" : ""}>${esc(o.label)}</option>`
        )
      )
      .join("");
    select.innerHTML = html;
  }

  function syncLevelSelectors() {
    if (!state.data || !els.selModule) return;
    state.syncingSelectors = true;
    const slide = currentSlide();
    const modules = state.data.modules;

    fillOptions(
      els.selModule,
      modules.map((m, i) => ({
        value: m.id,
        label: `${String(i + 1).padStart(2, "0")}. ${m.code} — ${m.name}`,
        selected: slide.module && slide.module.id === m.id,
      })),
      "— Overview / chọn module —"
    );
    if (els.sideMod) els.sideMod.innerHTML = els.selModule.innerHTML;

    const mod =
      slide.module ||
      modules.find((m) => m.id === els.selModule.value) ||
      null;

    if (!mod) {
      fillOptions(els.selSubsystem, [], "— Chọn phân hệ —");
      fillOptions(els.selFeature, [], "— Chọn chức năng —");
    } else {
      fillOptions(
        els.selSubsystem,
        mod.subsystems.map((ss, i) => ({
          value: ss.id,
          label: `${String(i + 1).padStart(2, "0")}. ${ss.short || ss.name}`,
          selected: slide.subsystem && slide.subsystem.id === ss.id,
        })),
        "— Tất cả phân hệ / trang module —"
      );

      const ss =
        (slide.subsystem && mod.subsystems.find((x) => x.id === slide.subsystem.id)) ||
        null;
      if (!ss) {
        fillOptions(els.selFeature, [], "— Chọn chức năng —");
      } else {
        fillOptions(
          els.selFeature,
          ss.features.map((f, i) => ({
            value: f.id,
            label: `${String(i + 1).padStart(2, "0")}. ${f.name}`,
            selected: slide.feature && slide.feature.id === f.id,
          })),
          "— Trang phân hệ / chọn chức năng —"
        );
      }
    }

    if (els.sideSs) els.sideSs.innerHTML = els.selSubsystem.innerHTML;
    if (els.sideFeat) els.sideFeat.innerHTML = els.selFeature.innerHTML;
    state.syncingSelectors = false;
  }

  function onModuleSelect(value) {
    if (state.syncingSelectors) return;
    if (!value) {
      goTo(0);
      return;
    }
    goToId(value);
  }

  function onSubsystemSelect(value) {
    if (state.syncingSelectors) return;
    if (!value) {
      const slide = currentSlide();
      if (slide.module) goToId(slide.module.id);
      return;
    }
    goToId(value);
  }

  function onFeatureSelect(value) {
    if (state.syncingSelectors) return;
    if (!value) {
      const slide = currentSlide();
      if (slide.subsystem) goToId(slide.subsystem.id);
      return;
    }
    goToId(value);
  }

  function renderNav() {
    const { data, slides, index } = state;
    const current = slides[index];
    const nav = els.navScroll;
    const parts = [];

    parts.push(`
      <button class="nav-item ${current.type === "overview" ? "active" : ""}" data-goto="overview">
        <span class="nav-index">◎</span>
        <span class="nav-label">Overview</span>
      </button>
    `);

    data.modules.forEach((mod, mi) => {
      const modActive =
        current.module && current.module.id === mod.id && current.type === "module";
      const inModule = current.module && current.module.id === mod.id;
      parts.push(`
        <div class="nav-section">
          <button class="nav-item ${modActive || (inModule && current.type !== "module") ? "active" : ""}" data-goto="${esc(mod.id)}">
            ${mod.highlight ? '<span class="star-dot" title="Module trọng điểm"></span>' : '<span class="nav-index">' + String(mi + 1).padStart(2, "0") + "</span>"}
            <span class="nav-label">${esc(mod.name)}</span>
            <span class="nav-meta">${mod.featureCount}</span>
          </button>
      `);

      if (inModule) {
        mod.subsystems.forEach((ss) => {
          const ssActive = current.type === "subsystem" && current.subsystem.id === ss.id;
          const inSs =
            (current.type === "subsystem" && current.subsystem.id === ss.id) ||
            (current.type === "feature" && current.subsystem.id === ss.id);
          parts.push(`
            <button class="nav-sub ${ssActive || inSs ? "active" : ""}" data-goto="${esc(ss.id)}">
              <span class="nav-label">${esc(ss.short || ss.name)}</span>
              <span class="nav-meta">${ss.featureCount}</span>
            </button>
          `);
          if (inSs) {
            ss.features.forEach((f, fi) => {
              const fActive = current.type === "feature" && current.feature.id === f.id;
              parts.push(`
                <button class="nav-feat ${fActive ? "active" : ""}" data-goto="${esc(f.id)}" title="${esc(f.name)}">
                  <span class="nav-index">${String(fi + 1).padStart(2, "0")}</span>
                  <span class="nav-label">${esc(f.name)}</span>
                </button>
              `);
            });
          }
        });
      }

      parts.push("</div>");
    });

    nav.innerHTML = parts.join("");
    nav.querySelectorAll("[data-goto]").forEach((btn) => {
      btn.addEventListener("click", () => goToId(btn.getAttribute("data-goto")));
    });
  }

  function updateDeckButtons() {
    const canPrevSlide = state.index > 0;
    const canNextSlide = state.index < state.slides.length - 1;
    const canPrevMod = findSiblingIndex("module", -1) >= 0;
    const canNextMod =
      findSiblingIndex("module", 1) >= 0 || currentSlide()?.type === "overview";
    const canPrevSs = findSiblingIndex("subsystem", -1) >= 0;
    const canNextSs = findSiblingIndex("subsystem", 1) >= 0;

    if (els.prevBtn) els.prevBtn.disabled = !canPrevSlide;
    if (els.nextBtn) els.nextBtn.disabled = !canNextSlide;
    if (els.prevMod) els.prevMod.disabled = !canPrevMod;
    if (els.nextMod) els.nextMod.disabled = !canNextMod;
    if (els.prevSs) els.prevSs.disabled = !canPrevSs;
    if (els.nextSs) els.nextSs.disabled = !canNextSs;
  }

  function updateChrome() {
    const slide = currentSlide();
    const total = state.slides.length;
    const pct = Math.round(((state.index + 1) / total) * 100);

    els.progressBar.style.width = `${pct}%`;
    els.progressText.textContent = `${state.index + 1} / ${total}`;
    els.positionBadge.textContent = slide.position;
    els.deckCenter.innerHTML = `<strong>${esc(slide.position)}</strong><div>${esc(slide.label)}</div>`;

    updateDeckButtons();
    syncLevelSelectors();
    renderNav();
  }

  function buildJumpIndex() {
    const items = [{ id: "overview", type: "overview", label: "System Overview", path: "Tổng quan" }];
    state.data.modules.forEach((m, mi) => {
      items.push({
        id: m.id,
        type: "module",
        label: m.name,
        path: `Module ${String(mi + 1).padStart(2, "0")} · ${m.code}`,
      });
      m.subsystems.forEach((ss) => {
        items.push({
          id: ss.id,
          type: "subsystem",
          label: ss.name,
          path: `${m.code} · Phân hệ`,
        });
        ss.features.forEach((f) => {
          items.push({
            id: f.id,
            type: "feature",
            label: f.name,
            path: `${m.code} · ${ss.short || ss.name} · ${f.code}`,
          });
        });
      });
    });
    return items;
  }

  function openJump() {
    state.jumpOpen = true;
    state.jumpItems = buildJumpIndex();
    state.jumpActive = 0;
    els.jumpOverlay.hidden = false;
    els.jumpInput.value = "";
    renderJumpList("");
    els.jumpInput.focus();
  }

  function closeJump() {
    state.jumpOpen = false;
    els.jumpOverlay.hidden = true;
  }

  function renderJumpList(query) {
    const q = query.trim().toLowerCase();
    const filtered = !q
      ? state.jumpItems.slice(0, 40)
      : state.jumpItems
          .filter(
            (it) =>
              it.label.toLowerCase().includes(q) ||
              it.path.toLowerCase().includes(q) ||
              it.id.toLowerCase().includes(q)
          )
          .slice(0, 60);
    state.jumpFiltered = filtered;
    if (state.jumpActive >= filtered.length) state.jumpActive = 0;
    els.jumpList.innerHTML = filtered
      .map(
        (it, i) => `
      <button type="button" class="jump-item ${i === state.jumpActive ? "active" : ""}" data-jump-id="${esc(it.id)}">
        <span class="jump-type">${esc(it.type)}</span>
        <span class="jump-label">${esc(it.label)}</span>
        <span class="jump-path">${esc(it.path)}</span>
      </button>
    `
      )
      .join("");
    els.jumpList.querySelectorAll("[data-jump-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        goToId(btn.getAttribute("data-jump-id"));
        closeJump();
      });
    });
  }

  async function renderSlide() {
    const slide = state.slides[state.index];
    const stage = els.stage;
    const prev = stage.querySelector(".slide.active");
    if (prev) {
      prev.classList.remove("active");
      prev.classList.add("exit-left");
      setTimeout(() => prev.remove(), 420);
    }

    const node = document.createElement("section");
    node.className = "slide";
    node.dataset.type = slide.type;

    if (slide.type === "overview") {
      node.innerHTML = overviewHTML(state.data);
    } else if (slide.type === "module") {
      node.innerHTML = moduleHTML(slide);
    } else if (slide.type === "subsystem") {
      node.innerHTML = subsystemHTML(slide);
    } else {
      node.innerHTML = featureHTML(slide);
    }

    stage.appendChild(node);
    requestAnimationFrame(() => node.classList.add("active"));

    // hydrate images
    await hydrateImages(node, slide);
    bindSlideInteractions(node, slide);
    updateChrome();
  }

  function overviewHTML(data) {
    const sys = data.system;
    const cards = data.modules
      .map(
        (m, i) => `
      <button class="module-card" data-goto="${esc(m.id)}">
        <div class="thumb"><img data-src="${esc(m.cover)}" alt="${esc(m.name)}" /></div>
        <div class="body">
          <div class="code">${esc(m.code)}${m.highlight ? ' <span class="badge-star">★ trọng điểm</span>' : ""}</div>
          <h3>${esc(m.name)}</h3>
          <p>${esc(m.desc)}</p>
          <div class="foot">
            <span>${m.subsystemCount} phân hệ</span>
            <span>${m.featureCount} chức năng</span>
          </div>
        </div>
      </button>
    `
      )
      .join("");

    return `
      <div class="slide-inner">
        <div class="overview-hero overview-hero--full">
          <div class="hero-visual" data-lightbox>
            <img data-src="${esc(sys.hero)}" alt="${esc(sys.name)}" />
          </div>
        </div>
        <div style="margin-top:28px">
          <div class="kicker">Kiến trúc hệ thống</div>
          <div class="hero-visual" style="min-height:280px;margin-top:12px" data-lightbox>
            <img data-src="${esc(sys.architecture)}" alt="Architecture diagram" />
          </div>
        </div>
        <div style="margin-top:28px">
          <div class="kicker">09 Modules</div>
          <div class="module-grid">${cards}</div>
        </div>
      </div>
    `;
  }

  function featureTileHTML(f, i) {
    return `
      <button class="feature-tile" data-goto="${esc(f.id)}" title="${esc(f.name)}">
        <div class="feature-tile-img">
          <img data-src="${esc(f.image)}" alt="${esc(f.name)}" />
        </div>
        <div class="feature-tile-body">
          <div class="feature-tile-code">${esc(f.code)}</div>
          <div class="feature-tile-name">${String(i + 1).padStart(2, "0")}. ${esc(f.name)}</div>
          <div class="feature-tile-desc">${esc(f.description)}</div>
        </div>
      </button>
    `;
  }

  function moduleHTML(slide) {
    const m = slide.module;
    const catalog = m.subsystems
      .map((ss, si) => {
        const feats = ss.features.map((f, fi) => featureTileHTML(f, fi)).join("");
        return `
          <section class="catalog-block">
            <div class="catalog-block-head">
              <button class="catalog-ss-btn" data-goto="${esc(ss.id)}">
                <span class="catalog-ss-cover"><img data-src="${esc(ss.cover)}" alt="" /></span>
                <span class="catalog-ss-text">
                  <span class="catalog-ss-label">Phân hệ ${String(si + 1).padStart(2, "0")}</span>
                  <strong>${esc(ss.name)}</strong>
                  <em>${esc(ss.desc)}</em>
                </span>
                <span class="catalog-ss-count">${ss.featureCount} chức năng →</span>
              </button>
            </div>
            <div class="feature-tile-grid">${feats}</div>
          </section>
        `;
      })
      .join("");

    return `
      <div class="slide-inner catalog-slide">
        <header class="catalog-header catalog-header--full">
          <div class="catalog-header-media" data-lightbox title="Xem ảnh lớn">
            <img data-src="${esc(m.cover)}" alt="${esc(m.name)}" />
          </div>
        </header>
        <div class="kicker" style="margin-top:18px">Danh mục phân hệ & chức năng</div>
        <div class="catalog-list">${catalog}</div>
      </div>
    `;
  }

  function subsystemHTML(slide) {
    const ss = slide.subsystem;
    const m = slide.module;
    const feats = ss.features.map((f, i) => featureTileHTML(f, i)).join("");

    return `
      <div class="slide-inner catalog-slide">
        <header class="catalog-header catalog-header--full">
          <div class="catalog-header-media" data-lightbox title="Xem ảnh lớn">
            <img data-src="${esc(ss.cover)}" alt="${esc(ss.name)}" />
          </div>
        </header>
        <div class="kicker" style="margin-top:18px">Danh sách chức năng · mỗi chức năng một ảnh</div>
        <div class="feature-tile-grid feature-tile-grid-lg">${feats}</div>
      </div>
    `;
  }

  function featureHTML(slide) {
    const f = slide.feature;
    const ss = slide.subsystem;
    const m = slide.module;
    const priClass = /must/i.test(f.priority || "") ? "must" : "";

    return `
      <div class="slide-inner slide-inner--feature">
        <div class="feature-layout feature-layout--full">
          <div class="feature-media">
            <div class="feature-frame" data-lightbox title="Xem ảnh lớn">
              <img class="main-feature-img" data-src="${esc(f.image)}" alt="${esc(f.name)}" />
              <div class="feature-copy feature-copy--overlay">
                <div class="module-index">${esc(slide.position)}</div>
                ${f.group ? `<span class="group-tag">${esc(f.group)}</span>` : ""}
                <h2>${esc(f.name)}</h2>
                <p class="desc">${esc(f.description)}</p>
                <div class="feature-meta">
                  ${f.priority ? `<span class="chip ${priClass}">${esc(f.priority)}</span>` : ""}
                  <span class="chip">${esc(f.code)}</span>
                  <span class="chip">${esc(m.code)}</span>
                </div>
                <div class="feature-caption">${esc(f.code)} · ${esc(m.name)} · ${esc(ss.short || ss.name)}</div>
              </div>
            </div>
            <div class="gallery-row" data-gallery></div>
          </div>
        </div>
      </div>
    `;
  }

  async function hydrateImages(root, slide) {
    const imgs = [...root.querySelectorAll("img[data-src]")];
    await Promise.all(
      imgs.map((img) => setImg(img, img.getAttribute("data-src"), img.alt))
    );

    if (slide.type === "feature") {
      const gallery = root.querySelector("[data-gallery]");
      const paths = [slide.feature.image, ...(slide.feature.gallery || [])];
      const resolved = [];
      for (const p of paths) {
        const url = await resolveImage(p);
        if (url) resolved.push({ path: p, url });
      }
      // unique by url
      const seen = new Set();
      const unique = resolved.filter((x) => {
        if (seen.has(x.url)) return false;
        seen.add(x.url);
        return true;
      });

      if (unique.length > 1) {
        gallery.innerHTML = unique
          .map(
            (x, i) => `
          <button type="button" class="${i === 0 ? "active" : ""}" data-gallery-src="${esc(x.path)}">
            <img src="${esc(x.url)}" alt="" />
          </button>
        `
          )
          .join("");
        gallery.querySelectorAll("button").forEach((btn) => {
          btn.addEventListener("click", async () => {
            gallery.querySelectorAll("button").forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            const main = root.querySelector(".main-feature-img");
            await setImg(main, btn.getAttribute("data-gallery-src"), slide.feature.name);
          });
        });
      } else {
        gallery.innerHTML = "";
      }
    }
  }

  function bindSlideInteractions(root) {
    root.querySelectorAll("[data-goto]").forEach((btn) => {
      btn.addEventListener("click", () => goToId(btn.getAttribute("data-goto")));
    });
    root.querySelectorAll("[data-action=presentation]").forEach((btn) => {
      btn.addEventListener("click", enterPresentation);
    });
    root.querySelectorAll("[data-lightbox]").forEach((box) => {
      box.addEventListener("click", () => {
        const img = box.querySelector("img");
        if (img && img.src) openLightbox(img.src);
      });
    });
  }

  function goToId(id) {
    const idx = state.slides.findIndex((s) => s.id === id);
    if (idx >= 0) goTo(idx);
  }

  function goTo(idx) {
    if (idx < 0 || idx >= state.slides.length) return;
    state.index = idx;
    renderSlide();
    try {
      history.replaceState(null, "", `#${state.slides[idx].id}`);
    } catch (_) {}
  }

  function next() {
    stepBy("slide", 1);
  }
  function prev() {
    stepBy("slide", -1);
  }
  function nextModule() {
    stepBy("module", 1);
  }
  function prevModule() {
    stepBy("module", -1);
  }
  function nextSubsystem() {
    stepBy("subsystem", 1);
  }
  function prevSubsystem() {
    stepBy("subsystem", -1);
  }

  function openLightbox(src) {
    els.lightboxImg.src = src;
    els.lightbox.classList.add("open");
  }
  function closeLightbox() {
    els.lightbox.classList.remove("open");
  }

  function syncNavUi() {
    els.app.classList.toggle("nav-collapsed", state.navCollapsed);
    els.app.classList.toggle("nav-open", !state.navCollapsed && window.innerWidth <= 1100);
    const toggle = document.getElementById("btn-toggle-nav");
    if (toggle) {
      toggle.textContent = state.navCollapsed ? "»" : "«";
      toggle.title = state.navCollapsed ? "Mở rộng menu" : "Thu gọn menu";
      toggle.setAttribute("aria-label", toggle.title);
    }
  }

  function toggleNav() {
    state.navCollapsed = !state.navCollapsed;
    if (!state.navCollapsed && state.presentation) {
      exitPresentation(false);
    }
    syncNavUi();
  }

  function openNav() {
    state.navCollapsed = false;
    if (state.presentation) exitPresentation(false);
    syncNavUi();
  }

  function applyTheme(theme) {
    state.theme = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", state.theme);
    try {
      localStorage.setItem(THEME_KEY, state.theme);
    } catch (_) {}
    const btn = document.getElementById("btn-theme");
    if (btn) {
      btn.textContent = state.theme === "light" ? "☾" : "☀";
      btn.title = state.theme === "light" ? "Chuyển theme tối" : "Chuyển theme sáng";
    }
  }

  function toggleTheme() {
    applyTheme(state.theme === "light" ? "dark" : "light");
  }

  function enterPresentation() {
    state.presentation = true;
    state.navCollapsed = true;
    els.app.classList.add("presentation-mode");
    syncNavUi();
    const el = document.documentElement;
    if (el.requestFullscreen) el.requestFullscreen().catch(() => {});
  }

  function exitPresentation(restoreFullscreen = true) {
    state.presentation = false;
    els.app.classList.remove("presentation-mode");
    if (restoreFullscreen && document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
    syncNavUi();
  }

  function onKey(e) {
    const tag = (e.target && e.target.tagName) || "";
    const typing =
      tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || e.target?.isContentEditable;

    if (els.lightbox.classList.contains("open")) {
      if (e.key === "Escape") closeLightbox();
      return;
    }

    if (state.jumpOpen) {
      if (e.key === "Escape") {
        e.preventDefault();
        closeJump();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        state.jumpActive = Math.min(
          state.jumpActive + 1,
          (state.jumpFiltered || []).length - 1
        );
        renderJumpList(els.jumpInput.value);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        state.jumpActive = Math.max(state.jumpActive - 1, 0);
        renderJumpList(els.jumpInput.value);
      } else if (e.key === "Enter") {
        e.preventDefault();
        const item = (state.jumpFiltered || [])[state.jumpActive];
        if (item) {
          goToId(item.id);
          closeJump();
        }
      }
      return;
    }

    if (typing) return;

    if (e.key === "/" || (e.key === "j" && !e.ctrlKey && !e.metaKey)) {
      e.preventDefault();
      openJump();
      return;
    }

    if (e.key === "ArrowRight" || e.key === "PageDown" || (e.key === " " && !e.shiftKey)) {
      e.preventDefault();
      if (e.altKey) nextModule();
      else if (e.shiftKey) nextSubsystem();
      else next();
    } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
      e.preventDefault();
      if (e.altKey) prevModule();
      else if (e.shiftKey) prevSubsystem();
      else prev();
    } else if (e.key === "Escape") {
      if (state.presentation) exitPresentation();
    } else if (e.key === "f" || e.key === "F") {
      if (state.presentation) exitPresentation();
      else enterPresentation();
    } else if (e.key === "Home") {
      e.preventDefault();
      goTo(0);
    } else if (e.key === "End") {
      e.preventDefault();
      goTo(state.slides.length - 1);
    }
  }

  async function init() {
    els.app = document.getElementById("app");
    els.navScroll = document.getElementById("nav-scroll");
    els.stage = document.getElementById("stage");
    els.positionBadge = document.getElementById("position-badge");
    els.progressBar = document.getElementById("progress-bar");
    els.progressText = document.getElementById("progress-text");
    els.prevBtn = document.getElementById("prev-btn");
    els.nextBtn = document.getElementById("next-btn");
    els.prevMod = document.getElementById("btn-prev-mod");
    els.nextMod = document.getElementById("btn-next-mod");
    els.prevSs = document.getElementById("btn-prev-ss");
    els.nextSs = document.getElementById("btn-next-ss");
    els.deckCenter = document.getElementById("deck-center");
    els.lightbox = document.getElementById("lightbox");
    els.lightboxImg = document.getElementById("lightbox-img");
    els.selModule = document.getElementById("sel-module");
    els.selSubsystem = document.getElementById("sel-subsystem");
    els.selFeature = document.getElementById("sel-feature");
    els.sideMod = document.getElementById("side-mod");
    els.sideSs = document.getElementById("side-ss");
    els.sideFeat = document.getElementById("side-feat");
    els.jumpOverlay = document.getElementById("jump-overlay");
    els.jumpInput = document.getElementById("jump-input");
    els.jumpList = document.getElementById("jump-list");

    let savedTheme = "dark";
    try {
      savedTheme = localStorage.getItem(THEME_KEY) || "dark";
    } catch (_) {}
    applyTheme(savedTheme);

    document.getElementById("btn-toggle-nav").addEventListener("click", toggleNav);
    document.getElementById("btn-open-nav").addEventListener("click", openNav);
    document.getElementById("btn-theme").addEventListener("click", toggleTheme);
    document.getElementById("btn-jump").addEventListener("click", openJump);
    document.getElementById("jump-close").addEventListener("click", closeJump);
    els.jumpOverlay.addEventListener("click", (e) => {
      if (e.target === els.jumpOverlay) closeJump();
    });
    els.jumpInput.addEventListener("input", () => {
      state.jumpActive = 0;
      renderJumpList(els.jumpInput.value);
    });

    document.getElementById("btn-presentation").addEventListener("click", () => {
      if (state.presentation) {
        exitPresentation();
        state.navCollapsed = false;
        syncNavUi();
      } else enterPresentation();
    });
    document.getElementById("btn-overview").addEventListener("click", () => goTo(0));

    els.prevBtn.addEventListener("click", prev);
    els.nextBtn.addEventListener("click", next);
    els.prevMod.addEventListener("click", prevModule);
    els.nextMod.addEventListener("click", nextModule);
    els.prevSs.addEventListener("click", prevSubsystem);
    els.nextSs.addEventListener("click", nextSubsystem);

    const wireSelect = (el, handler) => {
      el.addEventListener("change", () => handler(el.value));
    };
    wireSelect(els.selModule, onModuleSelect);
    wireSelect(els.selSubsystem, onSubsystemSelect);
    wireSelect(els.selFeature, onFeatureSelect);
    wireSelect(els.sideMod, onModuleSelect);
    wireSelect(els.sideSs, onSubsystemSelect);
    wireSelect(els.sideFeat, onFeatureSelect);

    document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
    els.lightbox.addEventListener("click", (e) => {
      if (e.target === els.lightbox) closeLightbox();
    });
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", syncNavUi);
    document.addEventListener("fullscreenchange", () => {
      if (!document.fullscreenElement && state.presentation) {
        state.presentation = false;
        els.app.classList.remove("presentation-mode");
        syncNavUi();
      }
    });

    syncNavUi();

    const res = await fetch("data/system.json");
    state.data = await res.json();
    state.slides = buildSlides(state.data);

    document.getElementById("loading")?.remove();

    const hash = decodeURIComponent((location.hash || "").replace(/^#/, ""));
    const start = hash ? state.slides.findIndex((s) => s.id === hash) : 0;
    goTo(start >= 0 ? start : 0);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
