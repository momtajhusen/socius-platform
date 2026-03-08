const http = require('http')
const path = require('path')
const express = require('express')
const cors = require('cors')
const morgan = require('morgan')
require('dotenv').config()

const { connectDB } = require('./src/config/db')
const { initFirebase } = require('./src/config/firebase')
const { initSocket } = require('./src/config/socket')
const { connectRedis } = require('./src/config/redis')
const routes = require('./src/routes')
const { notFoundHandler, errorHandler } = require('./src/middlewares/errorHandler')
const User = require('./src/models/User')

const app = express()

const rawOrigins = process.env.ALLOWED_ORIGINS
const corsOrigin =
  !rawOrigins || rawOrigins === '*'
    ? '*'
    : rawOrigins.split(',')

app.use(cors({ origin: corsOrigin }))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'))

app.use('/uploads/documents', express.static(path.join(__dirname, 'uploads/documents')))
app.use('/uploads/selfies', express.static(path.join(__dirname, 'uploads/selfies')))

app.use('/api', routes)

app.use(notFoundHandler)
app.use(errorHandler)

const port = process.env.PORT || 8000

const runStartupMigrations = async () => {
  try {
    await User.updateMany({ email: null }, { $unset: { email: '' } })
  } catch (err) {
    console.error('Startup migration failed', err)
  }
}

const start = async () => {
  await connectDB()

  try {
    const redis = connectRedis()
    // Optional: wait for connect to verify
  } catch (err) {
    console.error('Redis init failed (non-fatal for dev if handling offline)', err)
  }
  
  await runStartupMigrations()

  try {
    initFirebase()
  } catch (err) {
    console.error('Firebase init failed at startup', err)
  }

  const server = http.createServer(app)
  initSocket(server)

  server.listen(port, () => {
    console.log(`Socius backend listening on port ${port}`)
  })
}

start().catch((err) => {
  console.error('Failed to start server', err)
  process.exit(1)
})
