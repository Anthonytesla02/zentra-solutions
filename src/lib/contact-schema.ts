import { z } from "zod";
export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  company: z.string().trim().max(120).optional(),
  service: z.string().trim().max(80).optional(),
  budget: z.string().trim().max(40).optional(),
  message: z.string().trim().min(10, "Tell us a little more (10+ characters)").max(2000),
});
export type ContactInput = z.infer<typeof contactSchema>;
