const contactForm = document.querySelector('#contact-form');
const contactStatus = document.querySelector('#contact-status');

contactForm?.addEventListener('submit', async (event) => {
  event.preventDefault();
  const button = contactForm.querySelector('button[type="submit"]');
  if (button.disabled) return;
  button.disabled = true;
  contactStatus.textContent = 'Sending your message…';
  try {
    const data = new FormData(contactForm);
    const usesFormspree = new URL(contactForm.action).origin === 'https://formspree.io';
    const response = await fetch(contactForm.action, {
      method: 'POST',
      headers: usesFormspree
        ? { Accept: 'application/json' }
        : { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: usesFormspree ? data : JSON.stringify(Object.fromEntries(data)),
    });
    if (!response.ok) throw new Error('Delivery failed');
    if (!usesFormspree && !(await response.json()).ok) throw new Error('Delivery failed');
    contactForm.reset();
    contactStatus.textContent = 'Your message was sent. Thank you for getting in touch.';
  } catch {
    contactStatus.textContent = 'Your message could not be sent. Please try again or email us directly.';
  } finally {
    button.disabled = false;
  }
});
