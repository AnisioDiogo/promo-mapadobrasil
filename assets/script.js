// Slider simples de depoimentos
document.addEventListener("DOMContentLoaded", () => {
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
