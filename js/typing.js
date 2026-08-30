(function () {
  "use strict";

  var el = document.getElementById("typed");
  if (!el) return;

  var roles = [
    "CSE Student @ JNTUH UCE Palair",
    "Full-Stack Web Developer",
    "React & Node.js Builder",
    "Python & Data Enthusiast",
  ];

  var roleIndex = 0;
  var charIndex = 0;
  var deleting = false;

  function type() {
    var current = roles[roleIndex];

    charIndex = deleting ? charIndex - 1 : charIndex + 1;
    el.textContent = current.substring(0, charIndex);

    var speed = deleting ? 40 : 80;

    if (!deleting && charIndex === current.length) {
      speed = 1600;
      deleting = true;
    } else if (deleting && charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      speed = 400;
    }

    setTimeout(type, speed);
  }

  setTimeout(type, 600);
})();
