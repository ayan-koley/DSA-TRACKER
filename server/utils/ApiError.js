export class ApiError extends Error {
    constructor(statusCode, message = "Something went wrong", data = null) {
        super(message)
        this.statusCode = statusCode;
        this.message = message;
        this.data = data;
        this.success = false;
        
        Error.captureStackTrace(this, this.constructor);
    }
}