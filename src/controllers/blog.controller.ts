import type { Request, NextFunction, Response } from "express";
import { BadRequestError } from "../errors/bad-request.error.js";
import type { AuthRequest } from "../middlewares/auth.middleware.js";
import { UnauthorizationError } from "../errors/unauthorization.error.js";
import { Blog } from "../models/blog.model.js";
import { NotFoundError } from "../errors/not-found.error.js";
import fs from "fs";
import path from "node:path";

export async function createBlog(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    console.log("create blog");
    const { title, content } = req.body as { title: string; content: string };
    if (!title || !content)
      throw new BadRequestError("title and content are required");

    if (!req.userId) throw new UnauthorizationError();

    const userId = req.userId;
    console.log("userId", userId);

    const imageUrl = req.file ? `/uploads/${req.file.filename}` : "";
    console.log("image", imageUrl);
    const newBlog = await Blog.create({
      title,
      content,
      user_id: userId,
      image_url: imageUrl,
    });
    return res
      .status(201)
      .json({ ok: true, msg: "create  blog", data: newBlog });
  } catch (error) {
    next(error);
  }
}

export async function listBlogs(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    if (!req.userId) throw new UnauthorizationError();

    const blogs = await Blog.findAll({ order: [["createdAt", "DESC"]] });
    return res
      .status(200)
      .json({ ok: true, msg: "list of blogs", data: blogs });
  } catch (error) {
    next(error);
  }
}

export async function blogById(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    if (!req.userId) throw new UnauthorizationError();

    const { id } = req.params as { id: string };

    const blog = await Blog.findByPk(id);
    if (!blog) throw new NotFoundError("blog not found");

    return res.status(200).json({ ok: true, msg: "blog", data: blog });
  } catch (error) {
    next(error);
  }
}

export async function updateBlog(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    if (!req.userId) throw new UnauthorizationError();

    const { id } = req.params as { id: string };

    const blog = await Blog.findByPk(id);
    if (!blog) throw new NotFoundError("blog not found");

    const { title, content } = req.body;
    const imageUrl = req.file ? `/uploads/${req.file.filename}` : undefined;

    console.log(typeof title);
    console.log(typeof content);

    if (typeof title === "string") blog.title = title;
    if (typeof content === "string") blog.content = content;
    if (imageUrl != null) blog.image_url = imageUrl;

    console.log("blog",blog);

    const blogUpdated = await blog.save();
    console.log("blog update",blogUpdated);

    return res
      .status(200)
      .json({ ok: true, msg: "blog update", data: blogUpdated });
  } catch (error) {
    next(error);
  }
}

export async function deleteBlog(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    if (!req.userId) throw new UnauthorizationError();

    const { id } = req.params as { id: string };

    const blog = await Blog.findByPk(id);
    if (!blog) throw new NotFoundError("blog not found");

    if (blog.image_url) {
      // ejemplo: /uploads/image-123.jpg
      const imagePath = path.resolve(
        process.cwd(),
        "src",
        blog.image_url.replace(/^\/+/, "")
      );

      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }

    await blog.destroy();

    return res.status(200).json({
      ok: true,
      msg: "blog deleted",
      data: blog,
    });
  } catch (error) {
    next(error);
  }
}


