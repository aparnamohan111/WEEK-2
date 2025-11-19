 
    const form = document.getElementById('forgetForm');
    const emailInput = document.getElementById('email');
    const submitBtn = document.getElementById('submitBtn');
    const btnText = document.getElementById('btnText');
    const btnSpinner = document.getElementById('btnSpinner');
    const alertPlaceholder = document.getElementById('alertPlaceholder');

    // Function to show alerts
    function showAlert(message, type) {
      const alert = `
        <div class="alert alert-${type} alert-dismissible fade show" role="alert">
          ${message}
          <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        </div>
      `;
      alertPlaceholder.innerHTML = alert;
    }

   // Handle form submission
form.addEventListener('submit', function(e) {
  e.preventDefault();

  alertPlaceholder.innerHTML = '';

  const email = emailInput.value;

  submitBtn.disabled = true;
  btnText.classList.add('d-none');
  btnSpinner.classList.remove('d-none');

  const formData = { email: email };

  setTimeout(() => {
    submitBtn.disabled = false;
    btnText.classList.remove('d-none');
    btnSpinner.classList.add('d-none');

    // Show SUCCESS alert
    showAlert('Password reset link has been sent to your email address!', 'success');
    form.reset();

    // Wait for user to CLOSE the alert, then redirect
    const alertBox = document.querySelector('.alert');
    alertBox.addEventListener('closed.bs.alert', () => {
      window.location.href = "change-password.html";
    });

  }, 2000);
});

  