(() => {
  const form = document.querySelector('[data-fa-catalog-goals]');
  if (!form) return;
  const chips = [...form.querySelectorAll('input[type=checkbox]')];
  const out = form.querySelector('[data-fa-catalog-draft]');
  const status = form.querySelector('#fa-course-goal-status');
  const digits = new Intl.NumberFormat('fa');
  const base = "سلام فرین! دورهٔ «کلاس خصوصی با برنامهٔ شخصی» را می‌خواهم.";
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
    status.textContent = denied ? 'حداکثر ۳ هدف. برای انتخاب هدف تازه، اول یکی را بردار.' : digits.format(selected.length) + ' از ۳ هدف انتخاب شده';
    const goals = selected.length ? '\nهدف‌هایم: ' + selected.map(chip => chip.value).join('، ') + '.' : '';
    out.href = 'https://wa.me/905467615951?text=' + encodeURIComponent(base + goals + ' [private-catalog-fa · form]');
  };
  form.addEventListener('change', event => { if (chips.includes(event.target)) render(event.target); });
  render();
})();
