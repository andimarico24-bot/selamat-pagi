window.addEventListener('DOMContentLoaded', () => {
  const greetingEl = document.getElementById('greeting');
  const messageEl = document.getElementById('message');
  const responseEl = document.getElementById('response');
  const btnYes = document.getElementById('btn-yes');
  const btnNo = document.getElementById('btn-no');
  const foodSection = document.getElementById('food-question');
  const foodSuggestion = document.getElementById('food-suggestion');

  const now = new Date();
  const hour = now.getHours();

  if (hour >= 5 && hour < 10) {
    greetingEl.textContent = "Selamat Pagi!";
    messageEl.textContent = "Awali harimu dengan semangat dan senyuman 😊";
  } else if (hour >= 10 && hour < 12) {
    greetingEl.textContent = "Selamat Pagi!";
    messageEl.textContent = "Hari ini cerah, yuk manfaatkan!";
  } else {
    greetingEl.textContent = "Hei, Selamat Siang!";
    messageEl.textContent = "Semoga harimu tetap bagus ☀️";
  }

  const makananEnak = [
    "Nasi uduk + telur dadar",
    "Roti bakar",
    "Bubur ayam",
    "Lontong sayur",
    "Sereal + susu",
    "Smoothie buah",
    "Mie rebus + telur",
    "Gorengan",
    "Mie goreng",
    "Nasi goreng"
  ];

  btnYes.addEventListener('click', () => {
    responseEl.textContent = "Bagus! Sarapan itu penting untuk energi 💪";
    foodSection.classList.remove("hidden");

    // Acak saran makanan
    const randomFood = makananEnak[Math.floor(Math.random() * makananEnak.length)];
    foodSuggestion.textContent = randomFood;
  });

  btnNo.addEventListener('click', () => {
    responseEl.textContent = "Yuk makan dulu nanti aku nangis 😢";
    foodSection.classList.add("hidden");
  });
});
