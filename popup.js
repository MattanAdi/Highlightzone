// HighlightZone - Popup Script
// Handles the popup interface

document.addEventListener('DOMContentLoaded', function() {
  const statusDiv = document.getElementById('status');
  
  // Show that the extension is working
  function updateStatus() {
    statusDiv.innerHTML = '✅ Extension is active<br>🍞 Toast notifications enabled';
    statusDiv.className = 'status enabled';
  }
  
  updateStatus();
  
  // Hide any notification permission stuff we don't need
  const notificationSection = document.querySelector('.notification-permission');
  if (notificationSection) {
    notificationSection.style.display = 'none';
  }
});
