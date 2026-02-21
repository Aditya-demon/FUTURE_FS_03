function scrollToPlans() {
    document.getElementById("plans").scrollIntoView({ behavior: "smooth" });
}

function validateForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;

    if (name === "" || email === "" || phone === "") {
        alert("Please fill all fields!");
        return false;
    }

    alert("Form submitted successfully!");
    return true;
}