import { Request, Response, NextFunction } from "express";
import { validateRegistration } from "../utils/auth.helper";
import { prisma } from "@repo/lib";
import { ValidationError } from "@repo/error-handler";

export const userRegistration = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const data = validateRegistration(req.body, "user");

      const { name, email, password } = data;
      
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });
    if (existingUser) {
      throw new ValidationError("User already exists with this email");
    }

    // Example placeholder (implement later)
    // await checkOtpRestriction(email);

    res.status(201).json({
      success: true,
      message: "User validated successfully (next step: OTP)",
    });
  } catch (error) {
    next(error);
  }
};