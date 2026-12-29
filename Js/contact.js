const form = document.getElementById("contactForm");
const msg = document.getElementById("confirmationMsg");
form.addEventListener("submit", async(e) => {
    e.preventDefault();
    try {
        const res = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: new FormData(form)
        });
        const data = await res.json();
        if (!data.success) throw new Error(data.message);
        msg.classList.remove("d-none");
        form.reset();
    } catch (err) {
        alert("le message n'a pas été envoyé");
        console.error(err);
    }
});