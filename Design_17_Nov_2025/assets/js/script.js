 (function(){
    // show / hide password
      const pass = document.getElementById('password');
      const toggle = document.getElementById('showHide');

      toggle.addEventListener('click', () => {
        const isPwd = pass.type === 'password';
        pass.type = isPwd ? 'text' : 'password';
        toggle.textContent = isPwd ? 'Hide' : 'Show';
        toggle.setAttribute('aria-pressed', isPwd ? 'true' : 'false');
      });
    
      // basic client-side validation demo 
      document.getElementById('loginForm').addEventListener('submit', (e) => {
        if (!e.target.checkValidity()) {
          e.preventDefault();
          e.target.classList.add('was-validated');
        } 
      });
 
    document.addEventListener('DOMContentLoaded', function () {
      // Elements
      const form = document.getElementById('signupForm');
      const firstName = document.getElementById('first_name');
      const email = document.getElementById('email');
      const password = document.getElementById('password');
      const passwordConfirm = document.getElementById('password_confirm');
      const togglePass = document.getElementById('togglePass');
      const toggleConfirm = document.getElementById('toggleConfirm');
      const showHide = document.getElementById('showHide');
      const showHideConfirm = document.getElementById('showHideConfirm');
      const passwordHelp = document.getElementById('passwordHelp');
      const confirmHelp = document.getElementById('confirmHelp');
      const emailHelp = document.getElementById('emailHelp');
      const firstNameHelp = document.getElementById('firstNameHelp');
      const submitBtn = document.getElementById('submitBtn');

      // Toggle password visibility
      togglePass.addEventListener('click', function () {
        if (password.type === 'password') {
          password.type = 'text';
          showHide.textContent = 'Hide';
        } else {
          password.type = 'password';
          showHide.textContent = 'Show';
        }
      });

      toggleConfirm.addEventListener('click', function () {
        if (passwordConfirm.type === 'password') {
          passwordConfirm.type = 'text';
          showHideConfirm.textContent = 'Hide';
        } else {
          passwordConfirm.type = 'password';
          showHideConfirm.textContent = 'Show';
        }
      });

      // Simple helpers
      function show(el) { el.classList.remove('d-none'); }
      function hide(el) { el.classList.add('d-none'); }

      // Basic email format check
      function isValidEmail(v) {
        // conservative regex for basic validation
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
      }

      // Live validation for password length and match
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

      // Optional: first name required check after blur
      firstName.addEventListener('blur', function () {
        if (firstName.value.trim().length === 0) {
          firstNameHelp.textContent = 'First name is required.';
          show(firstNameHelp);
        } else {
          hide(firstNameHelp);
        }
      });

      // Submit handler (AJAX)
      form.addEventListener('submit', function (e) {
        e.preventDefault();

        // client-side final checks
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
          show(confirmHelp);
          return;
        }

        // Prepare payload
        const payload = {
          first_name: firstName.value.trim(),
          last_name: (document.getElementById('last_name') || {}).value || '',
          email: email.value.trim(),
          password: password.value,
          password_confirm: passwordConfirm.value
        };

        // UI: disable button to prevent double submit
        submitBtn.disabled = true;
        submitBtn.textContent = 'Submitting...';

        // Send AJAX request (adjust URL if needed)
        fetch(form.action || '/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
          credentials: 'same-origin' // include cookies if needed
        })
        .then(async res => {
          const contentType = res.headers.get('content-type') || '';
          let data = null;
          if (contentType.includes('application/json')) {
            data = await res.json();
          } else {
            data = { message: await res.text() };
          }

          if (res.ok) {
            // custom behavior: if server sends { success: true, redirect: '/...' } you can handle it
            if (data && data.success) {
              // replace with nicer UI or redirect
              alert(data.message || 'Registration successful!');
              if (data.redirect) window.location = data.redirect;
            } else {
              // server returned 200 but no success flag — show message if available
              alert(data.message || 'Registration completed (no message from server).');
            }
          } else {
            // Non-2xx responses
            const msg = (data && data.message) ? data.message : ('Request failed with status ' + res.status);
            alert(msg);
          }
        })
        .catch(err => {
          console.error('AJAX error:', err);
          alert('An error occurred. Please try again later.');
        })
        .finally(() => {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Sign up';
        });
      });
    });
})();