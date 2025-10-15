import express from 'express'
import { subscribe } from '../controllers/newsletterController.js'
import { rateLimiter } from '../middleware/rateLimiter.js'

const router = express.Router()

router.post('/subscribe', rateLimiter, subscribe)

export default router