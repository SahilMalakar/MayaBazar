import { z } from "zod";
import { ValidationError } from "@repo/error-handler";

//  Base schema
const baseSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

//  Seller schema
const sellerSchema = baseSchema.extend({
  phoneNumber: z.string().min(10, "Phone number is required"),
  country: z.string().min(1, "Country is required"),
});

//  Infer types from schema
type UserInput = z.infer<typeof baseSchema>;
type SellerInput = z.infer<typeof sellerSchema>;

export const validateRegistration = (
  data: UserInput | SellerInput,
  userType: "user" | "seller",
) => {
  const schema = userType === "seller" ? sellerSchema : baseSchema;

  const result = schema.safeParse(data);

  if (!result.success) {
    throw new ValidationError(
      "Invalid request data",
      z.treeifyError(result.error),
    );
  }

  return result.data;
};
