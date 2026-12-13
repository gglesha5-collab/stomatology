/* ============================================================
   Общий каркас: шапка, подвал, списки из data.js и интерактив.
   ============================================================ */
(function () {
  "use strict";

  var page = document.body.getAttribute("data-page") || "";

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }

  function serviceBySlug(slug) {
    for (var i = 0; i < SERVICES.length; i++) if (SERVICES[i].slug === slug) return SERVICES[i];
    return null;
  }

  /* ---------- шапка ---------- */
  function headerHTML() {
    var dd = SERVICES.map(function (s) {
      return '<a href="' + s.slug + '.html">' +
        '<span class="dd-num">' + s.num + '</span>' +
        '<span><b>' + s.title + '</b><span>' + s.price + ' · ' + s.priceNote + '</span></span>' +
        '</a>';
    }).join("");

    var nav = NAV.map(function (n) {
      var active = n.page === page ? ' class="active"' : "";
      return '<a href="' + n.href + '"' + active + '>' + n.label + '</a>';
    }).join("");

    var mobileServices = SERVICES.map(function (s) {
      return '<a href="' + s.slug + '.html">' + s.title + '</a>';
    }).join("");
    var mobileNav = NAV.map(function (n) {
      return '<a href="' + n.href + '">' + n.label + '</a>';
    }).join("");

    return '' +
      '<header class="site-header">' +
        '<div class="wrap header-in">' +
          '<a class="logo" href="index.html" aria-label="' + SITE.name + ', на главную">' +
            '<span class="logo-mark" aria-hidden="true">С</span>' +
            '<span class="logo-text"><b>' + SITE.name + '</b><span>' + SITE.tagline + '</span></span>' +
          '</a>' +
          '<nav class="nav" aria-label="Основная навигация">' +
            '<div class="nav-item" id="navServices">' +
              '<button type="button" aria-expanded="false" aria-controls="ddServices">Услуги <i class="caret" aria-hidden="true"></i></button>' +
              '<div class="dropdown" id="ddServices">' + dd + '</div>' +
            '</div>' +
            nav +
          '</nav>' +
          '<div class="header-actions">' +
            '<a class="header-phone" href="tel:' + SITE.phoneHref + '">' + SITE.phone + '<span>' + SITE.hours + '</span></a>' +
            '<a class="btn small" href="index.html#zapis">Записаться</a>' +
            '<button class="burger" id="burger" type="button" aria-expanded="false" aria-controls="mobilePanel" aria-label="Открыть меню"><i aria-hidden="true"></i></button>' +
          '</div>' +
        '</div>' +
      '</header>' +
      '<div class="mobile-panel" id="mobilePanel">' +
        '<div class="mp-group">Направления</div>' + mobileServices +
        '<div class="mp-group">Клиника</div>' + mobileNav +
        '<div class="mp-cta">' +
          '<a class="btn" href="index.html#zapis">Записаться на консультацию</a>' +
          '<a class="btn ghost" href="tel:' + SITE.phoneHref + '">' + SITE.phone + '</a>' +
        '</div>' +
      '</div>';
  }

  /* ---------- подвал ---------- */
  function footerHTML() {
    return '' +
      '<footer class="site-footer">' +
        '<div class="wrap">' +
          '<div class="footer-grid">' +
            '<div>' +
              '<a class="logo" href="index.html">' +
                '<span class="logo-mark" aria-hidden="true">С</span>' +
                '<span class="logo-text"><b>' + SITE.name + '</b><span>' + SITE.tagline + '</span></span>' +
              '</a>' +
              '<p class="footer-about">' + SITE.address + '.<br>' + SITE.metro + '.<br>' + SITE.hours + '.</p>' +
              '<p class="footer-about">Демо-макет для показа заказчику. Название, адрес, телефоны, цены и врачи — вымышленные.</p>' +
            '</div>' +
            '<div class="footer-col">' +
              '<h4>Направления</h4>' +
              '<ul>' + SERVICES.map(function (s) { return '<li><a href="' + s.slug + '.html">' + s.title + '</a></li>'; }).join("") + '</ul>' +
            '</div>' +
            '<div class="footer-col">' +
              '<h4>Клиника</h4>' +
              '<ul>' +
                '<li><a href="vrachi.html">Врачи</a></li>' +
                '<li><a href="raboty.html">Работы до и после</a></li>' +
                '<li><a href="ceny.html">Прайс</a></li>' +
                '<li><a href="otzyvy.html">Отзывы</a></li>' +
                '<li><a href="index.html#zapis">Запись</a></li>' +
              '</ul>' +
            '</div>' +
            '<div class="footer-col">' +
              '<h4>Контакты</h4>' +
              '<ul>' +
                '<li><a href="tel:' + SITE.phoneHref + '">' + SITE.phone + '</a></li>' +
                '<li><a href="mailto:' + SITE.email + '">' + SITE.email + '</a></li>' +
                '<li><p>' + SITE.address + '</p></li>' +
              '</ul>' +
            '</div>' +
          '</div>' +
          '<div class="footer-bottom">' +
            '<span>© 2026 Стоматология «' + SITE.name + '» — демо-макет</span>' +
            '<span>Не является медицинской рекламой. Имеются противопоказания, необходима консультация специалиста.</span>' +
          '</div>' +
        '</div>' +
      '</footer>' +
      '<div class="sticky-cta" id="stickyCta">' +
        '<a class="call" href="tel:' + SITE.phoneHref + '" aria-label="Позвонить в клинику">☎</a>' +
        '<a class="btn" href="index.html#zapis">Записаться на консультацию</a>' +
      '</div>';
  }

  /* ---------- списки ---------- */
  function renderDoctors() {
    document.querySelectorAll("[data-doctors]").forEach(function (box) {
      var filter = box.getAttribute("data-doctors");
      var list = DOCTORS.filter(function (d) { return filter === "all" || d.direction === filter; });
      box.innerHTML = list.map(function (d) {
        return '<article class="doctor">' +
          '<div class="doctor-photo"><img src="' + d.img + '" alt="' + d.name + ' — ' + d.role + '" width="820" height="1230"></div>' +
          '<div class="doctor-body">' +
            '<p class="role">' + d.role + ' · стаж ' + d.exp + '</p>' +
            '<h3>' + d.name + '</h3>' +
            '<p>' + d.text + '</p>' +
            '<div class="doctor-meta">' + d.chips.map(function (c) { return '<span class="chip">' + c + '</span>'; }).join("") + '</div>' +
          '</div>' +
        '</article>';
      }).join("");
    });
  }

  function renderReviews() {
    document.querySelectorAll("[data-reviews]").forEach(function (box) {
      var limit = parseInt(box.getAttribute("data-reviews"), 10) || REVIEWS.length;
      box.innerHTML = REVIEWS.slice(0, limit).map(function (r) {
        return '<article class="review">' +
          '<p class="stars" aria-label="Оценка 5 из 5">★★★★★</p>' +
          '<p>«' + r.text + '»</p>' +
          '<div class="review-who">' +
            '<div class="avatar" aria-hidden="true">' + r.name.charAt(0) + '</div>' +
            '<div class="who-text"><b>' + r.name + '</b><span>' + r.meta + '</span></div>' +
          '</div>' +
        '</article>';
      }).join("");
    });
  }

  function priceRowsHTML(category) {
    var cat = PRICES[category];
    if (!cat) return "";
    return '<table class="price-table"><caption>' + cat.title + '. ' + cat.note + '</caption><tbody>' +
      cat.rows.map(function (r) {
        return '<tr><td class="name">' + r.name + '<small>' + r.note + '</small></td><td class="sum">' + r.price + '</td></tr>';
      }).join("") +
      '</tbody></table>';
  }

  function renderPrices() {
    document.querySelectorAll("[data-price]").forEach(function (box) {
      box.innerHTML = priceRowsHTML(box.getAttribute("data-price"));
    });
  }

  function renderCases() {
    document.querySelectorAll("[data-cases]").forEach(function (box) {
      var limit = parseInt(box.getAttribute("data-cases"), 10) || CASES.length;
      box.innerHTML = CASES.slice(0, limit).map(function (c) {
        return '<article class="case-card">' +
          '<div class="imgs">' +
            '<div><img src="' + c.after + '" alt="Результат лечения: ' + c.title + '" width="1200" height="800"><span>после</span></div>' +
          '</div>' +
          '<div class="body">' +
            '<h3>' + c.title + '</h3>' +
            '<p>' + c.text + '</p>' +
            '<div class="tags">' + c.tags.map(function (t) { return '<span class="chip">' + t + '</span>'; }).join("") + '</div>' +
          '</div>' +
        '</article>';
      }).join("");
    });
  }

  function renderFaq() {
    document.querySelectorAll("[data-faq]").forEach(function (box) {
      box.innerHTML = FAQ.map(function (f) {
        return '<details><summary>' + f.q + '</summary><p>' + f.a + '</p></details>';
      }).join("");
    });
  }

  /* ---------- меню ---------- */
  function initMenu() {
    var burger = document.getElementById("burger");
    var panel = document.getElementById("mobilePanel");
    if (!burger || !panel) return;
    burger.addEventListener("click", function () {
      var open = burger.getAttribute("aria-expanded") === "true";
      burger.setAttribute("aria-expanded", open ? "false" : "true");
      burger.setAttribute("aria-label", open ? "Открыть меню" : "Закрыть меню");
      panel.classList.toggle("open", !open);
      document.body.classList.toggle("menu-open", !open);
    });
    panel.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        burger.setAttribute("aria-expanded", "false");
        panel.classList.remove("open");
        document.body.classList.remove("menu-open");
      }
    });
  }

  function initDropdown() {
    var item = document.getElementById("navServices");
    if (!item) return;
    var btn = item.querySelector("button");
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("click", function (e) {
      if (!item.contains(e.target)) {
        item.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        item.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- прайс-табы ---------- */
  function initPriceTabs() {
    var tabsBox = document.querySelector("[data-price-tabs]");
    var target = document.querySelector("[data-price-tabs-target]");
    if (!tabsBox || !target) return;
    var first = tabsBox.querySelector(".price-tab");
    if (first) first.classList.add("active");
    tabsBox.addEventListener("click", function (e) {
      var tab = e.target.closest(".price-tab");
      if (!tab) return;
      tabsBox.querySelectorAll(".price-tab").forEach(function (t) { t.classList.remove("active"); });
      tab.classList.add("active");
      target.innerHTML = priceRowsHTML(tab.getAttribute("data-cat"));
    });
  }

  /* ---------- до/после ---------- */
  function initBeforeAfter() {
    var stage = document.querySelector("[data-ba]");
    if (!stage) return;
    var range = stage.parentElement.querySelector(".ba-range");
    var after = stage.querySelector(".ba-after");
    var divider = stage.querySelector(".ba-divider");
    var knob = stage.querySelector(".ba-knob");

    function apply(v) {
      v = Math.max(0, Math.min(100, v));
      stage.style.setProperty("--pos", v + "%");
      if (after) after.style.clipPath = "inset(0 " + (100 - v) + "% 0 0)";
      if (divider) divider.style.left = v + "%";
      if (knob) knob.style.left = v + "%";
      if (range && Number(range.value) !== v) range.value = String(v);
    }

    function fromEvent(e) {
      var rect = stage.getBoundingClientRect();
      var x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
      apply((x / rect.width) * 100);
    }

    var dragging = false;
    stage.addEventListener("pointerdown", function (e) {
      dragging = true;
      stage.setPointerCapture(e.pointerId);
      fromEvent(e);
    });
    stage.addEventListener("pointermove", function (e) { if (dragging) fromEvent(e); });
    stage.addEventListener("pointerup", function () { dragging = false; });
    stage.addEventListener("pointercancel", function () { dragging = false; });
    stage.addEventListener("pointerleave", function () { dragging = false; });

    if (range) {
      range.addEventListener("input", function () { apply(Number(range.value)); });
      range.setAttribute("aria-label", "Сравнение до и после: сдвиньте ползунок");
    }
    apply(52);
  }

  /* ---------- форма ---------- */
  function initForm() {
    var form = document.getElementById("bookForm");
    if (!form) return;
    var name = document.getElementById("fName");
    var phone = document.getElementById("fPhone");
    var dir = document.getElementById("fDir");
    var success = document.getElementById("bookSuccess");

    function setError(input, id, msg) {
      var box = document.getElementById(id);
      if (!box) return;
      box.textContent = msg || "";
      if (msg) input.setAttribute("aria-invalid", "true");
      else input.removeAttribute("aria-invalid");
      return !msg;
    }
    function digits(v) { return (v.match(/\d/g) || []).length; }

    function check(show) {
      var okName = name.value.trim().length >= 2;
      var okPhone = digits(phone.value) >= 10 && digits(phone.value) <= 12;
      var okDir = dir.value !== "";
      if (show || name.value.trim()) setError(name, "eName", okName ? "" : "Напишите имя, хотя бы две буквы");
      if (show || phone.value.trim()) setError(phone, "ePhone", okPhone ? "" : "Нужен номер из 10–11 цифр");
      if (show || dir.value) setError(dir, "eDir", okDir ? "" : "Выберите направление");
      return okName && okPhone && okDir;
    }

    name.addEventListener("blur", function () { check(false); });
    phone.addEventListener("blur", function () { check(false); });
    phone.addEventListener("input", function () { if (phone.getAttribute("aria-invalid")) check(false); });
    dir.addEventListener("change", function () { check(false); });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      success.classList.remove("show");
      if (!check(true)) {
        var wrong = name.getAttribute("aria-invalid") ? name : (phone.getAttribute("aria-invalid") ? phone : dir);
        wrong.focus();
        return;
      }
      success.classList.add("show");
      form.reset();
      [name, phone, dir].forEach(function (i) { i.removeAttribute("aria-invalid"); });
      ["eName", "ePhone", "eDir"].forEach(function (id) {
        var b = document.getElementById(id); if (b) b.textContent = "";
      });
      success.scrollIntoView({ block: "nearest", behavior: "smooth" });
    });
  }

  /* ---------- появление секций и плашка ---------- */
  function initReveal() {
    var items = document.querySelectorAll(".reveal");
    if (!items.length) return;
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (i) { i.classList.add("in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    items.forEach(function (i) { io.observe(i); });
  }

  function initSticky() {
    var cta = document.getElementById("stickyCta");
    if (!cta) return;
    var onScroll = function () {
      if (window.scrollY > 520) cta.classList.add("show");
      else cta.classList.remove("show");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- 3D-наклон карточек и параллакс героя ---------- */
  function motionAllowed() {
    return window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function initTilt() {
    if (!motionAllowed()) return;
    var cards = document.querySelectorAll(".service, .doctor, .case-card, .stat, .review");
    cards.forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width;
        var py = (e.clientY - r.top) / r.height;
        var rx = (0.5 - py) * 6;
        var ry = (px - 0.5) * 8;
        card.style.transform = "perspective(900px) rotateX(" + rx.toFixed(2) + "deg) rotateY(" + ry.toFixed(2) + "deg) translateY(-4px)";
        card.style.setProperty("--mx", (px * 100).toFixed(1) + "%");
        card.style.setProperty("--my", (py * 100).toFixed(1) + "%");
      });
      card.addEventListener("pointerleave", function () {
        card.style.transform = "";
      });
    });
  }

  function initHeroParallax() {
    var hero = document.querySelector(".hero");
    var media = document.querySelector(".hero-media");
    if (!hero || !media || !motionAllowed()) return;
    var photo = media.querySelector(".main-photo");
    hero.addEventListener("pointermove", function (e) {
      var r = hero.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;
      if (photo) {
        photo.style.transform = "rotateY(" + (-7 + x * 5).toFixed(2) + "deg) rotateX(" + (2.5 - y * 3).toFixed(2) + "deg) translateZ(0)";
      }
      media.style.transform = "translate3d(" + (x * 8).toFixed(1) + "px," + (y * 8).toFixed(1) + "px,0)";
    });
    hero.addEventListener("pointerleave", function () {
      if (photo) photo.style.transform = "";
      media.style.transform = "";
    });
  }

  /* ---------- сборка ---------- */
  var headerBox = document.getElementById("site-header");
  if (headerBox) headerBox.outerHTML = headerHTML();
  var footerBox = document.getElementById("site-footer");
  if (footerBox) footerBox.outerHTML = footerHTML();

  renderDoctors();
  renderReviews();
  renderPrices();
  renderCases();
  renderFaq();

  initMenu();
  initDropdown();
  initPriceTabs();
  initBeforeAfter();
  initForm();
  initReveal();
  initSticky();
  initTilt();
  initHeroParallax();
})();
