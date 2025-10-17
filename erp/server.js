
import express from "express";
import axios from "axios";
import mysql from "mysql2/promise";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(
  cors({
    origin: ["http://localhost:3001", "http://localhost:5173"], // Allow both dev ports
    methods: ["GET", "POST"],
  })
);

// === API to Fetch Reports Overview (Total Sales per Quarter) ===
app.get("/reports-overview/:manufacturerId", async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT CONCAT('Q', QUARTER(sale_date)) AS quarter, SUM(amount) AS revenue
       FROM sales
       WHERE manufacturer_id = ?
       GROUP BY quarter, QUARTER(sale_date)
       ORDER BY QUARTER(sale_date)`,
      [req.params.manufacturerId]
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

app.get("/sales-overview/:manufacturerId", async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT DATE_FORMAT(sale_date, '%b') AS month, SUM(amount) AS sales
       FROM sales
       WHERE manufacturer_id = ?
       GROUP BY month, MONTH(sale_date)
       ORDER BY MONTH(sale_date)`,
      [req.params.manufacturerId]
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// === API to Fetch Top Products by Quantity ===
app.get("/top-products/:manufacturerId", async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT product_name AS name, quantity AS value FROM stocks WHERE manufacturer_id = ? ORDER BY quantity DESC LIMIT 10`,
      [req.params.manufacturerId]
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// === API to Fetch Manufacturers (Customers) ===
app.get("/manufacturers", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT id, company_name, whatsapp_number FROM manufacturers ORDER BY id DESC");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// === API to Fetch Bills ===
app.get("/bills/:manufacturerId", async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT * FROM bills WHERE manufacturer_id = ? ORDER BY id DESC",
      [req.params.manufacturerId]
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// === API to Fetch Orders ===
app.get("/orders/:manufacturerId", async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT * FROM orders WHERE manufacturer_id = ? ORDER BY created_at DESC",
      [req.params.manufacturerId]
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// === API to Fetch Stocks ===
app.get("/stocks/:manufacturerId", async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT * FROM stocks WHERE manufacturer_id = ? ORDER BY product_name ASC",
      [req.params.manufacturerId]
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// === WhatsApp API Credentials ===
const VERIFY_TOKEN = "my_verify_token";
const PAGE_ACCESS_TOKEN = "EAAV4O90QwqUBPtFkX2dqqZC5ap2ViRyxjNVj5sMGYWi8aNVeWhdJFTZA3FcCboRlg3n9regYDbw7oSZCscNZBBEGYhN9UVsPYKZBAHBDzluN4ZBNOFT68gZCgffvQpcaXKnESnNavSZChqZBW8yv9JA88ZBnCMJMrgynmZBiQ15ZBAag81V7b6STDaJI5gwt6b0HixMOnZAxip7CkxSQ41I3DzfgTHkJiZBBVnSF8hYxG5On3VpwZDZD";
const PHONE_NUMBER_ID = "707187839154699";

// === Database Connection ===
const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "QW@12ertyu",
  database: "erp_system",
});

// === Webhook Verification ===
app.get("/webhook", (req, res) => {
  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  if (mode === "subscribe" && token === VERIFY_TOKEN) {
    console.log("✅ Webhook verified!");
    return res.status(200).send(challenge);
  } else {
    console.log("❌ Webhook verification failed.");
    return res.sendStatus(403);
  }
});

// === Handle Incoming WhatsApp Messages ===
app.post("/webhook", async (req, res) => {
  try {
    if (!req.body.object) return res.sendStatus(400);

    const entry = req.body.entry?.[0];
    const changes = entry?.changes?.[0];
    const message = changes?.value?.messages?.[0];

    if (!message) return res.sendStatus(200);

    const from = message.from;
    const text = message.text?.body?.trim();
    console.log("📩 Message from", from, ":", text);

    // --- Step 1: Check manufacturer registration ---
    const [rows] = await db.query(
      "SELECT * FROM manufacturers WHERE whatsapp_number = ?",
      [from]
    );

    let manufacturerId;
    if (rows.length === 0) {
      // First-time user: ask for company name
      // If the message is a greeting or short text, ask for company name
      const greetings = ["hi", "hello", "hey", "start", "begin"];
      if (greetings.includes(text.toLowerCase())) {
        await sendMessage(from, "👋 Welcome! Please enter your company name to continue.");
        return res.sendStatus(200);
      } else if (text.length < 3) {
        await sendMessage(from, "👋 Please enter your company name to continue.");
        return res.sendStatus(200);
      } else {
        // Register company and show menu
        await db.query(
          "INSERT INTO manufacturers (company_name, whatsapp_number) VALUES (?, ?)",
          [text, from]
        );
        manufacturerId = (
          await db.query(
            "SELECT id FROM manufacturers WHERE whatsapp_number = ?",
            [from]
          )
        )[0][0].id;
        const welcomeMsg = `✅ Company "${text}" registered!\nWhat would you like to do?\n1️⃣ Order Product\n2️⃣ Check Stock\n3️⃣ Track Order\nType 'Exit' to end the chat.`;
        await sendMessage(from, welcomeMsg);
        return res.sendStatus(200);
      }
    } else {
      manufacturerId = rows[0].id;
    }

    // --- Step 2: Handle Exit Commands ---
    const exitKeywords = ["thanks", "thank you", "bye", "exit", "stop"];
    if (exitKeywords.includes(text.toLowerCase())) {
      const reply = "👋 Thank you! Chat ended. See you next time!";
      // Do not log exit/small talk
      await sendMessage(from, reply);
      return res.sendStatus(200);
    }

    // --- Step 3: Handle Queries ---
    let botReply = "";
    let queryType = null;

    // Order Product: "Order 10 units of Widget"
    const orderRegex = /^order\s+(\d+)\s+units?\s+of\s+(.+)$/i;
    const stockRegex = /^check\s+stock\s+of\s+(.+)$/i;
    const trackRegex = /^track\s+order\s+#?(\d+)$/i;

    if (orderRegex.test(text)) {
      const match = text.match(orderRegex);
      const quantity = match[1];
      const product = match[2];
      // Here you would insert order logic
      botReply = `📝 Order placed for ${quantity} units of ${product}. Our team will contact you soon.`;
      queryType = "order";
    } else if (stockRegex.test(text)) {
      const match = text.match(stockRegex);
      const product = match[1];
      const [stockRows] = await db.query(
        "SELECT quantity FROM stocks WHERE manufacturer_id = ? AND product_name = ?",
        [manufacturerId, product]
      );
      if (stockRows.length) {
        botReply = `📦 Stock for ${product}: ${stockRows[0].quantity} units available.`;
      } else {
        botReply = `📦 No stock data found for ${product}.`;
      }
      queryType = "stock";
    } else if (trackRegex.test(text)) {
      const match = text.match(trackRegex);
      const orderId = match[1];
      // Here you would fetch order status
      botReply = `🚚 Order #${orderId} is being processed. You will receive updates soon.`;
      queryType = "track";
    } else if (["1", "2", "3"].includes(text)) {
      // Menu shortcuts
      if (text === "1") {
        botReply = `To order, type: Order <quantity> units of <product>\nExample: Order 10 units of Widget`;
      } else if (text === "2") {
        botReply = `To check stock, type: Check stock of <product>\nExample: Check stock of Widget`;
      } else if (text === "3") {
        botReply = `To track order, type: Track order #<orderId>\nExample: Track order #123`;
      }
      // Do not log menu shortcuts
      await sendMessage(from, botReply);
      return res.sendStatus(200);
    } else {
      botReply = `Hi.\nYou can:\n1️⃣ Order Product\n2️⃣ Check Stock\n3️⃣ Track Order\nType 'Exit' to end chat.`;
      // Do not log unknown/small talk
      await sendMessage(from, botReply);
      return res.sendStatus(200);
    }

    // --- Step 4: Save Query Log + Send Reply ---
    if (queryType) {
      await saveAndSendQueryLog(manufacturerId, from, text, botReply, queryType);
    }

    res.sendStatus(200);
  } catch (err) {
    console.error("❌ Error:", err.response?.data || err.message);
    res.sendStatus(500);
  }
});

// === Helper to Send Message ===
async function sendMessage(to, body) {
  await axios.post(
    `https://graph.facebook.com/v17.0/${PHONE_NUMBER_ID}/messages`,
    {
      messaging_product: "whatsapp",
      to,
      text: { body },
    },
    { headers: { Authorization: `Bearer ${PAGE_ACCESS_TOKEN}` } }
  );
}

// === Helper to Save Query Log + Send ===
async function saveAndSendQueryLog(manufacturerId, from, userMessage, botReply, queryType) {
  await db.query(
    "INSERT INTO whatsapp_logs (manufacturer_id, user_number, user_message, bot_reply, query_type) VALUES (?, ?, ?, ?, ?)",
    [manufacturerId, from, userMessage, botReply, queryType]
  );
  await sendMessage(from, botReply);
}

// === API to Fetch Logs for Dashboard ===
app.get("/logs/:manufacturerId", async (req, res) => {
  try {
    // Only return query-type logs
    const [rows] = await db.query(
      "SELECT * FROM whatsapp_logs WHERE manufacturer_id = ? AND query_type IS NOT NULL ORDER BY created_at DESC",
      [req.params.manufacturerId]
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
