const keywords = require("../utils/keywords");

const mandatoryFields = [
    "policyNumber",
    "policyholderName",
    "incidentDate",
    "description",
    "claimType",
    "estimatedDamage",
    "initialEstimate"
];

function routeClaim(fields) {
    const missingFields = mandatoryFields.filter(field => !fields[field]);

    if (missingFields.length > 0) {
        return {
            route: "Manual Review",
            missingFields,
            reasoning: "One or more mandatory claim fields are missing and require human validation."
        };
    }

    const descriptionText = fields.description.toLowerCase();
    const hasFraudKeyword = keywords.some(k => descriptionText.includes(k));

    if (hasFraudKeyword) {
        return {
            route: "Investigation Flag",
            missingFields: [],
            reasoning: "The incident description contains potential fraud indicators."
        };
    }

    if (fields.claimType.toLowerCase() === "injury") {
        return {
            route: "Specialist Queue",
            missingFields: [],
            reasoning: "Claims involving injuries require specialist handling."
        };
    }

    if (Number(fields.estimatedDamage) < 25000) {
        return {
            route: "Fast-track",
            missingFields: [],
            reasoning: "Estimated damage is below the fast-track processing threshold."
        };
    }

    return {
        route: "Standard Processing",
        missingFields: [],
        reasoning: "Claim meets standard processing criteria."
    };
}

module.exports = routeClaim;
