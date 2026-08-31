document
  .getElementById("registrationForm")
  .addEventListener("submit", function (event) {
    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    let gender = document.querySelector('input[name="gender"]:checked');
    let terms = document.getElementById("terms").checked;

    let nameError = document.getElementById("nameError");
    let emailError = document.getElementById("emailError");
    let phoneError = document.getElementById("phoneError");
    let passwordError = document.getElementById("passwordError");
    let confirmPasswordError = document.getElementById("confirmPasswordError");
    let genderError = document.getElementById("genderError");
    let termsError = document.getElementById("termsError");

    nameError.textContent = "";
    emailError.textContent = "";
    phoneError.textContent = "";
    passwordError.textContent = "";
    confirmPasswordError.textContent = "";
    genderError.textContent = "";
    termsError.textContent = "";

    let valid = true;

    if (name === "") {
      nameError.textContent = "Name is required";
      valid = false;
    } else if (!/^[A-Za-z ]+$/.test(name)) {
      nameError.textContent = "Name should contain only letters";
      valid = false;
    }

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {
      emailError.textContent = "Email is required";
      valid = false;
    } else if (!emailPattern.test(email)) {
      emailError.textContent = "Enter a valid email";
      valid = false;
    }

    if (phone === "") {
      phoneError.textContent = "Phone number is required";
      valid = false;
    } else if (!/^[0-9]{10}$/.test(phone)) {
      phoneError.textContent = "Phone must contain exactly 10 digits";
      valid = false;
    }

    if (password === "") {
      passwordError.textContent = "Password is required";
      valid = false;
    } else if (password.length < 6) {
      passwordError.textContent = "Password must be at least 6 characters";
      valid = false;
    }

    if (confirmPassword === "") {
      confirmPasswordError.textContent = "Please confirm your password";
      valid = false;
    } else if (password !== confirmPassword) {
      confirmPasswordError.textContent = "Passwords do not match";
      valid = false;
    }

    if (!gender) {
      genderError.textContent = "Please select your gender";
      valid = false;
    }

    if (!terms) {
      termsError.textContent = "You must accept the terms";
      valid = false;
    }

    if (valid) {
      alert("Registration Successful!");
      document.getElementById("registrationForm").reset();
    }
  });
