/* Meteogram site script (SBH C-4, G-6): the hour scrub of the hero chart and the language menu.
   Nothing is stored or sent, no timer runs and the address is never read. The page works fully
   without this file; it only adds the slider and closes the open language menu.
   String literals stay identifiers, key names or unit symbols (AC-12). */
(function () {
  "use strict";
  var DATA = {"x0":40,"pxh":14.2917,"hours":48,"start":12,"top":22,"bottom":484,"labelY":[58,178,346,446],"rows":[[18.0,11.0,0,5,14,24,1012],[18.6,11.1,0,7,14,25,1012],[19.9,11.6,0,14,16,27,1011],[20.5,12.2,0,21,17,30,1010],[20.1,12.8,0,28,18,33,1009],[19.0,13.4,0,30,20,35,1008],[17.9,13.9,0,44,20,36,1008],[17.5,14.0,0.2,74,24,42,1007],[16.5,13.8,0.9,88,30,54,1005],[15.5,13.5,2.6,92,34,60,1002],[14.0,12.0,4.4,97,38,66,1002],[11.0,9.0,3.2,93,34,59,1000],[9.5,7.5,1.8,84,30,52,1002],[9.1,7.3,0.9,80,28,49,1004],[8.2,6.8,0.4,68,24,42,1005],[7.1,6.2,0.1,43,20,35,1005],[6.2,5.7,0,30,18,32,1007],[5.8,5.5,0,27,18,31,1008],[6.3,5.4,0,20,16,30,1010],[7.4,5.1,0,13,15,27,1012],[8.0,5.0,0,10,14,24,1012],[8.3,5.0,0,12,12,23,1012],[9.0,4.8,0,17,12,22,1013],[10.1,4.6,0,23,13,23,1013],[11.4,4.4,0,28,14,26,1014],[12.5,4.2,0,30,16,29,1015],[13.2,4.0,0.2,39,18,32,1016],[13.5,4.0,0.6,48,19,35,1017],[13.0,4.0,0.3,39,20,36,1017],[11.8,3.8,0,30,19,35,1018],[10.5,3.6,0,24,17,31,1018],[10.0,3.4,0,14,14,26,1018],[9.8,3.2,0,8,12,21,1018],[9.4,3.0,0,8,10,17,1019],[8.7,3.0,0,8,9,16,1019],[7.8,3.0,0,8,9,16,1020],[6.8,2.9,0,7,9,16,1020],[5.7,2.8,0,7,9,15,1020],[4.8,2.8,0,7,8,15,1021],[4.1,2.7,0,6,8,15,1021],[3.7,2.6,0,6,8,14,1021],[3.5,2.6,0,6,8,14,1021],[4.1,2.6,0,5,8,14,1021],[5.4,2.5,0,5,8,15,1021],[6.0,2.4,0,5,10,16,1022],[6.6,2.2,0,4,11,19,1022],[8.0,2.1,0,4,12,22,1022],[9.4,2.0,0,4,14,23,1022],[10.0,2.0,0,4,14,24,1022]]};
  var root = document.documentElement;
  root.classList.add("js");

  /* ----- Language menu: Escape or a click outside closes it ----- */
  function openMenu() {
    var all = document.getElementsByTagName("details");
    for (var i = 0; i < all.length; i++) {
      if (all[i].classList.contains("lang") && all[i].open) {
        return all[i];
      }
    }
    return null;
  }
  document.addEventListener("keydown", function (event) {
    var menu = openMenu();
    if (event.key === "Escape" && menu) {
      menu.open = false;
      var summary = menu.getElementsByTagName("summary")[0];
      if (summary) {
        summary.focus();
      }
    }
  });
  document.addEventListener("click", function (event) {
    var menu = openMenu();
    if (menu && !menu.contains(event.target)) {
      menu.open = false;
    }
  });

  /* ----- Hour scrub of the hero chart ----- */
  var box = document.getElementById("hero-scrub");
  var svg = document.getElementById("hero-mg");
  if (!DATA || !box || !svg) {
    return;
  }
  var layer = svg.getElementsByClassName("scrub")[0];
  if (!layer) {
    return;
  }
  var rule = layer.getElementsByTagName("line")[0];
  var labels = layer.getElementsByClassName("scrub-label");
  var lang = root.lang;
  var decimal = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 1, maximumFractionDigits: 1, useGrouping: false
  });
  var whole = new Intl.NumberFormat(lang, { maximumFractionDigits: 0, useGrouping: false });
  var clock = new Intl.NumberFormat(lang, { minimumIntegerDigits: 2, useGrouping: false });
  var hour = null;
  var tapped = false;
  var lastPointer = null;

  box.setAttribute("role", "slider");
  box.setAttribute("aria-valuemin", 0);
  box.setAttribute("aria-valuemax", String(DATA.hours));
  var jsLabel = box.getAttribute("data-js-label");
  if (jsLabel) {
    box.setAttribute("aria-label", jsLabel);
  }

  function clamp(h) {
    return Math.max(0, Math.min(DATA.hours, h));
  }

  /* The texts of one hour: time, temperature, rain and chance, wind and gusts, pressure. */
  function parts(h) {
    var r = DATA.rows[h];
    return [
      clock.format((DATA.start + h) % 24) + ":00",
      decimal.format(r[0]) + " °C",
      decimal.format(r[2]) + " mm",
      whole.format(r[3]) + " %",
      whole.format(r[4]) + " / " + whole.format(r[5]) + " km/h",
      whole.format(r[6]) + " hPa"
    ];
  }

  function place(label, text, left, top) {
    var rect = label.getElementsByTagName("rect")[0];
    var node = label.getElementsByTagName("text")[0];
    node.textContent = text;
    var width = node.getComputedTextLength() + 12;
    var x = left(width);
    rect.setAttribute("x", x);
    rect.setAttribute("y", top);
    rect.setAttribute("width", width);
    node.setAttribute("x", x + 6);
    node.setAttribute("y", top + 13);
  }

  function select(h) {
    hour = clamp(h);
    var t = parts(hour);
    var x = DATA.x0 + hour * DATA.pxh;
    layer.removeAttribute("display");
    rule.setAttribute("x1", x);
    rule.setAttribute("x2", x);
    rule.setAttribute("y1", DATA.top);
    rule.setAttribute("y2", DATA.bottom);
    var texts = [t[0], t[1], t[2] + " · " + t[3], t[4], t[5]];
    var tops = [DATA.top - 12].concat(DATA.labelY);
    for (var i = 0; i < labels.length && i < texts.length; i++) {
      place(labels[i], texts[i], i === 0 ? function (w) {
        return Math.max(2, Math.min(758 - w, x - w / 2));
      } : function (w) {
        return x + w + 8 > 726 ? x - w - 6 : x + 6;
      }, tops[i]);
    }
    box.setAttribute("aria-valuenow", String(hour));
    box.setAttribute("aria-valuetext", t.join(", "));
  }

  /* Clearing hides the mark; the slider keeps its last value, as a slider must have one. */
  function clear() {
    hour = null;
    tapped = false;
    layer.setAttribute("display", "none");
  }

  function hourAt(event) {
    var matrix = svg.getScreenCTM();
    if (!matrix) {
      return 0;
    }
    var p = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
    return clamp(Math.round((p.x - DATA.x0) / DATA.pxh));
  }

  svg.addEventListener("pointerdown", function (event) {
    lastPointer = event.pointerType;
  });
  svg.addEventListener("pointermove", function (event) {
    if (event.pointerType === "mouse") {
      select(hourAt(event));
    }
  });
  svg.addEventListener("pointerleave", function (event) {
    if (event.pointerType === "mouse") {
      clear();
    }
  });
  /* A tap selects an hour until the next tap or until the chart loses focus. */
  svg.addEventListener("click", function (event) {
    if (lastPointer === "mouse") {
      return;
    }
    var h = hourAt(event);
    if (tapped && hour === h) {
      clear();
      return;
    }
    select(h);
    tapped = true;
  });
  /* Keyboard only: on a narrow screen the chart scrolls sideways, so bring the selected hour into view.
     A tap never scrolls the chart. */
  function reveal() {
    if (hour === null || box.scrollWidth <= box.clientWidth) {
      return;
    }
    var width = svg.viewBox && svg.viewBox.baseVal && svg.viewBox.baseVal.width ? svg.viewBox.baseVal.width : 760;
    var shape = svg.getBoundingClientRect();
    var frame = box.getBoundingClientRect();
    var px = (DATA.x0 + hour * DATA.pxh) / width * shape.width + shape.left - frame.left + box.scrollLeft;
    if (px < box.scrollLeft + 24 || px > box.scrollLeft + box.clientWidth - 24) {
      box.scrollLeft = px - box.clientWidth / 2;
    }
  }
  function focusVisible() {
    try {
      return box.matches(":focus-visible");
    } catch (error) {
      return false;
    }
  }
  /* A keyboard focus shows the first hour at once, so a sighted keyboard user sees it is a slider. */
  box.addEventListener("focus", function () {
    if (hour === null && focusVisible()) {
      select(0);
      reveal();
    }
  });
  box.addEventListener("blur", clear);
  box.addEventListener("keydown", function (event) {
    var key = event.key;
    if (key === "ArrowRight" || key === "ArrowLeft") {
      event.preventDefault();
      if (hour === null) {
        select(0);
      } else {
        select(hour + (key === "ArrowRight" ? 1 : -1));
      }
      reveal();
    } else if (key === "Home") {
      event.preventDefault();
      select(0);
      reveal();
    } else if (key === "End") {
      event.preventDefault();
      select(DATA.hours);
      reveal();
    } else if (key === "Escape") {
      clear();
    }
  });
  box.setAttribute("aria-valuenow", 0);
  box.setAttribute("aria-valuetext", parts(0).join(", "));
})();
