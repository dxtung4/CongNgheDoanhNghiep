browser.browserAction.onClicked.addListener(async (tab) => {
  try {
    // Lấy toàn bộ text trên trang
    const [result] = await browser.tabs.executeScript(tab.id, {
      code: "document.body.innerText"
    });

    if (!result) {
      browser.notifications.create({
        type: "basic",
        iconUrl: "icon.png",
        title: "Tóm tắt thất bại",
        message: "Không lấy được nội dung trang."
      });
      return;
    }

    // Gửi text đến server Flask để tóm tắt
    const res = await fetch("http://127.0.0.1:5000/summarize", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: result })
    });

    const data = await res.json();

    // Hiển thị bản tóm tắt trong thông báo
    browser.notifications.create({
      type: "basic",
      iconUrl: "icon.png",
      title: "✅ Tóm tắt xong",
      message: data.summary.slice(0, 200) + (data.summary.length > 200 ? "..." : "")
    });

  } catch (err) {
    browser.notifications.create({
      type: "basic",
      iconUrl: "icon.png",
      title: "❌ Lỗi",
      message: err.message
    });
  }
});
