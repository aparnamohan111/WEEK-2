
    const form = document.getElementById('changeForm');
    const newPass = document.getElementById('newPass');
    const confirmPass = document.getElementById('confirmPass');
    const alertPlace = document.getElementById('alertPlace');

    // showAlert now RETURNS the created alert element
    function showAlert(msg, type) {
      // create a container so we can attach events to the element
      alertPlace.innerHTML = `
        <div class="alert alert-${type} alert-dismissible fade show" role="alert">
          ${msg}
          <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        </div>
      `;
      return alertPlace.querySelector('.alert');
    }

    form.addEventListener('submit', function(e) {
      e.preventDefault();

      const p1 = newPass.value.trim();
      const p2 = confirmPass.value.trim();

      // simple validation
      if (!p1 || !p2) {
        showAlert('Please fill both password fields.', 'danger');
        return;
      }

      if (p1 !== p2) {
        showAlert('Passwords do not match', 'danger');
        return;
      }

      // Show success alert and attach closed.bs.alert listener to redirect after user closes it
      const alertEl = showAlert('Password changed successfully! Close this message to go to the login page.', 'success');

      // Ensure alert element exists before attaching listener
      if (alertEl) {
        alertEl.addEventListener('closed.bs.alert', () => {
          // redirect after the alert is fully closed
          window.location.href = 'login.html';
        });
      }

      // reset the form UI (optional)
      form.reset();
    });
  