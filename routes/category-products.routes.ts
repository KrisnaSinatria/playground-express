import express from 'express'
import {
  createCategoryProduct,
  getCategoryProductById,
  getCategoryProducts,
  updateCategoryProduct,
  deleteCategoryProduct,
} from '../controllers/category-products.controller.js'

const router = express.Router()

/**
 * @openapi
 * /category-products:
 *   get:
 *     summary: Retrieve a list of category-products
 *     description: Retrieve a list of all category-products from the database.
 *     tags: [Category-products]
 *     responses:
 *       200:
 *         description: Success
 */
router.get('/', getCategoryProducts)

/**
 * @openapi
 * /category-products/{id}:
 *   get:
 *     summary: Get a category-products by ID
 *     tags: [Category-products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The category-products ID
 *     responses:
 *       200:
 *         description: Success
 */
router.get('/:id', getCategoryProductById)

/**
 * @openapi
 * /category-products:
 *   post:
 *     summary: Create a new category-products
 *     tags: [Category-products]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *     responses:
 *       200:
 *         description: Success
 */
router.post('/', createCategoryProduct)

/**
 * @openapi
 * /category-products/{id}:
 *   put:
 *     summary: Update a category-products
 *     tags: [Category-products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *     responses:
 *       201:
 *         description: Success
 */
router.put('/:id', updateCategoryProduct)

/**
 * @openapi
 * /category-products/{id}:
 *   delete:
 *     summary: Delete a category-products
 *     tags: [Category-products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Success
 */
router.delete('/:id', deleteCategoryProduct)

export default router

