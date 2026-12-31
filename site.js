/* 《AI科技三分鐘》共用腳本：字體大小切換（記住選擇）＋首頁時段篩選 */
(function () {
  "use strict";
  var KEY = "aitech3min-font";

  function applyFont(name) {
    if (name !== "large" && name !== "xlarge") name = "normal";
    document.documentElement.setAttribute("data-font", name);
    var btns = document.querySelectorAll("[data-font-btn]");
    for (var i = 0; i < btns.length; i++) {
      btns[i].setAttribute("aria-pressed",
        btns[i].getAttribute("data-font-btn") === name ? "true" : "false");
    }
    return name;
  }

  var saved = "normal";
  try { saved = localStorage.getItem(KEY) || "normal"; } catch (e) {}
  applyFont(saved);

  document.addEventListener("click", function (ev) {
    var t = ev.target;
    while (t && t !== document && !t.getAttribute) t = t.parentNode;
    if (!t || !t.getAttribute) return;

    var font = t.getAttribute("data-font-btn");
    if (font) {
      applyFont(font);
      try { localStorage.setItem(KEY, font); } catch (e) {}
      return;
    }

    var filter = t.getAttribute("data-filter");
    if (filter) {
      var btns = document.querySelectorAll("[data-filter]");
      for (var i = 0; i < btns.length; i++) {
        btns[i].setAttribute("aria-pressed",
          btns[i].getAttribute("data-filter") === filter ? "true" : "false");
      }
      var cards = document.querySelectorAll("#latest .episode[data-slot]");
      var shown = 0;
      for (var j = 0; j < cards.length; j++) {
        var show = filter === "all" ||
          cards[j].getAttribute("data-slot") === filter;
        cards[j].hidden = !show;
        if (show) shown++;
      }
      var note = document.getElementById("filter-note");
      if (note) {
        note.textContent = filter === "all"
          ? "顯示最新 " + shown + " 集"
          : "顯示 " + filter + " 時段最新 " + shown + " 集";
      }
    }
  });
})();
