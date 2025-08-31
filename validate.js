document.getElementById("studentForm").addEventListener("submit", function (event) {
    let errorMsg = "";
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const dob = document.getElementById("dob").value;

    if (name.length < 3) {
        errorMsg = "Name must be at least 3 characters long.";
    } else if (!/^[^ ]+@[^ ]+\.[a-z]{2,3}$/.test(email)) {
        errorMsg = "Enter a valid email address.";
    } else if (password.length < 6) {
        errorMsg = "Password must be at least 6 characters long.";
    } else if (!dob) {
        errorMsg = "Please select your date of birth.";
    }

    if (errorMsg !== "") {
        event.preventDefault();
        document.getElementById("error-message").textContent = errorMsg;
    }
});
