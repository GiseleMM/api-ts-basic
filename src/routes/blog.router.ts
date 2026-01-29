import { Router} from "express";
import { blogById, createBlog, deleteBlog, listBlogs, updateBlog } from "../controllers/blog.controller.js";

const router=Router();

router.post("/blogs",createBlog);
router.get("/blogs",listBlogs);
router.get("/blogs/:id",blogById);
router.put("/blogs/:id",updateBlog);
router.delete("/blogs/:id",deleteBlog);
export default router;



