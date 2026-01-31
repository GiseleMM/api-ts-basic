import { Router } from "express";
import {
  blogById,
  createBlog,
  deleteBlog,
  listBlogs,
  updateBlog
} from "../controllers/blog.controller.js";

import { requireAuth } from "../middlewares/auth.middleware.js";
import upload from "../utils/uploader-custom.js";

const router = Router();

/**
 * @openapi
 * /api/v1/blogs:
 *   post:
 *     summary: Create blog
 *     tags:
 *       - Blog
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - content
 *             properties:
 *               title:
 *                 type: string
 *                 example: My first blog
 *               content:
 *                 type: string
 *                 example: Blog content here
 *               image:
 *                 type: string
 *                 format: binary
 *     responses:
 *       201:
 *         description: Blog created successfully
 *       400:
 *         description: Invalid request data
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */
router.post(
  "/blogs",
  requireAuth,
  upload.single("image"),
  createBlog
);

/**
 * @openapi
 * /api/v1/blogs:
 *   get:
 *     summary: List blogs
 *     tags:
 *       - Blog
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of blogs
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */
router.get(
  "/blogs",
  requireAuth,
  listBlogs
);

/**
 * @openapi
 * /api/v1/blogs/{id}:
 *   get:
 *     summary: Get blog by id
 *     tags:
 *       - Blog
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Blog ID
 *     responses:
 *       200:
 *         description: Blog found
 *       400:
 *         description: Invalid blog id
 *       404:
 *         description: Blog not found
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */
router.get(
  "/blogs/:id",
  requireAuth,
  blogById
);

/**
 * @openapi
 * /api/v1/blogs/{id}:
 *   patch:
 *     summary: Update blog by id
 *     tags:
 *       - Blog
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Blog ID
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *                 example: Updated title
 *               content:
 *                 type: string
 *                 example: Updated content
 *               image:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Blog updated successfully
 *       400:
 *         description: Invalid request data
 *       404:
 *         description: Blog not found
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */
router.patch(
  "/blogs/:id",
  requireAuth,
  upload.single("image"),
  updateBlog
);

/**
 * @openapi
 * /api/v1/blogs/{id}:
 *   delete:
 *     summary: Delete blog by id
 *     tags:
 *       - Blog
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Blog ID
 *     responses:
 *       200:
 *         description: Blog deleted successfully
 *       400:
 *         description: Invalid blog id
 *       404:
 *         description: Blog not found
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */
router.delete(
  "/blogs/:id",
  requireAuth,
  deleteBlog
);

export default router;
