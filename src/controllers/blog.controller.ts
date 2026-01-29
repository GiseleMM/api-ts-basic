import type { Request, NextFunction, Response } from "express";
import { BadRequestError } from "../errors/bad-request.error.js";
import type { AuthRequest } from "../middlewares/auth.middleware.js";
import { UnauthorizationError } from "../errors/unauthorization.error.js";
import { Blog } from "../models/blog.model.js";
import { NotFoundError } from "../errors/not-found.error.js";
import fs from "fs";

export async function createBlog(
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const { title, content } = req.body as { title: string; content: string };
    if (!title || !content)
      throw new BadRequestError("title and content are required");

    if (!req.userId) throw new UnauthorizationError();

    const userId = req.userId;

    const imageUrl = req.file ? `/uploads/${req.file.filename}` : "";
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

    const blogs = await Blog.findAll({ order: ["createdAt", "DESC"] });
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

    const { title, content } = req.params;
    const imageUrl = req.file ? `/uploads/${req.file.filename}` : undefined;

    if (typeof title === "string") blog.title = title;
    if (typeof content === "string") blog.content = content;
    if (imageUrl != null) blog.image_url = imageUrl;

    const blogUpdated = await blog.save();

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

    const imageUrl =
      blog.image_url != "" && blog.image_url != null
        ? blog.image_url
        : undefined;
      
    if (imageUrl) fs.unlinkSync(`src${imageUrl}`);
    console.log("delete ",imageUrl);
    
    await blog.destroy();
    // await Blog.destroy({where:{id:id}});

    return res
      .status(200)
      .json({ ok: true, msg: "blog delete", data: blog });
  } catch (error) {
    next(error);
  }
}
