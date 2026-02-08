# Autonomous Insurance Claims Processing Agent (Backend)

## Overview
This Node.js backend processes First Notice of Loss (FNOL) documents and automatically extracts key insurance claim data, validates mandatory fields, and recommends routing based on business rules.

## How It Works
1. Accepts PDF or TXT documents via REST API
2. Extracts structured claim data using regex
3. Identifies missing mandatory fields
4. Applies routing rules
5. Returns a clean JSON response

## Installation
```bash
npm install express multer pdf-parse express-async-handler
node index.js
