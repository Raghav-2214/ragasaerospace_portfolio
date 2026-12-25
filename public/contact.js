const contactForm = document.querySelector('#contact-form');
const contactStatus = document.querySelector('#contact-status');
const endpoint = contactForm?.getAttribute('action')?.trim() || '';
const configured = /^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+\/?$/.test(endpoint);

if (contactForm && configured) {
  const button = contactForm.querySelector('button[type="submit"]');
  button.disabled = false;
  contactStatus.textContent = '';

  contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (button.disabled) return;
    button.disabled = true;
    contactStatus.textContent = 'Sending your message…';
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(contactForm),
      });
      if (!response.ok) throw new Error('Delivery failed');
      contactForm.reset();
      contactStatus.textContent = 'Your message was sent. Thank you for getting in touch.';
    } catch {
      contactStatus.textContent = 'Your message could not be sent. Please try again or email us directly.';
    } finally {
      button.disabled = false;
    }
  });
}
