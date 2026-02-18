const mongoose = require("mongoose");

const campaignSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true,
        enum: [
            "Social Awareness",
            "Product Marketing",
            "Political Outreach",
            "NGO Fundraising",
            "College Event Promotion"
        ]
    },
    reach: {
        type: Number,
        required: true
    },
    clicks: {
        type: Number,
        required: true
    },
    conversions: {
        type: Number,
        required: true
    },
    engagement: {
        type: Number,
        required: true
    },
    score: {
        type: Number
    },
    status: {
        type: String
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("Campaign", campaignSchema);
