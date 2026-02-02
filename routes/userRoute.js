import express from 'express'

const router = express.Router()

router.get("/", (req, res) => {
    res.send("Hello from /user path")
})

export default router