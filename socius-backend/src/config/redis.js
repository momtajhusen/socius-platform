const Redis = require('ioredis')
const logger = require('../utils/logger')

let client = null

const connectRedis = () => {
  client = new Redis(process.env.REDIS_URL, {
    maxRetriesPerRequest: 3,
    lazyConnect: true,
  })

  client.on('connect', () => {
    logger.info('Redis connected')
  })

  client.on('error', (err) => {
    logger.error('Redis error:', err)
  })

  client.on('reconnecting', () => {
    logger.warn('Redis reconnecting...')
  })

  return client
}

const getRedis = () => {
  if (!client) throw new Error('Redis not initialized. Call connectRedis() first.')
  return client
}

// ─── Helper methods ───────────────────────────────────────

/**
 * Key set karo with expiry (seconds)
 */
const setEx = async (key, seconds, value) => {
  return getRedis().setex(key, seconds, JSON.stringify(value))
}

/**
 * Key get karo
 */
const get = async (key) => {
  const data = await getRedis().get(key)
  if (!data) return null
  try {
    return JSON.parse(data)
  } catch {
    return data
  }
}

/**
 * Key delete karo
 */
const del = async (key) => {
  return getRedis().del(key)
}

/**
 * Key exist karo check
 */
const exists = async (key) => {
  return getRedis().exists(key)
}

/**
 * Rate limit check — X requests per window
 * Returns { allowed: bool, remaining: number }
 */
const rateLimit = async (key, maxRequests, windowSeconds) => {
  const redis = getRedis()
  const current = await redis.incr(key)

  if (current === 1) {
    await redis.expire(key, windowSeconds)
  }

  return {
    allowed: current <= maxRequests,
    remaining: Math.max(0, maxRequests - current),
    total: current,
  }
}

const disconnectRedis = async () => {
  if (client) {
    await client.quit()
    logger.info('Redis disconnected cleanly')
  }
}

module.exports = {
  connectRedis,
  getRedis,
  setEx,
  get,
  del,
  exists,
  rateLimit,
  disconnectRedis,
}
