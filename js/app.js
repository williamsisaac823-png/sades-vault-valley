/* Vault Valley — vanilla JS, no dependencies. Hash router + renderers. */
(function () {
  "use strict";

  var state = {
    tags: new Set(),
    sizes: new Set(),
    maxPrice: 120,
    sort: "new",
    routeTag: null
  };

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  var TOTAL = 148; // catalogued to date (real count larger than the seeded sample below)
  var ARCHIVED = 62;

  /* ── helpers ── */

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function tileMarkup(item, big) {
    if (item.photos && item.photos.length) {
      return '<img src="' + esc(item.photos[0]) + '" alt="' + esc(item.title) + '">';
    }
    return '<div class="tilefill' + (big ? " tilefill--big" : "") + '" style="background:' + esc(item.tile || "#E9E3FB") + '">' +
      '<span class="tilefill__sku">' + esc(item.sku) + "</span>" +
      '<span class="tilefill__label">PHOTO IN THE WORKS</span></div>';
  }

  function cardMarkup(item) {
    return '<a class="card" href="#/item/' + esc(item.sku) + '">' +
      '<div class="card__tile">' + tileMarkup(item) + "</div>" +
      '<div class="card__title">' + esc(item.title) + "</div>" +
      '<div class="card__meta">SKU ' + esc(item.sku) + " · " + esc(item.size) + "</div>" +
      '<div class="card__price">$' + esc(item.price) + "</div></a>";
  }

  function findItem(sku) {
    return ITEMS.filter(function (i) { return i.sku === sku; })[0] || null;
  }

  /* ── scroll reveal ── */

  var observer = null;
  function watchReveals() {
    if (!("IntersectionObserver" in window)) {
      $$(".reveal").forEach(function (el) { el.classList.add("is-revealed"); });
      return;
    }
    if (!observer) {
      observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add("is-revealed"); observer.unobserve(e.target); }
        });
      }, { threshold: 0.12 });
    }
    $$(".reveal:not(.is-revealed)").forEach(function (el) { observer.observe(el); });
  }

  /* ── filtering ── */

  function filteredItems() {
    var out = ITEMS.filter(function (i) {
      if (state.routeTag && i.tags.indexOf(state.routeTag) === -1) return false;
      if (state.tags.size && !i.tags.some(function (t) { return state.tags.has(t); })) return false;
      if (state.sizes.size && !state.sizes.has(i.size)) return false;
      if (parseFloat(i.price) > state.maxPrice) return false;
      return true;
    });
    if (state.sort === "low") out.sort(function (a, b) { return parseFloat(a.price) - parseFloat(b.price); });
    if (state.sort === "high") out.sort(function (a, b) { return parseFloat(b.price) - parseFloat(a.price); });
    return out;
  }

  function hasFilters() {
    return state.tags.size > 0 || state.sizes.size > 0 || state.maxPrice < 120;
  }

  function clearFilters() {
    state.tags.clear(); state.sizes.clear(); state.maxPrice = 120;
  }

  /* ── renderers ── */

  function renderHome() {
    $("#heroStats").textContent = TOTAL + " CATALOGUED · " + ARCHIVED + " ARCHIVED · NOTHING RESTOCKS";
    $("#liveCount").textContent = "● " + TOTAL + " LIVE";
    $("#newinAll").textContent = "ALL " + TOTAL + " →";
    $("#soldHeadline").textContent = ARCHIVED + " PIECES HAVE FOUND SOMEONE.";

    $("#dropGrid").innerHTML = ITEMS.slice(0, 3).map(function (i) {
      return '<a class="card" href="#/item/' + esc(i.sku) + '"><div class="card__tile">' + tileMarkup(i) + "</div></a>";
    }).join("");

    var counts = {};
    ITEMS.forEach(function (i) { i.tags.forEach(function (t) { counts[t] = (counts[t] || 0) + 1; }); });
    var chipStyles = ["chip--dark", "", "chip--violet", "", "chip--dark", "", "chip--ember", ""];
    $("#vibeRail").innerHTML = TAGS.map(function (t, idx) {
      return '<a class="chip ' + chipStyles[idx % chipStyles.length] + '" href="#/archive/tag/' + encodeURIComponent(t) + '">' +
        esc(t) + " <small>" + (counts[t] || 0) + "</small></a>";
    }).join("");

    $("#homeGrid").innerHTML = ITEMS.slice(0, 4).map(cardMarkup).join("");

    $("#aboutStats").innerHTML =
      "<div><strong>" + (TOTAL + ARCHIVED) + "</strong><small>CATALOGUED</small></div>" +
      "<div><strong>" + ARCHIVED + "</strong><small>ARCHIVED</small></div>" +
      "<div><strong>4.9</strong><small>RATING</small></div>";
  }

  function renderArchive() {
    var banner = $("#tagBanner");
    if (state.routeTag) {
      banner.innerHTML = '<div class="tagbanner"><div class="crumb">ARCHIVE / TAG / ' + esc(state.routeTag.toUpperCase()) + "</div>" +
        "<h1>" + esc(state.routeTag.toUpperCase()) + "</h1><p>" + esc(TAG_COPY[state.routeTag] || "") + "</p></div>";
      $("#archiveHead").hidden = true;
    } else {
      banner.innerHTML = "";
      $("#archiveHead").hidden = false;
    }

    var items = filteredItems();
    $("#resultLine").textContent = items.length + " OF " + ITEMS.length + " SHOWN · NEWEST FIRST";
    $("#archiveGrid").innerHTML = items.map(cardMarkup).join("");
    $("#noResults").hidden = items.length > 0;

    var af = $("#activeFilters");
    if (hasFilters()) {
      var chips = [];
      state.tags.forEach(function (t) { chips.push('<button class="fchip fchip--active" data-untag="' + esc(t) + '">' + esc(t) + " ✕</button>"); });
      state.sizes.forEach(function (s) { chips.push('<button class="fchip fchip--active" data-unsize="' + esc(s) + '">' + esc(s) + " ✕</button>"); });
      if (state.maxPrice < 120) chips.push('<button class="fchip fchip--active" data-unprice>UNDER $' + state.maxPrice + " ✕</button>");
      chips.push('<button class="fchip" data-clear>clear all</button>');
      af.innerHTML = chips.join("");
      af.hidden = false;
    } else {
      af.hidden = true; af.innerHTML = "";
    }
  }

  function renderSold() {
    $("#soldGrid").innerHTML = SOLD.map(function (s) {
      return '<div class="card card--sold reveal">' +
        '<div class="card__tile" style="background:' + esc(s.tile) + '">' +
        '<span class="tilefill__sku" style="position:absolute;opacity:.25">' + esc(s.sku) + "</span>" +
        '<div class="stamp">SOLD</div></div>' +
        '<div class="card__title">' + esc(s.title) + "</div>" +
        '<div class="card__meta">' + esc(s.sku) + " · " + esc(s.date) + "</div>" +
        '<div class="card__price">$' + esc(s.price) + "</div></div>";
    }).join("");
  }

  var galleryIndex = 0;

  function renderItem(sku) {
    var item = findItem(sku);
    var screen = $("#screen-item");
    if (!item) {
      screen.innerHTML = '<div class="section"><h1 class="display" style="font-size:40px">NOTHING HAS THAT NUMBER.</h1>' +
        '<a class="btn btn--ink" href="#/archive">BACK TO THE ARCHIVE</a></div>';
      return;
    }
    galleryIndex = 0;
    var photoCount = item.photos.length || 1;
    var related = ITEMS.filter(function (i) {
      return i.sku !== item.sku && i.tags.some(function (t) { return item.tags.indexOf(t) !== -1; });
    }).slice(0, 4);

    screen.innerHTML =
      '<div class="item-top"><a href="#/archive">← ARCHIVE</a><span class="muted">BIN ' + esc(item.bin) + "</span></div>" +
      '<div class="item-layout"><div>' +
      '<div class="gallery" id="gallery" role="button" tabindex="0" aria-label="Next photo">' +
      '<div id="galleryImg">' + tileMarkup(item, true) + "</div>" +
      '<span class="gallery__count" id="galleryCount">1 / ' + photoCount + "</span>" +
      (photoCount > 1 ? '<span class="gallery__hint">TAP FOR NEXT PHOTO</span>' : "") +
      "</div>" +
      '<div class="dots" id="galleryDots"></div>' +
      "</div><div>" +
      '<div class="item-body">' +
      '<div class="sku-rule">SKU ' + esc(item.sku) + "</div>" +
      "<h1>" + esc(item.title) + "</h1>" +
      '<dl class="spec">' +
      "<dt>BRAND</dt><dd>" + esc(item.brand) + "</dd>" +
      "<dt>SIZE</dt><dd>" + esc(item.sizeNote) + "</dd>" +
      "<dt>CONDITION</dt><dd>" + esc(item.cond) + "</dd>" +
      "<dt>ADDED</dt><dd>Drop 07 · 03 Aug 2026</dd>" +
      "</dl>" +
      '<p class="desc">' + esc(item.desc) + "</p>" +
      '<div class="item-tags">' + item.tags.map(function (t) {
        return '<a class="opt" href="#/archive/tag/' + encodeURIComponent(t) + '">' + esc(t) + "</a>";
      }).join("") + "</div></div>" +
      '<div class="buy-zone">' +
      '<button class="btn btn--ember btn--block" data-buy="1">BUY ON ' + esc(item.m1.toUpperCase()) + " — $" + esc(item.price) + "</button>" +
      (item.m2 ? '<button class="btn btn--outline btn--block" data-buy="2">Buy on ' + esc(item.m2) + " — $" + esc(item.price2 || item.price) + "</button>" : "") +
      '<div class="buy-note">CHECKOUT HAPPENS ON ' + esc(item.m1.toUpperCase()) + " · BUYER PROTECTION APPLIES<br>ONE OF ONE — WHEN IT'S GONE, IT'S GONE</div>" +
      "</div></div></div>" +
      '<div class="related"><h2>MORE IN THE ARCHIVE</h2><div class="grid">' + related.map(cardMarkup).join("") + "</div></div>";

    renderDots(item);

    $("#gallery").addEventListener("click", function () { nextPhoto(item); });
    $("#gallery").addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); nextPhoto(item); }
    });
    $$("[data-buy]", screen).forEach(function (btn) {
      btn.addEventListener("click", function () { buy(item, btn.getAttribute("data-buy")); });
    });

    var bar = $("#buybar");
    bar.innerHTML = '<div class="buybar__price"><small>SKU ' + esc(item.sku) + "</small><strong>$" + esc(item.price) + "</strong></div>" +
      '<button class="btn btn--ember">BUY ON ' + esc(item.m1.toUpperCase()) + "</button>";
    $(".btn", bar).addEventListener("click", function () { buy(item, "1"); });
    bar.hidden = false;
  }

  function renderDots(item) {
    var count = item.photos.length || 1;
    $("#galleryDots").innerHTML = Array.apply(null, Array(count)).map(function (_, i) {
      return '<span class="' + (i === galleryIndex ? "on" : "") + '" data-dot="' + i + '"></span>';
    }).join("");
    $$("[data-dot]").forEach(function (d) {
      d.addEventListener("click", function () { galleryIndex = +d.getAttribute("data-dot") - 1; nextPhoto(item); });
    });
  }

  function nextPhoto(item) {
    var count = item.photos.length || 1;
    if (count < 2) return;
    galleryIndex = (galleryIndex + 1) % count;
    $("#galleryImg").innerHTML = '<img src="' + esc(item.photos[galleryIndex]) + '" alt="' + esc(item.title) + " — photo " + (galleryIndex + 1) + '">';
    $("#galleryCount").textContent = (galleryIndex + 1) + " / " + count;
    renderDots(item);
  }

  function buy(item, which) {
    var link = which === "2" ? item.link2 : item.link1;
    var market = which === "2" ? item.m2 : item.m1;
    if (link) { window.open(link, "_blank", "noopener"); return; }
    openModal(
      "LEAVING VAULT VALLEY",
      "OPENING " + esc(market.toUpperCase()) + "…",
      "The " + esc(market) + " listing for SKU " + esc(item.sku) + " is being connected. Checkout happens there — buyer protection applies."
    );
  }

  /* ── modal ── */

  function openModal(kicker, title, body) {
    $("#modalRoot").innerHTML = '<div class="modal-backdrop" id="modalBack"><div class="modal">' +
      '<div class="kicker">' + kicker + "</div><h2>" + title + "</h2><p>" + body + "</p>" +
      '<button class="btn btn--ink btn--block">TAP TO GO BACK</button></div></div>';
    $("#modalBack").addEventListener("click", function () { $("#modalRoot").innerHTML = ""; });
  }

  /* ── filter sheet ── */

  function openSheet() {
    var root = $("#sheetRoot");
    root.innerHTML = '<div class="sheet-backdrop" id="sheetBack"></div>' +
      '<div class="sheet" role="dialog" aria-label="Filter and sort">' +
      '<div class="sheet__grab"><span></span></div>' +
      '<div class="sheet__head"><span class="display">FILTER</span>' +
      '<button class="mono" id="sheetReset" style="font-size:11px;letter-spacing:.08em;color:var(--muted)">RESET</button></div>' +
      '<div class="sheet__body">' +
      '<div class="sheet__label">TAG</div><div class="sheet__opts" id="sheetTags"></div>' +
      '<div class="sheet__label">SIZE</div><div class="sheet__opts" id="sheetSizes"></div>' +
      '<div class="sheet__label">SORT</div><div class="sheet__opts" id="sheetSort"></div>' +
      '<div class="sheet__label" id="priceLabel">MAX PRICE — $' + state.maxPrice + "</div>" +
      '<input type="range" min="20" max="120" step="5" value="' + state.maxPrice + '" id="priceRange" aria-label="Maximum price">' +
      "</div>" +
      '<div class="sheet__foot">' +
      '<button class="btn btn--lilac" id="sheetClose" style="width:118px;background:var(--lilac)">CLOSE</button>' +
      '<button class="btn btn--ember" id="sheetShow"></button>' +
      "</div></div>";

    function paint() {
      $("#sheetTags").innerHTML = TAGS.map(function (t) {
        return '<button class="opt' + (state.tags.has(t) ? " opt--on" : "") + '" data-t="' + esc(t) + '">' + esc(t) + "</button>";
      }).join("");
      $("#sheetSizes").innerHTML = SIZES.map(function (s) {
        return '<button class="opt opt--size' + (state.sizes.has(s) ? " opt--on" : "") + '" data-s="' + esc(s) + '">' + esc(s) + "</button>";
      }).join("");
      var sorts = [["new", "NEWEST"], ["low", "PRICE ↑"], ["high", "PRICE ↓"]];
      $("#sheetSort").innerHTML = sorts.map(function (p) {
        return '<button class="opt' + (state.sort === p[0] ? " opt--on" : "") + '" data-sort="' + p[0] + '">' + p[1] + "</button>";
      }).join("");
      $("#priceLabel").textContent = "MAX PRICE — $" + state.maxPrice;
      $("#sheetShow").textContent = "SHOW " + filteredItems().length + " PIECES";

      $$("[data-t]").forEach(function (b) {
        b.onclick = function () {
          var t = b.getAttribute("data-t");
          state.tags.has(t) ? state.tags.delete(t) : state.tags.add(t);
          paint();
        };
      });
      $$("[data-s]").forEach(function (b) {
        b.onclick = function () {
          var s = b.getAttribute("data-s");
          state.sizes.has(s) ? state.sizes.delete(s) : state.sizes.add(s);
          paint();
        };
      });
      $$("[data-sort]").forEach(function (b) {
        b.onclick = function () { state.sort = b.getAttribute("data-sort"); paint(); };
      });
    }
    paint();

    $("#priceRange").addEventListener("input", function (e) {
      state.maxPrice = +e.target.value;
      $("#priceLabel").textContent = "MAX PRICE — $" + state.maxPrice;
      $("#sheetShow").textContent = "SHOW " + filteredItems().length + " PIECES";
    });
    $("#sheetReset").addEventListener("click", function () { clearFilters(); state.sort = "new"; openSheet(); });
    function close() { root.innerHTML = ""; renderArchive(); watchReveals(); }
    $("#sheetBack").addEventListener("click", close);
    $("#sheetClose").addEventListener("click", close);
    $("#sheetShow").addEventListener("click", close);
  }

  /* ── router ── */

  function route() {
    var hash = location.hash || "#/";
    var parts = hash.replace(/^#\//, "").split("/");
    var name = parts[0] || "home";

    $("#buybar").hidden = true;
    $("#buybar").classList.remove("on");
    $("#sheetRoot").innerHTML = "";
    $("#modalRoot").innerHTML = "";
    state.routeTag = null;

    var screen = "home";
    if (name === "archive") {
      screen = "archive";
      if (parts[1] === "tag" && parts[2]) state.routeTag = decodeURIComponent(parts[2]);
      renderArchive();
    } else if (name === "item" && parts[1]) {
      screen = "item";
      renderItem(parts[1]);
    } else if (name === "sold") {
      screen = "sold";
      renderSold();
    } else if (name === "about") {
      screen = "about";
    } else {
      renderHome();
    }

    $$(".screen").forEach(function (s) { s.classList.remove("is-active"); });
    $("#screen-" + screen).classList.add("is-active");
    $$("[data-nav]").forEach(function (a) {
      a.setAttribute("aria-current", a.getAttribute("data-nav") === screen ? "true" : "false");
    });
    window.scrollTo(0, 0);
    watchReveals();
  }

  /* ── global listeners ── */

  window.addEventListener("hashchange", route);

  window.addEventListener("scroll", function () {
    var bar = $("#buybar");
    if (bar.hidden) return;
    bar.classList.toggle("on", window.scrollY > 420);
  }, { passive: true });

  $("#openFilters").addEventListener("click", openSheet);
  $("#clearAll").addEventListener("click", function () { clearFilters(); renderArchive(); });
  $("#activeFilters").addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b) return;
    if (b.hasAttribute("data-untag")) state.tags.delete(b.getAttribute("data-untag"));
    else if (b.hasAttribute("data-unsize")) state.sizes.delete(b.getAttribute("data-unsize"));
    else if (b.hasAttribute("data-unprice")) state.maxPrice = 120;
    else if (b.hasAttribute("data-clear")) clearFilters();
    renderArchive();
  });

  $("#emailForm").addEventListener("submit", function (e) {
    e.preventDefault();
    /* Wire to a real provider (Buttondown / Mailchimp / Formspree) before launch —
       swap this block for the provider's POST. */
    $("#emailBlock").classList.add("email--done");
  });

  /* ── boot ── */
  renderHome();
  route();
})();
