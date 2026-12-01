/* Password gate: soft protection for the whole site (static hosting). */
(function () {
  var H = "bec5c09539a620805b2f7e44a2dce55e63ace9395465a8e6adf801211f149860";
  var S = "pf-salt-2026", N = 200000;
  try { if (sessionStorage.getItem("pf_ok") === H) return; } catch (e) {}
  var de = document.documentElement;
  de.classList.add("locked");

  function hex(buf) {
    return Array.prototype.map.call(new Uint8Array(buf), function (x) {
      return ("0" + x.toString(16)).slice(-2);
    }).join("");
  }
  function derive(pw) {
    var enc = new TextEncoder();
    return crypto.subtle.importKey("raw", enc.encode(pw), "PBKDF2", false, ["deriveBits"])
      .then(function (k) {
        return crypto.subtle.deriveBits({ name: "PBKDF2", salt: enc.encode(S), iterations: N, hash: "SHA-256" }, k, 256);
      }).then(hex);
  }
  function build() {
    var g = document.createElement("div");
    g.id = "gate";
    g.innerHTML =
      '<div class="g-name">Filippos Saltsidis</div>' +
      '<div class="g-grid">' +
      '<p class="g-txt">Portfolio by invitation.<br class="g-br"> Don\'t have the password?</p>' +
      '<p class="g-mail">Email <a href="mailto:filipposaltsidis@icloud.com">filipposaltsidis@icloud.com</a></p>' +
      '<form class="g-form" autocomplete="off">' +
      '<input type="password" name="pw" placeholder="Password" aria-label="Password" autocomplete="current-password" autofocus>' +
      '<button type="submit">Enter</button>' +
      '<span class="g-err" role="alert" hidden>That’s not quite right, please try again.</span>' +
      '</form></div>';
    document.body.appendChild(g);
    var f = g.querySelector("form"), i = g.querySelector("input"), err = g.querySelector(".g-err");
    i.focus();
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      err.hidden = true;
      if (!window.crypto || !crypto.subtle) { err.textContent = "Please open the site over https."; err.hidden = false; return; }
      derive(i.value).then(function (h) {
        if (h === H) {
          try { sessionStorage.setItem("pf_ok", H); } catch (e) {}
          de.classList.remove("locked");
          g.parentNode.removeChild(g);
        } else {
          err.textContent = "That’s not quite right, please try again.";
          err.hidden = false; i.select();
        }
      });
    });
  }
  if (document.body) build(); else document.addEventListener("DOMContentLoaded", build);
})();
