const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirmPassword").value;
        const role = document.querySelector('input[name="role"]:checked');
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (name === "" || email === "" || password === "" || confirmPassword === "" || !role) {
            alert("Please fill all the fields");
        }

        else if (!emailPattern.test(email)) {
            alert("Please enter a valid email address");
        }

        else if (password.length < 6) {
            alert("Password must contain at least 6 characters");
        }

        else if (password !== confirmPassword) {
            alert("Passwords do not match");
        }

        else {

            const users = JSON.parse(localStorage.getItem("registeredUsers")) || [];

            const existingUser = users.find(function (user) {
                return user.email === email;
            });

            if (existingUser) {
                alert("This email is already registered. Please login.");
            }

            else {

                const user = {
                    name: name,
                    email: email,
                    password: password,
                    role: role.value
                };

                users.push(user);

                localStorage.setItem("registeredUsers", JSON.stringify(users));

                alert("Registration successful!");

                if (role.value === "student") {
                    window.location.href = "student-dashboard.html";
                }

                else if (role.value === "teacher") {
                    window.location.href = "teacher-dashboard.html";
                }

            }

        }

    });

}



const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const role = document.getElementById("role").value;
        const email = document.getElementById("email").value.trim().toLowerCase();
        const password = document.getElementById("password").value;

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (role === "" || email === "" || password === "") {
            alert("Please fill all the fields");
        }

        else if (!emailPattern.test(email)) {
            alert("Please enter a valid email address");
        }

        else if (password.length < 6) {
            alert("Password must contain at least 6 characters");
        }

        else {

            const users = JSON.parse(localStorage.getItem("registeredUsers")) || [];

            const registeredUser = users.find(function (user) {

                return user.email.trim().toLowerCase() === email &&
                       user.password === password &&
                       user.role.trim().toLowerCase() === role.trim().toLowerCase();

            });

            if (registeredUser) {

                alert("Login successful!");

                if (role === "student") {
                    window.location.href = "student-dashboard.html";
                }

                else if (role === "teacher") {
                    window.location.href = "teacher-dashboard.html";
                }

            }

            else {
                alert("Invalid email or password!");
                console.log("Saved users:", users);
                console.log("Entered email:", email);
                console.log("Selected role:", role);
            }

        }

    });

}
