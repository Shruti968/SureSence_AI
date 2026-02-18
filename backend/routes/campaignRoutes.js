const express = require("express");
const router = express.Router();
const Campaign = require("../models/Campaign");

// 🎯 Score Calculation Function
function calculateScore({ reach, clicks, conversions, engagement }) {
    
    const engagementRate = reach > 0 ? (engagement / reach) * 100 : 0;
    const clickThroughRate = reach > 0 ? (clicks / reach) * 100 : 0;
    const conversionRate = clicks > 0 ? (conversions / clicks) * 100 : 0;

    // Weighted scoring system
    const score =
        (engagementRate * 0.30) +
        (clickThroughRate * 0.25) +
        (conversionRate * 0.35) +
        (reach * 0.0001 * 0.10);

    return Math.round(score);
}

// 🚀 Create Campaign
router.post("/create", async (req, res) => {
    try {
        const { name, category, reach, clicks, conversions, engagement } = req.body;

        const score = calculateScore({ reach, clicks, conversions, engagement });

        let status = "Needs Improvement";
        if (score >= 75) status = "Excellent";
        else if (score >= 50) status = "Good";

        const campaign = new Campaign({
            name,
            category,
            reach,
            clicks,
            conversions,
            engagement,
            score,
            status
        });

        await campaign.save();

        res.status(201).json({
            message: "Campaign Created Successfully",
            campaign
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 📊 Get All Campaigns
router.get("/all", async (req, res) => {
    try {
        const campaigns = await Campaign.find().sort({ createdAt: -1 });
        res.json(campaigns);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;

