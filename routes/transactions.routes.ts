import express from 'express'
import {
  createTransaction,
  getTransactionById,
  getTransactions,
  deleteTransaction,
} from '../controllers/transactions.controller.js'

const router = express.Router()

/**
 * @openapi
 * /transactions:
 *   get:
 *     summary: Retrieve a list of transactions
 *     description: Retrieve all processed transactions including transaction items and products.
 *     tags: [Transactions]
 *     responses:
 *       200:
 *         description: Success
 */
router.get('/', getTransactions)

/**
 * @openapi
 * /transactions/{id}:
 *   get:
 *     summary: Get a transaction by ID
 *     tags: [Transactions]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The transaction ID
 *     responses:
 *       200:
 *         description: Success
 */
router.get('/:id', getTransactionById)

/**
 * @openapi
 * /transactions:
 *   post:
 *     summary: Create a new transaction (Atomically updates stock)
 *     tags: [Transactions]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - paidAmount
 *               - items
 *             properties:
 *               paidAmount:
 *                 type: integer
 *                 example: 2000000
 *               items:
 *                 type: array
 *                 items:
 *                   type: object
 *                   required:
 *                     - productId
 *                     - quantity
 *                   properties:
 *                     productId:
 *                       type: integer
 *                       example: 1
 *                     quantity:
 *                       type: integer
 *                       example: 2
 *     responses:
 *       201:
 *         description: Success
 */
router.post('/', createTransaction)

/**
 * @openapi
 * /transactions/{id}:
 *   delete:
 *     summary: Delete a transaction log
 *     tags: [Transactions]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The transaction ID
 *     responses:
 *       200:
 *         description: Success
 */
router.delete('/:id', deleteTransaction)

export default router
