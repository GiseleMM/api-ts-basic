import type{ Blog } from "../models/blog.model.js";

export class BlogResponseDto
{
    id: string;
    title: string;
    content: string;
    image_url: string;
    constructor(blog:Blog)
    {
        this.id=blog.id;
        this.title=blog.title;
        this.content=blog.content;
        this.image_url=blog.image_url;
        
    }
}