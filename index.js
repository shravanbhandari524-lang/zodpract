import { z } from "zod";
const studentSchema = z.object({ name: z.string() });
const student = { name: "shravan" };
console.log(studentSchema.safeParse(student));
