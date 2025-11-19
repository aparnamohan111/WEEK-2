
    document.addEventListener('DOMContentLoaded', function () {
      // Get Elements
      const form = document.getElementById('signupForm');
      const firstName = document.getElementById('first_name');
      const lastName = document.getElementById('last_name');
      const email = document.getElementById('email');
      const password = document.getElementById('password');
      const passwordConfirm = document.getElementById('password_confirm');
      const submitBtn = document.getElementById('submitBtn');
      const btnText = document.getElementById('btnText');
      const btnSpinner = document.getElementById('btnSpinner');
      const alertPlaceholder = document.getElementById('alertPlaceholder');
      
      // Help text elements
      const firstNameHelp = document.getElementById('firstNameHelp');
      const emailHelp = document.getElementById('emailHelp');
      const passwordHelp = document.getElementById('passwordHelp');
      const confirmHelp = document.getElementById('confirmHelp');

      // Toggle password visibility
      document.getElementById('togglePass').addEventListener('click', function () {
        const showHide = document.getElementById('showHide');
        if (password.type === 'password') {
          password.type = 'text';
          showHide.textContent = 'Hide';
        } else {
          password.type = 'password';
          showHide.textContent = 'Show';
        }
      });

      document.getElementById('toggleConfirm').addEventListener('click', function () {
        const showHideConfirm = document.getElementById('showHideConfirm');
        if (passwordConfirm.type === 'password') {
          passwordConfirm.type = 'text';
          showHideConfirm.textContent = 'Hide';
        } else {
          passwordConfirm.type = 'password';
          showHideConfirm.textContent = 'Show';
        }
      });

      // Helper functions
      function show(el) { el.classList.remove('d-none'); }
      function hide(el) { el.classList.add('d-none'); }

      function showAlert(message, type, redirectOnClose = false) {
        const alert = `
          <div class="alert alert-${type} alert-dismissible fade show" role="alert">
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert" id="alertCloseBtn"></button>
          </div>
        `;
        alertPlaceholder.innerHTML = alert;
        
        // Redirect on close if specified
        if (redirectOnClose) {
          const closeBtn = document.getElementById('alertCloseBtn');
          closeBtn.addEventListener('click', function() {
            window.location.href = 'login.html';
          });
        }
      }

      function isValidEmail(v) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
      }

      // Live validation for passwords
      function validatePasswords() {
        const pass = password.value;
        const conf = passwordConfirm.value;

        if (pass.length > 0 && pass.length < 6) {
          passwordHelp.textContent = 'Password must be at least 6 characters.';
          show(passwordHelp);
        } else {
          hide(passwordHelp);
        }

        if (conf.length === 0) {
          confirmHelp.textContent = '';
          confirmHelp.classList.remove('text-success', 'text-danger');
          return false;
        }

        if (pass === conf) {
          confirmHelp.textContent = 'Passwords match';
          confirmHelp.classList.remove('text-danger');
          confirmHelp.classList.add('text-success');
          return true;
        } else {
          confirmHelp.textContent = 'Passwords do not match';
          confirmHelp.classList.remove('text-success');
          confirmHelp.classList.add('text-danger');
          return false;
        }
      }

      password.addEventListener('input', validatePasswords);
      passwordConfirm.addEventListener('input', validatePasswords);

      // Live email validation
      email.addEventListener('input', function () {
        const v = email.value.trim();
        if (v.length === 0) {
          hide(emailHelp);
          return;
        }
        if (!isValidEmail(v)) {
          emailHelp.textContent = 'Please enter a valid email address.';
          show(emailHelp);
        } else {
          hide(emailHelp);
        }
      });

      // First name validation on blur
      firstName.addEventListener('blur', function () {
        if (firstName.value.trim().length === 0) {
          firstNameHelp.textContent = 'First name is required.';
          show(firstNameHelp);
        } else {
          hide(firstNameHelp);
        }
      });

      // Form submission
      form.addEventListener('submit', function (e) {
        e.preventDefault(); // CRITICAL: Prevents 405 error

        // Clear previous alerts
        alertPlaceholder.innerHTML = '';

        // Final validation checks
        if (firstName.value.trim() === '') {
          firstName.focus();
          firstNameHelp.textContent = 'First name is required.';
          show(firstNameHelp);
          return;
        }

        if (!isValidEmail(email.value.trim())) {
          email.focus();
          emailHelp.textContent = 'Please enter a valid email address.';
          show(emailHelp);
          return;
        }

        if (password.value.length < 6) {
          password.focus();
          passwordHelp.textContent = 'Password must be at least 6 characters.';
          show(passwordHelp);
          return;
        }

        if (password.value !== passwordConfirm.value) {
          passwordConfirm.focus();
          confirmHelp.textContent = 'Passwords do not match';
          confirmHelp.classList.add('text-danger');
          return;
        }

        // Prepare data
        const formData = {
          first_name: firstName.value.trim(),
          last_name: lastName.value.trim(),
          email: email.value.trim(),
          password: password.value
        };

        // Show loading state
        submitBtn.disabled = true;
        btnText.classList.add('d-none');
        btnSpinner.classList.remove('d-none');

        // Simulate AJAX request (replace with real backend call)
        setTimeout(() => {
          // Reset button state
          submitBtn.disabled = false;
          btnText.classList.remove('d-none');
          btnSpinner.classList.add('d-none');

          // Simulate successful response
          showAlert('Account created successfully! Close this alert to go to login page.', 'success', true);
          console.log('Form data submitted:', formData);

          // Reset form
          form.reset();
          hide(confirmHelp);

        }, 2000); // 2 second delay to simulate network request
        
      });
    });