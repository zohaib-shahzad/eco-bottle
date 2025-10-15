import { Product } from '../models/product.js'
import { redisClient } from '../config/redis.js'
import { logger } from '../utils/logger.js'

// Cache middleware
const cacheProducts = async (req, res, next) => {
  try {
    const cachedProducts = await redisClient.get('products')
    if (cachedProducts) {
      return res.json(JSON.parse(cachedProducts))
    }
    next()
  } catch (error) {
    next(error)
  }
}

const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find()
    await redisClient.setEx('products', 3600, JSON.stringify(products)) // Cache for 1 hour
    res.json(products)
  } catch (error) {
    logger.error('Error getting products:', error)
    res.status(500).json({ message: 'Error retrieving products' })
  }
}

const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
    if (!product) {
      return res.status(404).json({ message: 'Product not found' })
    }
    res.json(product)
  } catch (error) {
    logger.error('Error getting product:', error)
    res.status(500).json({ message: 'Error retrieving product' })
  }
}

const createProduct = async (req, res) => {
  try {
    const product = await Product.create(req.body)
    await redisClient.del('products') // Invalidate cache
    res.status(201).json(product)
  } catch (error) {
    logger.error('Error creating product:', error)
    res.status(400).json({ message: 'Error creating product' })
  }
}

const updateProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )
    if (!product) {
      return res.status(404).json({ message: 'Product not found' })
    }
    await redisClient.del('products') // Invalidate cache
    res.json(product)
  } catch (error) {
    logger.error('Error updating product:', error)
    res.status(400).json({ message: 'Error updating product' })
  }
}

const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id)
    if (!product) {
      return res.status(404).json({ message: 'Product not found' })
    }
    await redisClient.del('products') // Invalidate cache
    res.json({ message: 'Product deleted successfully' })
  } catch (error) {
    logger.error('Error deleting product:', error)
    res.status(500).json({ message: 'Error deleting product' })
  }
}

export { getAllProducts, getProductById, createProduct, updateProduct, deleteProduct, cacheProducts }