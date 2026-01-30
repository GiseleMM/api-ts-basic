import { Router } from "express";
import { login, register } from "../controllers/auth.controller.js";
const router=Router();

/**
 * @openapi
 * /api/v1/auth/register:
 *   post:
 *     summary: Register a new user
 *     tags:
 *       - Auth
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - password
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       201:
 *         description: Created
 *       400:
 *         description: Bad request
 *       409:
 *         description: Conflict, email already registered
 *       500:
 *         description: Internal server error
 */
router.post("/auth/register", register);


/**
 * @openapi
 * /api/v1/auth/login:
 *   post:
 *     summary: Login user
 *     tags:
 *       - Auth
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
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: ok login
 *       400:
 *         description: Bad request all field are required
 *       404:
 *         description: Not found user
 *       401:
 *         description: unauthorized    
 *       500:
 *         description: Internal server error
 */
router.post("/auth/login", login);


export default router;