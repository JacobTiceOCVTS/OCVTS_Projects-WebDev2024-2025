// Front-End Validation - scripts.js

function validateForm() {
    let user = document.getElementById("username").value;
    let email = document.getElementById("email").value;
    let num = document.getElementById("phone").value;
    let pass = document.getElementById("password").value;
    let conf = document.getElementById("confirm-password").value;

    if (!user || !email || !num || !pass || !conf) {
        document.getElementById("error").innerHTML = "All fields are required";
        return;
    }

    if ((user.length < 3)) {
        document.getElementById("error").innerHTML = "Invalid User";
        return;
    }
    if (!(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) {
        document.getElementById("error").innerHTML = "Invalid Email";
        return;
    }

    const areaCode = num.slice(0, 3);
    if (!/\d{3}-\d{3}-\d{4}/.test(num)) {
        document.getElementById("error").innerHTML = "Invalid Phone Number";
        return;
    }

    if (!/(201|551|609|732|848|856|862|908|973)/.test(areaCode)) {
        document.getElementById("error").innerHTML = "Invalid Area Code";
        return;
    }

    if (!/(?=.{8,})(?=.*\d)(?=.*[A-Z])(?=.*[a-z])(?=.*[`!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~]).*/.test(pass)) {
        document.getElementById("error").innerHTML = "Invalid Password";
        return;
    }

    if (pass != conf) {
        document.getElementById("error").innerHTML = "Password and Confirm Password do not match";
        return;
    }

    document.getElementById("error").innerHTML = "Success";
    document.getElementById("form").submit();
}

document.getElementById("submit").addEventListener("click", validateForm);