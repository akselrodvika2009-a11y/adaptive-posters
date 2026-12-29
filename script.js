// Анимации плаката работают на чистом CSS в ритме 128 BPM.
// Скрипт оставлен лёгким: скрывает битые изображения, если какой-то файл не загрузится.
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("img").forEach((img) => {
    img.addEventListener("error", () => {
      img.style.visibility = "hidden";
    });
  });
});
