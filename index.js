const express = require("express");
const claimRoutes = require("./routes/claim");

const app = express();

// Body parser
app.use(express.json());

// Routes
app.use("/api/claims", claimRoutes);

// ❗ Global Error Handler (IMPORTANT)
app.use((err, req, res, next) => {
    const statusCode = res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;

    res.status(statusCode).json({
        success: false,
        message: err.message || "Internal Server Error"
    });
});

// ❗ 404 Handler (Optional but Good Practice)
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
