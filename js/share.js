/* Watch page share buttons: device share sheet, copy page link, copy YouTube link. */
(function () {
  var player = document.querySelector("#player");
  if (!player) return;
  var id = new URLSearchParams(location.search).get("id") || "";
  var row = document.createElement("div");
  row.className = "share-row";
  row.innerHTML =
    '<button type="button" class="btn alt" id="share-page">Share</button>' +
    '<button type="button" class="btn alt" id="copy-page">Copy page link</button>' +
    (id ? '<button type="button" class="btn alt" id="copy-yt">Copy YouTube link</button>' : "");
  player.parentNode.insertBefore(row, player.nextSibling);

  function copy(text, message) {
    function done() { if (window.showToast) showToast(message); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () {
        if (window.showToast) showToast("Copy failed — copy the address bar link");
      });
    } else if (window.showToast) {
      showToast("Copy the address bar link to share");
    }
  }
  row.querySelector("#share-page").addEventListener("click", function () {
    var title = (document.querySelector("#title") || {}).textContent || document.title;
    if (navigator.share) {
      navigator.share({ title: title, url: location.href }).catch(function () { /* cancelled */ });
    } else {
      copy(location.href, "Page link copied");
    }
  });
  row.querySelector("#copy-page").addEventListener("click", function () {
    copy(location.href, "Page link copied");
  });
  var yt = row.querySelector("#copy-yt");
  if (yt) yt.addEventListener("click", function () {
    copy("https://www.youtube.com/watch?v=" + id, "YouTube link copied");
  });
})();
