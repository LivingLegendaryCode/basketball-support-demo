const form = document.getElementById('support-form');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const amount = Number(document.getElementById('pledge-amount').value);
  const firstName = document.getElementById('form3Example1').value.trim();
  if (!firstName || !document.getElementById('form3Example2').value.trim()) {
    document.getElementById('confirmation').textContent = 'Please enter your first and last name.';
    return;
  }
  const formatted = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
  document.getElementById('confirmation').textContent = `Thanks, ${firstName}! Your ${formatted} pledge preview is complete. This is a demo; no payment was taken or information saved.`;
  form.reset();
});
