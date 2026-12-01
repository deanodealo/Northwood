/* ==========================================================================
   CHRISTMAS 2026 (temporary) — see christmas.css for how to switch off.
   - Falling snow across the whole page
   - String of lights in any element with [data-xm-lights], plus a string
     along the bottom of the header on every page (the homepage has its
     own, bigger string under the festive bar instead)
   - Festive hours bar: the × hides it (remembered on this device)
   ========================================================================== */
(function () {
  "use strict";
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ── Festive hours bar ──
  var BAR_KEY = "nw-xmas-bar-hidden-2026";
  var bar = document.querySelector(".xm-bar");
  if (bar) {
    var hidden = false;
    try { hidden = localStorage.getItem(BAR_KEY) === "1"; } catch (e) {}
    if (hidden) { bar.remove(); document.body.classList.add("xm-bar-hidden"); }
    else {
      var close = bar.querySelector(".xm-bar-close");
      if (close) close.addEventListener("click", function () {
        bar.remove(); document.body.classList.add("xm-bar-hidden");
        try { localStorage.setItem(BAR_KEY, "1"); } catch (e) {}
      });
    }
  }

  // ── Lights ──
  if (!document.querySelector(".hero--xmas")) {
    document.querySelectorAll(".site-header, .ab-topbar").forEach(function (hdr) {
      var strip = document.createElement("div");
      strip.className = "xm-header-lights";
      strip.setAttribute("data-xm-lights", "small");
      strip.setAttribute("aria-hidden", "true");
      hdr.classList.add("xm-has-lights");
      hdr.appendChild(strip);
    });
  }
  var COLOURS = ["#E8322B", "#F4C542", "#3FB55B", "#FFFFFF", "#4DA3FF"];
  function drawLights(box) {
    var small = box.getAttribute("data-xm-lights") === "small";
    var w = box.clientWidth || window.innerWidth;
    var gap = small ? (w < 700 ? 30 : 38) : (w < 700 ? 34 : 44);
    var n = Math.ceil(w / gap) + 1;
    var sag = small ? 5 : 10, pts = [], html = "";
    for (var i = 0; i < n; i++) {
      var x = i * gap + gap / 2;
      var y = (small ? 2 : 6) + sag * Math.abs(Math.sin((i + 0.5) * Math.PI / 3)); // gentle scallops
      pts.push(x.toFixed(0) + "," + y.toFixed(1));
      html += '<span class="xm-bulb" style="left:' + x.toFixed(0) + "px;--y:" + (y + 3).toFixed(1) + "px;--c:" + COLOURS[i % COLOURS.length] +
        ";--d:" + (-(i * 0.37) % 2.6).toFixed(2) + 's"></span>';
    }
    box.innerHTML = '<svg class="xm-wire" viewBox="0 0 ' + w + ' 30" preserveAspectRatio="none" aria-hidden="true"><polyline points="0,' + (small ? 2 : 6) + ' ' +
      pts.join(" ") + '" fill="none" stroke="#2A2A2A" stroke-width="1.6"/></svg>' + html;
  }
  var lightBoxes = document.querySelectorAll("[data-xm-lights]");
  lightBoxes.forEach(drawLights);
  // Redraw if the width changes (e.g. phone turned sideways)
  var lastW = window.innerWidth, rt;
  window.addEventListener("resize", function () {
    if (window.innerWidth === lastW) return;
    lastW = window.innerWidth; clearTimeout(rt);
    rt = setTimeout(function () { lightBoxes.forEach(drawLights); }, 200);
  });

  // ── Snow ──
  if (reduceMotion) return;
  var snow = document.createElement("div");
  snow.className = "xm-snow"; snow.setAttribute("aria-hidden", "true");
  var count = window.innerWidth < 700 ? 38 : 70, flakes = "";
  for (var f = 0; f < count; f++) {
    var size = (Math.random() * 4 + 2).toFixed(1);
    var dur = (Math.random() * 10 + 9).toFixed(1);
    flakes += '<i style="left:' + (Math.random() * 100).toFixed(1) + "%;width:" + size + "px;height:" + size + "px;opacity:" +
      (Math.random() * 0.5 + 0.35).toFixed(2) + ";animation-duration:" + dur + "s;animation-delay:" + (-Math.random() * dur).toFixed(1) +
      "s;--dx:" + (Math.random() * 80 - 40).toFixed(0) + 'px"></i>';
  }
  snow.innerHTML = flakes;
  document.body.appendChild(snow);
})();
