emailjs.init({
    publicKey: "goYNBCLaPRDb_-c7B",
});
const form = document.getElementById("contact-form");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    emailjs.sendForm(
        "service_ihmoure",
        "template_xoffupl",
        "#contact-form"
    )
    .then(function () {
        alert("Message sent successfully!");
        form.reset();
    })
    .catch(function (error) {
        alert("Failed to send message.");
        console.log(error);
    });
});