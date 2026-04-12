document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('estimateForm');
  if (!form) return;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const message = document.getElementById('formMessage');

    if (!form.reportValidity()) {
      if (message) message.textContent = 'Please complete required fields.';
      return;
    }

    const formData = new FormData(form);

    try {
      const response = await fetch('/api/lead.php', {
        method: 'POST',
        body: formData,
      });
      const json = await response.json();
      if (!response.ok || !json.success) throw new Error(json.error || 'Submission failed');
      form.reset();
      if (message) message.textContent = 'Thanks! Your request has been received.';
    } catch (error) {
      if (message) message.textContent = `Error: ${error.message}`;
    }
  });
});
