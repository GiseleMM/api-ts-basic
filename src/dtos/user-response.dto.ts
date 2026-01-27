import type { User } from "../models/user.model.js";

export class UserResponseDto{
    name: string;
    email: string;
    id: string;
    constructor(user:User)
    {
        this.name=user.name;
        this.email=user.email;
        this.id=user.id;
    }
}