const toolbar = document.querySelector('#outcomes-toolbar');

if (toolbar) {
  const yearFilter = document.querySelector('#outcomes-year');
  const typeButtons = Array.from(toolbar.querySelectorAll('[data-outcome-type]'));
  const groups = Array.from(document.querySelectorAll('.outcomes-year-group'), (group) => ({
    element: group,
    year: group.dataset.year,
    records: Array.from(group.querySelectorAll('.outcome-card')),
  }));
  const status = document.querySelector('#outcomes-status');
  const empty = document.querySelector('#outcomes-empty');
  const more = document.querySelector('#outcomes-more');
  const pageSize = 5;
  let selectedType = '';
  let limit = pageSize;

  function updateList() {
    const selectedYear = yearFilter.value;
    let matchingCount = 0;
    let firstNewRecord;

    for (const { element, year, records } of groups) {
      const matchesYear = !selectedYear || year === selectedYear;
      let hasVisibleRecords = false;

      for (const record of records) {
        const matches = matchesYear && (!selectedType || record.dataset.type === selectedType);
        if (matches) matchingCount += 1;

        const visible = matches && matchingCount <= limit;
        if (visible && record.hidden) firstNewRecord ??= record;
        record.hidden = !visible;
        hasVisibleRecords ||= visible;
      }

      element.hidden = !hasVisibleRecords;
    }

    const visibleCount = Math.min(matchingCount, limit);
    const message = matchingCount === 1 ? status.dataset.single : status.dataset.count;
    status.textContent = message.replace('{shown}', visibleCount).replace('{total}', matchingCount);
    empty.hidden = matchingCount !== 0;
    more.hidden = matchingCount <= limit;
    return firstNewRecord;
  }

  function selectType(button) {
    selectedType = button.dataset.outcomeType;
    for (const option of typeButtons) {
      option.setAttribute('aria-pressed', String(option === button));
    }
    limit = pageSize;
    updateList();
  }

  function applyCategoryLink() {
    const anchor = location.hash.slice(1);
    const target = typeButtons.find(button => button.id && button.id === anchor);
    if (target || !anchor || anchor === 'browse') {
      yearFilter.value = '';
      selectType(target || typeButtons[0]);
    }
  }

  for (const button of typeButtons) {
    button.addEventListener('click', () => {
      if (button.dataset.outcomeType === selectedType) return;
      selectType(button);
      history.replaceState(history.state, '', '#' + (button.id || 'browse'));
    });
  }

  yearFilter.addEventListener('change', () => {
    if (location.hash) history.replaceState(history.state, '', location.pathname + location.search);
    limit = pageSize;
    updateList();
  });

  more.querySelector('button').addEventListener('click', () => {
    limit += pageSize;
    updateList()?.focus();
  });

  toolbar.hidden = false;
  updateList();
  applyCategoryLink();
  window.addEventListener('hashchange', applyCategoryLink);
}

const showcase = document.querySelector('[data-outcomes-showcase]');

if (showcase) {
  const stage = showcase.querySelector('.outcomes-showcase-slides');
  const slides = Array.from(stage.querySelectorAll('.outcomes-showcase-slide'));
  const controls = showcase.querySelector('.outcomes-showcase-controls');
  const slidesPerPage = 3;
  const pageCount = Math.ceil(slides.length / slidesPerPage);

  if (pageCount > 1) {
    const playback = controls.querySelector('[data-showcase-playback]');
    const position = controls.querySelector('[data-showcase-position]');
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let current = 0;
    let playing = !motionPreference.matches;
    let visible = false;
    let hovering = false;
    let timer;

    function showPage(index) {
      current = (index + pageCount) % pageCount;
      const first = Math.min(current * slidesPerPage, slides.length - slidesPerPage);
      const end = first + slidesPerPage;
      slides.forEach((slide, slideIndex) => {
        slide.hidden = slideIndex < first || slideIndex >= end;
      });
      position.textContent = `${current + 1} / ${pageCount}`;
    }

    function updatePlayback() {
      window.clearInterval(timer);
      playback.textContent = playing ? playback.dataset.pause : playback.dataset.play;
      if (playing && visible && !hovering && !document.hidden) {
        timer = window.setInterval(() => showPage(current + 1), 5000);
      }
    }

    function advance(offset) {
      playing = false;
      showPage(current + offset);
      updatePlayback();
    }

    controls.querySelector('[data-showcase-previous]').addEventListener('click', () => advance(-1));
    controls.querySelector('[data-showcase-next]').addEventListener('click', () => advance(1));
    playback.addEventListener('click', () => {
      playing = !playing;
      updatePlayback();
    });
    showcase.addEventListener('focusin', (event) => {
      if (event.target.matches(':focus-visible')) {
        playing = false;
        updatePlayback();
      }
    });
    stage.addEventListener('mouseenter', () => {
      hovering = true;
      updatePlayback();
    });
    stage.addEventListener('mouseleave', () => {
      hovering = false;
      updatePlayback();
    });
    motionPreference.addEventListener('change', (event) => {
      if (event.matches) {
        playing = false;
        updatePlayback();
      }
    });
    document.addEventListener('visibilitychange', updatePlayback);

    showPage(0);
    stage.classList.add('is-carousel');
    controls.hidden = false;
    updatePlayback();

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updatePlayback();
    });
    observer.observe(stage);
  }
}
