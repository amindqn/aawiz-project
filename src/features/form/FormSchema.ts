import { z } from "zod";

export const formSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Enter a valid email"),
  age: z.coerce
    .number({
      invalid_type_error: "Age must be a number",
    })
    .min(18, "You must be at least 18"),
});

export type FormValues = z.infer<typeof formSchema>;

