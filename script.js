
const menu = document.getElementById("menu");
const nav = document.getElementById("navlinks");

// MOBILE MENU
menu.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menu.setAttribute("aria-expanded", isOpen);
});

// CLOSE MENU
nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menu.setAttribute("aria-expanded", "false");
  });
});

// SCROLL REVEAL
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(element => {
  observer.observe(element);
});

// COPYRIGHT YEAR
document.getElementById("year").textContent =
  new Date().getFullYear();

// EMAILJS INITIALIZATION
emailjs.init({
  publicKey: "NBQDkRGMaSqns70Nw"
});

// CONTACT FORM
const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");
const submitBtn = form.querySelector(".submit-btn");

form.addEventListener("submit", async event => {
  event.preventDefault();

  status.textContent = "Sending your message...";
  submitBtn.disabled = true;
  submitBtn.textContent = "SENDING...";

  try {
    await emailjs.sendForm(
      "service_olaf0ic",
      "template_aq5kyka",
      form
    );

    status.textContent = "Message sent successfully! Thank you.";
    form.reset();

  } catch (error) {
    console.error("EmailJS error:", error);
    status.textContent = "Message failed. Please try again.";

  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "SEND MESSAGE →";
  }
});
