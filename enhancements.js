(() => {
  const paymentUrl = 'https://monnify-payment-page.monnify.com/share/sRFyli';
  const currentPage = new URLSearchParams(location.search).get('page') || 'home';

  if (currentPage === 'event') {
    document.body.className = 'page-event';
    document.querySelector('#main').innerHTML = '<div class="page-shell"><section class="page-hero"><div class="eyebrow">Event information</div><h1 class="page-heading">Event details</h1></section><article class="event-detail" id="event-content"><p>Loading event information…</p></article></div>';
    const slug = new URLSearchParams(location.search).get('slug');
    fetch('/content/events.json', { cache: 'no-cache' }).then((response) => response.ok ? response.json() : null).then((data) => {
      const item = data?.events?.find((event) => event.slug === slug && event.published);
      const target = document.querySelector('#event-content');
      if (!target || !item) return;
      target.replaceChildren();
      const badge = document.createElement('span');
      badge.className = 'event-badge';
      badge.textContent = item.badge || (item.date ? new Intl.DateTimeFormat(undefined, { year: 'numeric', month: 'long', day: 'numeric' }).format(new Date(item.date)) : 'Coming soon');
      const title = document.createElement('h2');
      title.textContent = item.title;
      const description = document.createElement('p');
      description.textContent = item.description || '';
      target.append(badge, title, description);
      const details = document.createElement('dl');
      const eventDate = item.date && !Number.isNaN(new Date(item.date).valueOf())
        ? new Intl.DateTimeFormat(undefined, { year: 'numeric', month: 'long', day: 'numeric' }).format(new Date(item.date))
        : 'To be announced';
      [['Date', eventDate], ['Venue', item.venue || 'To be announced'], ['Registration', item.registrationUrl || 'Details to be announced']].forEach(([label, value]) => {
        const row = document.createElement('div');
        const term = document.createElement('dt');
        term.textContent = label;
        const detail = document.createElement('dd');
        if (label === 'Registration' && /^https:\/\//i.test(value)) {
          const registration = document.createElement('a');
          registration.href = value;
          registration.target = '_blank';
          registration.rel = 'noopener noreferrer';
          registration.textContent = 'Register ↗';
          detail.append(registration);
        } else detail.textContent = value;
        row.append(term, detail);
        details.append(row);
      });
      target.append(details);
      const contact = document.createElement('a');
      contact.className = 'button-primary';
      contact.href = '?page=contact';
      contact.textContent = 'Ask about this programme ↗';
      target.append(contact);
    }).catch(() => {});
  }

  const heroImage = document.querySelector('.hero-media-image img');
  if (heroImage) {
    heroImage.src = 'public/images/healings-conversation-portrait-cutout.png';
    heroImage.alt = 'Healings Erhuvwuigho Azuike seated in a navy suit portrait';
  }

  document.querySelectorAll('a[href="/admin/"], a[href="/admin"]').forEach((link) => link.remove());
  document.querySelectorAll('.footer-col a[href="?page=mentorship"]').forEach((link) => { link.textContent = 'Mentorship'; });

  if (document.body.classList.contains('page-partnerships')) {
    const hero = document.querySelector('.page-partnerships .page-hero');
    if (hero && !document.querySelector('.partnership-support')) {
      const section = document.createElement('section');
      section.className = 'partnership-support';
      section.innerHTML = `<div><span class="feature-kicker">Partnership platform</span><h2>Partner with the ministry</h2><p>Your partnership supports the ministry’s work of building people and preserving generations. Contribute securely through Monnify.</p><a class="button-primary" data-partnership-payment-link href="${paymentUrl}" target="_blank" rel="noopener noreferrer">Partner through Monnify <span aria-hidden="true">↗</span></a></div><a class="partnership-qr-link" data-partnership-payment-link href="${paymentUrl}" target="_blank" rel="noopener noreferrer"><img src="public/images/healings-partnership-monnify-qr.jpeg" alt="Scan the Monnify QR code to partner with Healings Erhuvwuigho Azuike Ministry" loading="lazy"><span>Scan to partner securely with Monnify</span></a>`;
      hero.insertAdjacentElement('afterend', section);
    }
  }

  const updateBadgeLabels = () => {
    document.querySelectorAll('.event-card[data-event-status="upcoming"] .event-badge').forEach((badge) => {
      if (/date to be announced/i.test(badge.textContent)) badge.textContent = 'Coming soon';
    });
  };
  updateBadgeLabels();
  new MutationObserver(updateBadgeLabels).observe(document.body, { childList: true, subtree: true });

  fetch('/content/site.json', { cache: 'no-cache' }).then((response) => response.ok ? response.json() : null).then((settings) => {
    if (settings?.fullName) document.querySelectorAll('.brand-logo').forEach((image) => { image.alt = settings.fullName; });
    if (settings?.roles) {
      const roles = settings.roles.replace(/\s*\|\s*/g, ' · ');
      document.querySelectorAll('.brand-roles').forEach((label) => { label.textContent = roles; });
    }
    const configuredPayment = settings?.partnershipPaymentUrl;
    if (typeof configuredPayment === 'string' && configuredPayment.startsWith('https://')) {
      document.querySelectorAll('[data-partnership-payment-link]').forEach((link) => { link.href = configuredPayment; });
    }
    const configuredForm = settings?.mentorshipFormUrl;
    if (typeof configuredForm === 'string' && configuredForm.startsWith('https://')) {
      document.querySelectorAll('[data-mentorship-form-link]').forEach((link) => { link.href = configuredForm; });
      const frame = document.querySelector('[data-mentorship-form-frame]');
      if (frame) frame.src = `${configuredForm}${configuredForm.includes('?') ? '&' : '?'}embedded=true`;
    }
  }).catch(() => {});

  fetch('/content/events.json', { cache: 'no-cache' }).then((response) => response.ok ? response.json() : null).then((data) => {
    (data?.events || []).filter((event) => event.published).forEach((event) => {
      const card = [...document.querySelectorAll('.event-card')].find((item) => {
        const link = item.querySelector('a[href*="page=event"]');
        return link && new URL(link.href, location.href).searchParams.get('slug') === event.slug;
      });
      if (!card) return;
      const badge = card.querySelector('.event-badge');
      if (badge && event.badge) badge.textContent = event.badge;
      if (event.category && !card.querySelector('[data-event-category-label]')) {
        const label = document.createElement('span');
        label.className = 'card-topline';
        label.dataset.eventCategoryLabel = '';
        label.textContent = event.category;
        (card.querySelector('.event-cover') || card.querySelector('.event-badge'))?.before(label);
      }
    });
  }).catch(() => {});
})();
