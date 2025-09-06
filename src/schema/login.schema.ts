
import { z } from "zod"



export const loginformSchema = z.object({
  email: z.email({ message: "please enter a Invalid email" }),
  password: z.string()
    .nonempty({ message: "please enter a password" })
    .min(6, { message: "Password must be at least 6 characters long" }),
})
export type loginformValues = z.infer<typeof loginformSchema>
