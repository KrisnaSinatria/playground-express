import express from 'express'
import {
  createTechnician,
  getTechnicianById,
  getTechnicians,
  updateTechnician,
  deleteTechnician,
} from '../controllers/technicians.controller.js'

const router = express.Router()

/**
 * @openapi
 * /technicians:
 *   get:
 *     summary: Retrieve a list of technicians
 *     description: Retrieve a list of all technicians from the database.
 *     tags: [Technicians]
 *     responses:
 *       200:
 *         description: Success
 */
router.get('/', getTechnicians)

/**
 * @openapi
 * /technicians/{id}:
 *   get:
 *     summary: Get a technician by ID
 *     tags: [Technicians]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: The technician ID
 *     responses:
 *       200:
 *         description: Success
 */
router.get('/:id', getTechnicianById)

/**
 * @openapi
 * /technicians:
 *   post:
 *     summary: Create a new technician
 *     tags: [Technicians]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               userId:
 *                 type: integer
 *               username:
 *                 type: string
 *     responses:
 *       200:
 *         description: Success
 */
router.post('/', createTechnician)

/**
 * @openapi
 * /technicians/{id}:
 *   put:
 *     summary: Update a technician
 *     tags: [Technicians]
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
 *             properties:
 *               userId:
 *                 type: integer
 *               username:
 *                 type: string
 *     responses:
 *       201:
 *         description: Success
 */
router.put('/:id', updateTechnician)

/**
 * @openapi
 * /technicians/{id}:
 *   delete:
 *     summary: Delete a technician
 *     tags: [Technicians]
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
router.delete('/:id', deleteTechnician)

export default router

