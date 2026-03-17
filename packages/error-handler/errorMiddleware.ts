import { AppError } from "./AppError";
import { Request, Response, NextFunction } from "express";


// Global Error Handling Middleware

// 📌 Use Case:
// This middleware acts as a centralized place to handle all errors
// thrown in your Express application (controllers, services, etc.)
// Instead of writing try-catch everywhere, you:

//    1. Throw custom errors (AppError or its subclasses)
//    2. Let this middleware format and send response
 
export const errorMiddleware = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction, // required for Express error middleware signature
) => {
  
//   Case 1: Known / Operational Errors

  if (err instanceof AppError) {
    console.log(`error ${req.method} ${req.url} - ${err.message}`);

    return res.status(err.statusCode).json({
      status: "error",
      message: err.message,
      ...(err.details && { details: err.details }), // include extra debug info if present
    });
  }

  
//    Case 2: Unknown / Unhandled Errors
//    These are unexpected bugs → don't leak detail
   
  console.log(`unhandled error: ${err}`);

  return res.status(500).json({
    status: "error",
    message: "Something went wrong, please try again",
  });
};
