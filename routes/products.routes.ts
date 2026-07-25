import express from 'express'
import {
  createProduct,
  getProductById,
  getProducts,
  updateProduct,
  deleteProduct,
} from '../controllers/products.controller.js'

const router = express.Router()

/**
 * @openapi
 * /products:
 *   get:
 *     summary: Retrieve a list of products
 *     description: Retrieve all products from the database, including related category information.
 *     tags: [Products]
 *     responses:
 *       200:
 *         description: Success
 */
router.get('/', getProducts)

/**
 * @openapi
 * /products/{id}:
 *   get:
 *     summary: Get a product by ID
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The product ID
 *     responses:
 *       200:
 *         description: Success
 */
router.get('/:id', getProductById)

/**
 * @openapi
 * /products:
 *   post:
 *     summary: Create a new product
 *     tags: [Products]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - categoryProductId
 *               - codeProduct
 *               - nameProduct
 *               - price
 *               - stock
 *             properties:
 *               categoryProductId:
 *                 type: integer
 *                 example: 1
 *               codeProduct:
 *                 type: string
 *                 example: "PROD-001"
 *               nameProduct:
 *                 type: string
 *                 example: "Mechanical Keyboard"
 *               price:
 *                 type: integer
 *                 example: 850000
 *               stock:
 *                 type: integer
 *                 example: 50
 *     responses:
 *       201:
 *         description: Success
 */
router.post('/', createProduct)

/**
 * @openapi
 * /products/{id}:
 *   put:
 *     summary: Update a product's details
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The product ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               categoryProductId:
 *                 type: integer
 *                 example: 1
 *               codeProduct:
 *                 type: string
 *                 example: "PROD-001"
 *               nameProduct:
 *                 type: string
 *                 example: "Mechanical Keyboard RGB"
 *               price:
 *                 type: integer
 *                 example: 900000
 *               stock:
 *                 type: integer
 *                 example: 45
 *     responses:
 *       200:
 *         description: Success
 */
router.put('/:id', updateProduct)

/**
 * @openapi
 * /products/{id}:
 *   delete:
 *     summary: Delete a product
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The product ID
 *     responses:
 *       200:
 *         description: Success
 */
router.delete('/:id', deleteProduct)

export default router
