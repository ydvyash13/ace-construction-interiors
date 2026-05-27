/* ace-interiors/js/form.js */

document.addEventListener("DOMContentLoaded", function () {
    const contactForm = document.getElementById("contact-form");
    const whatsappNum = "919716366133";

    if (contactForm) {
        contactForm.addEventListener("submit", function (e) {
            e.preventDefault(); // halt reload

            // Read Input Nodes
            const nameInput = document.getElementById("frm-name");
            const emailInput = document.getElementById("frm-email");
            const phoneInput = document.getElementById("frm-phone");
            const typeSelect = document.getElementById("frm-type");
            const messageInput = document.getElementById("frm-message");

            // Read Error Slots
            const errName = document.getElementById("err-name");
            const errEmail = document.getElementById("err-email");
            const errPhone = document.getElementById("err-phone");

            // Reset Errors prior to validation
            errName.textContent = "";
            errEmail.textContent = "";
            errPhone.textContent = "";

            let isValid = true;

            // 1. Validate Full Name
            if (!nameInput.value.trim()) {
                errName.textContent = "Full name is required";
                isValid = false;
            }

            // 2. Validate Email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailInput.value.trim()) {
                errEmail.textContent = "Email address is required";
                isValid = false;
            } else if (!emailRegex.test(emailInput.value.trim())) {
                errEmail.textContent = "Please enter a valid email address";
                isValid = false;
            }

            // 3. Validate 10-Digit Phone
            const rawPhone = phoneInput.value.replace(/\D/g, ""); // strip characters
            if (!phoneInput.value.trim()) {
                errPhone.textContent = "Mobile phone number is required";
                isValid = false;
            } else if (rawPhone.length < 10) {
                errPhone.textContent = "Enter a valid 10-digit mobile number";
                isValid = false;
            }

            // Halt if validation failed
            if (!isValid) return;

            // Successful Submission handling - redirect to WhatsApp with prefilled template
            const clientName = nameInput.value.trim();
            const clientEmail = emailInput.value.trim();
            const clientPhone = rawPhone;
            const targetChoice = typeSelect.value;
            const customMessage = messageInput.value.trim() || "Requesting full consulting meeting and callback.";

            const draftMessage = `Hello ACE Construction & Interiors!\nI would like to book a free quote and consultation:\n\n*Name*: ${clientName}\n*Phone*: ${clientPhone}\n*Email*: ${clientEmail}\n*Type*: ${targetChoice}\n*Requirements*: ${customMessage}\n\nPlease contact me at the earliest convenience.`;
            
            const encodedMessage = encodeURIComponent(draftMessage);
            const waUrl = `https://wa.me/${whatsappNum}?text=${encodedMessage}`;

            // Reset form
            contactForm.reset();

            // Notify user visually briefly then route
            const originalButton = contactForm.querySelector("button[type='submit']");
            const originalButtonText = originalButton.textContent;
            
            originalButton.textContent = "✅ Validated! Opening WhatsApp...";
            originalButton.style.backgroundColor = "#22c55e";
            originalButton.style.color = "#ffffff";
            originalButton.disabled = true;

            setTimeout(function () {
                originalButton.textContent = originalButtonText;
                originalButton.style.backgroundColor = "";
                originalButton.style.color = "";
                originalButton.disabled = false;
                
                // Redirect user to Whatsapp link
                window.open(waUrl, "_blank");
            }, 1000);
        });
    }
});
