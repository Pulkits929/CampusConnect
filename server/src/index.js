const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const authRoutes = require('./routes/auth')


const app = express()

app.use(cors({ origin: 'http://localhost:3000' }))
app.use(helmet())
app.use(express.json())
app.use('/api/auth', authRoutes)

app.get('/api/health', (req, res) => {
  res.json({ ok: true, message: 'Server is running' })
})

app.listen(5000, () => {
  console.log('Server running on http://localhost:5000')
})