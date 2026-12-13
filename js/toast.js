/* Toast messages: window.showToast("Saved") — used by favorites, share, upload. */
(function () {
  var el = document.createElement("div");
  el.id = "toast";
  el.setAttribute("role", "status");
  el.setAttribute("aria-live", "polite");
  document.body.appendChild(el);
  var timer = null;
  window.showToast = function (message) {
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(timer);
    timer = setTimeout(function () { el.classList.remove("show"); }, 2600);
  };
})();
