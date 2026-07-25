import express from 'express'
import {
  createSupplier,
  getSupplierById,
  getSuppliers,
  updateSupplier,
  deleteSupplier,
} from '../controllers/suppliers.controller.js'

const router = express.Router()

/**
 * @openapi
 * /suppliers:
 *   get:
 *     summary: Retrieve a list of suppliers
 *     description: Retrieve all registered suppliers.
 *     tags: [Suppliers]
 *     responses:
 *       200:
 *         description: Success
 */
router.get('/', getSuppliers)

/**
 * @openapi
 * /suppliers/{id}:
 *   get:
 *     summary: Get a supplier by ID
 *     tags: [Suppliers]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The supplier ID
 *     responses:
 *       200:
 *         description: Success
 */
router.get('/:id', getSupplierById)

/**
 * @openapi
 * /suppliers:
 *   post:
 *     summary: Create a new supplier
 *     tags: [Suppliers]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - address
 *               - phoneNumber
 *             properties:
 *               name:
 *                 type: string
 *               address:
 *                 type: string
 *               phoneNumber:
 *                 type: string
 *     responses:
 *       201:
 *         description: Success
 */
router.post('/', createSupplier)

/**
 * @openapi
 * /suppliers/{id}:
 *   put:
 *     summary: Update a supplier's details
 *     tags: [Suppliers]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The supplier ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               address:
 *                 type: string
 *               phoneNumber:
 *                 type: string
 *     responses:
 *       200:
 *         description: Success
 */
router.put('/:id', updateSupplier)

/**
 * @openapi
 * /suppliers/{id}:
 *   delete:
 *     summary: Delete a supplier
 *     tags: [Suppliers]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The supplier ID
 *     responses:
 *       200:
 *         description: Success
 */
router.delete('/:id', deleteSupplier)

export default router
