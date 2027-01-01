(() => {
  const selector = '[data-service-select], select[name="service"], #service';
  const emailLink = document.querySelector('[data-service-email]');
  const selectEl = document.querySelector(selector);
  const emailEl = document.querySelector('#email');

  if (!emailLink) return;

  function syncEmailLink() {
    const service = selectEl?.selectedOptions[0];
    const email = emailEl?.value.trim();
    const subject = service?.value
      ? `Android app project: ${service.textContent.trim()}`
      : "Let's talk about an Android app";
    const bodyLines = [];

    if (email) bodyLines.push(`Email: ${email}`);
    if (service?.value) bodyLines.push(`Service: ${service.textContent.trim()}`);

    emailLink.href = `mailto:cmp2470@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n\n'))}`;
  }

  selectEl?.addEventListener('change', syncEmailLink);
  emailEl?.addEventListener('input', syncEmailLink);
  syncEmailLink();
})();
