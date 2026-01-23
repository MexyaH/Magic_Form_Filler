// Popup script for Auto Form Filler

document.addEventListener('DOMContentLoaded', () => {
  const fillBtn = document.getElementById('fillBtn');
  const resultDiv = document.getElementById('result');
  const errorDiv = document.getElementById('error');
  const filledCount = document.getElementById('filledCount');

  // Use browser API for Firefox, chrome API for Chrome/Edge
  const browserAPI = typeof browser !== 'undefined' ? browser : chrome;

  fillBtn.addEventListener('click', async () => {
    // Reset UI
    resultDiv.classList.add('hidden');
    errorDiv.classList.add('hidden');
    fillBtn.disabled = true;
    fillBtn.innerHTML = '<span class="btn-icon">⏳</span> Filling...';

    try {
      // Get the active tab
      const tabs = await browserAPI.tabs.query({ active: true, currentWindow: true });
      const activeTab = tabs[0];

      if (!activeTab) {
        throw new Error('No active tab found');
      }

      // Check if we can access this tab (not chrome:// or edge:// pages)
      if (activeTab.url?.startsWith('chrome://') || 
          activeTab.url?.startsWith('edge://') ||
          activeTab.url?.startsWith('about:') ||
          activeTab.url?.startsWith('moz-extension://') ||
          activeTab.url?.startsWith('chrome-extension://')) {
        throw new Error('Cannot access browser internal pages');
      }

      // Send message to content script
      const response = await browserAPI.tabs.sendMessage(activeTab.id, { action: 'fillForm' });

      if (response && typeof response.filled === 'number') {
        // Show success
        filledCount.textContent = response.filled;
        resultDiv.classList.remove('hidden');
        
        // Animate the count
        animateCount(filledCount, 0, response.filled, 300);
      } else {
        throw new Error('Invalid response from content script');
      }

    } catch (error) {
      console.error('Error filling form:', error);
      errorDiv.classList.remove('hidden');
      
      // More specific error message
      const errorText = errorDiv.querySelector('.error-text');
      if (error.message.includes('Cannot access')) {
        errorText.textContent = 'Cannot fill forms on browser pages';
      } else if (error.message.includes('Receiving end does not exist')) {
        errorText.textContent = 'Please refresh the page and try again';
      } else {
        errorText.textContent = 'Unable to fill forms on this page';
      }
    } finally {
      // Reset button
      fillBtn.disabled = false;
      fillBtn.innerHTML = '<span class="btn-icon">⚡</span> Fill All Forms';
    }
  });

  // Animate count from start to end
  function animateCount(element, start, end, duration) {
    const startTime = performance.now();
    
    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      const current = Math.floor(start + (end - start) * progress);
      element.textContent = current;
      
      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }
    
    requestAnimationFrame(update);
  }

  // Add keyboard shortcut hint
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      fillBtn.click();
    }
  });
});
