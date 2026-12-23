// Mobile menu. Without JavaScript the navigation simply stays visible.
document.documentElement.classList.add('js');
const button = document.querySelector('.menu-button');
const nav = document.querySelector('.nav');
function setMenu(open) {
  nav.classList.toggle('open', open);
  button.setAttribute('aria-expanded', String(open));
  button.textContent = open ? 'Close' : 'Menu';
}
button.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); button.focus(); }
});

const moreButton = document.querySelector('.nav-more-button');
const moreMenu = document.querySelector('.nav-more');
if (moreButton && moreMenu) {
  moreButton.addEventListener('click', (event) => {
    event.stopPropagation();
    const open = !moreMenu.classList.contains('open');
    moreMenu.classList.toggle('open', open);
    moreButton.setAttribute('aria-expanded', String(open));
  });
  moreMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      moreMenu.classList.remove('open');
      moreButton.setAttribute('aria-expanded', 'false');
    });
  });
  document.addEventListener('click', (event) => {
    if (!moreMenu.contains(event.target)) {
      moreMenu.classList.remove('open');
      moreButton.setAttribute('aria-expanded', 'false');
    }
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      moreMenu.classList.remove('open');
      moreButton.setAttribute('aria-expanded', 'false');
    }
  });
}


// Let visitors quickly find an event in the archive.
const eventSearch = document.querySelector('#event-search');
if (eventSearch) {
  const events = [...document.querySelectorAll('.event')];
  const status = document.querySelector('#event-search-status');
  const indexLinks = [...document.querySelectorAll('.index a[href^="#"]')];
  const years = [...document.querySelectorAll('.year')];

  function filterEvents() {
    const query = eventSearch.value.trim().toLocaleLowerCase();
    let visibleCount = 0;

    events.forEach((event) => {
      const matches = event.textContent.toLocaleLowerCase().includes(query);
      event.hidden = !matches;
      if (matches) visibleCount += 1;

      const link = indexLinks.find((item) => item.getAttribute('href') === `#${event.id}`);
      if (link) link.closest('li').hidden = !matches;
    });

    years.forEach((year) => {
      year.hidden = !year.querySelector('.event:not([hidden])');
    });

    status.textContent = query
      ? `${visibleCount} ${visibleCount === 1 ? 'event' : 'events'} found.`
      : 'Showing all events in this archive.';
  }

  eventSearch.addEventListener('input', filterEvents);
}

