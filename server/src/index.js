require('dotenv').config()
const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const authRoutes = require('./routes/auth')
const eventRoutes = require('./routes/events')

const app = express()

app.use(cors({ origin: 'http://localhost:3000' }))
app.use(helmet())
app.use(express.json())

app.use('/api/auth', authRoutes)
app.use('/api/events', eventRoutes)

app.get('/api/health', (req, res) => {
  res.json({ ok: true, message: 'Server is running' })
})

const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})