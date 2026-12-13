/* Dark / light theme toggle in the nav. Choice is saved in localStorage. */
(function () {
  var KEY = "palmy-youtube-theme";
  function apply(theme) {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem(KEY, theme); } catch (e) { /* private mode */ }
    var btn = document.querySelector(".theme-btn");
    if (btn) {
      btn.textContent = theme === "light" ? "Dark" : "Light";
      btn.setAttribute("aria-pressed", theme === "light" ? "true" : "false");
    }
  }
  var saved = "dark";
  try { saved = localStorage.getItem(KEY) || "dark"; } catch (e) { /* ignore */ }
  var nav = document.querySelector(".nav");
  if (nav) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "theme-btn";
    btn.title = "Switch color theme";
    btn.addEventListener("click", function () {
      apply(document.documentElement.dataset.theme === "light" ? "dark" : "light");
    });
    nav.appendChild(btn);
  }
  apply(saved === "light" ? "light" : "dark");
})();
