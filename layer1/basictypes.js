import { z } from "zod";
const studentSchema = z.object({ name: z.string(), age: z.number() });
const student = { name: "shravan", age: 0 };
console.log(studentSchema.safeParse(student));

//false
const studentfalse = { name: "shravan", age: null };
console.log(studentSchema.safeParse(studentfalse));
