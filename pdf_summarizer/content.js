// Nhận message từ popup
browser.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "getPageText") {
    let text = document.body.innerText;
    sendResponse({ text });
  }
});
