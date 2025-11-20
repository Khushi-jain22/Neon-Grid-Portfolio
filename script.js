document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  const form = document.getElementById('transmission-form');
  if (!form) return;

  const fields = {
    agentName: document.getElementById('agentName'),
    agentEmail: document.getElementById('agentEmail'),
    agentMessage: document.getElementById('agentMessage'),
  };

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const clearErrors = () => {
    Object.values(fields).forEach((field) => {
      field.classList.remove('invalid');
      field.removeAttribute('aria-invalid');
    });
  };

  const markInvalid = (field) => {
    field.classList.add('invalid');
    field.setAttribute('aria-invalid', 'true');
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    clearErrors();

    let isValid = true;

    Object.values(fields).forEach((field) => {
      const value = field.value.trim();
      if (!value) {
        markInvalid(field);
        isValid = false;
      }
    });

    if (isValid && !emailPattern.test(fields.agentEmail.value.trim())) {
      markInvalid(fields.agentEmail);
      isValid = false;
    }

    if (!isValid) {
      return;
    }

    alert('Transmission Successful. Awaiting Response...');
    form.reset();
    const navToggle = document.getElementById('nav-toggle');
    if (navToggle) {
      navToggle.checked = false;
    }
  });

  Object.values(fields).forEach((field) => {
    field.addEventListener('input', () => {
      if (field.value.trim().length) {
        field.classList.remove('invalid');
        field.removeAttribute('aria-invalid');
      }
    });
  });
});

