const contactForm = document.querySelector('#contact-form');
const contactStatus = document.querySelector('#contact-status');

contactForm?.addEventListener('submit', async (event) => {
  event.preventDefault();
  const button = contactForm.querySelector('button[type="submit"]');
  if (button.disabled) return;
  button.disabled = true;
  contactStatus.textContent = 'Sending your message…';
  try {
    const response = await fetch(contactForm.action, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(Object.fromEntries(new FormData(contactForm))),
    });
    if (!response.ok || !(await response.json()).ok) throw new Error('Delivery failed');
    contactForm.reset();
    contactStatus.textContent = 'Your message was sent. Thank you for getting in touch.';
  } catch {
    contactStatus.textContent = 'Your message could not be sent. Please try again or email ceo@ragasgroups.com directly.';
  } finally {
    button.disabled = false;
  }
});
