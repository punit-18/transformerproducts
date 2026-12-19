document.addEventListener("DOMContentLoaded", () => {
  const year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  document.querySelectorAll("[data-enquiry-form]").forEach(form => {
    form.addEventListener("submit", event => {
      event.preventDefault();
      const phone = form.querySelector('[name="phone"]').value.trim();
      const email = form.querySelector('[name="email"]').value.trim();
      const status = form.querySelector(".form-status");
      if (!phone && !email) {
        status.textContent = "Please enter a phone number or email address.";
        status.classList.add("error");
        return;
      }
      status.textContent = "Your contact details are valid. Enquiry delivery is not connected yet; configure the form endpoint before publishing this form to customers.";
      status.classList.remove("error");
    });
  });
});