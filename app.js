const greeting = document.getElementById("greeting");
const waveBtn = document.getElementById("wave-btn");
const card = document.querySelector(".card");

const messages = [
  "Hello, World!",
  "Hello again!",
  "Welcome aboard!",
  "Nice to see you!",
];

let index = 0;

waveBtn.addEventListener("click", () => {
  index = (index + 1) % messages.length;
  greeting.textContent = messages[index];
  card.classList.remove("pop");
  void card.offsetWidth;
  card.classList.add("pop");
});
