// Mobile nav toggle
const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');
toggle?.addEventListener('click', () => {
  const isOpen = links.getAttribute('data-state') === 'open';
  links.setAttribute('data-state', isOpen ? 'closed' : 'open');
  toggle.setAttribute('aria-expanded', (!isOpen).toString());
});

// Year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Projects loader
fetch('projects.json')
  .then(r => r.json())
  .then(items => {
    const grid = document.getElementById('project-grid');
    items.forEach(p => {
      const el = document.createElement('article');
      el.className = 'project';
      el.innerHTML = `
        <div class="title">${p.name}</div>
        <div class="desc">${p.description || ''}</div>
        ${Array.isArray(p.tags) ? `<div class="tags">${p.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>` : ''}
        <div class="links">
          ${p.link ? `<a class="btn ghost" target="_blank" rel="noreferrer" href="${p.link}">Live</a>` : ''}
          ${p.repo ? `<a class="btn ghost" target="_blank" rel="noreferrer" href="${p.repo}">Code</a>` : ''}
        </div>
      `;
      grid.appendChild(el);
    });
  })
  .catch(() => {
    const grid = document.getElementById('project-grid');
    grid.innerHTML = '<p class="muted">Could not load projects.json</p>';
  });
