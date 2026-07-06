/* ============================================================
   Bhairava Kula — shared site script
   Injects header + footer, handles mobile nav, FAQ accordion,
   and demo form handling.
   ============================================================ */

(function () {
  // Resolve relative path prefix: pages/ live one level down.
  var isSub = location.pathname.indexOf("/pages/") !== -1;
  var base = isSub ? "../" : "";

  var nav = [
    ["About", "pages/about.html"],
    ["The Path", "pages/how-it-works.html"],
    ["Compatibility", "pages/compatibility.html"],
    ["Profiles", "pages/profiles.html"],
    ["Garbha Sanskara", "pages/resources.html"],
    ["Acharyas", "pages/guidance.html"],
    ["Sadhana & Satsang", "pages/events.html"],
    ["Membership", "pages/membership.html"],
    ["Safety", "pages/safety.html"],
    ["FAQs", "pages/faqs.html"]
  ];

  var current = location.pathname.split("/").pop() || "index.html";

  function link(href) { return base + href; }

  // ---------- HEADER ----------
  var linksHtml = nav.map(function (n) {
    var file = n[1].split("/").pop();
    var active = file === current ? " active" : "";
    return '<li><a class="' + active.trim() + '" href="' + link(n[1]) + '">' + n[0] + "</a></li>";
  }).join("");

  var header =
    '<header class="site-header"><nav class="nav">' +
      '<a class="brand" href="' + link("index.html") + '">' +
        '<span class="brand-mark">\u2020</span>' +
        '<span class="brand-name">Bhairava Kula</span>' +
      "</a>" +
      '<button class="nav-toggle" aria-label="Menu" id="navToggle">\u2261</button>' +
      '<ul class="nav-links" id="navLinks">' + linksHtml +
        '<li><a class="nav-cta" href="' + link("pages/register.html") + '">Create profile</a></li>' +
      "</ul>" +
    "</nav></header>";

  // ---------- FOOTER ----------
  var footer =
    '<footer class="site-footer"><div class="wrap">' +
      '<div class="footer-grid">' +
        '<div class="footer-brand">' +
          '<div class="brand" style="gap:11px;"><span class="brand-mark">\u2020</span>' +
          '<span class="brand-name">Bhairava Kula</span></div>' +
          "<p>A faith-based spiritual and lifestyle compatibility platform for dharmic marriage within the Bhairava and Shakta traditions.</p>" +
        "</div>" +
        '<div><h4>Explore</h4><ul>' +
          '<li><a href="' + link("pages/how-it-works.html") + '">The Path</a></li>' +
          '<li><a href="' + link("pages/compatibility.html") + '">Compatibility</a></li>' +
          '<li><a href="' + link("pages/profiles.html") + '">Profiles</a></li>' +
          '<li><a href="' + link("pages/resources.html") + '">Garbha Sanskara</a></li>' +
        "</ul></div>" +
        '<div><h4>Community</h4><ul>' +
          '<li><a href="' + link("pages/guidance.html") + '">Acharya Guidance</a></li>' +
          '<li><a href="' + link("pages/events.html") + '">Sadhana & Satsang</a></li>' +
          '<li><a href="' + link("pages/membership.html") + '">Membership</a></li>' +
          '<li><a href="' + link("pages/contact.html") + '">Contact</a></li>' +
        "</ul></div>" +
        '<div><h4>Trust</h4><ul>' +
          '<li><a href="' + link("pages/safety.html") + '">Safety & Verification</a></li>' +
          '<li><a href="' + link("pages/faqs.html") + '">FAQs</a></li>' +
          '<li><a href="' + link("pages/legal.html") + '">Legal & Disclaimers</a></li>' +
          '<li><a href="' + link("pages/about.html") + '">About</a></li>' +
        "</ul></div>" +
      "</div>" +
      '<div class="footer-legal">' +
        "Bhairava Kula is a cultural and spiritual compatibility platform within the Bhairava and Shakta traditions. " +
        "It does not provide medical, fertility, pregnancy, or mental-health services, and makes no guarantee of marriage or spiritual outcome. " +
        "Tantric and initiatory (diksha) sadhana should be undertaken only under a qualified, living guru. " +
        "Please consult qualified professionals for all health-related matters." +
        '<div class="footer-copy">\u00A9 ' + new Date().getFullYear() + " Bhairava Kula. For demonstration purposes. Om Kaal Bhairavaya Namah.</div>' +
      "</div>" +
    "</div></footer>";

  // ---------- INJECT ----------
  document.addEventListener("DOMContentLoaded", function () {
    var h = document.getElementById("site-header");
    var f = document.getElementById("site-footer");
    if (h) h.outerHTML = header;
    if (f) f.outerHTML = footer;

    // mobile nav toggle
    var toggle = document.getElementById("navToggle");
    var links = document.getElementById("navLinks");
    if (toggle && links) {
      toggle.addEventListener("click", function () { links.classList.toggle("open"); });
    }

    // FAQ accordion
    document.querySelectorAll(".faq-q").forEach(function (q) {
      q.addEventListener("click", function () {
        q.parentElement.classList.toggle("open");
      });
    });

    // demo forms — prevent real submission, show confirmation
    document.querySelectorAll("form[data-demo]").forEach(function (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var note = form.querySelector(".form-note");
        if (note) { note.style.display = "block"; }
        form.reset();
      });
    });
  });
})();
