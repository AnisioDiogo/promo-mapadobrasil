// Slider simples de depoimentos
document.addEventListener("DOMContentLoaded", () => {

    const hoursEl = document.getElementById("timer-hours");
  const minutesEl = document.getElementById("timer-minutes");
  const secondsEl = document.getElementById("timer-seconds");

  function startCountdown(totalSeconds) {
    let remaining = totalSeconds;

    function updateTimer() {
      const hours = Math.floor(remaining / 3600);
      const minutes = Math.floor((remaining % 3600) / 60);
      const seconds = remaining % 60;

      if (hoursEl && minutesEl && secondsEl) {
        hoursEl.textContent = String(hours).padStart(2, "0");
        minutesEl.textContent = String(minutes).padStart(2, "0");
        secondsEl.textContent = String(seconds).padStart(2, "0");
      }

      if (remaining <= 0) {
        clearInterval(intervalId);
        // Quando zerar, recarrega a página
        location.reload();
        return;
      }

      remaining--;
    }

    updateTimer();
    const intervalId = setInterval(updateTimer, 1000);
  }

  // 10 minutos = 600 segundos
  startCountdown(10 * 60);

  const depoImages = [
    "assets/img/depoimento1.jfif",
    "assets/img/depoimento2.jpg",
    "assets/img/depoimento3.jpg",
    "assets/img/depoimento4.jpg",
    "assets/img/depoimento5.jpg"
  ];

  let currentIndex = 0;

  const imgEl = document.getElementById("depo-image");
  const counterEl = document.getElementById("depo-counter");
  const prevBtn = document.querySelector(".depo-prev");
  const nextBtn = document.querySelector(".depo-next");

  function updateDepo() {
    imgEl.src = depoImages[currentIndex];
    counterEl.textContent = `${currentIndex + 1} / ${depoImages.length}`;
  }

  prevBtn.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + depoImages.length) % depoImages.length;
    updateDepo();
  });

  nextBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % depoImages.length;
    updateDepo();
  });

  // Inicializa
  updateDepo();
});
