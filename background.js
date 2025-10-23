chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.sync.get(["geminiApiKey"], (result) => {
    if (!result.geminiApiKey) {
      chrome.tabs.create({
        url: "setting.html",
      });
    }
  });
});

let lastSelectedText = "";

chrome.runtime.onMessage.addListener((req, sender, sendResponse) => {
  if (req.type === "TEXT_SELECTED") {
    lastSelectedText = req.text;
    console.log("Saved text:", lastSelectedText);
  }

  // Allow popup to ask for it
  if (req.type === "GET_LAST_TEXT") {
    sendResponse({ text: lastSelectedText });
  }
});
