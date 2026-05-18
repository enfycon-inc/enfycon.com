import Swal from "sweetalert2";

export const triggerLeadModal = async (onSuccess) => {
    // 1. Check Browser Memory (The "Soft Gate" logic)
    if (localStorage.getItem("enfycon_tools_unlocked") === "true") {
        onSuccess();
        return;
    }

    const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

    // 2. Fire the SweetAlert2 Modal
    const { value: formValues } = await Swal.fire({
        title: "Unlock Premium AI Analysis",
        html:
            '<div style="text-align: left;">' +
            '<p style="font-size: 14px; color: #666; margin-bottom: 20px; line-height: 1.5;">To ensure high-quality results and prevent bot spam, please verify your details. <b>You only need to do this once</b> to permanently unlock the entire enfycon AI Suite!</p>' +
            '<input id="swal-name" class="swal2-input" placeholder="Full Name" style="width: 100%; margin: 10px 0; box-sizing: border-box;">' +
            '<input id="swal-email" type="email" class="swal2-input" placeholder="Work Email" style="width: 100%; margin: 10px 0; box-sizing: border-box;">' +
            '<input id="swal-phone" type="tel" class="swal2-input" placeholder="Phone Number" style="width: 100%; margin: 10px 0; box-sizing: border-box;">' +
            '<div id="swal-turnstile" style="margin-top: 15px; display: flex; justify-content: center;"></div>' +
            "</div>",
        focusConfirm: false,
        showCancelButton: true,
        confirmButtonText: "Unlock Now",
        cancelButtonText: "Cancel",
        confirmButtonColor: "var(--tj-color-theme-primary)",
        didRender: () => {
            if (window.turnstile && turnstileSiteKey) {
                window.turnstile.render("#swal-turnstile", {
                    sitekey: turnstileSiteKey,
                    theme: "light",
                });
            }
        },
        preConfirm: () => {
            const name = document.getElementById("swal-name").value;
            const email = document.getElementById("swal-email").value;
            const phone = document.getElementById("swal-phone").value;
            const turnstileToken = document.querySelector('[name="cf-turnstile-response"]')?.value;

            if (!name || !email || !phone) {
                Swal.showValidationMessage("Please enter name, email and phone number");
                return false;
            }
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                Swal.showValidationMessage("Please enter a valid work email");
                return false;
            }
            const phoneRegex = /^\+?[\d\s-]{10,15}$/;
            if (!phoneRegex.test(phone.replace(/\s/g, ""))) {
                Swal.showValidationMessage("Please enter a valid phone number (min 10 digits)");
                return false;
            }
            // Temporarily disabling turnstile validation in dev if token is missing
            if (turnstileSiteKey && window.turnstile && !turnstileToken) {
                Swal.showValidationMessage("Please complete the security verification");
                return false;
            }
            return { name, email, phone, turnstileToken };
        },
    });

    if (formValues) {
        try {
            // 3. Log to API
            const nameParts = formValues.name.trim().split(/\s+/);
            const firstName = nameParts[0];
            const lastName = nameParts.length > 1 ? nameParts.slice(1).join(" ") : "AI Lead";

            await fetch("/api/tools/lead-capture", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    firstName: firstName,
                    lastName: lastName,
                    email: formValues.email,
                    mobile: formValues.phone,
                    subject: "AI Tool Soft Gate Lead",
                    turnstileToken: formValues.turnstileToken,
                }),
            });

            // 4. Save to Browser Memory
            localStorage.setItem("enfycon_tools_unlocked", "true");

            Swal.fire({
                icon: "success",
                title: "Unlocked!",
                text: "Your enfycon AI Suite is now permanently unlocked.",
                timer: 1500,
                showConfirmButton: false
            });

            // 5. Execute the Tool!
            onSuccess();
        } catch (error) {
            console.error("Lead submission failed:", error);
            // Fail open: don't block the user if the API fails
            localStorage.setItem("enfycon_tools_unlocked", "true");
            onSuccess();
        }
    }
};
