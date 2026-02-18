const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname+"/../frontend"));

/* ================== DATABASE CONNECTION ================== */

mongoose.connect(
  "mongodb+srv://patilshruti1002_db_user:shruti10@cluster0.p5sapte.mongodb.net/CampaignIQ?retryWrites=true&w=majority"
)
.then(() => console.log("✅ MongoDB Connected"))
.catch((err) => console.log("❌ Mongo Error:", err));


/* ================== SCHEMA ================== */

const campaignSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: String,
  reach: Number,
  clicks: Number,
  conversions: Number,
  engagement: Number,

  ctr: Number,
  cvr: Number,
  engagementRate: Number,

  score: Number,
  status: String,

  createdAt: { type: Date, default: Date.now }
});

const Campaign = mongoose.model("Campaign", campaignSchema);


/* ================== ROUTES ================== */

// Home route
app.get("/", (req, res) => {
  res.sendFile(__dirname + "/frontend/index.html");
});

// Create Campaign with AI Analysis
app.post("/api/campaign/create", async (req, res) => {
  try {
    const { name, category, reach, clicks, conversions, engagement } = req.body;

    if (!name || !reach || !clicks || !conversions || !engagement) {
      return res.status(400).json({ error: "All fields are required" });
    }

    // KPI Calculations
    const ctr = (clicks / reach) * 100;
    const cvr = (conversions / clicks) * 100;
    const engagementRate = (engagement / reach) * 100;

    const performanceIndex =
      ctr * 0.35 +
      cvr * 0.4 +
      engagementRate * 0.25;

    const score = Math.min(Math.round(performanceIndex), 100);

    let status;
    if (score >= 75) status = "High Growth Potential 🚀";
    else if (score >= 50) status = "Moderate Optimization Required ⚡";
    else status = "High Risk Campaign ⚠";

    const campaign = new Campaign({
      name,
      category,
      reach,
      clicks,
      conversions,
      engagement,
      ctr,
      cvr,
      engagementRate,
      score,
      status
    });

    await campaign.save();

    res.json({
      message: "Campaign analyzed successfully",
      campaign
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Analytics Route
app.get("/api/analytics", async (req, res) => {
  const campaigns = await Campaign.find();

  const totalCampaigns = campaigns.length;

  const avgScore =
    campaigns.reduce((sum, c) => sum + c.score, 0) / (totalCampaigns || 1);

  const highPerforming =
    campaigns.filter(c => c.score >= 75).length;

  res.json({
    totalCampaigns,
    averagePerformanceScore: Math.round(avgScore),
    highPerformingCampaigns: highPerforming
  });
});


/* ================== SERVER ================== */

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});







