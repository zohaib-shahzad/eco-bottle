import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import compression from 'compression'
import morgan from 'morgan'
import { rateLimit } from 'express-rate-limit'
import { config } from './config/index.js'
import { connectDB } from './config/database.js'
import { setupRedis } from './config/redis.js'
import { errorHandler } from './middleware/errorHandler.js'
import { logger } from './utils/logger.js'

// Import routes
import productRoutes from './routes/products.js'
import authRoutes from './routes/auth.js'
import newsletterRoutes from './routes/newsletter.js'
import healthRoutes from './routes/health.js'

const app = express()

// Connect to MongoDB
connectDB()

// Initialize Redis
setupRedis()

// Middleware
app.use(cors())
app.use(helmet())
app.use(compression())
app.use(express.json())
app.use(morgan('combined', { stream: { write: message => logger.info(message.trim()) } }))

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
})
app.use(limiter)

// Routes
app.use('/api/products', productRoutes)
app.use('/api/auth', authRoutes)
app.use('/api/newsletter', newsletterRoutes)
app.use('/api/health', healthRoutes)

// Error handling
app.use(errorHandler)

const PORT = 5001

app.listen(PORT, () => {
  logger.info(`Server running on port ${PORT}`)
})