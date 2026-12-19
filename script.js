let is24Hour = true;

function updateClock() {
  const now = new Date();
  let hours = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');
  let period = '';

  if (!is24Hour) {
    period = hours >= 12 ? ' PM' : ' AM';
    hours = hours % 12 || 12;
  }

  const formattedHours = String(hours).padStart(2, '0');
  document.getElementById('clock').textContent = 
    `${formattedHours}:${minutes}:${seconds}${period}`;

  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  document.getElementById('date').textContent = now.toLocaleDateString('en-US', options);
}

document.getElementById('format-toggle').addEventListener('click', () => {
  is24Hour = !is24Hour;
  updateClock();
});

updateClock();
setInterval(updateClock, 1000);