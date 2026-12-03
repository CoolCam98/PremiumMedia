/* Intern application: switch the page to its "closed" state after the
   deadline set in <main data-close-at="...">. Add ?preview=closed to the
   URL to see the closed state early. */
(function () {
  var main = document.querySelector("[data-close-at]");
  if (!main) return;
  var closeAt = Date.parse(main.getAttribute("data-close-at"));
  var preview = /[?&]preview=closed\b/.test(window.location.search);
  if (!preview && (isNaN(closeAt) || Date.now() < closeAt)) return;

  document.querySelectorAll('[data-when="open"]').forEach(function (el) {
    el.hidden = true;
    el.querySelectorAll("form").forEach(function (f) { f.remove(); });
  });
  document.querySelectorAll('[data-when="closed"]').forEach(function (el) {
    el.hidden = false;
  });
})();
