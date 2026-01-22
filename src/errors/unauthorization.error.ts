import { AppError } from "./app.error.js";

export class UnauthorizationError extends AppError{
    constructor(message="Unathorization",statusCode=401)
    {
        super(message,statusCode)

    }
}