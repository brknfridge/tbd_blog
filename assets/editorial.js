(() => {
  const el = document.getElementById('clock');
  if (el) {
    const tick = () => {
      el.textContent = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false
      }).format(new Date());
    };
    tick(); setInterval(tick, 30000);
  }
  // Newsletter subscribe — same endpoint/behaviour as the journal footer.
  const form = document.getElementById('journal-subscribe');
  if (!form) return;
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const button = form.querySelector('button'), message = form.querySelector('.form-message');
    button.disabled = true; message.textContent = '';
    try {
      const response = await fetch('/api/subscribe', {
        method: 'POST', headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({email: form.elements.email.value.trim(), source: 'footer'})
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || 'Could not subscribe. Try again.');
      try { localStorage.setItem('tbd-newsletter-seen', '1'); } catch (_) {}
      if (window.tbdLead) window.tbdLead('newsletter_footer');
      form.reset(); message.textContent = 'Subscribed. Check your inbox.';
    } catch (err) {
      message.textContent = err.message || 'Could not subscribe. Try again.';
    } finally {
      button.disabled = false;
    }
  });
})();
