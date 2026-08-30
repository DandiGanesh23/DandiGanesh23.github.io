(function () {
  "use strict";

  var form = document.getElementById("contactForm");
  if (!form) return;

  var statusEl = document.getElementById("formStatus");

  var fields = [
    { id: "name", errorId: "name-error", validate: validateName },
    { id: "email", errorId: "email-error", validate: validateEmail },
    { id: "subject", errorId: "subject-error", validate: validateSubject },
    { id: "message", errorId: "message-error", validate: validateMessage },
  ];

  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function validateName(value) {
    if (!value.trim()) return "Please enter your name.";
    if (value.trim().length < 2) return "Name must be at least 2 characters.";
    return "";
  }

  function validateEmail(value) {
    if (!value.trim()) return "Please enter your email address.";
    if (!EMAIL_RE.test(value.trim())) return "Please enter a valid email address.";
    return "";
  }

  function validateSubject(value) {
    if (!value.trim()) return "Please add a short subject.";
    if (value.trim().length < 3) return "Subject must be at least 3 characters.";
    return "";
  }

  function validateMessage(value) {
    if (!value.trim()) return "Please write a message.";
    if (value.trim().length < 10) return "Message must be at least 10 characters.";
    return "";
  }

  function setError(field, message) {
    var input = document.getElementById(field.id);
    var errorEl = document.getElementById(field.errorId);
    if (input) input.classList.toggle("invalid", !!message);
    if (errorEl) errorEl.textContent = message || "";
  }

  function validateField(field) {
    var input = document.getElementById(field.id);
    var message = field.validate(input.value);
    setError(field, message);
    return !message;
  }

  fields.forEach(function (field) {
    var input = document.getElementById(field.id);
    if (!input) return;

    input.addEventListener("blur", function () {
      validateField(field);
    });

    input.addEventListener("input", function () {
      setError(field, "");
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var allValid = fields.map(validateField).every(Boolean);

    if (!allValid) {
      statusEl.textContent = "Please fix the highlighted fields above.";
      statusEl.className = "form-status error";
      return;
    }

    var submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) submitBtn.disabled = true;
    statusEl.textContent = "Sending...";
    statusEl.className = "form-status";

    setTimeout(function () {
      statusEl.textContent =
        "Thank you, " +
        form.name.value.trim().split(" ")[0] +
        "! Your message has been sent. I'll reply within 24 hours.";
      statusEl.className = "form-status success";
      form.reset();
      fields.forEach(function (field) {
        setError(field, "");
      });
      if (submitBtn) submitBtn.disabled = false;
    }, 1200);
  });
})();
