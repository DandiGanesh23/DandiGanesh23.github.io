(function () {
  "use strict";

  var progressBar = document.getElementById("scrollProgress");
  var backToTop = document.getElementById("backToTop");

  window.addEventListener(
    "scroll",
    function () {
      var doc = document.documentElement;
      var scrollable = doc.scrollHeight - window.innerHeight;
      var scrolled = window.scrollY;

      if (progressBar) {
        progressBar.style.width = (scrollable > 0 ? (scrolled / scrollable) * 100 : 0) + "%";
      }

      if (backToTop) {
        backToTop.classList.toggle("show", scrolled > 500);
      }
    },
    { passive: true }
  );

  if (backToTop) {
    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
