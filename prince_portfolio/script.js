// Personalize the links in this file before publishing.
const PROFILE = {
  email: "your.email@example.com",
  github: "https://github.com/",
  linkedin: "https://www.linkedin.com/"
};

document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("githubLink").href = PROFILE.github;
document.getElementById("linkedinLink").href = PROFILE.linkedin;

const contactForm = document.getElementById("contactForm");
contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value;
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    showToast("Please complete all required fields.");
    return;
  }

  if (PROFILE.email === "your.email@example.com") {
    showToast("First add your real email in script.js.");
    return;
  }

  const mailSubject = encodeURIComponent(`${subject} — Portfolio enquiry from ${name}`);
  const mailBody = encodeURIComponent(
    `Hi Prince,\n\n${message}\n\nFrom: ${name}\nReply email: ${email}`
  );

  window.location.href = `mailto:${PROFILE.email}?subject=${mailSubject}&body=${mailBody}`;
});

function showToast(message) {
  const toast = document.getElementById("toastMessage");
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 3200);
}
