const input = document.getElementById("api-key");
const saveBtn = document.getElementById("save-button");
const successMessage = document.getElementById("success-message");

document.addEventListener("DOMContentLoaded", () => {
  // Load saved API key if already exist
  chrome.storage.sync.get(["geminiApiKey"], (result) => {
    if (result.geminiApiKey) {
      input.value = result.geminiApiKey;
    }
  });

  // Save API key when click on save button
  saveBtn.addEventListener("click", () => {
    const apiKey = input.value;

    console.log(apiKey);

    if (apiKey) {
      chrome.storage.sync.set({ geminiApiKey: apiKey }, () => {
        successMessage.style.display = "block";

        setTimeout(() => {
          window.close();
        }, 2000);
      });
    }
  });
});
