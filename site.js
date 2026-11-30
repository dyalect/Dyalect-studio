// shared: solid nav on scroll, mobile menu, scroll reveal
// solid nav once scrolled
(function () {
  var h = document.querySelector("header");
  function f() {
    h.classList.toggle("scrolled", scrollY > 8);
  }
  addEventListener("scroll", f, { passive: true });
  f();
})();
// mobile menu
(function () {
  var h = document.querySelector("header"),
    b = h.querySelector(".burger");
  function set(o) {
    h.classList.toggle("open", o);
    b.setAttribute("aria-expanded", o);
    document.documentElement.classList.toggle("lock", o);
  }
  b.addEventListener("click", function () {
    set(!h.classList.contains("open"));
  });
  h.querySelectorAll("#menu a").forEach(function (a) {
    a.addEventListener("click", function () {
      set(false);
    });
  });
  addEventListener("keydown", function (e) {
    if (e.key === "Escape") set(false);
  });
  matchMedia("(min-width:761px)").addEventListener(
    "change",
    function (e) {
      if (e.matches) set(false);
    },
  );
})();
(function () {
  var d = document.documentElement;
  if (!("IntersectionObserver" in window)) return;
  d.classList.add("js");
  var items = document.querySelectorAll(
    "main section:not(.hero) .wrap > *",
  );
  var groups = new Map();
  items.forEach(function (el) {
    var p = el.parentNode;
    var n = groups.get(p) || 0;
    groups.set(p, n + 1);
    el.setAttribute("data-r", "");
    el.style.setProperty("--i", Math.min(n, 5));
  });
  var io = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
  );
  items.forEach(function (el) {
    io.observe(el);
  });
})();
