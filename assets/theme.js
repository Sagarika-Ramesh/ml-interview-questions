// Beige | Dark switch. Beige is the default; the choice is remembered per browser.
(function () {
  var KEY = "mlprep-skin";
  function get() { try { return localStorage.getItem(KEY) || "beige"; } catch (e) { return "beige"; } }
  function apply(skin) {
    var r = document.documentElement;
    if (skin === "dark") { r.removeAttribute("data-skin"); r.setAttribute("data-theme", "dark"); }
    else { r.setAttribute("data-skin", "beige"); r.removeAttribute("data-theme"); }
    document.querySelectorAll(".skin-switch button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.skin === skin));
    });
  }
  apply(get());
  document.addEventListener("DOMContentLoaded", function () {
    apply(get());
    document.querySelectorAll(".skin-switch button").forEach(function (b) {
      b.addEventListener("click", function () {
        try { localStorage.setItem(KEY, b.dataset.skin); } catch (e) {}
        apply(b.dataset.skin);
      });
    });
  });
})();
