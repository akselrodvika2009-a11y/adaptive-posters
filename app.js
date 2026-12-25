const buttons = document.querySelectorAll('.device-nav button');
const picture = document.getElementById('poster-picture');
const posterImage = document.getElementById('poster-img');
const posterFrame = document.getElementById('poster-frame');

const getDeviceForWidth = () => {
  if (window.matchMedia('(max-width: 480px)').matches) {
    return 'iphone';
  }
  if (window.matchMedia('(max-width: 1199px)').matches) {
    return 'ipad';
  }
  return 'macbook';
};

const updateSelectedButton = device => {
  buttons.forEach(button => {
    const selected = button.dataset.device === device;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  posterFrame.dataset.device = device;
};

const updatePoster = (device, animate = false) => {
  updateSelectedButton(device);

  const imageSource = `posters/${device}.png`;
  if (posterImage.getAttribute('src') === imageSource) {
    return;
  }

  if (animate) {
    posterImage.classList.remove('poster-enter');
    void posterImage.offsetWidth;
  }

  const selectedButton = Array.from(buttons).find(button => button.dataset.device === device);
  posterImage.src = imageSource;
  posterImage.alt = `Постер Синхронизация для ${selectedButton.textContent}`;

  if (animate) {
    posterImage.classList.add('poster-enter');
  }
};

picture.querySelectorAll('source').forEach(source => source.remove());
updatePoster(getDeviceForWidth());

let resizeFrame = 0;
window.addEventListener('resize', () => {
  cancelAnimationFrame(resizeFrame);
  resizeFrame = requestAnimationFrame(() => updatePoster(getDeviceForWidth(), true));
});

buttons.forEach(button => {
  button.addEventListener('click', () => {
    updatePoster(button.dataset.device, true);
  });
});
