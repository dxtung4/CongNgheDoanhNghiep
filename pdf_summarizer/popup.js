document.getElementById("summarizeBtn").addEventListener("click", async () => {
  // Gửi message yêu cầu content.js lấy text
  browser.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    browser.tabs.sendMessage(tabs[0].id, { action: "getPageText" }, async (response) => {
      if (!response || !response.text) {
        document.getElementById("summary").innerText = "⚠️ Không lấy được nội dung trang!";
        return;
      }

      try {
        const res = await fetch("http://127.0.0.1:5000/summarize", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text: response.text })
        });

        const data = await res.json();
        document.getElementById("summary").innerText = data.summary || "❌ Có lỗi khi tóm tắt!";
      } catch (err) {
        document.getElementById("summary").innerText = "⚠️ Không kết nối được server Flask!";
        console.error(err);
      }
    });
  });
});
