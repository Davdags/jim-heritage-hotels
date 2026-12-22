(function () {
  "use strict";

  var HOTEL = window.HOTEL;
  var ROOMS = window.ROOMS || [];
  var GALLERY = window.GALLERY || [];

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  function waLink(text) { return "https://wa.me/" + HOTEL.whatsapp + "?text=" + encodeURIComponent(text); }
  function naira(n) { return "₦" + Number(n).toLocaleString("en-NG"); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ---------- static links ---------- */
  $$("[data-wa]").forEach(function (a) { a.href = waLink(a.getAttribute("data-wa")); });
  $$("[data-phone-display]").forEach(function (el) { el.textContent = HOTEL.phoneDisplay; });
  $$("[data-phone-tel]").forEach(function (a) { a.href = "tel:" + HOTEL.phoneTel; });
  $$("[data-address]").forEach(function (el) { el.textContent = HOTEL.address; });
  $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
  var q = encodeURIComponent(HOTEL.mapQuery);
  $$("[data-directions]").forEach(function (a) { a.href = "https://www.google.com/maps/search/?api=1&query=" + q; });
  $$("[data-map]").forEach(function (f) { f.src = "https://www.google.com/maps?q=" + q + "&z=15&output=embed"; });

  /* ---------- rooms ---------- */
  var roomsEl = $("[data-rooms]");
  roomsEl.innerHTML = ROOMS.map(function (r) {
    var photos = r.photos.map(function (p, i) {
      return '<img src="' + esc(p.src) + '" alt="' + esc(p.alt) + '" loading="lazy"' + (i ? ' hidden' : "") + ">";
    }).join("");
    var dots = r.photos.length > 1 ? '<div class="room__dots">' + r.photos.map(function (_, i) {
      return '<button type="button" aria-label="Photo ' + (i + 1) + '"' + (i ? "" : ' aria-current="true"') + ' data-dot="' + i + '"></button>';
    }).join("") + "</div>" : "";
    return '<article class="room" data-room="' + esc(r.id) + '">' +
      '<div class="room__media">' + photos + dots + "</div>" +
      '<div class="room__body">' +
        '<div class="room__top"><div>' +
          '<p class="label">' + esc(r.bed) + "</p>" +
          "<h3>" + esc(r.name) + "</h3>" +
        '</div><p class="room__price"><strong>' + naira(r.price) + "</strong><span>per " + esc(r.unit) + "</span></p></div>" +
        '<ul class="room__features">' + r.features.map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("") + "</ul>" +
        '<a class="btn btn--outline btn--block" href="#book" data-pick="' + esc(r.id) + '">Book this room</a>' +
      "</div></article>";
  }).join("");

  $$(".room").forEach(function (card) {
    var imgs = $$(".room__media img", card), dots = $$("[data-dot]", card);
    function show(i) {
      imgs.forEach(function (im, k) { im.hidden = k !== i; });
      dots.forEach(function (d, k) { if (k === i) d.setAttribute("aria-current", "true"); else d.removeAttribute("aria-current"); });
    }
    dots.forEach(function (d) { d.addEventListener("click", function () { show(+d.getAttribute("data-dot")); }); });
  });

  /* ---------- booking form → WhatsApp ---------- */
  var form = $("[data-book]");
  var roomSel = $("[data-room-select]");
  roomSel.innerHTML = ROOMS.map(function (r) {
    return '<option value="' + esc(r.id) + '">' + esc(r.name) + " · " + naira(r.price) + "</option>";
  }).join("");

  $$("[data-pick]").forEach(function (a) {
    a.addEventListener("click", function () { roomSel.value = a.getAttribute("data-pick"); update(); });
  });

  function iso(d) { return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); }
  function parse(v) { var p = v.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function nice(v) { return parse(v).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" }); }

  var today = new Date(); today.setHours(0, 0, 0, 0);
  var tomorrow = new Date(today); tomorrow.setDate(today.getDate() + 1);
  form.checkin.min = iso(today);
  form.checkin.value = iso(today);
  form.checkout.min = iso(tomorrow);
  form.checkout.value = iso(tomorrow);

  function nights() {
    if (!form.checkin.value || !form.checkout.value) return 0;
    return Math.round((parse(form.checkout.value) - parse(form.checkin.value)) / 86400000);
  }

  function update() {
    if (form.checkin.value) {
      var min = parse(form.checkin.value); min.setDate(min.getDate() + 1);
      form.checkout.min = iso(min);
      if (form.checkout.value && parse(form.checkout.value) < min) form.checkout.value = iso(min);
    }
    var n = nights();
    $("[data-summary]").textContent = n > 0 ? n + (n === 1 ? " night." : " nights.") : "";
    $("[data-error]").hidden = true;
  }
  form.addEventListener("input", update);
  form.addEventListener("change", update);

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var err = $("[data-error]");
    var n = nights();
    if (!form.checkin.value || !form.checkout.value || n < 1) {
      err.textContent = "Please choose a check-out date after your check-in date.";
      err.hidden = false;
      return;
    }
    var room = ROOMS.filter(function (r) { return r.id === roomSel.value; })[0] || ROOMS[0];
    var count = +form.count.value;
    var lines = [
      "Hello " + HOTEL.name + ", I'd like to book.",
      "",
      "Room: " + room.name + " (" + room.bed.toLowerCase() + "), " + naira(room.price) + "/" + room.unit + (count > 1 ? " × " + count + " rooms" : ""),
      "Check-in: " + nice(form.checkin.value),
      "Check-out: " + nice(form.checkout.value) + " (" + n + (n === 1 ? " night" : " nights") + ")",
      "Guests: " + form.guests.value
    ];
    lines.push("", "Is it available?");
    window.open(waLink(lines.join("\n")), "_blank", "noopener");
  });
  update();

  /* ---------- gallery + lightbox ---------- */
  var gal = $("[data-gallery]");
  gal.innerHTML = GALLERY.map(function (g, i) {
    return '<button type="button" class="gallery__item" data-open="' + i + '" aria-label="Open photo: ' + esc(g.alt) + '">' +
      '<img src="' + esc(g.src) + '" alt="' + esc(g.alt) + '" loading="lazy"></button>';
  }).join("");

  var lb = $("[data-lightbox]"), lbImg = $("[data-lb-img]"), cur = 0, lastFocus = null;
  function open(i) {
    cur = (i + GALLERY.length) % GALLERY.length;
    lbImg.src = GALLERY[cur].src; lbImg.alt = GALLERY[cur].alt;
    if (lb.hidden) { lastFocus = document.activeElement; lb.hidden = false; document.body.style.overflow = "hidden"; $("[data-lb-close]").focus(); }
  }
  function close() { lb.hidden = true; document.body.style.overflow = ""; if (lastFocus) lastFocus.focus(); }
  $$("[data-open]").forEach(function (b) { b.addEventListener("click", function () { open(+b.getAttribute("data-open")); }); });
  $("[data-lb-close]").addEventListener("click", close);
  $("[data-lb-prev]").addEventListener("click", function () { open(cur - 1); });
  $("[data-lb-next]").addEventListener("click", function () { open(cur + 1); });
  lb.addEventListener("click", function (e) { if (e.target === lb) close(); });
  document.addEventListener("keydown", function (e) {
    if (lb.hidden) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowLeft") open(cur - 1);
    else if (e.key === "ArrowRight") open(cur + 1);
  });

  /* ---------- header shadow ---------- */
  var header = $(".header");
  function onScroll() { header.classList.toggle("is-scrolled", window.scrollY > 10); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();
