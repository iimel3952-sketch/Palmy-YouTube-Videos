/* Videos/Shorts list tools: sort, favorites-only filter, result count,
   clear search, "/" focuses search, Escape clears it.
   Works on top of initList() in js/app.js, which does the searching. */
(function () {
  var q = document.querySelector("#q");
  var grid = document.querySelector("#grid");
  if (!q || !grid) return;

  var bar = document.createElement("div");
  bar.className = "toolbar";
  bar.innerHTML =
    '<label for="sort">Sort</label>' +
    '<select id="sort"><option value="listed">As listed</option>' +
    '<option value="title-asc">Title A–Z</option>' +
    '<option value="title-desc">Title Z–A</option></select>' +
    '<label class="check"><input type="checkbox" id="fav-only"> Favorites only</label>' +
    '<button type="button" class="btn alt" id="clear-search">Clear search</button>';
  var count = document.createElement("p");
  count.className = "result-count";
  count.setAttribute("aria-live", "polite");
  grid.parentNode.insertBefore(bar, grid);
  grid.parentNode.insertBefore(count, grid);

  var sort = bar.querySelector("#sort");
  var favOnly = bar.querySelector("#fav-only");
  var applying = false;

  function apply() {
    if (applying) return;
    applying = true;
    var cards = Array.prototype.slice.call(grid.querySelectorAll(".card"));
    if (sort.value !== "listed") {
      cards.sort(function (a, b) {
        var ta = (a.querySelector("h3") || {}).textContent || "";
        var tb = (b.querySelector("h3") || {}).textContent || "";
        return sort.value === "title-asc" ? ta.localeCompare(tb) : tb.localeCompare(ta);
      });
      var current = Array.prototype.slice.call(grid.querySelectorAll(".card"));
      var changed = cards.some(function (card, i) { return current[i] !== card; });
      /* Only reorder on a real change, or the MutationObserver loops. */
      if (changed) cards.forEach(function (card) { grid.appendChild(card); });
    }
    var visible = 0;
    cards.forEach(function (card) {
      var hide = favOnly.checked && window.PalmyFavorites &&
        !PalmyFavorites.has(card.dataset.id || "");
      card.classList.toggle("is-hidden-by-filter", !!hide);
      if (!hide) visible += 1;
    });
    count.textContent = cards.length
      ? "Showing " + visible + " of " + cards.length
      : "";
    applying = false;
  }

  sort.addEventListener("change", apply);
  favOnly.addEventListener("change", apply);
  document.addEventListener("palmy:favorites-changed", apply);
  bar.querySelector("#clear-search").addEventListener("click", function () {
    q.value = "";
    var folder = document.querySelector("#folder");
    if (folder) folder.value = "";
    q.dispatchEvent(new Event("input", { bubbles: true }));
    if (folder) folder.dispatchEvent(new Event("change", { bubbles: true }));
    q.focus();
  });
  document.addEventListener("keydown", function (event) {
    var tag = (document.activeElement || {}).tagName;
    if (event.key === "/" && tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "SELECT") {
      event.preventDefault();
      q.focus();
    }
    if (event.key === "Escape" && document.activeElement === q && q.value) {
      q.value = "";
      q.dispatchEvent(new Event("input", { bubbles: true }));
    }
  });
  /* initList re-renders the grid on search/filter; re-apply sort + favorites. */
  new MutationObserver(apply).observe(grid, { childList: true });
  apply();
})();
