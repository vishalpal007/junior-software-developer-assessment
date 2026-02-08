const express = require("express");
const multer = require("multer");
const parseDocument = require("../services/parser");
const extractFields = require("../services/extractor");
const routeClaim = require("../services/router");

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post("/upload", upload.single("file"), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: "No file uploaded" });
        }

        const text = await parseDocument(req.file);
        const extractedFields = extractFields(text);
        const routingResult = routeClaim(extractedFields);

        return res.json({
            extractedFields,
            missingFields: routingResult.missingFields,
            recommendedRoute: routingResult.route,
            reasoning: routingResult.reasoning
        });

    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
});

module.exports = router;
