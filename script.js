// Configure a real lead-capture endpoint before publishing.
// Example: set LEAD_ENDPOINT to your secure serverless/API endpoint.
// The browser must never contain private database credentials.
const LEAD_ENDPOINT = "";
const PDF_PATH = "assets/production_delay_prevention_checklist.pdf";

document.getElementById("year").textContent = new Date().getFullYear();
const form = document.getElementById("lead-form");
const message = document.getElementById("form-message");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  if (!LEAD_ENDPOINT) {
    message.textContent = "The form is designed, but lead capture is not connected yet. Please contact the site owner to complete setup before publishing.";
    message.classList.add("form-error");
    return;
  }

  const submit = form.querySelector("button[type=submit]");
  const original = submit.innerHTML;
  submit.disabled = true;
  submit.textContent = "Submitting…";
  message.textContent = "";

  const data = Object.fromEntries(new FormData(form).entries());
  data.consent = document.getElementById("consent").checked;
  data.source = "Production Delay Prevention Checklist";

  try {
    const response = await fetch(LEAD_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    if (!response.ok) throw new Error("Lead submission failed");
    message.textContent = "Thank you! Your details have been received. Your checklist download is ready.";
    message.classList.remove("form-error");
    const link = document.createElement("a");
    link.href = PDF_PATH;
    link.download = "production-delay-prevention-checklist.pdf";
    link.className = "btn btn-gold download-link";
    link.textContent = "Download your free checklist";
    form.appendChild(link);
    form.reset();
  } catch (error) {
    message.textContent = "We couldn't submit your details just now. Please try again in a moment.";
    message.classList.add("form-error");
  } finally {
    submit.disabled = false;
    submit.innerHTML = original;
  }
});