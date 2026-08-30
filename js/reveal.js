(function () {
  "use strict";

  var elements = document.querySelectorAll(".reveal");
  var counters = Array.prototype.slice.call(document.querySelectorAll(".stat-number"));
  var bars = Array.prototype.slice.call(document.querySelectorAll(".bar-fill"));
  var countersDone = false;
  var barsDone = false;

  if ("IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    elements.forEach(function (el) {
      el.classList.add("visible");
    });
  }

  function animateValue(el) {
    var target = parseInt(el.getAttribute("data-target"), 10) || 0;
    var suffix = el.getAttribute("data-suffix") || "";
    var duration = 1600;
    var start = null;

    function step(timestamp) {
      if (!start) start = timestamp;
      var progress = Math.min((timestamp - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target).toLocaleString() + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  }

  function animateBars() {
    bars.forEach(function (bar) {
      var value = bar.getAttribute("data-progress") || "0";
      bar.style.width = value + "%";
    });
  }

  function runCounters() {
    if (!countersDone && counters.length) {
      countersDone = true;
      counters.forEach(animateValue);
    }
    if (!barsDone && bars.length) {
      barsDone = true;
      animateBars();
    }
  }

  if ("IntersectionObserver" in window && counters.length) {
    var statsObserver = new IntersectionObserver(
      function (entries, observer) {
        if (entries.some(function (e) { return e.isIntersecting; })) {
          runCounters();
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );

    var firstStat = counters[0].closest(".stats") || counters[0];
    statsObserver.observe(firstStat);
  } else if (counters.length) {
    runCounters();
  }

  if ("IntersectionObserver" in window && bars.length) {
    var barObserver = new IntersectionObserver(
      function (entries, observer) {
        if (entries.some(function (e) { return e.isIntersecting; })) {
          animateBars();
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    barObserver.observe(bars[0].closest(".skill-bars") || bars[0]);
  }

  window.Reveal = { runCounters: runCounters };
})();