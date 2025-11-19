   
  (function(){
    // Elements
    const loginForm = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const passInput = document.getElementById('password');
    const toggle = document.getElementById('showHide');
    const submitBtn = document.getElementById('submitBtn');
    const btnText = document.getElementById('btnText');
    const btnSpinner = document.getElementById('btnSpinner');
    const alertPlaceholder = document.getElementById('alertPlaceholder');

    // Redirect target (change as needed)
    const redirectUrl = "dashboard.html";

    // show / hide password
    toggle.addEventListener('click', () => {
      const isPwd = passInput.type === 'password';
      passInput.type = isPwd ? 'text' : 'password';
      toggle.textContent = isPwd ? 'Hide' : 'Show';
      toggle.setAttribute('aria-pressed', isPwd ? 'true' : 'false');
    });

    // show alert helper (type: 'success'|'danger'|'warning' etc.)
    function showAlert(message, type = 'success') {
      const id = 'alert-' + Date.now();
      const alert = document.createElement('div');
      alert.className = `alert alert-${type} alert-dismissible fade show`;
      alert.setAttribute('role', 'alert');
      alert.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
      `;
      // clear previous alerts then append
      alertPlaceholder.innerHTML = '';
      alertPlaceholder.appendChild(alert);
      return alert;
    }

    // basic client-side validation for visual feedback
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!loginForm.checkValidity()) {
        loginForm.classList.add('was-validated');
        return;
      }

      // Prepare UI for "request"
      submitBtn.disabled = true;
      btnText.classList.add('d-none');
      btnSpinner.classList.remove('d-none');

      const formData = {
        email: emailInput.value.trim(),
        password: passInput.value
      };

      // Simulate AJAX - replace with real fetch() in production
      setTimeout(() => {
        // restore button
        submitBtn.disabled = false;
        btnText.classList.remove('d-none');
        btnSpinner.classList.add('d-none');

        // show success alert
        const alertEl = showAlert('Login successful. Close this message to continue.', 'success');

        // Listen for the alert CLOSED event (fires AFTER the alert finishes closing)
        // Use event delegation on the alert element itself
        alertEl.addEventListener('closed.bs.alert', () => {
          // redirect only after user closes the alert
          window.location.href = redirectUrl;
        });

        // Optionally reset form (comment out if you don't want to clear)
        loginForm.reset();
        loginForm.classList.remove('was-validated');

        // For debugging:
        console.log('Form submitted (simulated):', formData);
      }, 1200); // simulated delay
    });
  })();
  