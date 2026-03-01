// 1. This wipes the site (Instagram/TikTok) and replaces it with your layout
const customHTML = `
<div class="body">
  <img src="${chrome.runtime.getURL('cloud1.png')}" class="cloud1">
  <img src="${chrome.runtime.getURL('cloud2.png')}" class="cloud2">
  <img src="${chrome.runtime.getURL('cloud3.png')}" class="cloud3">
  <h1 class="h1 src">Anything But locking in bro :|</h1>
  <img src="${chrome.runtime.getURL('igbro.png')}" class="img">
  <button class="button" id="goBtn">Click to go to better website</button>
</div>
`;

// Inject the HTML with linked CSS
document.documentElement.innerHTML = `<!DOCTYPE html><html><head><link rel="stylesheet" href="${chrome.runtime.getURL('style.css')}"></head><body>${customHTML}</body></html>`;

// 3. Make the button work
document.getElementById('goBtn').addEventListener('click', () => {
    window.location.href = "https://khanacademy.org/";
});
