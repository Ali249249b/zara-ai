const express = require("express");
const path = require("path");


const app = express();
const PORT = process.env.PORT || 3000;


app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));


function buildReply(message, lang = "both") {
  const q = (message || "").toLowerCase().trim();
  const now = new Date().toLocaleTimeString("en-PK", {
    hour: "2-digit",
    minute: "2-digit"
  });


  if (q.includes("plan") || q.includes("routine") || q.includes("منصوبہ")) {
    if (lang === "en") {
      return `Zara AI Daily Plan (${now}):\n1. Complete top priority task\n2. Take a short break\n3. Plan tomorrow's list`;
    }
    if (lang === "ur") {
      return `زارا اے آئی روزمرہ منصوبہ (${now}):\n۱۔ سب سے اہم کام پہلے مکمل کریں\n۲۔ درمیان میں مختصر وقفہ لیں\n۳۔ اگلے دن کے کام نوٹ کریں`;
    }
    return `Zara AI Daily Plan (${now}):\n1. Complete top priority task\n2. Short break\n\nآج کا منصوبہ:\n۱۔ سب سے اہم کام پہلے مکمل کریں\n۲۔ مختصر وقفہ لیں`;
  }


  if (q.includes("quote") || q.includes("motivate") || q.includes("بات")) {
    if (lang === "en") return "Steady daily progress always wins over rushed effort.";
    if (lang === "ur") return "روزانہ کی مستقل محنت جلد بازی سے ہمیشہ بہتر نتیجہ دیتی ہے۔";
    return "Steady daily progress wins.\nروزانہ کی مستقل محنت ہمیشہ بہتر نتیجہ دیتی ہے۔";
  }


  if (lang === "en") {
    return `[Zara AI Server] Received "${message}" at ${now}. Ask for daily plan or quote.`;
  }
  if (lang === "ur") {
    return `[زارا اے آئی سرور] "${message}" (${now}) موصول ہوا۔ روزمرہ منصوبہ یا حوصلہ افزا بات پوچھیں۔`;
  }
  return `[Zara AI Server] "${message}" (${now})\n[زارا اے آئی سرور] "${message}" موصول ہوا۔\n\nTry: "daily plan" or "quote".`;
}


app.post("/api/chat", (req, res) => {
  const { message, lang } = req.body || {};
  if (!message || !String(message).trim()) {
    return res.status(400).json({ error: "Message is required" });
  }
  const reply = buildReply(String(message), lang || "both");
  return res.json({ reply, timestamp: new Date().toISOString() });
});


app.listen(PORT, () => {
  console.log(`Zara AI server running on port ${PORT}`);
});