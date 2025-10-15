import { logger } from '../utils/logger.js'

export const subscribe = async (req, res) => {
  try {
    const { email } = req.body

    if (!email) {
      return res.status(400).json({ message: 'Email is required' })
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: 'Invalid email format' })
    }

    // TODO: Add email to newsletter list (you can implement database storage here)
    logger.info(`Newsletter subscription request for email: ${email}`)

    res.status(200).json({
      message: 'Successfully subscribed to newsletter'
    })
  } catch (error) {
    logger.error('Newsletter subscription error:', error)
    res.status(500).json({
      message: 'Error subscribing to newsletter'
    })
  }
}