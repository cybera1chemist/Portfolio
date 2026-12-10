document.querySelectorAll('.screenshot-gallery').forEach((gallery) => {
    const images = gallery.dataset.images.split('|');
    const title = gallery.dataset.title;
    const image = gallery.querySelector('.screenshot-gallery__image');
    const nextButton = gallery.querySelector('.screenshot-gallery__control--next');
    const previousButton = gallery.querySelector('.screenshot-gallery__control--previous');
    let currentIndex = 0;

    const showImage = (index) => {
        currentIndex = (index + images.length) % images.length;
        image.src = images[currentIndex];
        image.alt = `${title}游戏截图 ${currentIndex + 1}/${images.length}`;
    };

    nextButton.addEventListener('click', () => showImage(currentIndex + 1));
    previousButton.addEventListener('click', () => showImage(currentIndex - 1));
});
