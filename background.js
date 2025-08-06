let activeTabId = null;
let activeDomain = null;
let startTime = null;

function getDomain(url) {
  try {
    return new URL(url).hostname;
  } catch (e) {
    return null;
  }
}

chrome.tabs.onActivated.addListener(async (activeInfo) => {
  if (startTime && activeDomain) {
    const duration = Date.now() - startTime;
    chrome.storage.local.get([activeDomain], (result) => {
      const prev = result[activeDomain] || 0;
      chrome.storage.local.set({ [activeDomain]: prev + duration });
    });
  }

  chrome.tabs.get(activeInfo.tabId, (tab) => {
    if (tab && tab.url) {
      activeTabId = activeInfo.tabId;
      activeDomain = getDomain(tab.url);
      startTime = Date.now();
    }
  });
});

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (tab.active && changeInfo.url) {
    if (startTime && activeDomain) {
      const duration = Date.now() - startTime;
      chrome.storage.local.get([activeDomain], (result) => {
        const prev = result[activeDomain] || 0;
        chrome.storage.local.set({ [activeDomain]: prev + duration });
      });
    }
    activeDomain = getDomain(changeInfo.url);
    startTime = Date.now();
  }
});

chrome.windows.onFocusChanged.addListener((windowId) => {
  if (windowId === chrome.windows.WINDOW_ID_NONE) {
    if (startTime && activeDomain) {
      const duration = Date.now() - startTime;
      chrome.storage.local.get([activeDomain], (result) => {
        const prev = result[activeDomain] || 0;
        chrome.storage.local.set({ [activeDomain]: prev + duration });
      });
    }
    activeTabId = null;
    activeDomain = null;
    startTime = null;
  }
});