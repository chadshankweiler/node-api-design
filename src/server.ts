import express from "express"

const app = express();

app.get("/health", (req, res) => {
    res.status(201).json({
        status: 'OK',
        timestamp: new Date().toISOString(),
        service: 'Habit Tracker API',
    })
})

export { app }

export default app


