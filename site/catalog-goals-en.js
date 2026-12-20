(() => {
  const form = document.querySelector('[data-en-catalog-goals]');
  if (!form) return;
  const chips = [...form.querySelectorAll('input[type=checkbox]')];
  const out = form.querySelector('[data-en-catalog-draft]');
  const status = form.querySelector('#en-course-goal-status');
  const digits = new Intl.NumberFormat('en');
  const base = "Hi Farin! I want this course: Personalized one-to-one lessons.";
  const render = (changed) => {
    let selected = chips.filter(chip => chip.checked);
    const denied = selected.length > 3;
    if (denied) {
      const extra = changed && changed.checked ? changed : selected[3];
      extra.checked = false;
      selected = chips.filter(chip => chip.checked);
      selected.slice(3).forEach(chip => { chip.checked = false; });
      selected = selected.slice(0, 3);
    }
    status.textContent = denied ? 'Choose no more than 3 goals. Uncheck one to add another.' : digits.format(selected.length) + ' of 3 goals selected';
    const lang = form.querySelector('input[type=radio]:checked')?.value;
    const goals = selected.length ? '\nMy goals: ' + selected.map(chip => chip.value).join(', ') + '.' : '';
    out.href = 'https://wa.me/905467615951?text=' + encodeURIComponent(base + (lang ? '\nLanguage: ' + lang + '.' : '') + goals + ' [private-catalog-en · form]');
  };
  form.addEventListener('change', event => { if (chips.includes(event.target)) render(event.target); else if (event.target.type === 'radio') render(); });
  render();
})();
