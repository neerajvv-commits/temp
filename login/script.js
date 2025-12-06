// Toggle password visibility
const togglePassword = document.getElementById('togglePassword');
const passwordInput = document.getElementById('password');

if (togglePassword && passwordInput) {
    togglePassword.addEventListener('click', function() {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        
        // Update icon (you can enhance this with different icons)
        this.classList.toggle('active');
    });
}

// Form validation and submission
const loginForm = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const passwordInputField = document.getElementById('password');

if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Remove previous error states
        clearErrors();
        
        // Validate inputs
        let isValid = true;
        
        // Email validation
        const email = emailInput.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (!email) {
            showError(emailInput, 'Email is required');
            isValid = false;
        } else if (!emailRegex.test(email)) {
            showError(emailInput, 'Please enter a valid email address');
            isValid = false;
        } else {
            showSuccess(emailInput);
        }
        
        // Password validation
        const password = passwordInputField.value;
        
        if (!password) {
            showError(passwordInputField, 'Password is required');
            isValid = false;
        } else if (password.length < 6) {
            showError(passwordInputField, 'Password must be at least 6 characters');
            isValid = false;
        } else {
            showSuccess(passwordInputField);
        }
        
        if (isValid) {
            // Show loading state
            const submitButton = loginForm.querySelector('.login-button');
            submitButton.classList.add('loading');
            submitButton.disabled = true;
            
            // Simulate API call
            setTimeout(() => {
                // Here you would typically make an API call
                console.log('Login attempt:', {
                    email: email,
                    password: password.length + ' characters'
                });
                
                // Remove loading state
                submitButton.classList.remove('loading');
                submitButton.disabled = false;
                
                // Store login state
                sessionStorage.setItem('loggedIn', 'true');
                sessionStorage.setItem('userEmail', email);
                
                // Redirect to dashboard
                window.location.href = 'dashboard.html';
            }, 1500);
        }
    });
}

// Show error state
function showError(input, message) {
    const inputWrapper = input.closest('.input-wrapper');
    if (inputWrapper) {
        inputWrapper.classList.add('error');
        
        // Remove existing error message
        const existingError = inputWrapper.parentElement.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }
        
        // Add error message
        const errorMessage = document.createElement('span');
        errorMessage.className = 'error-message';
        errorMessage.textContent = message;
        errorMessage.style.cssText = 'color: var(--error-color); font-size: 12px; margin-top: 4px; margin-left: 4px;';
        inputWrapper.parentElement.appendChild(errorMessage);
    }
}

// Show success state
function showSuccess(input) {
    const inputWrapper = input.closest('.input-wrapper');
    if (inputWrapper) {
        inputWrapper.classList.remove('error');
        inputWrapper.classList.add('success');
        
        // Remove error message if exists
        const errorMessage = inputWrapper.parentElement.querySelector('.error-message');
        if (errorMessage) {
            errorMessage.remove();
        }
    }
}

// Clear all errors
function clearErrors() {
    const errorWrappers = document.querySelectorAll('.input-wrapper.error');
    errorWrappers.forEach(wrapper => {
        wrapper.classList.remove('error');
    });
    
    const errorMessages = document.querySelectorAll('.error-message');
    errorMessages.forEach(msg => msg.remove());
}

// Real-time validation (optional - can be enabled for better UX)
emailInput?.addEventListener('blur', function() {
    const email = this.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (email && !emailRegex.test(email)) {
        showError(this, 'Please enter a valid email address');
    } else if (email) {
        showSuccess(this);
    } else {
        clearErrors();
    }
});

passwordInputField?.addEventListener('blur', function() {
    const password = this.value;
    
    if (password && password.length < 6) {
        showError(this, 'Password must be at least 6 characters');
    } else if (password) {
        showSuccess(this);
    } else {
        clearErrors();
    }
});

// Social login buttons (demo functionality)
document.querySelectorAll('.social-button').forEach(button => {
    button.addEventListener('click', function() {
        const provider = this.classList.contains('google') ? 'Google' : 'GitHub';
        console.log(`${provider} login clicked`);
        // Here you would implement OAuth flow
        alert(`${provider} login (This is a demo)`);
    });
});

// Add smooth focus transitions
document.querySelectorAll('input').forEach(input => {
    input.addEventListener('focus', function() {
        this.closest('.input-wrapper')?.classList.add('focused');
    });
    
    input.addEventListener('blur', function() {
        this.closest('.input-wrapper')?.classList.remove('focused');
    });
});

