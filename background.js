// Background service worker for NovaLearn extension

chrome.action.onClicked.addListener((tab) => {
  // Open index.html in a new tab
  chrome.tabs.create({
    url: chrome.runtime.getURL("index.html")
  });
});
