// Mobile menu: opens and closes the menu on small screens.
document.documentElement.classList.remove("no-js");
// The site still works without this file; the menu just stays open.
document.addEventListener("DOMContentLoaded", function () {
  var button = document.querySelector(".menu-toggle");
  var nav = document.getElementById("site-menu");
  if (button && nav) {
    button.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      button.setAttribute("aria-expanded", open ? "true" : "false");
    });
    // Close the menu with the Escape key
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        button.setAttribute("aria-expanded", "false");
        button.focus();
      }
    });
  }

  // Keep the copyright year current
  var year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();
});
