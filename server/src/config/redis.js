import { createClient } from 'redis'
import { config } from './index.js'
import { logger } from '../utils/logger.js'

export let redisClient

export const setupRedis = async () => {
  try {
    redisClient = createClient({
      url: `redis://${config.redis.host}:${config.redis.port}`
    })

    redisClient.on('error', (err) => logger.error('Redis Client Error', err))
    await redisClient.connect()
    
    logger.info('Redis Connected')
  } catch (error) {
    logger.error(`Redis Connection Error: ${error.message}`)
  }
}