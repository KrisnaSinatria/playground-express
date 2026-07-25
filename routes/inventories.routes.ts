import express from 'express'
import {
  createInventory,
  getInventoryById,
  getInventories,
  updateInventory,
  deleteInventory,
} from '../controllers/inventories.controller.js'

const router = express.Router()

/**
 * @openapi
 * /inventories:
 *   get:
 *     summary: Retrieve a list of inventories
 *     description: Retrieve all inventory logs from the database, including related products and suppliers.
 *     tags: [Inventories]
 *     responses:
 *       200:
 *         description: Success
 */
router.get('/', getInventories)

/**
 * @openapi
 * /inventories/{id}:
 *   get:
 *     summary: Get an inventory record by ID
 *     tags: [Inventories]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The inventory record ID
 *     responses:
 *       200:
 *         description: Success
 */
router.get('/:id', getInventoryById)

/**
 * @openapi
 * /inventories:
 *   post:
 *     summary: Create a new inventory record
 *     tags: [Inventories]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - productId
 *               - stock
 *               - orderDate
 *               - operation
 *             properties:
 *               productId:
 *                 type: integer
 *               supplierId:
 *                 type: integer
 *                 nullable: true
 *               stock:
 *                 type: integer
 *               orderDate:
 *                 type: string
 *                 format: date-time
 *                 example: "2026-07-25T15:10:00Z"
 *               operation:
 *                 type: string
 *                 example: "IN"
 *     responses:
 *       201:
 *         description: Success
 */
router.post('/', createInventory)

/**
 * @openapi
 * /inventories/{id}:
 *   put:
 *     summary: Update an inventory record's details
 *     tags: [Inventories]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The inventory ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               productId:
 *                 type: integer
 *               supplierId:
 *                 type: integer
 *                 nullable: true
 *               stock:
 *                 type: integer
 *               orderDate:
 *                 type: string
 *                 format: date-time
 *                 example: "2026-07-25T15:10:00Z"
 *               operation:
 *                 type: string
 *                 example: "OUT"
 *     responses:
 *       200:
 *         description: Success
 */
router.put('/:id', updateInventory)

/**
 * @openapi
 * /inventories/{id}:
 *   delete:
 *     summary: Delete an inventory record
 *     tags: [Inventories]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The inventory ID
 *     responses:
 *       200:
 *         description: Success
 */
router.delete('/:id', deleteInventory)

export default router
