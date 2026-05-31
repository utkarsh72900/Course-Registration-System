const API_URL = 'http://localhost:5000/api';
const nameRegex = /^[A-Za-z\s]+$/;
const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/;

// Toggle between Login and Signup forms
function toggleForm() {
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    const forgotPasswordForm = document.getElementById('forgot-password-form');
    forgotPasswordForm.classList.add('hidden');
    
    if (loginForm.classList.contains('hidden')) {
        loginForm.classList.remove('hidden');
        signupForm.classList.add('hidden');
    } else {
        loginForm.classList.add('hidden');
        signupForm.classList.remove('hidden');
    }

}

function showForgotPassword() {
    document.getElementById('login-form').classList.add('hidden');
    document.getElementById('signup-form').classList.add('hidden');
    document.getElementById('forgot-password-form').classList.remove('hidden');
}

function showLogin() {
    document.getElementById('login-form').classList.remove('hidden');
    document.getElementById('signup-form').classList.add('hidden');
    document.getElementById('forgot-password-form').classList.add('hidden');
}

// Handle Login
document.getElementById('login-form-element')?.addEventListener('submit', async (e) => {
    e.preventDefault();

    const emailInput = document.getElementById('login-email');
    const passwordInput = document.getElementById('login-password');

    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    if (!validateEmailField(emailInput, 'login-email-error')) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        });

        const data = await readJsonResponse(response);

        if (response.ok) {
            alert("Login Success!");
            localStorage.setItem('token', data.token);
            localStorage.setItem('currentUser', JSON.stringify(data.user));
            window.location.href = 'index.html'; 
        } else {
            alert(data.message || "Invalid Email or Password.");
        }
    } catch (error) {
        console.error("Login Error:", error);
        alert("An error occurred during login.");
    }
});

// Handle Signup
document.getElementById('signup-form-element')?.addEventListener('submit', async (e) => {
    e.preventDefault();

    const nameInput = document.getElementById('signup-name');
    const emailInput = document.getElementById('signup-email');
    const passwordInput = document.getElementById('signup-password');

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    if (!name) {
        alert("Name is required.");
        nameInput.focus();
        return;
    }

    if (!nameRegex.test(name)) {
        alert("please type name in alphabets");
        nameInput.focus();
        return;
    }

    if (!validateEmailField(emailInput, 'signup-email-error')) {
        return;
    }

    // Validate Password (min 8 chars, letter, number, special char)
    if (!passwordRegex.test(password)) {
        alert("Password must be at least 8 characters long and contain a combination of letters, numbers, and a special character.");
        return;
    }

    try {
        const response = await fetch(`${API_URL}/auth/signup`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name, email, password })
        });

        const data = await readJsonResponse(response);

        if (response.ok) {
            alert("Signup Success! Please login.");
            document.getElementById('signup-form-element').reset(); // Clear the form fields
            toggleForm(); // Switch to login form
        } else {
            alert(data.message || "Signup failed.");
        }
    } catch (error) {
        console.error("Signup Error:", error);
        alert("An error occurred during signup.");
    }
});

// Handle Forgot Password
document.getElementById('forgot-password-form-element')?.addEventListener('submit', async (e) => {
    e.preventDefault();

    const emailInput = document.getElementById('forgot-email');
    const newPasswordInput = document.getElementById('forgot-new-password');
    const confirmPasswordInput = document.getElementById('forgot-confirm-password');

    const email = emailInput.value.trim();
    const newPassword = newPasswordInput.value.trim();
    const confirmPassword = confirmPasswordInput.value.trim();

    if (!validateEmailField(emailInput, 'forgot-email-error')) {
        return;
    }

    if (!passwordRegex.test(newPassword)) {
        alert("Password must be at least 8 characters long and contain a combination of letters, numbers, and a special character.");
        return;
    }

    if (newPassword !== confirmPassword) {
        alert("New password and confirm password do not match.");
        confirmPasswordInput.focus();
        return;
    }

    try {
        const response = await fetch(`${API_URL}/auth/forgot-password`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, newPassword })
        });

        const data = await readJsonResponse(response);

        if (response.ok) {
            alert(data.message || "Password reset successfully.");
            document.getElementById('forgot-password-form-element').reset();
            showLogin();
        } else {
            alert(data.message || "Password reset failed.");
        }
    } catch (error) {
        console.error("Forgot Password Error:", error);
        alert("An error occurred while resetting password.");
    }
});

async function readJsonResponse(response) {
    try {
        return await response.json();
    } catch (error) {
        return {};
    }
}

function validateEmailField(input, errorId) {
    const errorEl = document.getElementById(errorId);
    const email = input.value.trim();

    if (!emailRegex.test(email)) {
        input.classList.add('invalid');
        errorEl.textContent = 'Invalid email id. Please enter a valid email address.';
        input.focus();
        return false;
    }

    input.classList.remove('invalid');
    errorEl.textContent = '';
    return true;
}

document.getElementById('login-email')?.addEventListener('input', (e) => {
    if (e.target.classList.contains('invalid')) {
        validateEmailField(e.target, 'login-email-error');
    }
});

document.getElementById('signup-email')?.addEventListener('input', (e) => {
    if (e.target.classList.contains('invalid')) {
        validateEmailField(e.target, 'signup-email-error');
    }
});



document.getElementById('forgot-email')?.addEventListener('input', (e) => {
    if (e.target.classList.contains('invalid')) {
        validateEmailField(e.target, 'forgot-email-error');
    }
});
