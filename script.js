(function () {
  var KEY = "vg_lang";
  function pick() {
    try {
      var s = localStorage.getItem(KEY);
      if (s === "ru" || s === "en") return s;
    } catch (e) {}
    var n = (navigator.language || "en").toLowerCase();
    return n.indexOf("ru") === 0 ? "ru" : "en";
  }
  function apply(l) {
    document.body.setAttribute("data-lang", l);
    document.documentElement.setAttribute("lang", l);
    var b = document.querySelectorAll(".lang button");
    for (var i = 0; i < b.length; i++) {
      b[i].className = b[i].getAttribute("data-l") === l ? "on" : "";
    }
    try { localStorage.setItem(KEY, l); } catch (e) {}
  }
  document.addEventListener("DOMContentLoaded", function () {
    apply(pick());
    var b = document.querySelectorAll(".lang button");
    for (var i = 0; i < b.length; i++) {
      b[i].addEventListener("click", function () { apply(this.getAttribute("data-l")); });
    }
  });
})();
