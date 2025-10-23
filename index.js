const text = document.getElementById("text");

async function loadSelectedText() {
  chrome.runtime.sendMessage({ type: "GET_LAST_TEXT" }, (res) => {
    if (res?.text) {
      text.textContent = res.text;
    } else {
      text.textContent = "Please select a text to see definition.";
    }
  });
}

document.addEventListener("DOMContentLoaded", loadSelectedText);

document.getElementById("summarize").addEventListener("click", async () => {
  console.log(text.textContent);
});
