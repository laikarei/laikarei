document.querySelectorAll('.work-gallery').forEach(gallery => {
    const stage = gallery.querySelector('.work-gallery-stage');
    const slides = [...stage.querySelectorAll('.work-slide')];
    const count = gallery.querySelector('.gallery-count');
    const caption = gallery.querySelector('.gallery-caption');
    const credit = gallery.querySelector('.gallery-credit');
    const previousButton = gallery.querySelector('.gallery-previous');
    const nextButton = gallery.querySelector('.gallery-next');
    if (slides.length === 1) previousButton.hidden = nextButton.hidden = true;
    let active = 0;
    let touchStart;
    let swiped = false;

    function updateCaption() {
        const photo = slides[active].querySelector('.photo-open');
        caption.textContent = photo.dataset.caption || photo.querySelector('img').alt;
        if (credit) credit.hidden = active >= Number(credit.dataset.photoCreditEnd);
    }

    updateCaption();

    function select(index) {
        if (index === active || !slides[index]) return;
        const previous = slides[active];
        const moveFocus = previous.contains(document.activeElement);
        active = index;
        previous.hidden = true;
        slides[active].hidden = false;
        count.textContent = `${active + 1} / ${slides.length}`;
        updateCaption();
        if (moveFocus) slides[active].querySelector('button').focus({preventScroll: true});
    }

    function advance(direction) {
        select((active + direction + slides.length) % slides.length);
    }

    gallery.addEventListener('select-photo', event => select(event.detail));
    if (slides.length === 1) return;
    previousButton.addEventListener('click', () => advance(-1));
    nextButton.addEventListener('click', () => advance(1));
    gallery.addEventListener('keydown', event => {
        if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        event.preventDefault();
        advance(event.key === 'ArrowLeft' ? -1 : 1);
    });

    stage.addEventListener('pointerdown', event => {
        swiped = false;
        if (event.pointerType === 'touch' && event.isPrimary) {
            touchStart = {x: event.clientX, y: event.clientY};
        }
    });
    stage.addEventListener('pointercancel', () => { touchStart = undefined; });
    stage.addEventListener('pointerup', event => {
        if (!touchStart || event.pointerType !== 'touch' || !event.isPrimary) return;
        const dx = event.clientX - touchStart.x;
        const dy = event.clientY - touchStart.y;
        touchStart = undefined;
        if (Math.abs(dx) < 40 || Math.abs(dx) <= Math.abs(dy)) return;
        swiped = true;
        advance(dx < 0 ? 1 : -1);
    });
    stage.addEventListener('click', event => {
        if (!swiped || event.detail === 0) return;
        swiped = false;
        event.preventDefault();
        event.stopPropagation();
    }, true);
});
