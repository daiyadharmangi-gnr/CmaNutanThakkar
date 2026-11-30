// Update this before publishing so the contact form opens an email to the right address.
const CONTACT_EMAIL = "cmanutanthakkar@gmail.com";

document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = new Date().getFullYear();
});

const enquiryForm = document.querySelector("#enquiry-form");
if (enquiryForm) {
  enquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const note = document.querySelector("#form-note");
    if (!CONTACT_EMAIL || CONTACT_EMAIL === "YOUR_EMAIL_ADDRESS") {
      note.textContent = "The contact email has not been configured yet. Update CONTACT_EMAIL in script.js before publishing.";
      return;
    }

    const data = new FormData(enquiryForm);
    const subject = encodeURIComponent(`Website enquiry from ${data.get("name")}`);
    const body = encodeURIComponent(
      `Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  });
}
