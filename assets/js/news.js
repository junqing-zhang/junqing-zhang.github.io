(() => {
  const archive = document.querySelector('.news-archive');
  if (!archive) return;

  const filters = archive.querySelector('.news-filters');
  const buttons = filters.querySelectorAll('button');
  const years = archive.querySelectorAll('[data-news-year]');
  const status = archive.querySelector('.news-status');

  buttons.forEach(button => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      buttons.forEach(item => item.setAttribute('aria-pressed', item === button));

      let count = 0;
      years.forEach(year => {
        let matches = 0;
        year.querySelectorAll('[data-category]').forEach(entry => {
          entry.hidden = filter !== '' && entry.dataset.category !== filter;
          if (!entry.hidden) matches++;
        });
        year.hidden = matches === 0;
        count += matches;
      });
      status.textContent = count + (count === 1 ? ' news entry shown' : ' news entries shown');
    });
  });
  filters.hidden = false;
})();
