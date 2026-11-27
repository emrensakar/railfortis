const second = 1_000;
const deadline = Date.parse(document.querySelector("#cra-date").dateTime);
const counter = document.querySelector("#deadline-counter");
const statusText = document.querySelector("#deadline-status");
const days = document.querySelector("#days");
const hours = document.querySelector("#hours");
const minutes = document.querySelector("#minutes");
const seconds = document.querySelector("#seconds");
let timeout;

function updateCountdown() {
  clearTimeout(timeout);
  const remaining = deadline - Date.now();
  if (remaining <= 0) {
    counter.hidden = true;
    statusText.textContent = "CRA’nın tüm hükümlerinin uygulanmaya başladığı tarih:";
    return;
  }

  const secondsLeft = Math.ceil(remaining / second);
  const minutesLeft = Math.floor(secondsLeft / 60);
  days.textContent = String(Math.floor(minutesLeft / (24 * 60)));
  hours.textContent = String(Math.floor(minutesLeft / 60) % 24).padStart(2, "0");
  minutes.textContent = String(minutesLeft % 60).padStart(2, "0");
  seconds.textContent = String(secondsLeft % 60).padStart(2, "0");
  counter.hidden = false;
  timeout = setTimeout(updateCountdown, remaining % second || second);
}

updateCountdown();
window.addEventListener("pageshow", updateCountdown);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) updateCountdown();
});
