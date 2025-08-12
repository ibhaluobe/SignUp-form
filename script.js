function togglePassword(id) {
    const input = document.getElementById(id);
    input.type = input.type === "password" ? "text" : "password";
}

function toggleConfirm(id) {
    const input = document.getElementById(id);
    input.type = input.type === "password" ? "text" : "password";
}

document.getElementById('form').addEventListener('submit', function(e) {
    e.preventDefault();

    const fullName = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const checkBox = document.getElementById('checkBox').checked;

    if (!fullName) {
        alert("Please enter your full name.");
        return;
    }

    if (!email) {
        alert("Please enter your email.");
        return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }

    if (!password) {
        alert("Please enter your password.");
        return;
    }

    if (password.length < 6) {
        alert("Password must be at least 6 characters long.");
        return;
    }

    if (!confirmPassword) {
        alert("Please confirm your password.");
        return;
    }

    if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
    }

    if (!checkBox) {
        alert("You must agree to the Terms of Service and Privacy Policy.");
        return;
    }

    alert("Account created successfully!");
    this.reset();
});


// document.getElementById("form").addEventListener("submit",
//         function(e) {
//             e.preventDefault();
//             const fullName = document.getElementById("fullName").value;
//             const email = document.getElementById("email").value;
//             const selectedOption = document.querySelector('input[name="option"]:checked');
//             const checkBox = document.getElementById("checkBox").checked;
//             const password = document.getElementById("password").value;
//             const confirmPassword = document.getElementById("confirmPassword").value;
        
//         if (password !== confirmPassword) {
//             alert("Passwords do not match!");
//             event.preventDefault();
//             return;
//     }

//         if (password.length < 6) {
//             alert("Password must be at least 6 characters long.");
//             event.preventDefault();
//             return;
//     }
//     alert("Account created successfully!");
        
//         document.getElementById("form").reset();
//     })
// function togglePassword(password) {
//     let input = document.getElementById(password);
//     if (input.type === "password") {
//         input.type = "text";
//     } else {
//         input.type = "password";
//     }
// }

// document.getElementById("togglePassword").addEventListener("click", function() {
//     togglePassword("password");
// });

// document.getElementById("toggleConfirm").addEventListener("click", function() {
//     togglePassword("confirmPassword");
// });



// // function togglePassword(id) {
// //     const input = document.getElementById(id);
// //     input.type = input.type === "password" ? "text" : "password";
// // }

// // document.querySelector("form").addEventListener("submit", function(event) {
// //     const password = document.getElementById("password").value;
// //     const confirmPassword = document.getElementById("confirm-password").value;

// //     if (password !== confirmPassword) {
// //         alert("Passwords do not match!");
// //         event.preventDefault();
// //         return;
// //     }

// //     if (password.length < 6) {
// //         alert("Password must be at least 6 characters long.");
// //         event.preventDefault();
// //         return;
// //     }

// //     alert("Account created successfully!");
// // });
