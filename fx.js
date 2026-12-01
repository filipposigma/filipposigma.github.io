/* Project pages: content fades + blurs as it nears the fixed header. */
(function () {
  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var END = 52, START = 150; // px from top of viewport: fully hidden above END, fully visible below START
  var sel = ".pj-desc,.pj-role,.pj-img,.pj-text p,.pj-story h2,.pj-story p,.pj-colo li";
  var els = Array.prototype.slice.call(document.querySelectorAll(sel));
  var band = document.createElement("div");
  band.className = "fx-band";
  band.setAttribute("aria-hidden", "true");
  document.body.appendChild(band);
  var tick = false;
  function run() {
    tick = false;
    var vh = window.innerHeight;
    for (var i = 0; i < els.length; i++) {
      var e = els[i], r = e.getBoundingClientRect();
      if (r.bottom < 0 || r.top > START + 400) { if (e._fx) { e.style.webkitMaskImage = e.style.maskImage = ""; e._fx = 0; } continue; }
      if (r.top >= START) { if (e._fx) { e.style.webkitMaskImage = e.style.maskImage = ""; e._fx = 0; } continue; }
      var a = END - r.top, b = START - r.top;
      var g = "linear-gradient(to bottom,rgba(0,0,0,0) " + a + "px,#000 " + b + "px)";
      e.style.webkitMaskImage = e.style.maskImage = g;
      e._fx = 1;
    }
  }
  function req() { if (!tick) { tick = true; requestAnimationFrame(run); } }
  addEventListener("scroll", req, { passive: true });
  addEventListener("resize", req);
  addEventListener("load", req);
  run();
})();
