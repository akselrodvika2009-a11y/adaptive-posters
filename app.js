const buttons = document.querySelectorAll('.device-nav button');
const picture = document.getElementById('poster-picture');
const posterImage = document.getElementById('poster-img');
const posterFrame = document.getElementById('poster-frame');
const noteFiles = Array.from({ length: 15 }, (_, index) => {
  return `posters/motion/note-${String(index + 1).padStart(2, '0')}.svg`;
});
let manuallySelected = false;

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

document.querySelectorAll('.note-rotation').forEach((orbit, orbitIndex) => {
  for (let noteIndex = 0; noteIndex < 5; noteIndex += 1) {
    const note = document.createElement('img');
    note.src = noteFiles[orbitIndex * 5 + noteIndex];
    note.alt = '';
    note.draggable = false;
    note.style.setProperty('--note-angle', `${noteIndex * 72}deg`);
    orbit.appendChild(note);
  }
});

updateSelectedButton(getDeviceForWidth());

window.addEventListener('resize', () => {
  if (!manuallySelected) {
    updateSelectedButton(getDeviceForWidth());
  }
});

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const device = button.dataset.device;
    manuallySelected = true;

    picture.querySelectorAll('source').forEach(source => source.remove());
    updateSelectedButton(device);
    posterImage.classList.remove('poster-enter');
    void posterImage.offsetWidth;
    posterImage.src = `posters/${device}.png`;
    posterImage.alt = `Постер Синхронизация для ${button.textContent}`;
    posterImage.classList.add('poster-enter');
  });
});
