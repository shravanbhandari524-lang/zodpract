import { z } from "zod";
const studentSchema = z.object({ name: z.string() });
const student = { name: "shravan" };
console.log(studentSchema.safeParse(student));

//false
const studentfalse = { name: 1 };
console.log(studentSchema.safeParse(studentfalse));
