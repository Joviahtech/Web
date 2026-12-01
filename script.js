function showMessage() {
    document.getElementById("message").innerHTML = "Thank you for joining Bright Future! We will contact you soon.";
}

function sendForm() {
    let name = document.getElementById("name").value;
    document.getElementById("formMessage").innerHTML = "Thank you " + name + "! Your message has been received.";
    return false; // stops page from reloading
}
