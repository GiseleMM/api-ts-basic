import { Router} from "express";
import { blogById, createBlog, deleteBlog, listBlogs, updateBlog } from "../controllers/blog.controller.js";

import { requireAuth } from "../middlewares/auth.middleware.js";
import upload from "../utils/uploader-custom.js";

const router=Router();

/**
 * @openapi
 * /api/v1/blogs:
 *   post:
 *     summary: Create Blog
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
 *             required: [title,content]
 *             properties:
 *               title:
 *                 type: string
 *               content:
 *                 type: string
 *               image:
 *                 type: string
 *                 format: binary  
 *   
 *     responses:
 *       201:
 *         description: ok create blog
 *       400:
 *         description: Bad request all field are required
 *       401:
 *         description: unauthorized    
 *       500:
 *         description: Internal server error
 */
router.post("/blogs",requireAuth,upload.single("image"),createBlog);

/**
 * @openapi
 * /api/v1/blogs:
 *   get:
 *     summary: List Blogs
 *     tags:
 *       - Blog
 *     requestBody:
 *       required: false
 *     responses:
 *       200:
 *         description: ok list of blogs
 *       401:
 *         description: unauthorized    
 *       500:
 *         description: Internal server error
 */
router.get("/blogs",requireAuth,listBlogs);

/**
 * @openapi
 * /api/v1/blogs/:id:
 *   get:
 *     summary:  Blog by id
 *     tags:
 *       - Blog
 *     parameters:
 *       - in: path
 *         name: id 
 *         required: true
 *         schema: 
 *           type: string        
 
 *     responses:
 *       200:
 *         description:  blog by id
 *       400:
 *         description: Bad request all field are required
 *       404:
 *         description: Not found blog
 *       401:
 *         description: unauthorized    
 *       500:
 *         description: Internal server error
 */
router.get("/blogs/:id",requireAuth,blogById);


/**
 * @openapi
 * /api/v1/blogs/:id:
 *   patch:
 *     summary:  update blog by id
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
 *             required: [title,content]
 *             properties:
 *               title:
 *                 type: string
 *               content:
 *                 type: string
 *               image:
 *                 type: string
 *                 format: binary                    
 *                
 *     parameters:
 *       - in: path
 *         name: id 
 *         required: true
 *         schema: 
 *           type: string        
 
 *     responses:
 *       200:
 *         description:  update blog by id
 *       400:
 *         description: Bad request all field are required
 *       404:
 *         description: Not found blog
 *       401:
 *         description: unauthorized    
 *       500:
 *         description: Internal server error
 */
router.patch("/blogs/:id",requireAuth,upload.single("image"),updateBlog);

/**
 * @openapi
 * /api/v1/blogs/:id:
 *   delete:
 *     summary:  delete blog by id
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
 *     responses:
 *       200:
 *         description:  delete blog by id
 *       400:
 *         description: Bad request all field are required
 *       404:
 *         description: Not found blog
 *       401:
 *         description: unauthorized    
 *       500:
 *         description: Internal server error
 */
router.delete("/blogs/:id",requireAuth,deleteBlog);
export default router;



