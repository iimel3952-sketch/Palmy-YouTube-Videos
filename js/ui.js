/* Small page UI: back-to-top button and the footer year. */
(function () {
  var btn = document.createElement("button");
  btn.id = "back-to-top";
  btn.type = "button";
  btn.textContent = "↑";
  btn.title = "Back to top";
  btn.setAttribute("aria-label", "Back to top");
  btn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  document.body.appendChild(btn);
  function onScroll() {
    btn.classList.toggle("show", window.scrollY > 500);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var footer = document.querySelector("footer");
  if (footer && !footer.querySelector(".year")) {
    var span = document.createElement("span");
    span.className = "year";
    span.textContent = " · © " + new Date().getFullYear();
    footer.appendChild(span);
  }
})();
