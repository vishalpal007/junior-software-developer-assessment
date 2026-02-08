const fs = require("fs");
const pdfParse = require("pdf-parse");

async function parseDocument(file) {
    const buffer = fs.readFileSync(file.path);

    if (file.mimetype === "application/pdf") {
        const data = await pdfParse(buffer);
        return data.text;
    }

    if (file.mimetype === "text/plain") {
        return buffer.toString("utf-8");
    }

    throw new Error("Unsupported file format");
}

module.exports = parseDocument;
