// ══════════════════════════════
// TEMPORARY USER STORAGE
// ══════════════════════════════
var users = [];

// ══════════════════════════════
// REGISTER PAGE
// ══════════════════════════════
var registerForm = document.getElementById('register-form');

if (registerForm) {

  // ── Real-time validation as user leaves each field ──

  // Name field
  var nameInput = document.getElementById('name');
  if (nameInput) {
    nameInput.addEventListener('blur', function() {
      validateName();
    });
    nameInput.addEventListener('input', function() {
      // Show character count while typing
      var count = nameInput.value.trim().length;
      var errorEl = document.getElementById('name-error');
      if (count > 0 && count < 3) {
        showError('name-error', 'name', 'Name must be at least 3 characters (' + count + '/3)');
      } else if (count >= 3) {
        clearError('name-error', 'name');
        showSuccess('name');
      }
    });
  }

  // Email field
  var emailInput = document.getElementById('email');
  if (emailInput) {
    emailInput.addEventListener('blur', function() {
      validateEmail();
    });
  }

  // Password field
  var passwordInput = document.getElementById('password');
  if (passwordInput) {
    passwordInput.addEventListener('input', function() {
      checkPasswordStrength(passwordInput.value);
    });
    passwordInput.addEventListener('blur', function() {
      validatePassword();
    });
  }

  // Branch select
  var branchInput = document.getElementById('branch');
  if (branchInput) {
    branchInput.addEventListener('change', function() {
      if (branchInput.value !== '') {
        clearError('branch-error', 'branch');
        showSuccess('branch');
      }
    });
  }

  // Year select
  var yearInput = document.getElementById('year');
  if (yearInput) {
    yearInput.addEventListener('change', function() {
      if (yearInput.value !== '') {
        clearError('year-error', 'year');
        showSuccess('year');
      }
    });
  }

  // Gender radios
  var genderRadios = document.querySelectorAll('input[name="gender"]');
  for (var i = 0; i < genderRadios.length; i++) {
    genderRadios[i].addEventListener('change', function() {
      clearError('gender-error', null);
    });
  }

  // ── Form submit ──
  registerForm.addEventListener('submit', function(event) {
    event.preventDefault();

    // Run all validations on submit too
    var v1 = validateName();
    var v2 = validateEmail();
    var v3 = validatePassword();
    var v4 = validateBranch();
    var v5 = validateYear();
    var v6 = validateGender();

    // If anything failed, stop
    if (!v1 || !v2 || !v3 || !v4 || !v5 || !v6) {
      return;
    }

    // All good — build user object
    var newUser = {
      name:     document.getElementById('name').value.trim(),
      email:    document.getElementById('email').value.trim(),
      password: document.getElementById('password').value.trim(),
      branch:   document.getElementById('branch').value,
      year:     document.getElementById('year').value,
      gender:   document.querySelector('input[name="gender"]:checked').value
    };

    users.push(newUser);
    console.log('Registered users:', users);

    // Show success
    document.getElementById('register-form').style.display = 'none';
    document.getElementById('success-card').style.display  = 'block';
    document.getElementById('success-message').textContent =
      'Welcome, ' + newUser.name + '! Your account has been created.';
  });

}

// ══════════════════════════════
// LOGIN PAGE
// ══════════════════════════════
var loginForm = document.getElementById('login-form');

if (loginForm) {

  var loginEmailInput = document.getElementById('login-email');
  if (loginEmailInput) {
    loginEmailInput.addEventListener('blur', function() {
      var val = loginEmailInput.value.trim();
      if (val === '') {
        showError('login-email-error', 'login-email', 'Email is required');
      } else if (!isValidEmail(val)) {
        showError('login-email-error', 'login-email', 'Enter a valid email address');
      } else {
        clearError('login-email-error', 'login-email');
        showSuccess('login-email');
      }
    });
  }

  var loginPasswordInput = document.getElementById('login-password');
  if (loginPasswordInput) {
    loginPasswordInput.addEventListener('blur', function() {
      if (loginPasswordInput.value.trim() === '') {
        showError('login-password-error', 'login-password', 'Password is required');
      } else {
        clearError('login-password-error', 'login-password');
        showSuccess('login-password');
      }
    });
  }

  loginForm.addEventListener('submit', function(event) {
    event.preventDefault();

    var email    = document.getElementById('login-email').value.trim();
    var password = document.getElementById('login-password').value.trim();
    var hasError = false;

    clearAllErrors();

    if (email === '') {
      showError('login-email-error', 'login-email', 'Email is required');
      hasError = true;
    } else if (!isValidEmail(email)) {
      showError('login-email-error', 'login-email', 'Enter a valid email address');
      hasError = true;
    }

    if (password === '') {
      showError('login-password-error', 'login-password', 'Password is required');
      hasError = true;
    }

    if (hasError) return;

    alert('Login works! Backend connects on Day 15.');
  });

}

// ══════════════════════════════
// VALIDATION FUNCTIONS
// Each returns true (pass) or false (fail)
// ══════════════════════════════

function validateName() {
  var val = document.getElementById('name').value.trim();
  if (val === '') {
    showError('name-error', 'name', 'Full name is required');
    return false;
  } else if (val.length < 3) {
    showError('name-error', 'name', 'Name must be at least 3 characters');
    return false;
  } else {
    clearError('name-error', 'name');
    showSuccess('name');
    return true;
  }
}

function validateEmail() {
  var val = document.getElementById('email').value.trim();
  if (val === '') {
    showError('email-error', 'email', 'Email is required');
    return false;
  } else if (!isValidEmail(val)) {
    showError('email-error', 'email', 'Enter a valid email (e.g. rahul@gmail.com)');
    return false;
  } else {
    clearError('email-error', 'email');
    showSuccess('email');
    return true;
  }
}

function validatePassword() {
  var val = document.getElementById('password').value.trim();
  if (val === '') {
    showError('password-error', 'password', 'Password is required');
    return false;
  } else if (val.length < 6) {
    showError('password-error', 'password', 'Password must be at least 6 characters');
    return false;
  } else {
    clearError('password-error', 'password');
    showSuccess('password');
    return true;
  }
}

function validateBranch() {
  var val = document.getElementById('branch').value;
  if (val === '') {
    showError('branch-error', 'branch', 'Please select your branch');
    return false;
  } else {
    clearError('branch-error', 'branch');
    showSuccess('branch');
    return true;
  }
}

function validateYear() {
  var val = document.getElementById('year').value;
  if (val === '') {
    showError('year-error', 'year', 'Please select your year');
    return false;
  } else {
    clearError('year-error', 'year');
    showSuccess('year');
    return true;
  }
}

function validateGender() {
  var checked = document.querySelector('input[name="gender"]:checked');
  if (!checked) {
    showError('gender-error', null, 'Please select your gender');
    return false;
  } else {
    clearError('gender-error', null);
    return true;
  }
}

// ══════════════════════════════
// PASSWORD STRENGTH INDICATOR
// ══════════════════════════════
function checkPasswordStrength(password) {
  var strengthEl = document.getElementById('password-strength');
  if (!strengthEl) return;

  if (password.length === 0) {
    strengthEl.textContent = '';
    strengthEl.className = 'strength-msg';
    return;
  }

  if (password.length < 6) {
    strengthEl.textContent = '🔴 Too short';
    strengthEl.className = 'strength-msg strength-weak';
  } else if (password.length < 10) {
    strengthEl.textContent = '🟡 Medium';
    strengthEl.className = 'strength-msg strength-medium';
  } else {
    strengthEl.textContent = '🟢 Strong';
    strengthEl.className = 'strength-msg strength-strong';
  }
}

// ══════════════════════════════
// HELPER FUNCTIONS
// ══════════════════════════════

// Proper email check using regex
function isValidEmail(email) {
  var regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

// Show red error under a field
function showError(errorId, inputId, message) {
  var errorEl = document.getElementById(errorId);
  if (errorEl) {
    errorEl.textContent = message;
  }
  if (inputId) {
    var inputEl = document.getElementById(inputId);
    if (inputEl) {
      inputEl.classList.add('input-error');
      inputEl.classList.remove('input-success');
    }
  }
}

// Clear error and remove red border
function clearError(errorId, inputId) {
  var errorEl = document.getElementById(errorId);
  if (errorEl) {
    errorEl.textContent = '';
  }
  if (inputId) {
    var inputEl = document.getElementById(inputId);
    if (inputEl) {
      inputEl.classList.remove('input-error');
    }
  }
}

// Add green border when field is valid
function showSuccess(inputId) {
  var inputEl = document.getElementById(inputId);
  if (inputEl) {
    inputEl.classList.add('input-success');
    inputEl.classList.remove('input-error');
  }
}

// Clear all errors on the page
function clearAllErrors() {
  var errorEls = document.querySelectorAll('.error-msg');
  for (var i = 0; i < errorEls.length; i++) {
    errorEls[i].textContent = '';
  }
  var inputEls = document.querySelectorAll('.input-error');
  for (var i = 0; i < inputEls.length; i++) {
    inputEls[i].classList.remove('input-error');
  }
}