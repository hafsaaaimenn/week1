// Task 3: JavaScript Form Validation Engine
function updateThemeUI(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const themeIcon = document.getElementById('themeIcon');
  const themeText = document.getElementById('themeText');
  if (themeIcon) themeIcon.innerHTML = theme === 'light' ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>' : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';
  if (themeText) themeText.textContent = theme === 'light' ? 'Light' : 'Dark';
}

window.addEventListener('message', (e) => {
  if (e.data && e.data.theme) updateThemeUI(e.data.theme);
});

document.addEventListener('DOMContentLoaded', () => {
  const savedTheme = localStorage.getItem('site_theme') || document.documentElement.getAttribute('data-theme') || 'dark';
  updateThemeUI(savedTheme);

  const themeBtn = document.getElementById('themeToggleBtn');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      updateThemeUI(next);
      localStorage.setItem('site_theme', next);
    });
  }
  const form = document.getElementById('registrationForm');
  const fields = {
    fullName: document.getElementById('fullName'),
    email: document.getElementById('email'),
    phone: document.getElementById('phone'),
    password: document.getElementById('password'),
    confirmPassword: document.getElementById('confirmPassword'),
    terms: document.getElementById('terms')
  };

  const strengthBar = document.getElementById('strengthBar');
  const strengthText = document.getElementById('strengthText');
  const successModal = document.getElementById('successModal');
  const modalData = document.getElementById('modalData');

  // Regex Patterns
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const phoneRegex = /^\+?[1-9]\d{9,14}$/;

  // Inline Validation Functions
  function validateFullName() {
    const val = fields.fullName.value.trim();
    if (val.length < 3) {
      setError(fields.fullName, 'Full name must be at least 3 characters');
      return false;
    }
    setSuccess(fields.fullName);
    return true;
  }

  function validateEmail() {
    const val = fields.email.value.trim();
    if (!val) {
      setError(fields.email, 'Email address is required');
      return false;
    }
    if (!emailRegex.test(val)) {
      setError(fields.email, 'Please enter a valid email address');
      return false;
    }
    setSuccess(fields.email);
    return true;
  }

  function validatePhone() {
    const val = fields.phone.value.trim();
    if (!val) {
      setError(fields.phone, 'Phone number is required');
      return false;
    }
    if (!phoneRegex.test(val)) {
      setError(fields.phone, 'Enter a valid phone number (e.g. +1234567890)');
      return false;
    }
    setSuccess(fields.phone);
    return true;
  }

  function validatePassword() {
    const val = fields.password.value;
    const score = checkPasswordStrength(val);

    if (val.length < 8) {
      setError(fields.password, 'Password must be at least 8 characters');
      return false;
    }
    if (score < 2) {
      setError(fields.password, 'Password is too weak. Add numbers or symbols');
      return false;
    }
    setSuccess(fields.password);
    return true;
  }

  function validateConfirmPassword() {
    const pass = fields.password.value;
    const confirm = fields.confirmPassword.value;
    if (!confirm) {
      setError(fields.confirmPassword, 'Please confirm your password');
      return false;
    }
    if (pass !== confirm) {
      setError(fields.confirmPassword, 'Passwords do not match');
      return false;
    }
    setSuccess(fields.confirmPassword);
    return true;
  }

  function validateTerms() {
    if (!fields.terms.checked) {
      setError(fields.terms, 'You must accept the Terms of Service');
      return false;
    }
    setSuccess(fields.terms);
    return true;
  }

  // Password Entropy & Strength Meter Calculation
  function checkPasswordStrength(password) {
    let score = 0;
    if (!password) {
      strengthBar.style.width = '0%';
      strengthText.textContent = '';
      return 0;
    }

    if (password.length >= 8) score++;
    if (password.length >= 12) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    let percent = (score / 5) * 100;
    strengthBar.style.width = `${percent}%`;

    if (score <= 2) {
      strengthBar.style.backgroundColor = '#ef4444';
      strengthText.textContent = 'Weak';
      strengthText.style.color = '#ef4444';
    } else if (score <= 4) {
      strengthBar.style.backgroundColor = '#f59e0b';
      strengthText.textContent = 'Moderate';
      strengthText.style.color = '#f59e0b';
    } else {
      strengthBar.style.backgroundColor = '#10b981';
      strengthText.textContent = 'Strong';
      strengthText.style.color = '#10b981';
    }

    return score;
  }

  // Helper functions for UI feedback
  function setError(input, message) {
    input.classList.remove('valid');
    input.classList.add('invalid');
    const errContainer = document.getElementById(`${input.id}-error`);
    if (errContainer) {
      errContainer.textContent = message;
      errContainer.classList.add('visible');
    }
  }

  function setSuccess(input) {
    input.classList.remove('invalid');
    input.classList.add('valid');
    const errContainer = document.getElementById(`${input.id}-error`);
    if (errContainer) {
      errContainer.textContent = '';
      errContainer.classList.remove('visible');
    }
  }

  // Real-time Event Listeners
  fields.fullName.addEventListener('blur', validateFullName);
  fields.fullName.addEventListener('input', validateFullName);

  fields.email.addEventListener('blur', validateEmail);
  fields.email.addEventListener('input', validateEmail);

  fields.phone.addEventListener('blur', validatePhone);
  fields.phone.addEventListener('input', validatePhone);

  fields.password.addEventListener('input', () => {
    validatePassword();
    if (fields.confirmPassword.value) validateConfirmPassword();
  });

  fields.confirmPassword.addEventListener('input', validateConfirmPassword);
  fields.terms.addEventListener('change', validateTerms);

  // Form Submit Handler
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const isNameValid = validateFullName();
    const isEmailValid = validateEmail();
    const isPhoneValid = validatePhone();
    const isPassValid = validatePassword();
    const isConfirmValid = validateConfirmPassword();
    const isTermsValid = validateTerms();

    if (isNameValid && isEmailValid && isPhoneValid && isPassValid && isConfirmValid && isTermsValid) {
      // Form is 100% valid! Display modal
      modalData.innerHTML = `
        <strong>Name:</strong> ${fields.fullName.value}<br>
        <strong>Email:</strong> ${fields.email.value}<br>
        <strong>Phone:</strong> ${fields.phone.value}<br>
        <strong>Status:</strong> Validated & Registered
      `;
      successModal.classList.add('active');
    }
  });

  // Modal Close Function
  window.closeModal = function() {
    successModal.classList.remove('active');
    form.reset();
    Object.values(fields).forEach(field => {
      field.classList.remove('valid', 'invalid');
    });
    strengthBar.style.width = '0%';
    strengthText.textContent = '';
  };
});
