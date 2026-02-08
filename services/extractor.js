function normalizeText(text) {
    return text
        .replace(/\r/g, "")
        .replace(/\n{2,}/g, "\n")
        .replace(/[ \t]{2,}/g, " ")
        .trim();
}

function extractField(text, patterns) {
    for (const pattern of patterns) {
        const match = text.match(pattern);
        if (match && match[1]) {
            const value = match[1].trim();
            if (value && value.length > 2) {
                return value;
            }
        }
    }
    return null;
}

function extractFields(rawText) {
    const text = normalizeText(rawText);

    return {
        // POLICY INFO
        policyNumber: extractField(text, [
            /POLICY NUMBER\s*\n([A-Z0-9\-]+)/i,
            /POLICY NUMBER\s*[:\-]?\s*([A-Z0-9\-]+)/i
        ]),

        policyholderName: extractField(text, [
            /NAME OF INSURED.*?\n([A-Z ,.'-]+)/i
        ]),

        effectiveDates: extractField(text, [
            /EFFECTIVE DATES?\s*[:\-]?\s*(.*)/i
        ]),

        // INCIDENT INFO
        incidentDate: extractField(text, [
            /DATE OF LOSS.*?\n([0-9\/\-]+)/i
        ]),

        incidentTime: extractField(text, [
            /DATE OF LOSS AND TIME.*?(AM|PM)/i
        ]),

        incidentLocation: extractField(text, [
            /LOCATION OF LOSS.*?\n(.*)/i,
            /CITY, STATE, ZIP:\s*(.*)/i
        ]),

        description: extractField(text, [
            /DESCRIPTION OF ACCIDENT\s*\n([\s\S]{20,300})/i
        ]),

        // PARTIES
        claimant: extractField(text, [
            /NAME OF INSURED.*?\n([A-Z ,.'-]+)/i
        ]),

        contactDetails: extractField(text, [
            /PHONE.*?\n([0-9\-() ]{8,})/i
        ]),

        // ASSET
        assetType: "Vehicle",

        assetId: extractField(text, [
            /V\.I\.N\.:\s*([A-Z0-9]+)/i,
            /PLATE NUMBER\s*\n([A-Z0-9]+)/i
        ]),

        estimatedDamage: extractField(text, [
            /ESTIMATE AMOUNT\s*\n([0-9,]+)/i
        ]),

        // OTHER
        claimType: extractField(text, [
            /AUTOMOBILE LOSS NOTICE/i
        ]) ? "vehicle" : null,

        attachments: "ACORD Form",

        initialEstimate: extractField(text, [
            /ESTIMATE AMOUNT\s*\n([0-9,]+)/i
        ])
    };
}

module.exports = extractFields;
