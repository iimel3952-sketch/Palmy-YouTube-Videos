/* Watch page: tags for this video + related videos from the same
   folder/channel (from data/videos.json, via load()/card() in js/app.js). */
(async function () {
  var main = document.querySelector("main");
  if (!main || !document.querySelector("#player")) return;
  await load();
  var id = new URLSearchParams(location.search).get("id") || "";
  var current = DB.items.find(function (v) { return v.youtubeId === id; });

  if (current && (current.tags || []).length) {
    var tags = document.createElement("div");
    tags.className = "watch-tags";
    tags.innerHTML = current.tags.map(function (t) {
      return '<span class="tag">' + esc(t) + "</span>";
    }).join("");
    var meta = document.querySelector("#meta");
    if (meta) meta.parentNode.insertBefore(tags, meta.nextSibling);
  }

  var related = DB.items.filter(function (v) {
    if (v.youtubeId === id) return false;
    if (!current) return true;
    return v.folder === current.folder || v.channel === current.channel ||
      v.type === current.type;
  }).slice(0, 6);

  var section = document.createElement("section");
  section.className = "related";
  section.innerHTML = "<h2>More to watch</h2>" +
    (related.length
      ? '<div class="grid">' + related.map(card).join("") + "</div>"
      : '<div class="empty">No related videos yet.</div>');
  main.appendChild(section);
  if (window.PalmyFavorites) PalmyFavorites.sync();
})();
