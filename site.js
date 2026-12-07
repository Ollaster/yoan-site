// Footer year
document.querySelectorAll("[data-year]").forEach((el) => {
  el.textContent = new Date().getFullYear();
});

// Pronunciation: plays /audio/yoan.mp3 if you add one
const say = document.querySelector("[data-say]");
if (say) {
  const audio = new Audio("audio/yoan.mp3");
  say.addEventListener("click", () => {
    audio.currentTime = 0;
    audio.play().catch(() => {});
  });
}
