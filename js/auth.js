// Check if user is already logged in
if (isAuthenticated()) {
    window.location.href = 'dashboard.html';
}

// Show error message
const showError = (message) => {
    const errorDiv = document.getElementById('errorMessage');
    errorDiv.textContent = message;
    errorDiv.style.display = 'block';
};

// Hide error message
const hideError = () => {
    const errorDiv = document.getElementById('errorMessage');
    errorDiv.style.display = 'none';
};

// Set button loading state
const setButtonLoading = (button, isLoading) => {
    if (isLoading) {
        button.disabled = true;
        button.dataset.originalText = button.textContent;
        button.textContent = 'Loading...';
    } else {
        button.disabled = false;
        button.textContent = button.dataset.originalText;
    }
};

// Handle Login Form
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        hideError();

        const loginBtn = document.getElementById('loginBtn');
        const formData = {
            email: document.getElementById('email').value,
            password: document.getElementById('password').value
        };

        try {
            setButtonLoading(loginBtn, true);
            await authAPI.login(formData);
            window.location.href = 'dashboard.html';
        } catch (error) {
            showError(error.message);
            setButtonLoading(loginBtn, false);
        }
    });
}

// Handle Register Form
const registerForm = document.getElementById('registerForm');
if (registerForm) {
    registerForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        hideError();

        const registerBtn = document.getElementById('registerBtn');
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            password: document.getElementById('password').value
        };

        try {
            setButtonLoading(registerBtn, true);
            await authAPI.register(formData);
            window.location.href = 'dashboard.html';
        } catch (error) {
            showError(error.message);
            setButtonLoading(registerBtn, false);
        }
    });
}
