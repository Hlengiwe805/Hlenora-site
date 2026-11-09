document.addEventListener('DOMContentLoaded', () => {
  const contactForm = document.getElementById('contactForm');
  const contractForm = document.getElementById('contractForm');

  if (contactForm) {
    contactForm.addEventListener('submit', async (event) => {
      event.preventDefault();

      const formData = new FormData(contactForm);
      const payload = Object.fromEntries(formData.entries());

      try {
        const response = await fetch('/api/contact', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(payload)
        });

        const result = await response.json();

        if (response.ok) {
          alert(result.message || 'Your enquiry was sent successfully.');
          contactForm.reset();
        } else {
          alert(result.message || 'Something went wrong.');
        }
      } catch (error) {
        console.error(error);
        alert('Something went wrong while sending your message.');
      }
    });
  }

  if (contractForm) {
    contractForm.addEventListener('submit', async (event) => {
      event.preventDefault();

      const formData = new FormData(contractForm);
      const payload = Object.fromEntries(formData.entries());

      try {
        const response = await fetch('/api/contract', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(payload)
        });

        const result = await response.json();

        if (response.ok) {
          alert(result.message || 'Your contract request was received.');
          contractForm.reset();
        } else {
          alert(result.message || 'Something went wrong.');
        }
      } catch (error) {
        console.error(error);
        alert('Something went wrong while sending your contract request.');
      }
    });
  }
});