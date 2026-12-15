/* ==========================================================================
   Sharon Sahrin Mim — Portfolio Interactive Enhancements
   Handles responsive mobile navigation, image fallback safety, copy-to-
   clipboard buttons, and the Contact page form submit, reset & alert actions.
   ========================================================================== */

(function () {
  "use strict";

  // 1. Accessible Mobile Navigation Toggle
  const navToggle = document.querySelector(".nav-toggle");
  const siteNav = document.getElementById("primary-navigation");

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", function () {
      const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!isExpanded));
      siteNav.classList.toggle("is-open", !isExpanded);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && siteNav.classList.contains("is-open")) {
        navToggle.setAttribute("aria-expanded", "false");
        siteNav.classList.remove("is-open");
        navToggle.focus();
      }
    });
  }

  // 2. Graceful Image Fallback Handling
  const images = document.querySelectorAll("img[data-fallback]");
  images.forEach(function (img) {
    img.addEventListener("error", function () {
      if (img.dataset.fallbackApplied === "true") {
        return;
      }
      img.dataset.fallbackApplied = "true";
      const note = document.createElement("div");
      note.className = "img-fallback";
      note.textContent = img.getAttribute("alt") || "Image unavailable";
      if (img.parentNode) {
        img.parentNode.replaceChild(note, img);
      }
    });
  });

  // 3. Copy-to-Clipboard Controls (DOI & Email)
  const copyButtons = document.querySelectorAll("[data-copy]");
  copyButtons.forEach(function (btn) {
    const originalText = btn.textContent;
    btn.addEventListener("click", function () {
      const value = btn.getAttribute("data-copy");
      if (!value) {
        return;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(
          function () {
            markCopied(btn, originalText);
          },
          function () {
            fallbackCopy(value, btn, originalText);
          }
        );
      } else {
        fallbackCopy(value, btn, originalText);
      }
    });
  });

  function markCopied(btn, originalText) {
    const label = btn.getAttribute("data-copied-label") || "Copied";
    btn.textContent = label;
    btn.classList.add("is-copied");
    window.setTimeout(function () {
      btn.textContent = originalText;
      btn.classList.remove("is-copied");
    }, 2000);
  }

  function fallbackCopy(text, btn, originalText) {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "absolute";
    area.style.left = "-9999px";
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand("copy");
      markCopied(btn, originalText);
    } finally {
      document.body.removeChild(area);
    }
  }

  // 4. Contact Form Handling (contact.html)
  const contactForm = document.getElementById("contact-form");
  const alertBtn = document.getElementById("alert-button");
  const statusBox = document.getElementById("form-status");

  function collectFormSummary() {
    if (!contactForm) {
      return null;
    }
    const nameInput = document.getElementById("full-name");
    const emailInput = document.getElementById("email-address");
    const deptSelect = document.getElementById("department");
    const messageInput = document.getElementById("message");
    const selectedMethod = contactForm.querySelector('input[name="contact_method"]:checked');
    const selectedInterests = Array.from(
      contactForm.querySelectorAll('input[name="interests"]:checked')
    ).map(function (cb) {
      return cb.value;
    });

    return {
      name: nameInput ? nameInput.value.trim() : "",
      email: emailInput ? emailInput.value.trim() : "",
      department: deptSelect ? deptSelect.value : "",
      method: selectedMethod ? selectedMethod.value : "Email",
      interests: selectedInterests,
      message: messageInput ? messageInput.value.trim() : ""
    };
  }

  function showStatus(title, bodyHtml, isError) {
    if (!statusBox) {
      return;
    }
    statusBox.className = "form-status is-visible" + (isError ? " is-error" : "");
    statusBox.innerHTML = "<h3>" + title + "</h3>" + bodyHtml;
  }

  if (alertBtn && contactForm) {
    alertBtn.addEventListener("click", function () {
      const data = collectFormSummary();
      const visitorName = data && data.name ? data.name : "Visitor";
      const interestText =
        data && data.interests.length > 0 ? data.interests.join(", ") : "None selected yet";
      const deptText = data && data.department ? data.department : "Not selected";

      window.alert(
        "Portfolio Contact Quick Preview\n\n" +
          "Recipient: Sharon Sahrin Mim (sahrinsharon@gmail.com)\n" +
          "Sender: " + visitorName + "\n" +
          "Department / Focus: " + deptText + "\n" +
          "Preferred Contact Method: " + (data ? data.method : "Email") + "\n" +
          "Selected Interests: " + interestText + "\n\n" +
          "Note: This static HTML/CSS site prepares your inquiry locally. Use Email (sahrinsharon@gmail.com) or LinkedIn for direct delivery."
      );
    });
  }

  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        showStatus(
          "Please complete the required fields",
          "<p>Enter your name, a valid email address, and your message before submitting.</p>",
          true
        );
        return;
      }

      const data = collectFormSummary();
      const interestsSummary =
        data.interests.length > 0 ? data.interests.join(", ") : "General";

      const subject = encodeURIComponent(
        "[Portfolio Inquiry] " + data.department + " — from " + data.name
      );
      const body = encodeURIComponent(
        "Name: " + data.name + "\n" +
        "Email: " + data.email + "\n" +
        "Department / Course: " + data.department + "\n" +
        "Preferred Contact Method: " + data.method + "\n" +
        "Interests: " + interestsSummary + "\n\n" +
        "Message:\n" + data.message
      );
      const mailtoHref = "mailto:sahrinsharon@gmail.com?subject=" + subject + "&body=" + body;

      showStatus(
        "Inquiry Summary Prepared",
        "<p>Thank you, <strong>" +
          escapeHtml(data.name) +
          "</strong>. Your inquiry details have been validated locally. Because this static portfolio does not use a server-side backend, please send directly via your email client or reach out at <strong>sahrinsharon@gmail.com</strong>.</p>" +
          '<a class="btn btn-primary btn-sm" href="' +
          mailtoHref +
          '">Open Draft in Email Client</a>',
        false
      );
    });

    contactForm.addEventListener("reset", function () {
      if (statusBox) {
        statusBox.className = "form-status";
        statusBox.innerHTML = "";
      }
    });
  }

  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }
})();
