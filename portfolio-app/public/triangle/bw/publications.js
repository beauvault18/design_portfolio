(() => {
  const tools = document.querySelector('.tools');
  const buttons = [...tools.querySelectorAll('button[data-kind]')];
  const search = tools.querySelector('input');
  const status = document.getElementById('status');
  const empty = document.querySelector('.no-matches');
  const clean = value => value.normalize('NFKD').toLowerCase()
    .replace(/[’']/g,'').replace(/[^a-z0-9]+/g,' ').trim();
  const groups = [...document.querySelectorAll('.collection')].map(section => ({
    section,
    details: section.querySelector('details'),
    rows: [...section.querySelectorAll('li')].map(li => ({
      li, text: clean([section.id, ...Array.from(li.querySelectorAll('.source strong, .format, h3, .when, .entry-links a'), el => el.innerText || el.textContent)].join(' '))
    }))
  }));
  let category = 'all';
  function update() {
    const terms = clean(search.value).split(' ').filter(Boolean);
    let count = 0;
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.kind === category)));
    for (const {section, details, rows} of groups) {
      const eligible = category === 'all' || category === section.id;
      let visible = 0, archived = 0;
      for (const {li, text} of rows) {
        li.hidden = !eligible || !terms.every(term => text.includes(term));
        if (!li.hidden) {
          visible++;
          if (details?.contains(li)) archived++;
        }
      }
      section.hidden = !visible;
      section.querySelector('ul').hidden = visible === archived;
      if (details) {
        details.hidden = !archived;
        details.open = !!archived && terms.length > 0;
      }
      count += visible;
    }
    empty.hidden = count > 0;
    status.textContent = count === 1 ? '1 result' : count + ' results';
  }
  buttons.forEach(button => button.addEventListener('click', () => {
    category = button.dataset.kind;
    update();
  }));
  search.addEventListener('input', update);
  empty.querySelector('button').addEventListener('click', () => {
    category = 'all';
    search.value = '';
    update();
    search.focus();
  });
  window.addEventListener('pageshow', update);
  tools.hidden = false;
  update();
})();
