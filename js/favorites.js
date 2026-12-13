/* Favorite videos/Shorts (star on each card), saved in localStorage.
   Exposes window.PalmyFavorites for js/search.js ("Favorites only" filter). */
(function () {
  var KEY = "palmy-youtube-favorites";
  function all() {
    try {
      var list = JSON.parse(localStorage.getItem(KEY) || "[]");
      return Array.isArray(list) ? list : [];
    } catch (e) { return []; }
  }
  function save(list) {
    try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) { /* private mode */ }
  }
  function has(id) { return all().indexOf(id) !== -1; }
  function toggle(id) {
    var list = all();
    var i = list.indexOf(id);
    if (i === -1) list.push(id); else list.splice(i, 1);
    save(list);
    sync();
    document.dispatchEvent(new CustomEvent("palmy:favorites-changed"));
    return i === -1;
  }
  function sync() {
    document.querySelectorAll(".fav-btn").forEach(function (btn) {
      var on = has(btn.dataset.fav);
      var pressed = on ? "true" : "false";
      var star = on ? "★" : "☆";
      var title = on ? "Remove from favorites" : "Add to favorites";
      /* Only touch the DOM on a real change, or the MutationObserver loops. */
      if (btn.getAttribute("aria-pressed") !== pressed) btn.setAttribute("aria-pressed", pressed);
      if (btn.textContent !== star) btn.textContent = star;
      if (btn.title !== title) btn.title = title;
    });
  }
  document.addEventListener("click", function (event) {
    var btn = event.target.closest(".fav-btn");
    if (!btn) return;
    event.preventDefault();
    var added = toggle(btn.dataset.fav);
    if (window.showToast) showToast(added ? "Added to favorites ★" : "Removed from favorites");
  });
  /* Cards are rendered after data loads, so re-sync whenever the DOM changes. */
  new MutationObserver(sync).observe(document.body, { childList: true, subtree: true });
  window.PalmyFavorites = { all: all, has: has, toggle: toggle, sync: sync };
  sync();
})();
