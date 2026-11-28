function updateClock() {
  const now = new Date();

  // Get hours, minutes, and seconds
  let hours = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');

  // Determine AM or PM and convert to 12-hour format
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12;
  hours = hours ? hours : 12; // Convert hour '0' to '12'
  const formattedHours = String(hours).padStart(2, '0');

  // Update the time display
  document.getElementById('clock').textContent = 
    `${formattedHours}:${minutes}:${seconds} ${ampm}`;

  // Format and update the date display
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  document.getElementById('date').textContent = 
    now.toLocaleDateString(undefined, options);
}

// Run immediately on load so there is no 1-second delay
updateClock();

// Update every 1000 milliseconds (1 second)
setInterval(updateClock, 1000);
