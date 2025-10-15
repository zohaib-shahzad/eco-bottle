import express from 'express'
import { authenticate } from '../middleware/auth.js'
import { isAdmin } from '../middleware/roles.js'
import {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  cacheProducts
} from '../controllers/productController.js'

const router = express.Router()

router
  .route('/')
  .get(cacheProducts, getAllProducts)
  .post(authenticate, isAdmin, createProduct)

router
  .route('/:id')
  .get(getProductById)
  .put(authenticate, isAdmin, updateProduct)
  .delete(authenticate, isAdmin, deleteProduct)

export default router