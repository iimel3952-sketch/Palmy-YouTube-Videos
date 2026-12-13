/* Upload page helpers: character counts (YouTube limits) and
   valid/invalid field highlighting. Uses parseYouTube() from js/upload.js. */
(function () {
  var title = document.querySelector("#title");
  if (!title) return;

  function counter(input, max, label) {
    var el = document.createElement("p");
    el.className = "char-count";
    input.parentNode.insertBefore(el, input.nextSibling);
    function update() {
      var n = input.value.length;
      el.textContent = n + " / " + max + " " + label;
      el.classList.toggle("over", n > max);
      input.classList.toggle("is-invalid", n > max);
    }
    input.addEventListener("input", update);
    update();
  }
  counter(title, 100, "characters (YouTube title limit)");
  var description = document.querySelector("#description");
  if (description) counter(description, 5000, "characters (YouTube description limit)");

  var url = document.querySelector("#url");
  if (url && typeof parseYouTube === "function") {
    function checkUrl() {
      var ok = /^[A-Za-z0-9_-]{11}$/.test(parseYouTube(url.value).id || "");
      url.classList.toggle("is-valid", ok);
      url.classList.toggle("is-invalid", !!url.value.trim() && !ok);
    }
    url.addEventListener("input", checkUrl);
    checkUrl();
  }

  var tags = document.querySelector("#tags");
  if (tags) {
    var hint = document.createElement("p");
    hint.className = "field-hint";
    tags.parentNode.insertBefore(hint, tags.nextSibling);
    function updateTags() {
      var list = tags.value.split(",").map(function (t) { return t.trim(); }).filter(Boolean);
      hint.textContent = list.length
        ? list.length + " tag" + (list.length === 1 ? "" : "s") + ": " + list.join(" · ")
        : "Separate tags with commas, e.g. pickup truck, Ram 1500";
    }
    tags.addEventListener("input", updateTags);
    updateTags();
  }
})();
