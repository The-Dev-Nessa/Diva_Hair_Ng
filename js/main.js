/**
 * Main Application Initializer & Loading Controller
 */
document.addEventListener('DOMContentLoaded', () => {
  const loadingScreen = document.getElementById('loading-screen');

  // Dismiss Loading Screen after animation
  setTimeout(() => {
    if (loadingScreen) {
      loadingScreen.style.opacity = '0';
      loadingScreen.style.visibility = 'hidden';
    }
  }, 1800);
});