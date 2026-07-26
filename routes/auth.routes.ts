import express from 'express'
import { login, logout } from '../controllers/auth.controller.js'
import { requireAuth } from '../middlewares/auth.middleware.js'

const router = express.Router()

/**
 * @openapi
 * /auth/login:
 *   post:
 *     summary: Log in to get an access token
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 example: "admin@example.com"
 *               password:
 *                 type: string
 *                 example: "securepassword"
 *     responses:
 *       200:
 *         description: Success
 */
router.post('/login', login)

/**
 * @openapi
 * /auth/logout:
 *   post:
 *     summary: Log out from the application
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Success
 */
router.post('/logout', requireAuth, logout)

export default router
